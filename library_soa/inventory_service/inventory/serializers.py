from rest_framework import serializers
from .models import Inventory


class InventorySerializer(serializers.ModelSerializer):
    # Lấy trực tiếp cột product_id (Django auto tạo từ FK product)
    #product_id = serializers.IntegerField(source='product_id', read_only=True)

    class Meta:
        model = Inventory
        fields = [
            'id',
            'product_id',
            'quantity',
            'min_threshold',
            'last_import_at',
            'last_export_at',
            'created_at',
            'updated_at',
        ]


class InventoryListFilterSerializer(serializers.Serializer):
    product_id = serializers.IntegerField(required=False)
    min_quantity = serializers.IntegerField(required=False)
    max_quantity = serializers.IntegerField(required=False)
    page = serializers.IntegerField(required=False, default=1, min_value=1)
    page_size = serializers.IntegerField(required=False, default=10, min_value=1, max_value=100)


class InventoryAdjustSerializer(serializers.Serializer):
    product_id = serializers.IntegerField()
    quantity = serializers.IntegerField(min_value=1)

class InventoryUpsertSerializer(serializers.Serializer):
    """
    Dùng cho POST /api/inventory/:
    đặt (set) lại số lượng tồn kho tuyệt đối cho 1 product.
    """
    product_id = serializers.IntegerField()
    quantity = serializers.IntegerField(min_value=0)
