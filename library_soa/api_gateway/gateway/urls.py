# gateway/urls.py
from django.urls import path, re_path
from . import views

urlpatterns = [
    # Health check của chính gateway
    path('health/', views.health_check, name='health_check'),

    # Thông tin gateway
    path('gateway/info/', views.gateway_info, name='gateway_info'),

    # Route tới từng service qua gateway
    re_path(r'^users/(?P<path>.*)$', views.route_to_user, name='user_service'),
    re_path(r'^products/(?P<path>.*)$', views.route_to_product, name='product_service'),
    re_path(r'^inventory/(?P<path>.*)$', views.route_to_inventory, name='inventory_service'),
    re_path(r'^orders/(?P<path>.*)$', views.route_to_order, name='order_service'),
]
