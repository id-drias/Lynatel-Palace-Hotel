"""Room catalogue: room types, their translations, specs and images."""

from django.db import models
from django.utils.translation import gettext_lazy as _

from apps.common.models import PublishableModel, TimeStampedModel, TranslationModel


class Room(PublishableModel, TimeStampedModel):
    """A bookable room *type* (Standard, Junior, Executive, Royal suite)."""

    slug = models.SlugField(_("slug"), max_length=80, unique=True)
    surface_m2 = models.PositiveSmallIntegerField(_("surface (m2)"), null=True, blank=True)
    max_adults = models.PositiveSmallIntegerField(_("max adults"), default=2)
    max_children = models.PositiveSmallIntegerField(_("max children"), default=0)
    base_price = models.DecimalField(
        _("nightly rate"),
        max_digits=10,
        decimal_places=2,
        null=True,
        blank=True,
        help_text=_("In DZD. Leave empty to display 'on request'."),
    )
    total_units = models.PositiveSmallIntegerField(
        _("units in stock"), default=0, help_text=_("Used by the availability check.")
    )
    video_url = models.URLField(_("video"), blank=True)

    class Meta(PublishableModel.Meta):
        verbose_name = _("room")
        verbose_name_plural = _("rooms")

    def __str__(self) -> str:
        return self.slug


class RoomTranslation(TranslationModel):
    room = models.ForeignKey(Room, related_name="translations", on_delete=models.CASCADE)
    name = models.CharField(_("name"), max_length=150)
    description = models.TextField(_("description"), blank=True)

    class Meta:
        unique_together = ("room", "language")


class RoomSpecification(TranslationModel):
    """One amenity line (Wifi, minibar, 22 m2 ...) in a single language."""

    room = models.ForeignKey(Room, related_name="specifications", on_delete=models.CASCADE)
    label = models.CharField(_("label"), max_length=120)
    icon = models.CharField(_("icon key"), max_length=40, blank=True)
    position = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("position", "id")


class RoomImage(models.Model):
    room = models.ForeignKey(Room, related_name="images", on_delete=models.CASCADE)
    image = models.ImageField(_("image"), upload_to="rooms/")
    alt_text = models.CharField(_("alt text"), max_length=200, blank=True)
    is_cover = models.BooleanField(_("cover image"), default=False)
    position = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("position", "id")
