from rest_framework import generics, permissions
from .models import Tenant
from .serializers import TenantSerializer

class TenantCreateView(generics.CreateAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = TenantSerializer

class TenantListView(generics.ListAPIView):
    permission_classes = [permissions.IsAdminUser]
    serializer_class = TenantSerializer
    queryset = Tenant.objects.all().order_by("-created_at")
