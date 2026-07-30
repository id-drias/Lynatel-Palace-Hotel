"""Routes for Restaurants, wellness & events."""

from rest_framework.routers import DefaultRouter

app_name = "services"

router = DefaultRouter()
# router.register("", views.ServicesViewSet, basename="services")

urlpatterns = router.urls
