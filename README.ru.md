# opencode-teamo-monitor

[English](README.md) | **Русский**

Плагины OpenCode V2 для мониторинга цен [TeamoRouter](https://teamorouter.com/#pricing) и отображения моделей с лучшим соотношением **цена / качество** через **Pareto frontier** в OpenCode Desktop.

## Возможности

- **Фоновый мониторинг**: раз в час забирает прайс с `teamorouter.com/models`, хранит историю снапшотов, фиксирует изменения цен (>5%), новых и исчезнувших моделей.
- **Тарифы по длине контекста**: у части моделей цены входа/выхода свыше порога контекста умножаются (например, GPT 6.3 Astra: базовые $1.28/$6.4 за 1M, свыше 272K токенов – ×2 / ×1.5). Плагин читает тарифы из структурного JSON, встроенного в страницу (fallback – HTML-таблица), фиксирует изменения тарифов отдельными событиями и умеет пересчитывать цены под любую длину контекста.
- **Инструменты агента** (namespace `teamo`): `best_value`, `prices`, `tiered`, `changes`, `status`.
- **GUI-панель Pareto frontier** в Desktop: ось X – цена $/1M (лог. шкала), ось Y – качество (0–100), голубая линия – недоминируемые модели. При наведении на любую точку – полное название и метрики, по клику – карточка деталей с тарифами по контексту.
- **Кнопки**: «Обновить модели» (синхронизация списка с сайтом + добавление новых моделей в карту качества) и «Обновить» (обновление цен).
- **RPC-мост** между server- и GUI-частью (`snapshot` / `refresh` / `updateModels` / `tieredPricing`).

## Структура

```
teamo-monitor/    – server-часть: мониторинг, инструменты, RPC, карта качества
  index.ts
  rpc.ts
  quality.json
  package.json
teamo-pareto/     – GUI-часть: панель Pareto frontier (Solid + SVG)
  gui-experimental.tsx   – исходник
  gui-experimental.cjs   – собранный бандл (готов к использованию)
  rpc.ts
  vite.config.ts
  package.json
```

## Установка

1. Склонировать в глобальную папку плагинов OpenCode:

```sh
git clone <this-repo> ~/.config/opencode/plugins/opencode-teamo-monitor
```

2. Добавить в `~/.config/opencode/opencode.jsonc`:

```jsonc
{
  "plugins": [
    {
      "package": "./plugins/opencode-teamo-monitor/teamo-monitor",
      "options": {
        "intervalMinutes": 60,
        "changeThresholdPct": 5,
        "defaultLimit": 10,
        "excludeFree": true,
        "maxSnapshots": 200,
        "fetchTimeoutMs": 15000,
        "notify": "file"
      }
    },
    "./plugins/opencode-teamo-monitor/teamo-pareto"
  ]
}
```

3. Перезапустить OpenCode Desktop (GUI подхватывается при старте приложения).

**Важно**: GUI вынесен в отдельный плагин (`teamo-pareto`) с единственным `exports["./gui-experimental"]`. Это необходимо – в гибридном плагине (server + GUI) OpenCode не находит GUI-часть.

## Метрика «цена/качество»

- Цены берутся из структурного JSON, встроенного в страницу `teamorouter.com/models` (fallback – серверная HTML-таблица).
- Качество (0–100) – из редактируемой карты `teamo-monitor/quality.json` (seed; основан на arena.ai/leaderboard/agent и категориях моделей). Неизвестные модели получают `fallback`-оценку. Правки файла подхватываются без перезапуска (кэш по mtime).
- `value = quality / (input + outputWeight * output)` в USD за 1M токенов. Free-модели (цена ~0) по умолчанию исключаются из топа.
- Точка на Pareto frontier – модель, которую не доминирует никакая другая (нет модели с качеством ≥ и ценой ≤ одновременно).

## Тарифы по длине контекста

Часть моделей TeamoRouter использует ступенчатые тарифы: базовые цены действуют до порога токенов, свыше него вход и выход умножаются.

- Список моделей с такими тарифами: инструмент `teamo.tiered`, опционально с пересчётом под вашу длину контекста (`contextTokens`).
- `teamo.best_value` и `teamo.prices` показывают колонку «Тарифы по контексту»; `best_value` умеет пересчитывать топ под заданный контекст.
- Фоновый мониторинг фиксирует изменения тарифов (появление, исчезновение, смена порога/множителей) как отдельные события в `teamo.changes` и `report.md`.
- В GUI: фиолетовые точки с меткой `×N`, чекбокс «Только с тарифами по контексту» и список тарифов под графиком.

> arena.ai/lmarena.ai закрыты Cloudflare (403), поэтому оценки качества хранятся локально в `quality.json` и редактируются вручную.

## Сборка GUI после изменений

```sh
cd teamo-pareto
npm install
npx vite build   # пересобирает gui-experimental.cjs
```

## Лицензия

MIT
