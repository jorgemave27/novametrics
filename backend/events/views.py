import csv
from django.http import StreamingHttpResponse
from django.db.models import Q
from rest_framework import generics, permissions
from rest_framework.exceptions import ValidationError
from .models import Event
from .serializers import EventCreateSerializer, EventListSerializer
from .services import parse_date_range

class TenantRequiredMixin:
    def get_tenant_id(self):
        tenant_id = getattr(self.request, "tenant_id", None)
        if not tenant_id:
            raise ValidationError("Falta header X-Tenant-ID")
        return tenant_id

class EventCreateView(TenantRequiredMixin, generics.CreateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = EventCreateSerializer

    def perform_create(self, serializer):
        tenant_id = self.get_tenant_id()
        if not self.request.user.tenant or str(self.request.user.tenant.tenant_id) != tenant_id:
            raise ValidationError("Tenant inválido para el usuario autenticado.")
        serializer.save(tenant=self.request.user.tenant, user=self.request.user)

class EventListView(TenantRequiredMixin, generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = EventListSerializer

    def get_queryset(self):
        tenant_id = self.get_tenant_id()
        if not self.request.user.tenant or str(self.request.user.tenant.tenant_id) != tenant_id:
            raise ValidationError("Tenant inválido para el usuario autenticado.")

        qs = Event.objects.filter(tenant=self.request.user.tenant).order_by("-created_at")

        event_type = self.request.query_params.get("event_type")
        q = self.request.query_params.get("q")
        date_from = self.request.query_params.get("date_from")
        date_to = self.request.query_params.get("date_to")

        if event_type:
            qs = qs.filter(event_type=event_type)

        if q:
            qs = qs.filter(Q(event_type__icontains=q) | Q(data__icontains=q))

        start, end = parse_date_range(date_from, date_to)
        if start:
            qs = qs.filter(created_at__gte=start)
        if end:
            qs = qs.filter(created_at__lte=end)

        return qs

class Echo:
    def write(self, value):
        return value

class EventExportCSVView(TenantRequiredMixin, generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        tenant_id = self.get_tenant_id()
        if not request.user.tenant or str(request.user.tenant.tenant_id) != tenant_id:
            raise ValidationError("Tenant inválido para el usuario autenticado.")

        qs = Event.objects.filter(tenant=request.user.tenant).order_by("-created_at").values(
            "event_id", "event_type", "data", "created_at"
        )

        pseudo_buffer = Echo()
        writer = csv.writer(pseudo_buffer)

        def rows():
            yield writer.writerow(["event_id", "event_type", "data", "created_at"])
            for item in qs.iterator():
                yield writer.writerow([
                    str(item["event_id"]),
                    item["event_type"],
                    item["data"],
                    item["created_at"].isoformat(),
                ])

        response = StreamingHttpResponse(rows(), content_type="text/csv")
        response["Content-Disposition"] = 'attachment; filename="events.csv"'
        return response
