"""Routes for News & events."""

from rest_framework.routers import DefaultRouter

app_name = "blog"

router = DefaultRouter()
# router.register("", views.BlogViewSet, basename="blog")

urlpatterns = router.urls
