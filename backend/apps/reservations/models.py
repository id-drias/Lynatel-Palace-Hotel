"""Reservation requests (the booking funnel the old site never shipped)."""

from django.core.validators import MinValueValidator
from django.db import models
from django.utils.translation import gettext_lazy as _

from apps.common.models import TimeStampedModel
from apps.rooms.models import Room


class Reservation(TimeStampedModel):
    class Status(models.TextChoices):
        PENDING = "pending", _("Pending")
        CONFIRMED = "confirmed", _("Confirmed")
        CANCELLED = "cancelled", _("Cancelled")

    class Board(models.TextChoices):
        ROOM_ONLY = "room_only", _("Room only")
        BB = "bb", _("Bed and breakfast")
        HB = "hb", _("Half board")
        FB = "fb", _("Full board")

    reference = models.CharField(max_length=12, unique=True, editable=False)
    first_name = models.CharField(_("first name"), max_length=80)
    last_name = models.CharField(_("last name"), max_length=80)
    email = models.EmailField(_("email"))
    phone_number = models.CharField(_("phone"), max_length=32)

    check_in = models.DateField(_("check-in"))
    check_out = models.DateField(_("check-out"))
    adults = models.PositiveSmallIntegerField(_("adults"), default=1, validators=[MinValueValidator(1)])
    children = models.PositiveSmallIntegerField(_("children"), default=0)
    board = models.CharField(max_length=20, choices=Board.choices, default=Board.BB)
    message = models.TextField(_("special request"), blank=True)

    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING, db_index=True)
    language = models.CharField(_("locale of the request"), max_length=5, default="fr")

    class Meta:
        ordering = ("-created_at",)
        verbose_name = _("reservation request")
        verbose_name_plural = _("reservation requests")
        constraints = [
            models.CheckConstraint(
                condition=models.Q(check_out__gt=models.F("check_in")),
                name="reservation_check_out_after_check_in",
            )
        ]

    def __str__(self) -> str:
        return self.reference

    @property
    def nights(self) -> int:
        return (self.check_out - self.check_in).days


class ReservationRoom(models.Model):
    """A room type and quantity inside one request."""

    reservation = models.ForeignKey(Reservation, related_name="rooms", on_delete=models.CASCADE)
    room = models.ForeignKey(Room, related_name="reservation_rooms", on_delete=models.PROTECT)
    quantity = models.PositiveSmallIntegerField(default=1)
    unit_price = models.DecimalField(
        max_digits=10, decimal_places=2, null=True, blank=True,
        help_text=_("Rate captured at request time, in DZD."),
    )

    class Meta:
        unique_together = ("reservation", "room")
