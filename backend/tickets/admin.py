from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import Ticket, User


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = ("username", "email", "role", "is_active")
    list_filter = ("role", "is_active")
    fieldsets = UserAdmin.fieldsets + (("Application role", {"fields": ("role",)}),)
    add_fieldsets = UserAdmin.add_fieldsets + (("Application role", {"fields": ("role",)}),)


@admin.register(Ticket)
class TicketAdmin(admin.ModelAdmin):
    list_display = ("title", "creator", "priority", "status", "created_at")
    list_filter = ("priority", "status")
    search_fields = ("title", "description", "creator__username")
