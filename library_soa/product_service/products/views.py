from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from django.db.models import Q
from datetime import datetime

from .models import Product
from .serializers import (
    ProductSerializer,
    ProductCreateSerializer,
    ProductUpdateSerializer,
    ProductListFilterSerializer,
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
            "service": "product-service",
            "timestamp": datetime.now().isoformat(),
        },
        status=status.HTTP_200_OK,
    )


@api_view(['GET'])
@permission_classes([AllowAny])
def list_products(request):
    """
    FN-04: Xem danh sách sản phẩm, tìm kiếm / lọc
    """
    filter_serializer = ProductListFilterSerializer(data=request.query_params)
    filter_serializer.is_valid(raise_exception=True)
    filters = filter_serializer.validated_data

    products = Product.objects.all()

    search = filters.get("search")
    if search:
        products = products.filter(
            Q(name__icontains=search) | Q(sku__icontains=search)
        )

    category = filters.get("category")
    if category:
        products = products.filter(category__icontains=category)

    status_filter = filters.get("status")
    if status_filter:
        products = products.filter(status=status_filter)

    min_price = filters.get("min_price")
    if min_price is not None:
        products = products.filter(price__gte=min_price)

    max_price = filters.get("max_price")
    if max_price is not None:
        products = products.filter(price__lte=max_price)

    # paging đơn giản
    page = filters.get("page", 1)
    page_size = filters.get("page_size", 10)
    start = (page - 1) * page_size
    end = start + page_size

    total = products.count()
    products = products.order_by("id")[start:end]

    data = {
        "total": total,
        "page": page,
        "page_size": page_size,
        "items": ProductSerializer(products, many=True).data,
    }
    return Response(
        ResponseFormatter.success(data, "Products retrieved successfully"),
        status=status.HTTP_200_OK,
    )


@api_view(['GET'])
@permission_classes([AllowAny])
def get_product(request, product_id):
    """
    FN-05: Xem chi tiết 1 sản phẩm
    """
    try:
        product = Product.objects.get(id=product_id)
    except Product.DoesNotExist:
        return Response(
            ResponseFormatter.error("Product not found"),
            status=status.HTTP_404_NOT_FOUND,
        )

    data = ProductSerializer(product).data
    return Response(
        ResponseFormatter.success(data, "Product retrieved successfully"),
        status=status.HTTP_200_OK,
    )


@api_view(['POST'])
@permission_classes([AllowAny])  # sau này có auth thì đổi lại
def create_product(request):
    """
    FN-01: Thêm mới sản phẩm
    """
    serializer = ProductCreateSerializer(data=request.data)
    if serializer.is_valid():
        product = serializer.save()
        data = ProductSerializer(product).data
        return Response(
            ResponseFormatter.success(data, "Product created successfully"),
            status=status.HTTP_201_CREATED,
        )

    return Response(
        ResponseFormatter.error("Validation failed", serializer.errors),
        status=status.HTTP_400_BAD_REQUEST,
    )


@api_view(['PUT', 'PATCH'])
@permission_classes([AllowAny])
def update_product(request, product_id):
    """
    FN-02: Sửa sản phẩm
    """
    try:
        product = Product.objects.get(id=product_id)
    except Product.DoesNotExist:
        return Response(
            ResponseFormatter.error("Product not found"),
            status=status.HTTP_404_NOT_FOUND,
        )

    serializer = ProductUpdateSerializer(product, data=request.data, partial=True)
    if serializer.is_valid():
        product = serializer.save()
        data = ProductSerializer(product).data
        return Response(
            ResponseFormatter.success(data, "Product updated successfully"),
            status=status.HTTP_200_OK,
        )

    return Response(
        ResponseFormatter.error("Validation failed", serializer.errors),
        status=status.HTTP_400_BAD_REQUEST,
    )


@api_view(['DELETE'])
@permission_classes([AllowAny])
def delete_product(request, product_id):
    """
    FN-03: Xóa sản phẩm
    """
    try:
        product = Product.objects.get(id=product_id)
    except Product.DoesNotExist:
        return Response(
            ResponseFormatter.error("Product not found"),
            status=status.HTTP_404_NOT_FOUND,
        )

    product.delete()
    return Response(
        ResponseFormatter.success(None, "Product deleted successfully"),
        status=status.HTTP_200_OK,
    )
