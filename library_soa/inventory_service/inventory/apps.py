from django.apps import AppConfig

import threading
import os
import logging


class InventoryConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    # Tên app trùng với INSTALLED_APPS trong inventory_service
    name = 'inventory'
    label = 'inventory'

    def ready(self):
        # tránh register 2 lần khi runserver
        if os.environ.get("RUN_MAIN") != "true":
            return

        def register():
            try:
                from shared.consul_client import get_consul_client
                consul = get_consul_client()

                consul.register_service(
                    service_name="inventory-service",
                    service_id="inventory-service-1",
                    host="127.0.0.1",
                    port=8003,
                    health_check_url="/api/inventory/health/",
                    tags=["django", "inventory"],
                )
                print("✅ Inventory-service registered to Consul")
            except Exception:
                logging.exception("❌ Failed to register inventory-service")

        threading.Thread(target=register, daemon=True).start()
