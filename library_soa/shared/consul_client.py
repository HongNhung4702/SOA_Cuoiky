"""
Consul Service Discovery & Registration Client
(using HTTP API – no python-consul dependency)
"""
import requests
import logging
import os

logger = logging.getLogger(__name__)


class ConsulClient:
    def __init__(self, host='localhost', port=8500):
        self.host = host
        self.port = port
        self.base_url = f"http://{host}:{port}"
        logger.info(f"Consul client initialized: {self.base_url}")

    def register_service(
        self,
        service_name,
        service_id,
        host,
        port,
        health_check_url="/health/",
        tags=None,
    ):
        try:
            payload = {
                "Name": service_name,
                "ID": service_id,
                "Address": host,
                "Port": port,
                "Tags": tags or [],
                "Check": {
                    "HTTP": f"http://{host}:{port}{health_check_url}",
                    "Interval": "10s",
                    "Timeout": "5s",
                    "DeregisterCriticalServiceAfter": "30s",
                },
            }

            r = requests.put(
                f"{self.base_url}/v1/agent/service/register",
                json=payload,
                timeout=5,
            )
            r.raise_for_status()

            logger.info(f"Service registered: {service_name} ({service_id})")
            return True

        except Exception as e:
            logger.error(f"Failed to register service {service_name}: {e}")
            return False

    def deregister_service(self, service_id):
        try:
            r = requests.put(
                f"{self.base_url}/v1/agent/service/deregister/{service_id}",
                timeout=5,
            )
            r.raise_for_status()
            logger.info(f"Service deregistered: {service_id}")
            return True
        except Exception as e:
            logger.error(f"Failed to deregister service {service_id}: {e}")
            return False

    def discover_service(self, service_name):
        try:
            r = requests.get(
                f"{self.base_url}/v1/health/service/{service_name}?passing=true",
                timeout=5,
            )
            r.raise_for_status()

            services = r.json()
            return [
                {
                    "service_id": s["Service"]["ID"],
                    "address": s["Service"]["Address"],
                    "port": s["Service"]["Port"],
                    "tags": s["Service"].get("Tags", []),
                }
                for s in services
            ]
        except Exception as e:
            logger.error(f"Failed to discover service {service_name}: {e}")
            return []

    def get_service_url(self, service_name):
        services = self.discover_service(service_name)
        if not services:
            return None
        s = services[0]
        return f"http://{s['address']}:{s['port']}"

    def get_all_services(self):
        try:
            r = requests.get(f"{self.base_url}/v1/agent/services", timeout=5)
            r.raise_for_status()
            return r.json()
        except Exception as e:
            logger.error(f"Failed to get all services: {e}")
            return {}


# Singleton
_consul_client = None


def get_consul_client(host=None, port=None):
    global _consul_client
    if _consul_client is None:
        consul_host = host or os.getenv("CONSUL_HOST", "localhost")
        consul_port = int(port or os.getenv("CONSUL_PORT", 8500))
        _consul_client = ConsulClient(consul_host, consul_port)
    return _consul_client
