from rest_framework import serializers
from .models import Tenant

class TenantSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tenant
        fields = ["tenant_id", "name", "domain", "plan", "status", "created_at"]
        read_only_fields = ["tenant_id", "created_at"]
