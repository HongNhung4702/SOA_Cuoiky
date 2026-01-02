from rest_framework import serializers
from .models import Product
import random
import string


def generate_sku():
    """
    Tạo SKU ngẫu nhiên dạng: SPxxxxxx (vd: SP123456)
    và đảm bảo không trùng trong DB.
    """
    while True:
        sku = "SP" + "".join(random.choices(string.digits, k=6))
        if not Product.objects.filter(sku=sku).exists():
            return sku


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = [
            'id',
            'name',
            'sku',
            'category',
            'origin',
            'unit',
            'price',
            'status',
            'description',
            'created_at',
            'updated_at',
        ]


class ProductCreateSerializer(serializers.ModelSerializer):
    # Cho phép không gửi origin & sku
    origin = serializers.CharField(required=False, allow_blank=True, allow_null=True)
    sku = serializers.CharField(required=False, allow_blank=True)

    class Meta:
        model = Product
        fields = [
            'name',
            'sku',
            'category',
            'origin',
            'unit',
            'price',
            'status',
            'description',
        ]

    def create(self, validated_data):
        # Nếu không gửi origin -> để chuỗi rỗng (tránh lỗi model không cho null)
        if 'origin' not in validated_data or validated_data.get('origin') is None:
            validated_data['origin'] = ""

        # Nếu không gửi sku -> tự sinh sku không trùng
        sku = validated_data.get('sku')
        if not sku:
            validated_data['sku'] = generate_sku()

        return super().create(validated_data)


class ProductUpdateSerializer(serializers.ModelSerializer):
    # Cho thống nhất, cũng cho phép không bắt buộc origin & sku
    origin = serializers.CharField(required=False, allow_blank=True, allow_null=True)
    sku = serializers.CharField(required=False, allow_blank=True)

    class Meta:
        model = Product
        fields = [
            'name',
            'sku',
            'category',
            'origin',
            'unit',
            'price',
            'status',
            'description',
        ]


class ProductListFilterSerializer(serializers.Serializer):
    search = serializers.CharField(required=False)          # tìm theo tên / sku
    category = serializers.CharField(required=False)
    status = serializers.CharField(required=False)
    min_price = serializers.DecimalField(
        required=False, max_digits=12, decimal_places=2
    )
    max_price = serializers.DecimalField(
        required=False, max_digits=12, decimal_places=2
    )
    page = serializers.IntegerField(required=False, default=1, min_value=1)
    page_size = serializers.IntegerField(
        required=False, default=10, min_value=1, max_value=100
    )
