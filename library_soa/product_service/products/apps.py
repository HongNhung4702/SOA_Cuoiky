from django.apps import AppConfig
import socket
import os
import threading
import logging

logger = logging.getLogger(__name__)

class ProductsConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    # TRƯỚC: name = 'products'  (hoặc gì đó tương tự)
    name = 'products'     # phải là full path app
    label = 'products'                  # label nội bộ, giữ nguyên

    def ready(self):
        if os.environ.get("RUN_MAIN") != "true":
            return

        def register():
            try:
                from shared.consul_client import get_consul_client

                consul = get_consul_client()
                consul.register_service(
                    service_name="product-service",
                    service_id="product-service-1",
                    host="127.0.0.1",
                    port=8002,
                    health_check_url="/api/products/health/",
                    tags=["product", "django"],
)

                print("✅ Product-service registered to Consul")
            except Exception:
                logger.exception("❌ Failed to register product-service")

        threading.Thread(target=register, daemon=True).start()