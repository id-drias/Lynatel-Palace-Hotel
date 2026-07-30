"""Routes for Guest reviews."""

from rest_framework.routers import DefaultRouter

app_name = "reviews"

router = DefaultRouter()
# router.register("", views.ReviewsViewSet, basename="reviews")

urlpatterns = router.urls
