# gateway/consul_utils.py
import os
import requests


def get_service_instances(service_name: str):
    """
    Lấy danh sách instance healthy của 1 service từ Consul.
    Trả về list các dict: [{'address': '127.0.0.1', 'port': 8001, ...}, ...]
    """
    consul_host = os.getenv("CONSUL_HOST", "localhost")
    consul_port = int(os.getenv("CONSUL_PORT", "8500"))

    url = f"http://{consul_host}:{consul_port}/v1/health/service/{service_name}?passing=true"

    try:
        resp = requests.get(url, timeout=5)
        resp.raise_for_status()
        data = resp.json()
        instances = []

        for item in data:
            svc = item["Service"]
            instances.append(
                {
                    "service_id": svc["ID"],
                    "address": svc["Address"],
                    "port": svc["Port"],
                    "tags": svc.get("Tags", []),
                }
            )

        return instances
    except Exception as e:
        print(f"[CONSUL] Lỗi lấy instances cho {service_name}: {e}")
        return []


def get_service_url(service_name: str) -> str | None:
    """
    Lấy URL của 1 instance healthy, ví dụ:
    'order-service' -> 'http://127.0.0.1:8004'
    - Tạm thời return instance đầu tiên (simple load-balancing).
    """
    instances = get_service_instances(service_name)
    if not instances:
        return None

    inst = instances[0]
    return f"http://{inst['address']}:{inst['port']}"
