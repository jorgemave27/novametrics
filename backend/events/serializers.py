from rest_framework import serializers
from .models import Event

class EventCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Event
        fields = ["event_id", "event_type", "data", "created_at"]
        read_only_fields = ["event_id", "created_at"]

class EventListSerializer(serializers.ModelSerializer):
    tenant_id = serializers.SerializerMethodField()
    user_email = serializers.SerializerMethodField()

    class Meta:
        model = Event
        fields = ["event_id", "tenant_id", "user_email", "event_type", "data", "created_at"]

    def get_tenant_id(self, obj):
        return str(obj.tenant.tenant_id)

    def get_user_email(self, obj):
        return obj.user.email if obj.user else None
