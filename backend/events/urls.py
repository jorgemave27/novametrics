from django.urls import path
from .views import EventCreateView, EventListView, EventExportCSVView

urlpatterns = [
    path("", EventListView.as_view(), name="events-list"),
    path("create/", EventCreateView.as_view(), name="events-create"),
    path("export/", EventExportCSVView.as_view(), name="events-export"),
]
