from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions
from django.db.models import Count
from tenants.models import Tenant
from events.models import Event

class TenantSummaryView(APIView):
    """
    Métricas SOLO del tenant del usuario.
    """
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if not request.user.tenant:
            return Response({"error": "Usuario sin tenant"}, status=400)

        tenant = request.user.tenant
        total_events = Event.objects.filter(tenant=tenant).count()
        by_type = (
            Event.objects.filter(tenant=tenant)
            .values("event_type")
            .annotate(total=Count("event_id"))
            .order_by("-total")
        )
        return Response({
            "tenant_id": str(tenant.tenant_id),
            "tenant_name": tenant.name,
            "total_events": total_events,
            "events_by_type": list(by_type),
        })

class AdminRankingView(APIView):
    """
    Métricas CROSS-TENANT (admin only).
    Ranking por total de eventos.
    """
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        ranking = (
            Tenant.objects
            .annotate(total_events=Count("events"))
            .values("tenant_id", "name", "plan", "status", "total_events")
            .order_by("-total_events")
        )
        return Response({"ranking": list(ranking)})

class AdminComparisonView(APIView):
    """
    CROSS-TENANT: eventos por tipo agregados globalmente.
    """
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        by_type = (
            Event.objects
            .values("event_type")
            .annotate(total=Count("event_id"))
            .order_by("-total")
        )
        total_events = Event.objects.count()
        return Response({
            "total_events": total_events,
            "events_by_type_global": list(by_type),
        })
