from datetime import datetime
from django.http import JsonResponse

def api_health(request):
    return JsonResponse({
        "status": "healthy",
        "service": "library_soa-root",
        "timestamp": datetime.now().isoformat()
    })
