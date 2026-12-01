import { Plugin } from "@opencode/plugin"
import { readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { TeamoRpc, type ModelWire } from "./rpc.js"

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface Price {
  modelID: string
  name: string
  provider: string
  discount: number | null // % off, e.g. 47
  context: string // "1M", "200K", "1,048,576", "Per image", "-"
  unit: "tokens" | "image" | "task" | "second" | "other"
  listInput: number | null
  listOutput: number | null
  input: number | null // TeamoRouter price
  output: number | null
  cacheIn: number | null
  cacheOut: number | null
  quality: number // 0..100
  blended: number | null // input + outputWeight*output
  value: number | null // quality / blended
  available: boolean
}

interface Snapshot {
  at: number
  prices: Price[]
}

interface Change {
  at: number
  modelID: string
  name: string
  field: "input" | "output" | "new" | "removed"
  before: number | null
  after: number | null
  pct: number | null
  note: string
}

// ---------------------------------------------------------------------------
// Config / helpers
// ---------------------------------------------------------------------------

const __dirname = dirname(fileURLToPath(import.meta.url))
const QUALITY_RAW = JSON.parse(readFileSync(join(__dirname, "quality.json"), "utf8")) as {
  fallback: number
  scores: Record<string, number>
}

function parseNum(text: string | null | undefined): number | null {
  if (!text) return null
  const clean = text.replace(/[$,\s\u00a0]/g, "")
  if (!/^[\d.]+$/.test(clean)) return null
  const n = Number(clean)
  return Number.isFinite(n) ? n : null
}

function qualityFor(modelID: string, name: string, fallback: number): number {
  const q = QUALITY_RAW.scores[modelID] ?? QUALITY_RAW.scores[name] ?? QUALITY_RAW.scores[name.toLowerCase()]
  return q ?? fallback
}

function detectUnit(context: string): Price["unit"] {
  const c = context.toLowerCase()
  if (c.includes("image")) return "image"
  if (c.includes("task")) return "task"
  if (c.includes("second")) return "second"
  if (c === "per sec" || c === "-" || c === "") return "other"
  return "tokens"
}

// ---------------------------------------------------------------------------
// HTML parsing (teamorouter.com/models — server-rendered table)
// ---------------------------------------------------------------------------

const hrefRe = /href="\/models\/([^"?]+)"[^>]*>([^<]+)<\/a>/g
const discountRe = /(\d+(?:\.\d+)?)%\s*off/i
const providerRe = /text-text-tertiary">([^<]+)</
const contextRe = /<td class="px-3 py-5 tabular-nums text-text-secondary">([^<]+)<\/td>/
const pricePairRe = /line-through decoration-1">\$([\d.]+)<\/span><span class="[^"]*">\$([\d.]+)<\/span>/g

function parseModelsHTML(html: string, fallbackQuality: number): Price[] {
  const rows = html.split(/<tr[^>]*>/).slice(1)
  const prices: Price[] = []

  for (const row of rows) {
    const hrefMatch = [...row.matchAll(hrefRe)][0]
    if (!hrefMatch) continue
    const modelID = hrefMatch[1]
    const name = hrefMatch[2].trim()

    const discountM = row.match(discountRe)
    const providerM = row.match(providerRe)
    const contextM = row.match(contextRe)

    const pairs: Array<[number, number]> = []
    for (const m of row.matchAll(pricePairRe)) {
      const a = parseNum(m[1])
      const b = parseNum(m[2])
      if (a !== null && b !== null) pairs.push([a, b])
    }
    // Token models: [input, output, cache]; partial rows may have fewer.
    const [listIn, teamoIn] = pairs[0] ?? [null, null]
    const [listOut, teamoOut] = pairs[1] ?? [null, null]
    const [cacheIn, cacheOut] = pairs[2] ?? [null, null]

    const context = contextM?.[1]?.trim() ?? "-"
    const unit = detectUnit(context)

    const discount = discountM ? Number(discountM[1]) : null
    const quality = qualityFor(modelID, name, fallbackQuality)
    const blended = teamoIn !== null && teamoOut !== null ? teamoIn + teamoOut : null
    const value = blended !== null && blended > 0 && quality > 0 ? quality / blended : null

    prices.push({
      modelID,
      name,
      provider: providerM?.[1]?.trim() ?? "-",
      discount,
      context,
      unit,
      listInput: listIn,
      listOutput: listOut,
      input: teamoIn,
      output: teamoOut,
      cacheIn,
      cacheOut,
      quality,
      blended,
      value,
      available: !context.toLowerCase().includes("not announced") && value !== null,
    })
  }
  return prices
}

async function fetchPricing(url: string, signal?: AbortSignal): Promise<Price[]> {
  const res = await fetch(url, {
    signal,
    headers: { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" },
  })
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`)
  const html = await res.text()
  return parseModelsHTML(html, QUALITY_RAW.fallback)
}

// ---------------------------------------------------------------------------
// Value / ranking
// ---------------------------------------------------------------------------

function isFreeModel(p: Price): boolean {
  if (p.name.toLowerCase().includes("free")) return true
  const blend = p.blended
  if (blend !== null && blend < 0.01) return true // ~near-free pricing
  return false
}

function rankByValue(prices: Price[], limit: number, includeNonTokens: boolean, minQuality: number, excludeFree: boolean): Price[] {
  return prices
    .filter(
      (p) =>
        p.available &&
        (includeNonTokens || p.unit === "tokens") &&
        p.quality >= minQuality &&
        (!excludeFree || !isFreeModel(p)),
    )
    .sort((a, b) => (b.value ?? -1) - (a.value ?? -1))
    .slice(0, limit)
}

function formatValueTable(items: Price[]): string {
  const lines = ["| # | Модель | Провайдер | Quality | In $/1M | Out $/1M | Blend | Value (Q/$) | Скидка |", "|---|---|---|---|---|---|---|---|---|"]
  items.forEach((p, i) => {
    const blend = p.blended !== null ? `$${p.blended.toFixed(4)}` : "—"
    const val = p.value !== null ? p.value.toFixed(1) : "—"
    const disc = p.discount !== null ? `${p.discount}%` : "—"
    lines.push(
      `| ${i + 1} | ${p.name} | ${p.provider} | ${p.quality} | ${p.input !== null ? `$${p.input}` : "—"} | ${p.output !== null ? `$${p.output}` : "—"} | ${blend} | ${val} | ${disc} |`,
    )
  })
  return lines.join("\n")
}

// ---------------------------------------------------------------------------
// Plugin
// ---------------------------------------------------------------------------

export default Plugin.define({
  id: "teamo-monitor",
  async setup(ctx) {
    const opts = {
      fetchUrl: "https://teamorouter.com/models",
      intervalMinutes: 60,
      changeThresholdPct: 5, // report changes beyond this %
      outputWeight: 1, // value = quality / (input + outputWeight*output)
      defaultLimit: 10,
      includeNonTokens: false,
      minQuality: 0,
      excludeFree: true,
      maxSnapshots: 200,
      notify: "log", // "log" | "file" | "off" — how significant changes are reported
      ...(ctx.options as Record<string, unknown>),
    } as {
      fetchUrl: string
      intervalMinutes: number
      changeThresholdPct: number
      outputWeight: number
      defaultLimit: number
      includeNonTokens: boolean
      minQuality: number
      excludeFree: boolean
      maxSnapshots: number
      notify: "log" | "file" | "off"
    }

    const reportPath = join(__dirname, "report.md")

    // --- storage helpers -----------------------------------------------------
    const snapKey = "teamo:snapshots"
    const changeKey = "teamo:changes"

    async function loadSnapshots(): Promise<Snapshot[]> {
      return ((await ctx.storage.get(snapKey)) as Snapshot[]) ?? []
    }
    async function loadChanges(): Promise<Change[]> {
      return ((await ctx.storage.get(changeKey)) as Change[]) ?? []
    }

    async function runCheck(signal?: AbortSignal): Promise<{ prices: Price[]; changes: Change[] }> {
      const prices = await fetchPricing(opts.fetchUrl, signal)
      const prev = await loadSnapshots()
      const last = prev.at(-1)

      const changes: Change[] = []
      if (last) {
        const byID = new Map(last.prices.map((p) => [p.modelID, p]))
        for (const p of prices) {
          const old = byID.get(p.modelID)
          if (!old) {
            changes.push({ at: Date.now(), modelID: p.modelID, name: p.name, field: "new", before: null, after: p.value, pct: null, note: `Новая модель ${p.name} (${p.provider}), value ${p.value?.toFixed(1)}` })
            continue
          }
          const th = opts.changeThresholdPct
          const check = (field: "input" | "output", before: number | null, after: number | null) => {
            if (before === null || after === null || before === 0) return
            const pct = ((after - before) / before) * 100
            if (Math.abs(pct) >= th) {
              changes.push({ at: Date.now(), modelID: p.modelID, name: p.name, field, before, after, pct, note: `${p.name}: ${field} ${before} → ${after} (${pct >= 0 ? "+" : ""}${pct.toFixed(1)}%)` })
            }
          }
          check("input", old.input, p.input)
          check("output", old.output, p.output)
        }
        for (const old of last.prices) {
          if (!prices.some((p) => p.modelID === old.modelID)) {
            changes.push({ at: Date.now(), modelID: old.modelID, name: old.name, field: "removed", before: null, after: null, pct: null, note: `Модель ${old.name} исчезла из прайса` })
          }
        }
      }

      const snapshots = await loadSnapshots()
      snapshots.push({ at: Date.now(), prices })
      while (snapshots.length > opts.maxSnapshots) snapshots.shift()
      await ctx.storage.set(snapKey, snapshots)

      if (changes.length) {
        const all = await loadChanges()
        all.push(...changes)
        await ctx.storage.set(changeKey, all.slice(-200))
        // Report significant changes
        if (opts.notify === "log") {
          console.log("[teamo-monitor] Изменения цен:")
          for (const c of changes) console.log(`  - ${c.note}`)
        }
        if (opts.notify === "file" || opts.notify === "log") {
          try {
            const report = renderReport(prices, changes)
            writeFileSync(reportPath, report, "utf8")
          } catch (e) {
            console.error("[teamo-monitor] Не удалось записать отчёт:", e)
          }
        }
      }

      return { prices, changes }
    }

    function renderReport(prices: Price[], changes: Change[]): string {
      const top = rankByValue(prices, opts.defaultLimit, opts.includeNonTokens, opts.minQuality, opts.excludeFree)
      const parts: string[] = []
      parts.push(`# TeamoRouter мониторинг — ${new Date().toLocaleString("ru-RU")}`)
      parts.push("")
      parts.push("## Топ по цене/качеству (качество / $ за 1M вход+выход)")
      parts.push(formatValueTable(top))
      parts.push("")
      parts.push("## Последние изменения")
      if (changes.length) {
        for (const c of changes) parts.push(`- ${c.note}`)
      } else {
        parts.push("- Изменений нет")
      }
      parts.push("")
      parts.push(`Всего моделей: ${prices.filter((p) => p.available).length}`)
      return parts.join("\n")
    }

    // --- tools --------------------------------------------------------------

    const toolBase = {
      options: { namespace: "teamo", codemode: true },
    }

    // --- RPC (server -> GUI) ------------------------------------------------

    function toWire(p: Price): ModelWire {
      return {
        modelID: p.modelID,
        name: p.name,
        provider: p.provider,
        quality: p.quality,
        input: p.input,
        output: p.output,
        cacheIn: p.cacheIn,
        cacheOut: p.cacheOut,
        blended: p.blended,
        value: p.value,
        discount: p.discount,
        context: p.context,
        unit: p.unit,
      }
    }

    const rpcRegistration = await ctx.rpc.register(TeamoRpc, {
      snapshot: async () => {
        const snapshots = await loadSnapshots()
        const last = snapshots.at(-1)
        if (!last) {
          const prices = await fetchPricing(opts.fetchUrl)
          return { at: Date.now(), prices: prices.map(toWire) }
        }
        return { at: last.at, prices: last.prices.map(toWire) }
      },
      refresh: async (_input, context) => {
        const prices = await fetchPricing(opts.fetchUrl, context.signal)
        const snapshots = await loadSnapshots()
        snapshots.push({ at: Date.now(), prices })
        while (snapshots.length > opts.maxSnapshots) snapshots.shift()
        await ctx.storage.set(snapKey, snapshots)
        return { at: Date.now(), prices: prices.map(toWire) }
      },
      updateModels: async (_input, context) => {
        const prices = await fetchPricing(opts.fetchUrl, context.signal)
        // Синхронизируем карту качества: новые модели получают fallback-оценку.
        let added = 0
        for (const p of prices) {
          if (QUALITY_RAW.scores[p.modelID] === undefined && QUALITY_RAW.scores[p.name] === undefined) {
            QUALITY_RAW.scores[p.modelID] = QUALITY_RAW.fallback
            added++
          }
        }
        if (added) {
          writeFileSync(join(__dirname, "quality.json"), JSON.stringify(QUALITY_RAW, null, 2), "utf8")
        }
        const snapshots = await loadSnapshots()
        snapshots.push({ at: Date.now(), prices })
        while (snapshots.length > opts.maxSnapshots) snapshots.shift()
        await ctx.storage.set(snapKey, snapshots)
        return { added, total: prices.length, at: Date.now() }
      },
    })

    await ctx.tool.transform((editor) => {
      editor.namespace({ name: "teamo", description: "Мониторинг цен и качества моделей TeamoRouter (teamorouter.com)." })

      editor.add({
        ...toolBase,
        name: "best_value",
        description:
          "Показать топ-N моделей TeamoRouter по соотношению цена/качество. Тянет свежие цены с teamorouter.com. value = quality / (input + outputWeight*output) за 1M токенов; качество из локальной карты (quality.json).",
        input: {
          type: "object",
          properties: {
            limit: { type: "number", description: "Сколько моделей показать (по умолчанию 10)" },
            provider: { type: "string", description: "Фильтр по провайдеру, напр. OpenAI, Anthropic, Google, DeepSeek" },
            includeNonTokens: { type: "boolean", description: "Включать image/task-модели (по умолчанию нет)" },
            minQuality: { type: "number", description: "Минимальное качество 0..100" },
            includeFree: { type: "boolean", description: "Включать Free-модели с ценой ~0 (по умолчанию исключаются)" },
          },
          additionalProperties: false,
        },
        execute: async (input, context) => {
          const { signal } = context
          const limit = input.limit ?? opts.defaultLimit
          const prices = await fetchPricing(opts.fetchUrl, signal)
          const filtered = input.provider
            ? prices.filter((p) => p.provider.toLowerCase() === String(input.provider).toLowerCase())
            : prices
          const top = rankByValue(
            filtered,
            limit,
            input.includeNonTokens ?? opts.includeNonTokens,
            input.minQuality ?? opts.minQuality,
            !(input.includeFree ?? !opts.excludeFree),
          )
          const header = `Цены: ${new Date().toISOString()}\nvalue = quality / (input + output) $ за 1M токенов\n\n`
          return { content: header + formatValueTable(top) }
        },
      })

      editor.add({
        ...toolBase,
        name: "prices",
        description:
          "Показать полный прайс-лист TeamoRouter (модель, провайдер, контекст, вход/выход $/1M, качество, скидка). Опционально отфильтровать по провайдеру или ключевому слову.",
        input: {
          type: "object",
          properties: {
            provider: { type: "string", description: "Фильтр по провайдеру" },
            query: { type: "string", description: "Подстрока в имени модели" },
            sort: { type: "string", enum: ["price", "quality", "name"], description: "Сортировка (по умолчанию: цена)" },
            limit: { type: "number", description: "Максимум строк (по умолчанию 40)" },
          },
          additionalProperties: false,
        },
        execute: async (input, context) => {
          const prices = await fetchPricing(opts.fetchUrl, context.signal)
          let items = prices.filter((p) => p.available)
          if (input.provider) items = items.filter((p) => p.provider.toLowerCase() === String(input.provider).toLowerCase())
          if (input.query) items = items.filter((p) => p.name.toLowerCase().includes(String(input.query).toLowerCase()))
          const sort = input.sort ?? "price"
          if (sort === "price") items.sort((a, b) => (a.blended ?? Infinity) - (b.blended ?? Infinity))
          else if (sort === "quality") items.sort((a, b) => b.quality - a.quality)
          else items.sort((a, b) => a.name.localeCompare(b.name))
          items = items.slice(0, input.limit ?? 40)

          const lines = ["| Модель | Провайдер | Контекст | In $/1M | Out $/1M | Качество | Скидка |", "|---|---|---|---|---|---|---|"]
          for (const p of items) {
            lines.push(
              `| ${p.name} | ${p.provider} | ${p.context} | ${p.input !== null ? `$${p.input}` : "—"} | ${p.output !== null ? `$${p.output}` : "—"} | ${p.quality} | ${p.discount !== null ? `${p.discount}%` : "—"} |`,
            )
          }
          return { content: `Прайс TeamoRouter (всего доступно: ${items.length})\n\n` + lines.join("\n") }
        },
      })

      editor.add({
        ...toolBase,
        name: "changes",
        description: "Показать последние значимые изменения цен TeamoRouter, обнаруженные фоновым мониторингом.",
        input: {
          type: "object",
          properties: {
            limit: { type: "number", description: "Сколько изменений показать (по умолчанию 30)" },
          },
          additionalProperties: false,
        },
        execute: async (input) => {
          const changes = await loadChanges()
          const recent = changes.slice(-(input?.limit ?? 30))
          if (!recent.length) return { content: "Изменений ещё не зафиксировано." }
          const lines = recent.map((c) => `- ${new Date(c.at).toLocaleString("ru-RU")} — ${c.note}`)
          return { content: `Последние изменения цен TeamoRouter:\n\n${lines.join("\n")}` }
        },
      })

      editor.add({
        ...toolBase,
        name: "status",
        description: "Статус мониторинга: время последней проверки, число снапшотов, путь к отчёту.",
        input: { type: "object", properties: {}, additionalProperties: false },
        execute: async () => {
          const snapshots = await loadSnapshots()
          const last = snapshots.at(-1)
          const changes = await loadChanges()
          const lastAt = last ? new Date(last.at).toLocaleString("ru-RU") : "—"
          const available = last ? last.prices.filter((p) => p.available).length : 0
          return {
            content: [
              `Плагин teamo-monitor (глобально)`,
              `Источник: ${opts.fetchUrl}`,
              `Последняя проверка: ${lastAt}`,
              `Снапшотов в истории: ${snapshots.length} (лимит ${opts.maxSnapshots})`,
              `Доступных моделей: ${available}`,
              `Зафиксировано изменений: ${changes.length}`,
              `Отчёт: ${reportPath}`,
              `Интервал проверки: ${opts.intervalMinutes} мин`,
            ].join("\n"),
          }
        },
      })
    })

    // --- background monitoring ------------------------------------------------

    let running = false
    const tick = async () => {
      if (running) return
      running = true
      try {
        await runCheck()
      } catch (e) {
        console.error("[teamo-monitor] Ошибка проверки:", e)
      } finally {
        running = false
      }
    }

    void tick() // initial check
    const timer = setInterval(tick, opts.intervalMinutes * 60_000)

    return () => {
      clearInterval(timer)
      void rpcRegistration?.dispose()
    }
  },
})
