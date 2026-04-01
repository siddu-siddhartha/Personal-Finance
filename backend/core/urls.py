from django.urls import path
from django.contrib.auth.views import LogoutView
from . import views

urlpatterns = [
    path('', views.dashboard, name='dashboard'),
    path('login/', views.login_view, name='login'),
    path('register/', views.RegisterView.as_view(), name='register'),
    path('logout/', LogoutView.as_view(), name='logout'),

    path('api/auth/register/', views.RegisterAPIView.as_view(), name='api_register'),
    path('api/auth/login/', views.LoginAPIView.as_view(), name='api_login'),

    path('api/transactions/', views.TransactionListCreateAPIView.as_view(), name='api_transaction_list_create'),
    path('api/transactions/<int:pk>/', views.TransactionDetailDeleteAPIView.as_view(), name='api_transaction_detail_delete'),
    path('api/analysis/stats/', views.AnalysisStatsAPIView.as_view(), name='api_analysis_stats'),
    path('api/analysis/category-chart/', views.CategoryChartAPIView.as_view(), name='api_category_chart'),
]

