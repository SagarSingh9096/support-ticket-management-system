from django.urls import reverse
from rest_framework.test import APITestCase
from rest_framework_simplejwt.tokens import RefreshToken
from .models import Ticket, User


class TicketPermissionTests(APITestCase):
    def setUp(self):
        self.alice = User.objects.create_user(username="alice", password="Password123!", role=User.Role.USER)
        self.bob = User.objects.create_user(username="bob", password="Password123!", role=User.Role.USER)
        self.admin = User.objects.create_user(username="admin", password="Password123!", role=User.Role.ADMIN)
        self.ticket = Ticket.objects.create(creator=self.alice, title="Alice ticket", description="A sufficiently detailed ticket.")

    def authenticate(self, user):
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {RefreshToken.for_user(user).access_token}")

    def test_new_registration_is_always_regular_user(self):
        response = self.client.post(reverse("register"), {"username": "new", "email": "new@example.com", "password": "Password123!", "first_name": "New"})
        self.assertEqual(response.status_code, 201)
        self.assertEqual(User.objects.get(username="new").role, User.Role.USER)

    def test_user_cannot_read_another_users_ticket(self):
        self.authenticate(self.bob)
        response = self.client.get(f"/api/tickets/{self.ticket.id}/")
        self.assertEqual(response.status_code, 404)

    def test_admin_can_list_all_tickets(self):
        self.authenticate(self.admin)
        response = self.client.get("/api/admin/tickets/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data), 1)
