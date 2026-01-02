from decimal import Decimal

from django.utils import timezone
from rest_framework import serializers
from django.db import transaction

from .models import Order, OrderItem
from inventory_service.inventory.models import Inventory


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = [
            'id',
            'product_id',
            'quantity',
            'unit_price',
            'line_total',
            'created_at',
            'updated_at',
        ]


class OrderSerializer(serializers.ModelSerializer):
    # lấy items theo related_name='items'
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            'id',
            'order_code',
            'customer_name',
            'customer_phone',
            'employee_id',
            'total_amount',
            'order_date',
            'status',
            'notes',
            'created_at',
            'updated_at',
            'items',
        ]


# --------- CREATE ORDER (dùng cho POST /orders/create/) --------------

class OrderCreateItemSerializer(serializers.Serializer):
    product_id = serializers.IntegerField()
    quantity = serializers.DecimalField(max_digits=12, decimal_places=3)
    unit_price = serializers.DecimalField(max_digits=12, decimal_places=2)


class OrderCreateSerializer(serializers.Serializer):
    customer_name = serializers.CharField(required=False, allow_blank=True)
    customer_phone = serializers.CharField(required=False, allow_blank=True)
    employee_id = serializers.IntegerField()
    notes = serializers.CharField(required=False, allow_blank=True)
    # cho phép FE gửi status: pending / paid / cancelled
    status = serializers.ChoiceField(
        choices=['pending', 'paid', 'cancelled'],
        required=False
    )
    items = OrderCreateItemSerializer(many=True)

    def create(self, validated_data):
        """
        - Tạo Order
        - Tạo OrderItem
        - Trừ tồn kho (atomic)
        """
        items_data = validated_data.pop('items', [])

        if not items_data:
            raise serializers.ValidationError(
                {"items": ["Order must contain at least 1 item."]}
            )

        status_value = validated_data.pop('status', 'pending')
        now = timezone.now()

        with transaction.atomic():
            # 1) LOCK inventory + kiểm tra tồn kho
            inventories_by_product = {}

            for item in items_data:
                product_id = item['product_id']
                quantity = item['quantity']  # Decimal

                try:
                    inv = (
                        Inventory.objects
                        .select_for_update()
                        .get(product_id=product_id)
                    )
                except Inventory.DoesNotExist:
                    raise serializers.ValidationError(
                        {"items": [f"Inventory not found for product_id={product_id}"]}
                    )

                if inv.quantity < quantity:
                    raise serializers.ValidationError(
                        {
                            "items": [(
                                f"Not enough stock for product_id={product_id}. "
                                f"Available={inv.quantity}, required={quantity}"
                            )]
                        }
                    )

                inventories_by_product[product_id] = inv

            # 2) Tính tổng tiền
            total_amount = Decimal('0.00')
            for item in items_data:
                total_amount += item['unit_price'] * item['quantity']

            # 3) Mã đơn hàng
            order_code = now.strftime('ORD%Y%m%d%H%M%S')

            # 4) Tạo Order (created_at/updated_at do Django/MySQL lo)
            order = Order.objects.create(
                order_code=order_code,
                order_date=now,
                status=status_value,
                total_amount=total_amount,
                **validated_data
            )

            # 5) Tạo OrderItem + trừ tồn kho
            for item in items_data:
                product_id = item['product_id']
                quantity = item['quantity']
                unit_price = item['unit_price']
                line_total = unit_price * quantity

                OrderItem.objects.create(
                    order=order,
                    product_id=product_id,
                    quantity=quantity,
                    unit_price=unit_price,
                    line_total=line_total,
                )

                inv = inventories_by_product[product_id]
                inv.quantity = inv.quantity - quantity
                inv.last_export_at = now
                # để MySQL tự cập nhật updated_at
                inv.save(update_fields=['quantity', 'last_export_at'])

            return order


# --------- FILTER CHO LIST / STATS (giữ nguyên) --------------

class OrderListFilterSerializer(serializers.Serializer):
    status = serializers.ChoiceField(
        choices=['pending', 'paid', 'cancelled'],
        required=False,
    )
    date_from = serializers.DateField(required=False)
    date_to = serializers.DateField(required=False)
    employee_id = serializers.IntegerField(required=False)
    page = serializers.IntegerField(required=False, min_value=1, default=1)
    page_size = serializers.IntegerField(required=False, min_value=1, max_value=100, default=10)


class RevenueStatsFilterSerializer(serializers.Serializer):
    date_from = serializers.DateField(required=False)
    date_to = serializers.DateField(required=False)


class TopProductsFilterSerializer(serializers.Serializer):
    date_from = serializers.DateField(required=False)
    date_to = serializers.DateField(required=False)
    limit = serializers.IntegerField(required=False, min_value=1, max_value=100, default=10)
