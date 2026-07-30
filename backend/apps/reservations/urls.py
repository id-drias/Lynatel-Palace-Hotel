"""Routes for Reservation requests."""

from rest_framework.routers import DefaultRouter

app_name = "reservations"

router = DefaultRouter()
# router.register("", views.ReservationsViewSet, basename="reservations")

urlpatterns = router.urls
