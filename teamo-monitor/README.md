# teamo-monitor

Плагин OpenCode V2: мониторинг цен моделей **TeamoRouter** (teamorouter.com) и
расчёт самых выгодных моделей по соотношению **цена / качество**.

## Возможности

- **Фоновый мониторинг** — каждые `intervalMinutes` (по умолчанию 60 мин) забирает
  актуальный прайс с `https://teamorouter.com/models`, сохраняет снапшот в историю
  (до `maxSnapshots`) и фиксирует значимые изменения цен (`changeThresholdPct`).
- **Инструменты** (namespace `teamo`) — доступны агенту в любом проекте:
  - `teamo.best_value` — топ-N моделей по `value = quality / (input + output) $ за 1M токенов`.
  - `teamo.prices` — полный прайс-лист с фильтром по провайдеру/подстроке и сортировкой.
  - `teamo.changes` — последние зафиксированные изменения цен.
  - `teamo.status` — состояние мониторинга (последняя проверка, число снапшотов).
- **Отчёт** — при значимых изменениях пишется `report.md` рядом с плагином.

## Как работает «цена/качество»

- Цены берутся **вживую** из HTML таблицы teamorouter.com (server-rendered, без JS).
- «Качество» (0–100) берётся из локальной карты `quality.json` (seed-значения на
  базе arena.ai/leaderboard/agent и категорий моделей). Модели, которых нет в карте,
  получают `fallback`-оценку.
- `value = quality / blended`, где `blended = input + output` в USD за 1M токенов.
- Free-модели (цена ~0) по умолчанию исключаются из топа (см. `excludeFree`,
  `includeFree` у инструмента).

> ⚠️ **Качество**: arena.ai и lmarena.ai закрыты Cloudflare (403) и не отдают данные
> скриптам, поэтому оценки живут в `quality.json`. Отредактируйте файл под свой опыт
> или данные рейтинга — плагин подхватит изменения при перезапуске.

## Настройка

Плагин зарегистрирован в глобальном `~/.config/opencode/opencode.jsonc`:

```jsonc
{
  "plugins": [
    "./plugins/voice-code-buttons",
    {
      "package": "./plugins/teamo-monitor",
      "options": {
        "intervalMinutes": 60,
        "changeThresholdPct": 5,
        "defaultLimit": 10,
        "excludeFree": true,
        "notify": "file"
      }
    }
  ]
}
```

Опции:

| Опция | По умолчанию | Назначение |
| --- | --- | --- |
| `fetchUrl` | `https://teamorouter.com/models` | Источник прайса |
| `intervalMinutes` | `60` | Интервал фоновой проверки |
| `changeThresholdPct` | `5` | Порог % для фиксации изменения цены |
| `defaultLimit` | `10` | Размер топа по умолчанию |
| `includeNonTokens` | `false` | Включать image/task-модели в топ |
| `minQuality` | `0` | Минимальная оценка качества в топе |
| `excludeFree` | `true` | Исключать Free-модели из топа |
| `maxSnapshots` | `200` | Глубина истории |
| `notify` | `log` | `log` (консоль сервера), `file` (report.md) или `off` |

## GUI-панель Pareto frontier (OpenCode Desktop)

Плагин добавляет боковую панель **Pareto frontier** в Desktop:

- **Ось X** — цена $ за 1M токенов (вход + выход, лог. шкала).
- **Ось Y** — качество (0–100) из `quality.json`.
- **Голубая ломаная** — Pareto frontier: модели, которые не доминируются другими
  (нет модели с качеством ≥ и ценой ≤ одновременно). Это и есть «самое выгодное».
- **Клик по точке** — карточка с ценами, качеством, скидкой и контекстом.
- **Кнопка «Обновить»** — принудительно тянет свежие цены с teamorouter.com.
- **Чекбокс Free-моделей** — скрываются по умолчанию, чтобы не забивать шкалу.

Открыть: меню панели (`+`) → **Pareto frontier**, или через панель в мобильном меню.

Панель общается с server-частью через RPC (`rpc.ts`: `snapshot` / `refresh` / `updateModels`), поэтому
данные всегда синхронны с фоновым мониторингом. GUI-бандл лежит в корне плагина в
`gui-experimental.cjs` (собирается командой `npx vite build`). Он должен быть именно
в корне — OpenCode ищет GUI по этому имени, когда у пакета нет секции `exports`.

## Использование

Просто спросите агента, например:

- «Покажи топ-5 моделей по цене/качеству» → `teamo.best_value`
- «Какие модели Claude самые дешёвые?» → `teamo.prices({ provider: "Anthropic" })`
- «Что изменилось в ценах TeamoRouter?» → `teamo.changes`

## Файлы

```
plugins/teamo-monitor/
├── package.json            — пакет плагина (server + rpc + gui exports)
├── index.ts                — server-часть: инструменты, мониторинг, RPC
├── rpc.ts                  — контракт RPC для GUI
├── gui-experimental.tsx    — GUI-часть: панель Pareto frontier (Solid + SVG)
├── vite.config.ts          — сборка GUI-бандла
├── gui-experimental.cjs    — собранный GUI-бандл ☜ скопирован в ../teamo-pareto/
├── quality.json            — карта качества моделей (редактируемая)
└── report.md               — отчёт (создаётся при изменениях цен)

Отдельный GUI-плагин (загружается Desktop):
plugins/teamo-pareto/
├── package.json            — только ./gui-experimental (как voice-code-buttons)
├── gui-experimental.cjs    — копия бандла (обновлять после сборки)
└── rpc.ts                  — контракт RPC
```
