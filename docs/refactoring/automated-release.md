# Автоматизований реліз Rehab — Lab 08

Workflow використовує [Release Please](https://github.com/googleapis/release-please-action) і [Conventional Commits](https://www.conventionalcommits.org/). Налаштування перенесено з [PR №239](https://github.com/ukma-fin-ssdm-2026/Rehab/pull/239), який закрито без злиття, з урахуванням [правок PR №244](https://github.com/ukma-fin-ssdm-2026/Rehab/pull/244). Вихідна версія — `1.0.1`.

## Реалізація

- `.github/workflows/release-please.yml` — послідовні запуски після оновлення `main` та вручну з цієї самої гілки; права `contents: write`, `pull-requests: write`, `issues: write`. Токен — секрет `RELEASE_PLEASE_TOKEN` (fine-grained PAT з правами Contents і Pull requests на репозиторій), резервно — `GITHUB_TOKEN`.
- `release-please-config.json` — стратегія `simple`, підписи релізних змін за Conventional Commits, секція **Refactoring** для `refactor:`, формат тегів `vX.Y.Z`. Через `extra-files` номер версії синхронно оновлюється в усіх місцях: `pyproject.toml` (`[tool.rehab].version`), `frontend/package.json`, `frontend/package-lock.json` (`version` і `packages[""].version`) та `backend/app/main.py` (рядок із позначкою `x-release-please-version`).
- `.release-please-manifest.json` і `version.txt` — поточна випущена версія `1.1.0` (тег `v1.1.0`). Версія `1.0.1` і тег `v1.0.1` залишаються початковим релізом та точкою відліку `bootstrap-sha`.
- `CHANGELOG.md` — журнал релізних змін, який автоматично формує Release Please.
- `tests/test_release_config.py` — перевірка, що номер версії однаковий в усіх семи джерелах, що `extra-files` охоплює кожне з них, секції рефакторингу та точки відліку історії.
- `bootstrap-sha` — коміт `861c504` релізу `v1.0.1`: наступний автоматичний реліз враховує лише зміни після нього й не повторює записи `1.0.1` у `CHANGELOG.md`.

## Життєвий цикл релізу

1. Після інтеграції налаштувань у `main` Release Please аналізує коміти після bootstrap-коміту релізу `v1.0.1` і створює або оновлює релізний PR з номером версії та журналом змін.
2. Уповноважений учасник перевіряє версію, журнал змін і результати обов’язкових перевірок перед злиттям релізного PR.
3. Після злиття релізного PR наступний успішний прогін створює Git-тег і GitHub Release. У секцію «Бонуси» звіту Лаб 8 потрібно додати посилання на цей прогін і на сам реліз.

За звичайними правилами SemVer `fix:` підвищує patch-версію, `feat:` — minor, а несумісна зміна — major. Записи `refactor:` входять до секції **Refactoring**.

Для автоматичного запуску перевірок релізного PR використовується секрет `RELEASE_PLEASE_TOKEN` з правами запису Contents, Pull requests та Issues для цього репозиторію. Якщо запуск використовує `GITHUB_TOKEN`, створення PR залежить від налаштування **Allow GitHub Actions to create and approve pull requests**, а автоматичний запуск перевірок може потребувати дозволу або окремої дії супровідника. [Документація Release Please Action](https://github.com/googleapis/release-please-action#github-credentials)

Доказ для відео: показати релізний PR, його перевірки, журнал наступного успішного запуску з ознакою `Releases created: true` і сторінку нового GitHub Release.

## Оновлення стану — 08.12.2026

Історична точка відліку — `v1.0.1` — збережена. Після неї Release Please створив [релізний PR №320](https://github.com/ukma-fin-ssdm-2026/Rehab/pull/320) `chore(main): release 1.1.0`; його перевірки пройшли, PR злито 08.12.2026. [Успішний запуск Release Please №14](https://github.com/ukma-fin-ssdm-2026/Rehab/actions/runs/48047693359) опублікував [GitHub Release v1.1.0](https://github.com/ukma-fin-ssdm-2026/Rehab/releases/tag/v1.1.0). Поточні `.release-please-manifest.json`, `version.txt` і `CHANGELOG.md` відображають `1.1.0`. Наступний [запуск №19](https://github.com/ukma-fin-ssdm-2026/Rehab/actions/runs/48047838318) завершився успішно. [CI Pipeline на main після злиття релізу](https://github.com/ukma-fin-ssdm-2026/Rehab/actions/runs/48047693041) також успішний.
