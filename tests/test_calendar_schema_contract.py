"""Calendar requests use the shared day and reject server-owned fields."""

# AI-GENERATED START: calendar schema contract tests prepared with ChatGPT.

import datetime as dt

from pydantic import ValidationError
import pytest

from backend.app.core import clock
from backend.app.models import EntryCreate, EntryUpdate


@pytest.mark.parametrize(
    "field,value", [("user_id", 99), ("created_at", "2026-01-01"), ("record_id", 1)]
)
def test_create_rejects_server_owned_fields(field, value):
    with pytest.raises(ValidationError):
        EntryCreate.model_validate(
            {"date": clock.today_local(), "status": "relapse", field: value}
        )


def test_comment_has_real_length_limit():
    assert EntryCreate(
        date=clock.today_local(),
        status="relapse",
        trigger_category="other",
        comment="x" * 2000,
    )
    with pytest.raises(ValidationError):
        EntryCreate(
            date=clock.today_local(),
            status="relapse",
            trigger_category="other",
            comment="x" * 2001,
        )


def test_date_validation_uses_service_clock(monkeypatch):
    instant = dt.datetime(2026, 10, 29, 22, 30, tzinfo=dt.timezone.utc)
    monkeypatch.setattr(clock, "utc_now", lambda: instant)
    assert EntryCreate(date=dt.date(2026, 10, 30), status="relapse")
    with pytest.raises(ValidationError):
        EntryCreate(date=dt.date(2026, 10, 31), status="relapse")


# AI-GENERATED END


def test_create_rejects_sober_but_update_accepts_it():
    with pytest.raises(ValidationError):
        EntryCreate(date=clock.today_local(), status="sober")
    assert EntryUpdate(status="sober").status.value == "sober"
    with pytest.raises(ValidationError):
        EntryUpdate(status="sober", trigger_category="other")


@pytest.mark.parametrize("trigger", [None, "stress", "holiday", "social"])
def test_comment_requires_other_trigger(trigger):
    with pytest.raises(ValidationError):
        EntryCreate(
            date=clock.today_local(),
            status="relapse",
            trigger_category=trigger,
            comment="Причина",
        )
    assert (
        EntryCreate(
            date=clock.today_local(), status="relapse", trigger_category=trigger
        ).comment
        is None
    )
