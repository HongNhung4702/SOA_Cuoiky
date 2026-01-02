"""
URL configuration for user_service project.
"""
from django.contrib import admin
from django.urls import path, include
from users.views import health_check

urlpatterns = [
    path('admin/', admin.site.urls),

    # health check ở root cho Consul
    path('health/', health_check),

    path('api/users/', include('users.urls')),
]