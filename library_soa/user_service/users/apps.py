from django.apps import AppConfig

import threading
import socket
import os
import logging

logger = logging.getLogger(__name__)


class UsersConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    # TRƯỚC: name = 'users'
    name = 'users'  
    label = 'users'

    def ready(self):
        """
        Register user-service with Consul when Django starts
        """

        def register_to_consul():
            try:
                from shared.consul_client import get_consul_client

                consul_client = get_consul_client()

                SERVICE_NAME = "user-service"
                SERVICE_ID = f"user-service-{socket.gethostname()}"
                SERVICE_HOST = os.getenv("SERVICE_HOST", "127.0.0.1")
                SERVICE_PORT = int(os.getenv("USER_SERVICE_PORT", 8001))

                consul_client.register_service(
                    service_name=SERVICE_NAME,
                    service_id=SERVICE_ID,
                    host=SERVICE_HOST,
                    port=SERVICE_PORT,
                    health_check_url="/health/",
                    tags=["django", "user", "auth"]
                )

                logger.info("✅ user-service registered to Consul")

            except Exception as e:
                logger.exception("❌ Failed to register user-service to Consul", exc_info=e)

        # chạy background thread để không block Django startup
        threading.Thread(target=register_to_consul, daemon=True).start()