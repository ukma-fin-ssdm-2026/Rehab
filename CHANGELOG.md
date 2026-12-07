# Changelog

Формат — [Keep a Changelog](https://keepachangelog.com/uk/1.1.0/), версії — [SemVer](https://semver.org/lang/uk/).

## [1.1.0](https://github.com/ukma-fin-ssdm-2026/Rehab/compare/v1.0.1...v1.1.0) (2026-12-07)


### Features

* improve analytics and notification navigation ([0090e5d](https://github.com/ukma-fin-ssdm-2026/Rehab/commit/0090e5d09d347265a4b4ad2e392e0561c580a554))
* **lab10:** add manual sequential flakiness experiment ([931cceb](https://github.com/ukma-fin-ssdm-2026/Rehab/commit/931cceb3ea33379a2cd61ee2b4e497b75bdbad15))
* **lab10:** split fast PR tests from PostgreSQL main checks ([50115c3](https://github.com/ukma-fin-ssdm-2026/Rehab/commit/50115c381dfe97e5ea974018fe024ab342a43c04))
* **бонус 2:** перевірити БД та Gmail API ([d3f9811](https://github.com/ukma-fin-ssdm-2026/Rehab/commit/d3f98114571c295922cb598dc3472807bf17e152))


### Bug Fixes

* bound database operations and offload avatar storage (R4/R5) ([#256](https://github.com/ukma-fin-ssdm-2026/Rehab/issues/256)) ([48d764d](https://github.com/ukma-fin-ssdm-2026/Rehab/commit/48d764d731340baad0c2ad22a26a84ffac80b9f5))
* enforce 48-hour calendar entry window ([1b528d0](https://github.com/ukma-fin-ssdm-2026/Rehab/commit/1b528d011ff77095ef2de1f15f92bf68fcf392d0))
* enforce 48-hour calendar entry window ([34e1a2a](https://github.com/ukma-fin-ssdm-2026/Rehab/commit/34e1a2ad05c24014b70d23ba6b254190fd389346))
* keep 48-hour change aligned with main ([f556b59](https://github.com/ukma-fin-ssdm-2026/Rehab/commit/f556b59a6395d3986fb5d967cf1ae4fec1c68a5c))
* **lab08:** restore truncated Kolesnyk Loom video URL ([b56bed0](https://github.com/ukma-fin-ssdm-2026/Rehab/commit/b56bed063e7796bdb60d7688d07ece6bd0d3e09e))
* **lab09:** complete stage 3 API reliability risks R1 and R2 ([a629145](https://github.com/ukma-fin-ssdm-2026/Rehab/commit/a62914568966021c514e6d50639e7ab3b910932a))
* **lab09:** validate calendar response contract (R3) ([59d90af](https://github.com/ukma-fin-ssdm-2026/Rehab/commit/59d90af61a75842d027008fd2150208c06da7406))
* **lab09:** validate calendar response contract (R3) ([b0b5505](https://github.com/ukma-fin-ssdm-2026/Rehab/commit/b0b55059535966442d85ab358053f201a40c8359))
* **lab10:** validate script dates and restrict output path ([eed0b17](https://github.com/ukma-fin-ssdm-2026/Rehab/commit/eed0b17493e2ec128f14bd69d2532d5c407c913a))
* **lab10:** verify locked CI wheels with SHA256 hashes ([e133283](https://github.com/ukma-fin-ssdm-2026/Rehab/commit/e133283b48a717c937e2e5130c3a1ca7ad931dab))
* **messages:** validate notifications response contract ([9c10bc4](https://github.com/ukma-fin-ssdm-2026/Rehab/commit/9c10bc452af46d6c313553087509a111320ec691))
* **messages:** перевірка структури відповіді повідомлень ([740e79a](https://github.com/ukma-fin-ssdm-2026/Rehab/commit/740e79adb13d0ad5afa4c3e370d5a8295408779e))
* **R6:** обмежити час і розмір поштового пакета ([d816ebe](https://github.com/ukma-fin-ssdm-2026/Rehab/commit/d816ebea9e9610e4efc287bfc86d2bf4ed0496e7))

## [Unreleased]

### Refactoring

- У `backend/app/stubs.py` винесено створення початкових записів із `reset()` до `_initial_entries()` (Extract Method, [PR №238](https://github.com/ukma-fin-ssdm-2026/Rehab/pull/238)).
- У `frontend/src/config/api.ts` завершальні косі риски прибираються одним лінійним проходом (Substitute Algorithm, [PR №250](https://github.com/ukma-fin-ssdm-2026/Rehab/pull/250)).

## [1.0.1] - 2026-11-04

### Refactoring
- Усунуто дублювання форматування днів через повторне використання `_day_word()` (Reuse Method).
- Узгоджено рефакторинг цілей з актуальними етапами 7, 30, 90, 180, 365 днів (`FIXED_GOAL_DAYS`).
- `progress.py` використовує публічну `format_days()` замість приватної `_day_word()`; додано 11 граничних тестів (Reuse Method).
- У `formatting.py` магічні числа 11, 14, 2, 4, 1 замінено іменованими константами, умову «11–14» винесено в `_is_teen()` (Replace Magic Number with Constant, Decompose Conditional). Перед цим додано 22 характеризаційні тести `format_days`.

### Security
- Обмежено встановлення Python-залежностей у GitHub Actions бінарними дистрибутивами.

[1.0.1]: https://github.com/ukma-fin-ssdm-2026/Rehab/releases/tag/v1.0.1
