# AI-GENERATED START
import os
from pathlib import Path
from urllib.parse import urlparse, parse_qs
from threading import Thread
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright, expect

server = ThreadingHTTPServer(
    ("127.0.0.1", 8764),
    partial(
        SimpleHTTPRequestHandler,
        directory=Path(__file__).resolve().parents[2] / "frontend/dist",
    ),
)
Thread(target=server.serve_forever, daemon=True).start()
rows = [
    dict(
        complaint_id=i,
        status=s,
        reason=f"Причина {i}",
        created_at="2026-12-04T10:00:00Z",
        reviewed_at=None,
        evidence=dict(text="Контекст скарги", created_at=None),
        reporter=dict(nickname="Автор", email="author@example.test"),
        reported=dict(nickname="Ментор", email="mentor@example.test"),
    )
    for i, s in enumerate(["pending"] * 3 + ["approved"] * 2 + ["rejected"] * 2, 1)
]
for row in rows:
    row.update(
        history=[],
        relationship_started=row["created_at"],
        relationship_active=row["status"] != "approved",
        previous_complaints=0,
    )
    if row["status"] != "pending":
        row["reviewed_at"] = row["created_at"]
        row["history"].append(
            dict(
                id=1,
                action=row["status"],
                admin="Адмін",
                at=row["created_at"],
                comment=None,
            )
        )
rows[0]["reason"] = "Довгий текст 💬 " * 100
rows[1]["reporter"]["nickname"] = "ДовгеІмʼя" * 22
rows[2]["reason"] = ""
writes = []
fail_next = False


def api(route):
    global fail_next
    url = urlparse(route.request.url)
    path = url.path
    if path.endswith("/auth/me"):
        data = dict(
            user_id=9, role="admin", nickname="S", name="S", email="s@example.test"
        )
    elif path.endswith("/admin/complaints"):
        status = parse_qs(url.query)["status"][0]
        subset = [r for r in rows if r["status"] == status or status == "all"]
        data = dict(
            counts={
                k: sum(r["status"] == k for r in rows) if k != "all" else len(rows)
                for k in ["pending", "approved", "rejected", "all"]
            },
            total=len(subset),
            items=subset[: int(parse_qs(url.query)["limit"][0])],
        )
    elif "/admin/complaints/" in path:
        row = rows[int(path.split("/")[-1]) - 1]
        if route.request.method == "PATCH":
            if fail_next:
                fail_next = False
                route.fulfill(
                    status=503, json={"message": "Сервіс тимчасово недоступний"}
                )
                return
            choice = route.request.post_data_json["decision"]
            writes.append(choice)
            row["status"] = choice
            row["history"].append(
                dict(
                    id=len(row["history"]) + 1,
                    admin="Адмін",
                    at=row["created_at"],
                    action=choice,
                    comment=None,
                )
            )
        data = row
    elif path.endswith("/overview"):
        data = dict(
            registrations_last_30_days=3,
            active_mentors=1,
            active_relationships=1,
            pending_complaints=sum(r["status"] == "pending" for r in rows),
            current_date="2026-12-06",
        )
    elif path.endswith("/trigger-distribution"):
        data = dict(total=0, categories=[])
    else:
        data = {}
    route.fulfill(json=data)


with sync_playwright() as engine:
    browser = engine.chromium.launch(
        executable_path=os.environ.get("CHROMIUM"), args=["--no-sandbox"]
    )
    page = browser.new_page(
        viewport={"width": int(os.getenv("WIDTH", "360")), "height": 844}
    )
    page.set_default_timeout(6000)
    page.route("**/api/v1/**", api)
    page.add_init_script("sessionStorage.setItem('rehab.auth.token','fixture')")

    page.goto("http://127.0.0.1:8764")
    text = lambda label: page.get_by_text(label, exact=True)
    expect(text("Відкритих скарг: 3")).to_be_visible()
    for label, total in [
        ("Схвалені", 2),
        ("Відхилені", 2),
        ("Усі", 7),
        ("Відкриті", 3),
    ]:
        text(f"{label} · {total}").click()
        expect(page.get_by_role("link", name="Скарга №")).to_have_count(total)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    for label, cid in [
        ("Відкриті · 3", 3),
        ("Схвалені · 2", 5),
        ("Відхилені · 2", 7),
        ("Усі · 7", 7),
    ]:
        text(label).click()
        card = page.get_by_role("link", name=f"Скарга №{cid}.")
        card.scroll_into_view_if_needed()
        position = card.bounding_box()["y"]
        selected_url = page.url
        card.click()
        expect(text("Менторство")).to_be_visible()
        back = page.get_by_role("button", name="Назад", exact=True)
        expect(back).to_have_count(1)
        back.click()
        expect(card).to_be_visible()
        assert page.url == selected_url
        assert abs(card.bounding_box()["y"] - position) < 4
    text("Відкриті · 3").click()
    if os.getenv("REVIEW_SCREENSHOT"):
        page.screenshot(path=os.environ["REVIEW_SCREENSHOT"])
    for cid, action, title, confirm, count in [
        (1, "approved", "Схвалити скаргу", "Підтвердити схвалення", 2),
        (2, "rejected", "Відхилити скаргу", "Підтвердити відхилення", 1),
    ]:
        page.get_by_role("link", name=f"Скарга №{cid}.").click()
        expect(text("Що станеться")).to_be_visible()
        text(title).click()
        expect(text(confirm)).to_be_visible()
        for _ in range(6):
            page.keyboard.press("Tab")
            assert page.evaluate("!!document.activeElement.closest('[role=dialog]')")
        page.keyboard.press("Escape")
        expect(text(confirm)).to_have_count(0)
        text(title).click()
        text("Скасувати").click()
        assert action not in writes
        if cid == 1:
            text(title).click()
            page.mouse.click(2, 2)
            expect(text(confirm)).to_have_count(0)
            fail_next = True
            text(title).click()
            text(confirm).click()
            expect(text("Сервіс тимчасово недоступний")).to_be_visible()
            assert not writes
        text(title).click()
        text(confirm).click()
        expect(text(f"Відкритих скарг: {count}")).to_be_visible()
    text("Усі · 7").click()
    page.get_by_role("link", name="Скарга №1.").click()
    text("Повернути до розгляду").click()
    text("Підтвердити повернення").click()
    expect(text("Відкритих скарг: 2")).to_be_visible()
    assert "status=all" in page.url
    page.get_by_role("tab", name="Аналітика").click()
    expect(text("Активних менторів")).to_be_visible()
    expect(text("За останні 30 днів даних про тригери немає.")).to_be_visible()
    rows.clear()
    page.get_by_role("tab", name="Скарги").click()
    expect(text("Відкритих скарг немає — усе розглянуто 🎉")).to_be_visible()
    for label, empty in [
        ("Схвалені", "Схвалених скарг ще немає"),
        ("Відхилені", "Відхилених скарг ще немає"),
        ("Усі", "Скарг ще немає"),
    ]:
        text(f"{label} · 0").click()
        expect(text(empty)).to_be_visible()
    print("PASS mobile admin review", page.viewport_size)
# AI-GENERATED END
