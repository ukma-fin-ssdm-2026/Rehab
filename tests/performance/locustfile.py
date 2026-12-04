# AI-GENERATED START: сценарій PERF-001 підготовлено ШІ за вимогами Марії Колесник.
import argparse
import json
import logging
import os
import secrets
from collections import deque
from pathlib import Path
from urllib.parse import urlsplit

from locust import HttpUser, between, events, task

MAX_P95_MS = 500
TIMEOUT_S = 10
ENTRIES = "/api/v1/calendar/entries"
CALENDAR = "PATCH /api/v1/calendar/entries/:id"
STATISTICS = "/api/v1/statistics"
ACCOUNTS = deque()


def local_target(host):
    """Не дозволяє навантаження на публічний URL."""
    url = urlsplit(host or "")
    if (
        url.scheme != "http"
        or url.hostname != "127.0.0.1"
        or url.port is None
        or url.username is not None
        or url.path not in ("", "/")
        or url.query
        or url.fragment
    ):
        raise ValueError("PERF-001: потрібен локальний API http://127.0.0.1:<port>")
    return f"http://127.0.0.1:{url.port}"


def prepare_accounts(host, count, output):
    """Реєструє тестові акаунти, отримує JWT і створює записи до вимірювання."""
    import requests

    host = local_target(host)

    def call(session, method, path, expected, **kwargs):
        response = session.request(
            method, host + path, timeout=TIMEOUT_S, allow_redirects=False, **kwargs
        )
        if response.status_code != expected:
            raise RuntimeError(
                f"Підготовка: {method} {path}: HTTP {response.status_code}"
            )
        return response.json()

    accounts = []
    run_id = secrets.token_hex(6)
    with requests.Session() as session:
        session.trust_env = False
        for index in range(count):
            name = f"perf-{run_id}-{index}"
            credentials = {
                "email": f"{name}@example.test",
                "password": secrets.token_urlsafe(24),
            }
            user = call(
                session,
                "POST",
                "/api/v1/auth/register",
                201,
                json={"name": name, "nickname": name, **credentials},
            )
            login = call(session, "POST", "/api/v1/auth/login", 200, json=credentials)
            token = login["access_token"]
            entry = call(
                session,
                "POST",
                ENTRIES,
                201,
                headers={"Authorization": f"Bearer {token}"},
                json={"date": user["tracking_start_date"], "status": "sober"},
            )
            accounts.append({"token": token, "record_id": entry["record_id"]})

    # JWT зберігаються лише в тимчасовому локальному файлі, не в репозиторії.
    with open(output, "x", encoding="utf-8", opener=_private_file) as handle:
        json.dump({"host": host, "accounts": accounts}, handle)


def _private_file(path, flags):
    return os.open(path, flags, 0o600)


@events.init.add_listener
def load_accounts(environment, **kwargs):
    options = environment.parsed_options
    if not options.headless or options.master or options.worker:
        raise SystemExit("PERF-001: використовуйте один локальний процес --headless.")
    fixture_path = os.environ.get("REHAB_PERF_ACCOUNTS")
    if not fixture_path:
        raise SystemExit("PERF-001: спочатку підготуйте REHAB_PERF_ACCOUNTS.")
    try:
        host = local_target(environment.host)
        fixture = json.loads(Path(fixture_path).read_text(encoding="utf-8"))
        fixture_host = local_target(fixture["host"])
        accounts = fixture["accounts"]
        record_ids = {row["record_id"] for row in accounts}
    except (OSError, ValueError, KeyError, TypeError) as exc:
        raise SystemExit(f"PERF-001: недійсна конфігурація: {exc}") from exc
    if fixture_host != host or len(accounts) < (options.num_users or 1):
        raise SystemExit(
            "PERF-001: файл має відповідати адресі та кількості користувачів."
        )
    if len(record_ids) != len(accounts):
        raise SystemExit("PERF-001: кожному користувачу потрібен окремий запис.")
    ACCOUNTS.clear()
    ACCOUNTS.extend(accounts)


class RehabUser(HttpUser):
    wait_time = between(1, 2)

    def on_start(self):
        self.account = ACCOUNTS.popleft()
        self.client.trust_env = False
        self.client.headers["Authorization"] = f"Bearer {self.account['token']}"
        self.status = "sober"

    @task
    def update_calendar(self):
        status = "relapse" if self.status == "sober" else "sober"
        with self.client.patch(
            f"{ENTRIES}/{self.account['record_id']}",
            json={"status": status},
            name=CALENDAR,
            catch_response=True,
            timeout=TIMEOUT_S,
            allow_redirects=False,
        ) as response:
            actual = None
            if response.status_code == 200:
                try:
                    actual = response.json().get("status")
                except (ValueError, AttributeError):
                    pass
            if actual == status:
                self.status = status
            else:
                response.failure(
                    f"Календар: очікуваний статус не збережено (HTTP {response.status_code})"
                )

    @task
    def load_statistics(self):
        with self.client.get(
            STATISTICS,
            name=f"GET {STATISTICS}",
            catch_response=True,
            timeout=TIMEOUT_S,
            allow_redirects=False,
        ) as response:
            if response.status_code != 200:
                response.failure(f"Статистика: HTTP {response.status_code}")


@events.quitting.add_listener
def check_performance(environment, **kwargs):
    for name, method in ((CALENDAR, "PATCH"), (f"GET {STATISTICS}", "GET")):
        stats = environment.stats.get(name, method)
        p95 = stats.get_response_time_percentile(0.95)
        logging.info(
            "PERF-001 %s: p95=%s мс, поріг=%s мс, запитів=%s, помилок=%s",
            name,
            p95,
            MAX_P95_MS,
            stats.num_requests,
            stats.num_failures,
        )
        if not stats.num_requests or stats.num_failures or p95 > MAX_P95_MS:
            environment.process_exit_code = 1


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=prepare_accounts.__doc__)
    parser.add_argument("--host", required=True)
    parser.add_argument("--users", type=int, default=100)
    parser.add_argument("--accounts-file", type=Path, required=True)
    args = parser.parse_args()
    if args.users < 1 or args.accounts_file.exists():
        parser.error("Потрібна додатна кількість акаунтів і новий тимчасовий файл.")
    prepare_accounts(args.host, args.users, args.accounts_file)
# AI-GENERATED END
