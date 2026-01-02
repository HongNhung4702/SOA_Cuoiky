from datetime import datetime

from django.db.models import Sum, F, Count
from django.utils import timezone
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from rest_framework import serializers as drf_serializers

from .models import Order, OrderItem
from .serializers import (
    OrderSerializer,
    OrderCreateSerializer,
    OrderListFilterSerializer,
    RevenueStatsFilterSerializer,
    TopProductsFilterSerializer,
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
            "service": "order-service",
            "timestamp": datetime.now().isoformat(),
        },
        status=status.HTTP_200_OK,
    )


@api_view(['GET'])
@permission_classes([AllowAny])
def list_orders(request):
    """
    FN-12 (xem list), + filter theo trạng thái, ngày, nhân viên
    """
    filter_serializer = OrderListFilterSerializer(data=request.query_params)
    filter_serializer.is_valid(raise_exception=True)
    filters = filter_serializer.validated_data

    orders = Order.objects.all()

    status_filter = filters.get('status')
    if status_filter:
        orders = orders.filter(status=status_filter)

    employee_id = filters.get('employee_id')
    if employee_id:
        orders = orders.filter(employee_id=employee_id)

    date_from = filters.get('date_from')
    if date_from:
        orders = orders.filter(order_date__date__gte=date_from)

    date_to = filters.get('date_to')
    if date_to:
        orders = orders.filter(order_date__date__lte=date_to)

    page = filters.get('page', 1)
    page_size = filters.get('page_size', 10)
    start = (page - 1) * page_size
    end = start + page_size

    total = orders.count()
    orders = orders.order_by('-order_date')[start:end]

    data = {
      "total": total,
      "page": page,
      "page_size": page_size,
      "items": OrderSerializer(orders, many=True).data,
    }
    return Response(
        ResponseFormatter.success(data, "Orders retrieved successfully"),
        status=status.HTTP_200_OK,
    )


@api_view(['GET'])
@permission_classes([AllowAny])
def get_order(request, order_id):
    """
    FN-12/FN-13: xem chi tiết đơn hàng
    """
    try:
        order = Order.objects.get(id=order_id)
    except Order.DoesNotExist:
        return Response(
            ResponseFormatter.error("Order not found"),
            status=status.HTTP_404_NOT_FOUND,
        )

    data = OrderSerializer(order).data
    return Response(
        ResponseFormatter.success(data, "Order retrieved successfully"),
        status=status.HTTP_200_OK,
    )


@api_view(['POST'])
@permission_classes([AllowAny])  # sau này gắn auth/role admin/employee
def create_order(request):
    """
    FN-12, FN-13, FN-15:
    - Tạo mới đơn hàng
    - Tính tổng tiền
    - Cập nhật tồn kho (giảm quantity) một cách an toàn
    """
    serializer = OrderCreateSerializer(data=request.data)
    if serializer.is_valid():
        try:
            order = serializer.save()
        except drf_serializers.ValidationError as e:
            # Lỗi từ bước kiểm tra tồn kho / inventory
            return Response(
                ResponseFormatter.error("Inventory validation error", e.detail),
                status=status.HTTP_400_BAD_REQUEST,
            )

        data = OrderSerializer(order).data
        # thêm số lượng item để dễ check
        data["items_count"] = len(data.get("items") or [])
        return Response(
            ResponseFormatter.success(data, "Order created successfully"),
            status=status.HTTP_201_CREATED,
        )

    return Response(
        ResponseFormatter.error("Validation failed", serializer.errors),
        status=status.HTTP_400_BAD_REQUEST,
    )


@api_view(['PATCH', 'PUT'])
@permission_classes([AllowAny])
def update_order_status(request, order_id):
    """
    FN-14: Cập nhật trạng thái đơn hàng
    """
    try:
        order = Order.objects.get(id=order_id)
    except Order.DoesNotExist:
        return Response(
            ResponseFormatter.error("Order not found"),
            status=status.HTTP_404_NOT_FOUND,
        )

    status_value = request.data.get('status')
    if status_value not in ['pending', 'paid', 'cancelled']:
        return Response(
            ResponseFormatter.error("Invalid status"),
            status=status.HTTP_400_BAD_REQUEST,
        )

    order.status = status_value
    order.updated_at = timezone.now()
    order.save(update_fields=['status', 'updated_at'])

    data = OrderSerializer(order).data
    return Response(
        ResponseFormatter.success(data, "Order status updated successfully"),
        status=status.HTTP_200_OK,
    )


@api_view(['GET'])
@permission_classes([AllowAny])
def revenue_stats(request):
    """
    FN-16: Thống kê doanh thu theo khoảng thời gian
    """
    filter_serializer = RevenueStatsFilterSerializer(data=request.query_params)
    filter_serializer.is_valid(raise_exception=True)
    filters = filter_serializer.validated_data

    orders = Order.objects.filter(status='paid')

    date_from = filters.get('date_from')
    if date_from:
        orders = orders.filter(order_date__date__gte=date_from)

    date_to = filters.get('date_to')
    if date_to:
        orders = orders.filter(order_date__date__lte=date_to)

    total_revenue = orders.aggregate(total=Sum('total_amount'))['total'] or 0

    # group theo ngày
    by_date = (
        orders
        .values(date=F('order_date__date'))
        .annotate(total=Sum('total_amount'))
        .order_by('date')
    )

    data = {
        "total_revenue": total_revenue,
        "by_date": list(by_date),
    }
    return Response(
        ResponseFormatter.success(data, "Revenue stats calculated successfully"),
        status=status.HTTP_200_OK,
    )


@api_view(['GET'])
@permission_classes([AllowAny])
def top_products(request):
    """
    FN-17: Thống kê sản phẩm bán chạy
    """
    filter_serializer = TopProductsFilterSerializer(data=request.query_params)
    filter_serializer.is_valid(raise_exception=True)
    filters = filter_serializer.validated_data

    items = OrderItem.objects.select_related('order').filter(order__status='paid')

    date_from = filters.get('date_from')
    if date_from:
        items = items.filter(order__order_date__date__gte=date_from)

    date_to = filters.get('date_to')
    if date_to:
        items = items.filter(order__order_date__date__lte=date_to)

    limit = filters.get('limit', 10)

    stats = (
        items
        .values('product_id')
        .annotate(
            total_quantity=Sum('quantity'),
            total_revenue=Sum('line_total'),
        )
        .order_by('-total_quantity')[:limit]
    )

    data = list(stats)
    return Response(
        ResponseFormatter.success(data, "Top products stats calculated successfully"),
        status=status.HTTP_200_OK,
    )


@api_view(['GET'])
@permission_classes([AllowAny])
def employee_order_stats(request):
    """
    FN-23: Thống kê số lượng đơn hàng mà mỗi nhân viên đã tạo
    + tổng doanh thu theo nhân viên.
    Có thể lọc theo khoảng thời gian bằng date_from, date_to (yyyy-mm-dd).
    """
    filter_serializer = RevenueStatsFilterSerializer(data=request.query_params)
    filter_serializer.is_valid(raise_exception=True)
    filters = filter_serializer.validated_data

    orders = Order.objects.all()

    date_from = filters.get('date_from')
    if date_from:
        orders = orders.filter(order_date__date__gte=date_from)

    date_to = filters.get('date_to')
    if date_to:
        orders = orders.filter(order_date__date__lte=date_to)

    stats = (
        orders
        .values('employee_id')
        .annotate(
            order_count=Count('id'),
            total_revenue=Sum('total_amount'),
        )
        .order_by('-order_count')
    )

    data = []
    for item in stats:
        data.append({
            "employee_id": item["employee_id"],
            "order_count": item["order_count"],
            "total_revenue": float(item["total_revenue"] or 0),
        })

    return Response(
        ResponseFormatter.success(
            data,
            "Employee order stats calculated successfully"
        ),
        status=status.HTTP_200_OK,
    )
