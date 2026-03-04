from django.urls import path
from .views import TenantSummaryView, AdminRankingView, AdminComparisonView

urlpatterns = [
    path("summary/", TenantSummaryView.as_view(), name="tenant-summary"),
    path("admin/ranking/", AdminRankingView.as_view(), name="admin-ranking"),
    path("admin/comparison/", AdminComparisonView.as_view(), name="admin-comparison"),
]
