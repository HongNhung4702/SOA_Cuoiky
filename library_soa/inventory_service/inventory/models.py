from django.db import models


class Inventory(models.Model):
    id = models.AutoField(primary_key=True)

    # Lưu khóa ngoại bằng id, không phụ thuộc trực tiếp Product model của service khác
    product_id = models.IntegerField(db_column='product_id')

    quantity = models.IntegerField(default=0)
    min_threshold = models.IntegerField(default=0)
    last_import_at = models.DateTimeField(null=True, blank=True)
    last_export_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField()
    updated_at = models.DateTimeField()

    class Meta:
        app_label = 'inventory'
        db_table = 'inventory'
        managed = False
