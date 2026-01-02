from django.apps import AppConfig
import threading
import os
import logging


class OrdersConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    # đường dẫn đầy đủ tới app
    name = 'order_service.orders'
    # nhãn ngắn, tránh trùng
    label = 'orders'

    def ready(self):
        # tránh register 2 lần khi runserver
        if os.environ.get("RUN_MAIN") != "true":
            return

        def register():
            try:
                from shared.consul_client import get_consul_client
                consul = get_consul_client()

                consul.register_service(
                    service_name="order-service",
                    service_id="order-service-1",
                    host="127.0.0.1",
                    port=8004,
                    health_check_url="/api/orders/health/",
                    tags=["django", "order"],
                )
                print("✅ Order-service registered to Consul")
            except Exception:
                logging.exception("❌ Failed to register order-service")

        threading.Thread(target=register, daemon=True).start()