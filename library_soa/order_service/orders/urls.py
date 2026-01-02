from django.urls import path
from . import views

urlpatterns = [
    path('health/', views.health_check, name='orders-health'),
    path('', views.list_orders, name='orders-list'),
    path('create/', views.create_order, name='orders-create'),
    path('<int:order_id>/', views.get_order, name='orders-detail'),
    path('<int:order_id>/status/', views.update_order_status, name='orders-update-status'),
    path('stats/revenue/', views.revenue_stats, name='orders-revenue-stats'),
    path('stats/top-products/', views.top_products, name='orders-top-products'),


    path('stats/by-employee/', views.employee_order_stats, name='orders-by-employee-stats'),
]
