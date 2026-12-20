from rest_framework.permissions import BasePermission
from .models import Ticket, User


class IsTicketOwner(BasePermission):
    message = "You can only access your own tickets."

    def has_object_permission(self, request, view, obj):
        return obj.creator_id == request.user.id


class IsAdminUser(BasePermission):
    message = "Administrator access is required."

    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.role == User.Role.ADMIN)


class CanModifyOwnOpenTicket(BasePermission):
    message = "Only your own open tickets can be changed."

    def has_object_permission(self, request, view, obj):
        return obj.creator_id == request.user.id and obj.status == Ticket.Status.OPEN
