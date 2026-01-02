from datetime import datetime

from django.utils import timezone
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .models import Inventory
from .serializers import (
    InventorySerializer,
    InventoryListFilterSerializer,
    InventoryAdjustSerializer,
    InventoryUpsertSerializer,
)


class ResponseFormatter:
    @staticmethod
    def success(data=None, message="Success"):
        return {
            "status": "success",
            "message": message,
            "data": data,
        }

    @staticmethod
    def error(message="Error", errors=None):
        return {
            "status": "error",
            "message": message,
            "errors": errors,
        }


@api_view(['GET'])
@permission_classes([AllowAny])
def health_check(request):
    return Response(
        {
            "status": "healthy",
            "service": "inventory-service",
            "timestamp": datetime.now().isoformat(),
        },
        status=status.HTTP_200_OK,
    )


@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def inventory_root(request):
    """
    GET  /api/inventory/   -> list + filter tồn kho
    POST /api/inventory/   -> set tồn kho tuyệt đối cho 1 product
                              + tự động cập nhật last_import_at / last_export_at
    """
    if request.method == 'GET':
        # ==== logic list_inventory như cũ ====
        filter_serializer = InventoryListFilterSerializer(data=request.query_params)
        filter_serializer.is_valid(raise_exception=True)
        filters = filter_serializer.validated_data

        qs = Inventory.objects.all()

        product_id = filters.get('product_id')
        if product_id is not None:
            qs = qs.filter(product_id=product_id)

        min_quantity = filters.get('min_quantity')
        if min_quantity is not None:
            qs = qs.filter(quantity__gte=min_quantity)

        max_quantity = filters.get('max_quantity')
        if max_quantity is not None:
            qs = qs.filter(quantity__lte=max_quantity)

        page = filters.get('page', 1)
        page_size = filters.get('page_size', 10)
        start = (page - 1) * page_size
        end = start + page_size

        total = qs.count()
        items = qs.order_by('id')[start:end]

        data = {
            "total": total,
            "page": page,
            "page_size": page_size,
            "items": InventorySerializer(items, many=True).data,
        }

        return Response(
            ResponseFormatter.success(data, "Inventory retrieved successfully"),
            status=status.HTTP_200_OK,
        )

    # ====== POST: set tồn kho cho 1 product ======
    serializer = InventoryUpsertSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(
            ResponseFormatter.error("Validation failed", serializer.errors),
            status=status.HTTP_400_BAD_REQUEST,
        )

    product_id = serializer.validated_data['product_id']
    quantity = serializer.validated_data['quantity']

    # nếu chưa có record -> tạo với quantity = 0 trước
    inv, created = Inventory.objects.get_or_create(
        product_id=product_id,
        defaults={
            "quantity": 0,
            "min_threshold": 0,
            "created_at": timezone.now(),
            "updated_at": timezone.now(),
        }
    )

    now = timezone.now()
    old_qty = inv.quantity

    # set tuyệt đối
    inv.quantity = quantity

    # logic cập nhật last_import_at / last_export_at
    if created or quantity > old_qty:
        # lần đầu tạo hoặc tăng tồn kho -> nhập kho
        inv.last_import_at = now
    elif quantity < old_qty:
        # giảm tồn kho -> xuất kho
        inv.last_export_at = now

    inv.updated_at = now
    inv.save()

    data = InventorySerializer(inv).data
    return Response(
        ResponseFormatter.success(data, "Inventory set successfully"),
        status=status.HTTP_200_OK,
    )




@api_view(['GET'])
@permission_classes([AllowAny])
def get_inventory_by_product(request, product_id):
    """
    Lấy thông tin tồn kho của 1 sản phẩm cụ thể theo product_id
    (phục vụ Order Service gọi sang).
    """
    try:
        
        inv = Inventory.objects.get(product_id=product_id)
    except Inventory.DoesNotExist:
        return Response(
            ResponseFormatter.error("Inventory not found for this product"),
            status=status.HTTP_404_NOT_FOUND,
        )

    data = InventorySerializer(inv).data
    return Response(
        ResponseFormatter.success(data, "Inventory retrieved successfully"),
        status=status.HTTP_200_OK,
    )


@api_view(['POST'])
@permission_classes([AllowAny])  
def import_stock(request):
    """
    FN-08: Nhập hàng → tăng số lượng tồn kho.
    Body:
    {
        "product_id": 1,
        "quantity": 10
    }
    """
    serializer = InventoryAdjustSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    product_id = serializer.validated_data['product_id']
    qty = serializer.validated_data['quantity']

    # nếu chưa có record tồn kho → tạo mới
    inv, _ = Inventory.objects.get_or_create(
        product_id=product_id,
        defaults={
            "quantity": 0,
            "min_threshold": 0,
            "created_at": timezone.now(),
            "updated_at": timezone.now(),
        }
    )

    inv.quantity = inv.quantity + qty
    inv.last_import_at = timezone.now()
    inv.updated_at = timezone.now()
    inv.save()

    data = InventorySerializer(inv).data
    return Response(
        ResponseFormatter.success(data, "Stock imported successfully"),
        status=status.HTTP_200_OK,
    )


@api_view(['POST'])
@permission_classes([AllowAny])  # sau này Order Service sẽ gọi endpoint này
def export_stock(request):
    """
    FN-09: Xuất hàng → giảm số lượng tồn kho khi có đơn hàng.
    Body:
    {
        "product_id": 1,
        "quantity": 2
    }
    """
    serializer = InventoryAdjustSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    product_id = serializer.validated_data['product_id']
    qty = serializer.validated_data['quantity']

    try:
        inv = Inventory.objects.get(product_id=product_id)
    except Inventory.DoesNotExist:
        return Response(
            ResponseFormatter.error("Inventory not found for this product"),
            status=status.HTTP_404_NOT_FOUND,
        )

    if inv.quantity < qty:
        return Response(
            ResponseFormatter.error(
                "Not enough stock",
                errors={"available_quantity": inv.quantity}
            ),
            status=status.HTTP_400_BAD_REQUEST,
        )

    inv.quantity = inv.quantity - qty
    inv.last_export_at = timezone.now()
    inv.updated_at = timezone.now()
    inv.save()

    data = InventorySerializer(inv).data
    return Response(
        ResponseFormatter.success(data, "Stock exported successfully"),
        status=status.HTTP_200_OK,
    )
