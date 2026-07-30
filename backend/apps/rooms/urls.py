"""Routes for Rooms & suites."""

from rest_framework.routers import DefaultRouter

app_name = "rooms"

router = DefaultRouter()
# router.register("", views.RoomsViewSet, basename="rooms")

urlpatterns = router.urls
