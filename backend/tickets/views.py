import re

from rapidfuzz.fuzz import ratio
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from .models import Ticket, User
from .permissions import CanModifyOwnOpenTicket, IsAdminUser
from .serializers import LoginSerializer, RegisterSerializer, TicketSerializer, UserSerializer


class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response(UserSerializer(user).data, status=status.HTTP_201_CREATED)


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data["user"]
        refresh = RefreshToken.for_user(user)
        return Response({"access": str(refresh.access_token), "refresh": str(refresh), "user": UserSerializer(user).data})


class LogoutView(APIView):
    def post(self, request):
        return Response({"message": "You have been logged out."})


class MeView(APIView):
    def get(self, request):
        return Response(UserSerializer(request.user).data)


class TicketViewSet(viewsets.ModelViewSet):
    serializer_class = TicketSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Ticket.objects.filter(creator=self.request.user).select_related("creator")

    def perform_create(self, serializer):
        serializer.save(creator=self.request.user)

    def get_permissions(self):
        if self.action in ("update", "partial_update", "destroy"):
            return [IsAuthenticated(), CanModifyOwnOpenTicket()]
        return [IsAuthenticated()]


class AdminTicketViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = TicketSerializer
    permission_classes = [IsAdminUser]
    queryset = Ticket.objects.all().select_related("creator")

    def get_queryset(self):
        queryset = super().get_queryset()
        status_filter = self.request.query_params.get("status")
        priority_filter = self.request.query_params.get("priority")
        search = self.request.query_params.get("search", "").strip()

        if status_filter:
            queryset = queryset.filter(status=status_filter)

        if priority_filter:
            queryset = queryset.filter(priority=priority_filter)

        if search:
            search_words = re.findall(r"[a-z0-9]+", search.lower())
            matching_ids = []

            for ticket in queryset:
                ticket_text = f"{ticket.title} {ticket.description}".lower()
                ticket_words = re.findall(r"[a-z0-9]+", ticket_text)

                words_match = bool(search_words) and all(
                    max(ratio(search_word, ticket_word) for ticket_word in ticket_words) >= 85
                    for search_word in search_words
                )

                if words_match:
                    matching_ids.append(ticket.id)

            queryset = queryset.filter(id__in=matching_ids)

        return queryset

    @action(detail=True, methods=["patch"])
    def status(self, request, pk=None):
        ticket = self.get_object()
        next_status = request.data.get("status")
        valid_statuses = {choice[0] for choice in Ticket.Status.choices}
        if next_status not in valid_statuses:
            return Response({"status": "Choose Open, In Progress, or Resolved."}, status=status.HTTP_400_BAD_REQUEST)
        ticket.status = next_status
        ticket.save(update_fields=["status", "updated_at"])
        return Response(self.get_serializer(ticket).data)

    @action(detail=False, methods=["get"])
    def stats(self, request):
        return Response({
            "open": self.get_queryset().filter(status=Ticket.Status.OPEN).count(),
            "in_progress": self.get_queryset().filter(status=Ticket.Status.IN_PROGRESS).count(),
            "resolved": self.get_queryset().filter(status=Ticket.Status.RESOLVED).count(),
            "total": self.get_queryset().count(),
        })
