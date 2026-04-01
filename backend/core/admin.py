from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User, Transaction

@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ('email', 'is_staff', 'is_active', 'date_joined')
    search_fields = ('email',)
    ordering = ('email',)

@admin.register(Transaction)
class TransactionAdmin(admin.ModelAdmin):
    list_display = ('user', 'type', 'amount', 'category', 'date')
    list_filter = ('type', 'category', 'date')
    search_fields = ('user__email', 'description')
    date_hierarchy = 'date'


