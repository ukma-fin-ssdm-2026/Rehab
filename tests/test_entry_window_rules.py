"""Calendar entry deadlines are based on the selected Kyiv date."""

import datetime as dt

import pytest

from backend.app.core.clock import BUSINESS_TIMEZONE
from backend.app.repositories.entries import entry_window_open


@pytest.mark.parametrize("entry_date", [dt.date(2026, 3, 28), dt.date(2026, 10, 24)])
def test_entry_window_includes_exactly_48_elapsed_hours_across_dst(entry_date):
    start = dt.datetime.combine(
        entry_date, dt.time.min, tzinfo=BUSINESS_TIMEZONE
    ).astimezone(dt.timezone.utc)
    deadline = start + dt.timedelta(hours=48)

    assert entry_window_open(entry_date, deadline - dt.timedelta(seconds=1))
    assert entry_window_open(entry_date, deadline)
    assert not entry_window_open(entry_date, deadline + dt.timedelta(seconds=1))
