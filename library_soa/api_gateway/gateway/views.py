import json
import logging
import requests
import os
import sys
from django.conf import settings
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from datetime import datetime
import time

logger = logging.getLogger(__name__)

# Import Consul client (optional)
parent_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
if parent_dir not in sys.path:
    sys.path.insert(0, parent_dir)

try:
    from shared.consul_client import get_consul_client
    logger.info("Consul client imported successfully")
except:
    logger.warning("Consul not found → fallback static config")

    def get_consul_client():
        return None


# ============================
#  GATEWAY SERVICE
# ============================
class GatewayService:
    """API Gateway routing engine"""

    def __init__(self):
        self.services = getattr(settings, 'GATEWAY_SERVICES', {})
        self.timeout = getattr(settings, 'GATEWAY_TIMEOUT', 20)
        self.retry_count = getattr(settings, 'GATEWAY_RETRY_COUNT', 2)
        self.log_requests = True
        self.use_consul = getattr(settings, 'USE_CONSUL', False)

        self.consul_client = get_consul_client() if self.use_consul else None

    def get_service_url(self, service_name):
        consul_map = {
            'user': 'user-service',
            'product': 'product-service',
            'inventory': 'inventory-service',
            'order': 'order-service',
        }

        # Try Consul first
        if self.use_consul and self.consul_client:
            consul_name = consul_map.get(service_name)
            url = self.consul_client.get_service_url(consul_name)
            if url:
                return url

        # Fallback: static config
        return self.services.get(service_name, {}).get("base_url")

    def route_request(self, service_name, path, method, headers, data, params):
        base_url = self.get_service_url(service_name)

        if not base_url:
            return self._error("Service not found", 404)

        service_conf = self.services.get(service_name, {})
        prefix = service_conf.get("prefix", "/api/")

        # Normalize prefix
        if not prefix.startswith('/'):
            prefix = '/' + prefix
        if not prefix.endswith('/'):
            prefix += '/'

        if path:
            path = path.lstrip('/')
            url = f"{base_url}{prefix}{path}"
        else:
            url = f"{base_url}{prefix}"

        # Forward headers
        req_headers = {
            "Content-Type": "application/json"
        }
        for h in ["Authorization"]:
            if h in headers:
                req_headers[h] = headers[h]

        logger.info(f"[GATEWAY] {method} → {url}")

        # Retry wrapper
        for attempt in range(self.retry_count):
            try:
                if method == "GET":
                    resp = requests.get(url, headers=req_headers, params=params, timeout=self.timeout)
                elif method == "POST":
                    resp = requests.post(url, headers=req_headers, json=data, params=params, timeout=self.timeout)
                elif method == "PUT":
                    resp = requests.put(url, headers=req_headers, json=data, params=params, timeout=self.timeout)
                elif method == "PATCH":
                    resp = requests.patch(url, headers=req_headers, json=data, params=params, timeout=self.timeout)
                elif method == "DELETE":
                    resp = requests.delete(url, headers=req_headers, params=params, timeout=self.timeout)
                else:
                    return self._error("Method not allowed", 405)

                return self._format(resp)

            except requests.exceptions.Timeout:
                logger.warning(f"[TIMEOUT] attempt {attempt+1}/{self.retry_count}")

        return self._error("Service timeout", 504)

    def _format(self, response):
        try:
            content = response.json()
        except:
            content = response.text

        return JsonResponse(content, status=response.status_code, safe=False)

    def _error(self, msg, code):
        return JsonResponse({
            "status": "error",
            "message": msg,
            "gateway": "api-gateway",
            "timestamp": datetime.now().isoformat()
        }, status=code)


gateway = GatewayService()


# ============================
#  GATEWAY ENDPOINTS
# ============================

@api_view(["GET"])
@permission_classes([AllowAny])
def health_check(request):
    return Response({
        "service": "API Gateway",
        "status": "healthy",
        "timestamp": datetime.now().isoformat()
    })


@api_view(["GET"])
@permission_classes([AllowAny])
def gateway_info(request):
    return Response({
        "gateway": "Fruit Store SOA Gateway",
        "services": settings.GATEWAY_SERVICES,
        "timestamp": datetime.now().isoformat()
    })


# ============================
#  ROUTING HELPERS
# ============================

def extract_headers(request):
    headers = {}
    for k, v in request.META.items():
        if k.startswith("HTTP_"):
            key = k[5:].replace("_", "-").title()
            headers[key] = v
    return headers


@csrf_exempt
@require_http_methods(["GET", "POST", "PUT", "DELETE", "PATCH"])
def route_to_user(request, path=""):
    data = json.loads(request.body.decode("utf-8")) if request.body else None
    return gateway.route_request("user", path, request.method, extract_headers(request), data, request.GET)


@csrf_exempt
@require_http_methods(["GET", "POST", "PUT", "DELETE", "PATCH"])
def route_to_product(request, path=""):
    data = json.loads(request.body.decode("utf-8")) if request.body else None
    return gateway.route_request("product", path, request.method, extract_headers(request), data, request.GET)


@csrf_exempt
@require_http_methods(["GET", "POST", "PUT", "DELETE", "PATCH"])
def route_to_inventory(request, path=""):
    data = json.loads(request.body.decode("utf-8")) if request.body else None
    return gateway.route_request("inventory", path, request.method, extract_headers(request), data, request.GET)


@csrf_exempt
@require_http_methods(["GET", "POST", "PUT", "DELETE", "PATCH"])
def route_to_order(request, path=""):
    data = json.loads(request.body.decode("utf-8")) if request.body else None
    return gateway.route_request("order", path, request.method, extract_headers(request), data, request.GET)
