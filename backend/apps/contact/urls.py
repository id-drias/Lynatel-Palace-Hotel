"""Routes for Contact messages."""

from rest_framework.routers import DefaultRouter

app_name = "contact"

router = DefaultRouter()
# router.register("", views.ContactViewSet, basename="contact")

urlpatterns = router.urls
