from django.core.management.base import BaseCommand
from tickets.models import Ticket, User


class Command(BaseCommand):
    help = "Create demo users and sample tickets for the assignment."

    def handle(self, *args, **options):
        admin, _ = User.objects.get_or_create(username="admin", defaults={"email": "admin@example.com", "role": User.Role.ADMIN, "first_name": "Asha"})
        admin.email = "admin@example.com"
        admin.role = User.Role.ADMIN
        admin.set_password("Admin123!")
        admin.save()

        user, _ = User.objects.get_or_create(username="demo", defaults={"email": "demo@example.com", "first_name": "Demo", "role": User.Role.USER})
        user.email = "demo@example.com"
        user.role = User.Role.USER
        user.set_password("User123!")
        user.save()

        Ticket.objects.get_or_create(
            creator=user,
            title="Cannot update my profile",
            defaults={"description": "The save button stays disabled after I change my phone number.", "priority": Ticket.Priority.MEDIUM},
        )
        Ticket.objects.get_or_create(
            creator=user,
            title="Invoice download is slow",
            defaults={"description": "The invoice download takes more than a minute on a normal connection.", "priority": Ticket.Priority.HIGH, "status": Ticket.Status.IN_PROGRESS},
        )
        self.stdout.write(self.style.SUCCESS("Seeded admin/admin@example.com and demo/demo@example.com."))
