from django.urls import path
from . import views

urlpatterns = [


    #path('', views.list_inventory, name='inventory_root'),

    path('health/', views.health_check, name='inventory_health'),
    path('', views.inventory_root, name='inventory_root'),

    path('<int:product_id>/', views.get_inventory_by_product, name='inventory_by_product'),
    path('import/', views.import_stock, name='inventory_import'),
    path('export/', views.export_stock, name='inventory_export'),
]
