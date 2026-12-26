# opencode-teamo-monitor

> [!WARNING]
> **Deprecated:** this repository is superseded by [opencode-model-hub](https://github.com/bddah/opencode-model-hub), which combines TeamoRouter monitoring, the Pareto frontier panel, provider and model toggles and model analysis in one plugin. This repository is kept for history and is no longer maintained.

**English** | [Русский](README.ru.md)

OpenCode V2 plugins for monitoring [TeamoRouter](https://teamorouter.com/#pricing) pricing and showing the best **price / quality** models via a **Pareto frontier** panel in OpenCode Desktop.

## Features

- **Background monitoring**: fetches the price list from `teamorouter.com/models` every 20 minutes, keeps a snapshot history and records price changes (>5%), new and removed models.
- **Discount tracking**: every poll also compares the discount of each model with the previous snapshot and records every change as an event (`discount` field in `teamo.changes`, `report.md`, `teamo.status`): percentage change (e.g. `89% → 80% (-9 п.п.)`), discount appeared or disappeared. The `teamo.discounts` tool lists current discounts sorted by size with the value at the start of the window and the best discount over the last N hours (default 24) plus recent discount changes.
- **Context-tiered pricing**: the site marks models whose input/output prices are multiplied above a context-length threshold (e.g. GPT 6.3 Astra: base $1.28/$6.4 per 1M, above 272K tokens ×2 / ×1.5). The plugin parses tier data from the structured JSON embedded in the page (HTML table as fallback), records tier changes as separate events and can recompute prices for any context length.
- **Agent tools** (`teamo` namespace): `best_value`, `prices`, `tiered`, `discounts`, `changes`, `status`.
- **Pareto frontier GUI panel** in Desktop: X axis – price $/1M (log scale), Y axis – quality (0–100), the cyan line marks non-dominated models. Hovering any point shows the full model name and metrics; clicking opens a detail card (switches on every click, has a close button and a benchmark link next to the quality score). EN/RU language toggle is stored in the plugin Store.
- **Filters**: "Text-only (LLM)" (on by default; image/video-generation and structured-output models such as Nano Banana or Jev stay on the chart but become inactive – greyed out, without hover or click), "Long-context surcharge" (tiered models only), free models, provider and search. Per-image / per-task models that have no per-1M-token price are listed in a separate "Inactive models" section.
- **Chart navigation**: mouse wheel over the plot zooms, drag pans, the reset button returns to the full view; +/− buttons in the chart bar zoom around the center. The chart itself has no background card – only the plot area is tinted.
- **Panel actions** (separated by meaning and place): in the data block under the header, next to the snapshot line – "Refresh prices" (prices only) and "Sync models" (re-reads the model list from the site and adds new models to the quality map); in the panel footer, next to the version badge (`v1.2.0`) – "Check plugin updates" (compares the installed version with the GitHub repository).
- **RPC bridge** between the server and GUI parts (`snapshot` / `refresh` / `updateModels` / `tieredPricing` / `checkUpdate`).

## Structure

```
teamo-monitor/    – server part: monitoring, tools, RPC, quality map
  index.ts
  rpc.ts
  quality.json
  package.json
teamo-pareto/     – GUI part: Pareto frontier panel (Psychoscript, contract 1.22)
  gui/
    plugin.toml          – manifest (id, contract, entry, capabilities, stores)
    init.ts              – window half: panel, command, menu item, header slot, canvas chart
  rpc.ts
  package.json
```

## Installation

1. Clone into the global OpenCode plugins folder:

```sh
git clone <this-repo> ~/.config/opencode/plugins/opencode-teamo-monitor
```

2. Add to `~/.config/opencode/opencode.jsonc`:

```jsonc
{
  "plugins": [
    {
      "package": "./plugins/opencode-teamo-monitor/teamo-monitor",
      "options": {
        "intervalMinutes": 20,
        "changeThresholdPct": 5,
        "defaultLimit": 10,
        "excludeFree": true,
        "maxSnapshots": 200,
        "maxChanges": 200,
        "fetchTimeoutMs": 15000,
        "notify": "file"
      }
    },
    "./plugins/opencode-teamo-monitor/teamo-pareto"
  ]
}
```

3. Restart OpenCode Desktop and enable the plugin in Settings → Extensions → Plugins (the GUI part is a Psychoscript plugin and asks for the `server-rpc` capability on first run).

**Important**: the GUI lives in a separate plugin (`teamo-pareto`) whose `exports["./gui-experimental"]` points to `./gui/plugin.toml`. OpenCode Desktop no longer loads legacy Electron `.cjs` GUI bundles built with `@opencode/plugin/gui`.

## Price/quality metric

- Prices come from the structured JSON embedded in the `teamorouter.com/models` page (fallback: the server-rendered HTML table).
- Quality (0–100) comes from the editable `teamo-monitor/quality.json` map (seed values based on arena.ai/leaderboard/agent and model categories). Unknown models get the `fallback` score. Edits are picked up without a restart (mtime-based cache). The `source` object in `quality.json` (`name` + `url`) defines the benchmark link shown next to the quality score in the detail card; change it if you maintain scores from another benchmark.
- `value = quality / (input + outputWeight * output)` in USD per 1M tokens. Free models (price ≈ 0) are excluded from the top list by default.
- A point on the Pareto frontier is a model that is not dominated by any other (no model has both quality ≥ and price ≤).

## Context-tiered pricing

Some TeamoRouter models use stepped pricing: base prices apply below a token threshold, above it the input and output prices are multiplied.

- List of tiered models: the `teamo.tiered` tool, optionally recomputed for your context length (`contextTokens`).
- `teamo.best_value` and `teamo.prices` include a "Context tiers" column; `best_value` can recompute the whole top list for a given context.
- Background monitoring records tier changes (added / removed / threshold or multipliers changed) as separate events in `teamo.changes` and `report.md`.
- In the GUI: purple-ringed points for tiered models, a "Long-context surcharge" checkbox and a tier list under the chart.

> arena.ai / lmarena.ai are behind Cloudflare (403), so quality scores are stored locally in `quality.json` and maintained manually.

## Discounts

TeamoRouter prices many models below list price; the page exposes the current `discount_rate` (the fraction of list price paid), and the plugin converts it to a discount percentage: `Math.round((1 - discount_rate) * 100)`. A zero or negative value (surcharge) is treated as "no discount".

- Background monitoring compares discounts on every poll (every 20 minutes by default) and records every change as a separate event – any change counts, there is no 5% threshold for discounts: `Model: скидка 89% → 80% (-9 п.п.)`, `Model: появилась скидка 89%`, `Model: скидка исчезла (была 80%)`.
- `teamo.discounts` – current discounts sorted by size (filters: `query`, `provider`, `minDiscount`, `limit`), the discount at the start of the history window and the best discount over the last `sinceHours` hours (default 24), plus recent discount changes.
- `teamo.changes` accepts `type: "discount" | "price" | "all"` to show only discount events (or only price/tier/model events).
- `teamo.status` shows how many models have a discount and the last discount change; `report.md` gets a "Скидки" section.
- The GUI shows the discount in the hover tooltip and in the model detail card.
- With `maxSnapshots: 200` and a 20-minute interval the history covers about 2.8 days; raise `maxSnapshots` if you need a longer window for the "since hours" comparison. At 20-minute polls one snapshot takes about 30 KB.

## Version and update check

The plugin has a single product version, kept in sync in three places: `teamo-monitor/package.json`, `teamo-pareto/package.json` and `teamo-pareto/gui/plugin.toml`. Bump all three in one commit for a release.

- The server part reads its version from `teamo-monitor/package.json` (fallback constant in `index.ts`) and returns it as `version` in the `snapshot`, `refresh`, `tieredPricing` and `checkUpdate` RPC responses; `teamo.status` prints it too.
- The GUI shows the version in the panel footer (`v1.2.0`) next to the "Check plugin updates" button; the data actions "Refresh prices" and "Sync models" sit under the header next to the snapshot line.
- Pressing it calls the `checkUpdate` RPC: the server fetches `teamo-monitor/package.json` from `main` on GitHub (`raw.githubusercontent.com`, the `updateUrl` option) with the `fetchTimeoutMs` timeout, compares the versions numerically (`1.10.0 > 1.2.0`) and answers `{ current, latest, updateAvailable, url, checkedAt, error }`. Network, HTTP or parse errors come back in `error` and are shown in the panel instead of being thrown.
- The result banner either confirms that the installed version is up to date or announces the new version with a link to the repository. Installing the update is manual: `git pull` in the plugin checkout (or extract a fresh `opencode-teamo-monitor.zip`), then restart OpenCode Desktop.

## Developing the GUI

The GUI part is a Psychoscript plugin (`teamo-pareto/gui/plugin.toml` + `init.ts`). Desktop strips types, lowers JSX and loads the folder directly — there is no build step. Edit `gui/init.ts` and reload the plugin in Settings → Extensions → Plugins (or run Desktop with `--plugin-hot`). TypeScript declarations come from the `@opencode/plugin` package; add a `tsconfig.json` inside `gui/` extending `@opencode/plugin/gui-experimental/tsconfig.json` for editor support.

## License

MIT
