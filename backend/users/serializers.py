from rest_framework import serializers
from django.contrib.auth import get_user_model
from tenants.models import Tenant

User = get_user_model()

class RegisterSerializer(serializers.Serializer):
    tenant_name = serializers.CharField(max_length=120)
    email = serializers.EmailField()
    password = serializers.CharField(min_length=8, write_only=True)

    def create(self, validated):
        tenant = Tenant.objects.create(name=validated["tenant_name"])
        user = User.objects.create_user(
            email=validated["email"],
            password=validated["password"],
            tenant=tenant,
            role="admin",
            is_staff=False,
        )
        return user

class MeSerializer(serializers.ModelSerializer):
    tenant_id = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ["user_id", "email", "role", "tenant_id", "created_at"]

    def get_tenant_id(self, obj):
        return str(obj.tenant.tenant_id) if obj.tenant else None
