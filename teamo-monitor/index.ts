import { Plugin } from "@opencode/plugin"
import { readFileSync, writeFileSync, statSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { TeamoRpc, type ModelWire } from "./rpc.js"

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface ContextTier {
  thresholdTokens: number | null // multipliers apply above this context length
  inputMultiplier: number
  outputMultiplier: number
}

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
  blended: number | null // input + outputWeight * output
  value: number | null // quality / blended
  available: boolean
  tiered: boolean // has context-tiered pricing
  tiers: ContextTier[]
  outputModalities?: string[]
  llm?: boolean // text-output LLM (false for image/video/structured models)
}

interface Snapshot {
  at: number
  prices: Price[]
}

interface Change {
  at: number
  modelID: string
  name: string
  field: "input" | "output" | "new" | "removed" | "tier" | "discount"
  before: number | null
  after: number | null
  pct: number | null // для discount – изменение в процентных пунктах
  note: string
}

// Скидка 0 или отрицательная (наценка, discount_rate > 1) считаются отсутствием скидки.
function normDiscount(d: number | null | undefined): number | null {
  return typeof d === "number" && d > 0 ? d : null
}

// ---------------------------------------------------------------------------
// Config / helpers
// ---------------------------------------------------------------------------

const __dirname = dirname(fileURLToPath(import.meta.url))

const REPO_URL = "https://github.com/bddah/opencode-teamo-monitor"
const FALLBACK_VERSION = "1.2.0"

// Версия плагина читается из package.json рядом с index.ts; константа – запасной вариант.
function readPluginVersion(): string {
  try {
    const raw = JSON.parse(readFileSync(join(__dirname, "package.json"), "utf8")) as { version?: unknown }
    if (typeof raw.version === "string" && raw.version.trim()) return raw.version.trim()
  } catch {
    // package.json недоступен – используем запасную версию
  }
  return FALLBACK_VERSION
}

const pluginVersion = readPluginVersion()

// Сравнение версий по числовым компонентам: 1.10.0 > 1.2.0.
function parseVersion(v: string): [number, number, number] | null {
  const m = /^v?(\d+)(?:\.(\d+))?(?:\.(\d+))?/i.exec(String(v).trim())
  if (!m) return null
  return [Number(m[1]), Number(m[2] ?? 0), Number(m[3] ?? 0)]
}

function compareVersions(a: string, b: string): number | null {
  const pa = parseVersion(a)
  const pb = parseVersion(b)
  if (!pa || !pb) return null
  for (let i = 0; i < 3; i++) {
    if (pa[i] !== pb[i]) return pa[i] > pb[i] ? 1 : -1
  }
  return 0
}

async function fetchRemoteText(url: string, timeoutMs: number, signal?: AbortSignal): Promise<string> {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), timeoutMs)
  const onAbort = () => ctrl.abort()
  if (signal) {
    if (signal.aborted) ctrl.abort()
    else signal.addEventListener("abort", onAbort, { once: true })
  }
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: {
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        "cache-control": "no-cache",
      },
    })
    if (!res.ok) throw new Error(`HTTP ${res.status} от ${url}`)
    return await res.text()
  } catch (e) {
    if (ctrl.signal.aborted && !signal?.aborted) throw new Error(`таймаут ${timeoutMs} мс`)
    throw e
  } finally {
    clearTimeout(timer)
    signal?.removeEventListener("abort", onAbort)
  }
}

// quality.json перечитывается при изменении mtime – правки подхватываются без
// перезапуска OpenCode.
interface QualitySource {
  name: string
  url: string
}

const DEFAULT_QUALITY_SOURCE: QualitySource = {
  name: "Arena Agent Leaderboard",
  url: "https://arena.ai/leaderboard/agent",
}

let qualityCache: { fallback: number; scores: Record<string, number>; source: QualitySource; mtime: number } | null = null

function loadQuality(): { fallback: number; scores: Record<string, number>; source: QualitySource } {
  const path = join(__dirname, "quality.json")
  try {
    const mtime = statSync(path).mtimeMs
    if (!qualityCache || qualityCache.mtime !== mtime) {
      const raw = JSON.parse(readFileSync(path, "utf8")) as {
        fallback?: number
        scores?: Record<string, number>
        source?: { name?: string; url?: string }
      }
      const source: QualitySource =
        raw.source?.url && /^https?:\/\//.test(raw.source.url)
          ? { name: raw.source.name?.trim() || DEFAULT_QUALITY_SOURCE.name, url: raw.source.url }
          : DEFAULT_QUALITY_SOURCE
      qualityCache = { fallback: raw.fallback ?? 70, scores: raw.scores ?? {}, source, mtime }
    }
  } catch {
    qualityCache ??= { fallback: 70, scores: {}, source: DEFAULT_QUALITY_SOURCE, mtime: 0 }
  }
  return qualityCache
}

function parseNum(text: string | null | undefined): number | null {
  if (!text) return null
  const clean = text.replace(/[$,\s\u00a0]/g, "")
  if (!/^[\d.]+$/.test(clean)) return null
  const n = Number(clean)
  return Number.isFinite(n) ? n : null
}

function detectUnit(context: string): Price["unit"] {
  const c = context.toLowerCase()
  if (c.includes("image")) return "image"
  if (c.includes("task")) return "task"
  if (c.includes("second")) return "second"
  if (c.includes("not announced")) return "other"
  if (c === "per sec" || c === "-" || c === "") return "other"
  return "tokens"
}

function normalizeProvider(raw: unknown): string {
  const s = typeof raw === "string" ? raw.trim() : ""
  return s && s !== "-" && s !== "—" ? s.toLowerCase() : "-"
}

// В структурном JSON сайта у части моделей китайские суффиксы
// (福利版 = бесплатная/льготная версия, 正式版 = стабильный релиз).
// В HTML-таблице те же модели подписаны по-английски, поэтому чистим имя.
const NAME_SUFFIX_MAP: Array<[RegExp, string]> = [
  [/福利版\s*$/u, " Free"],
  [/正式版\s*$/u, ""],
]
const INVISIBLE_RE = /[\u200b-\u200f\u2060\ufeff]/g
const CJK_TEST_RE = /[\u3400-\u9fff\uf900-\ufaff]/
const CJK_STRIP_RE = /[\u3000-\u303f\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]/g

function cleanModelName(raw: string): string {
  const original = raw.replace(INVISIBLE_RE, "").trim()
  let s = original
  for (const [re, to] of NAME_SUFFIX_MAP) {
    if (re.test(s)) {
      const suffix = to.trim()
      if (suffix && new RegExp(`\\b${suffix}$`, "i").test(s.replace(re, ""))) continue
      s = s.replace(re, to)
    }
  }
  if (CJK_TEST_RE.test(s)) s = s.replace(CJK_STRIP_RE, "")
  return s.replace(/\s+/g, " ").trim() || original
}

const NON_TEXT_MODEL_RE =
  /image|imagine|upscale|video|seedream|nano[\s_-]?banana|flux|imagen|dall-?e|midjourney|\bmj\b|^jev\b|sora|\bveo\b|kling|runway/i

function isLlmModel(unit: Price["unit"], id: string, name: string, outputModalities?: string[]): boolean {
  if (unit !== "tokens") return false
  const out = (outputModalities ?? []).map((x) => x.toLowerCase())
  if (out.length) {
    if (out.some((x) => x === "image" || x === "video" || x === "audio")) return false
    return out.includes("text")
  }
  return !NON_TEXT_MODEL_RE.test(id) && !NON_TEXT_MODEL_RE.test(name)
}

function formatCtx(tokens: number | null | undefined): string {
  if (!tokens || tokens <= 0) return "-"
  if (tokens >= 1_000_000) return `${Number((tokens / 1_000_000).toFixed(1))}M`
  return `${Math.round(tokens / 1000)}K`
}

// ---------------------------------------------------------------------------
// Flight-JSON parsing (preferred source: structured data embedded in page)
// ---------------------------------------------------------------------------

interface FlightModel {
  id?: string
  display_name?: string
  owned_by?: string
  billing_mode?: string
  context_tier_pricing?: { threshold_tokens?: number; input_multiplier?: number; output_multiplier?: number } | null
  context_window?: number | null
  cost?: { input?: number; output?: number; cached_input?: number; cache_read?: number } | null
  list_cost?: { input?: number; output?: number } | null
  discount_rate?: number
  output_modalities?: string[]
}

const flightObjectRe = /\{\\?"route_quotes\\?":/g

// Извлекает сбалансированный {...} начиная с позиции start (JSON в полёте React
// экранирован, но фигурные скобки не экранируются, поэтому depth-подсчёт надёжен).
function extractBalancedObject(s: string, start: number): string | null {
  let depth = 0
  for (let i = start; i < s.length; i++) {
    const c = s[i]
    if (c === "{") depth++
    else if (c === "}") {
      depth--
      if (depth === 0) return s.slice(start, i + 1)
    }
  }
  return null
}

function parseFlightJSON(html: string, outputWeight: number): Price[] {
  const out: Price[] = []
  const seen = new Set<string>()
  const re = /\{\\?"route_quotes\\?":/g
  let m: RegExpExecArray | null
  while ((m = re.exec(html)) !== null) {
    const raw = extractBalancedObject(html, m.index)
    if (!raw) continue
    let j: FlightModel | null = null
    try {
      j = JSON.parse(raw.replace(/\\"/g, '"')) as FlightModel
    } catch {
      continue
    }
    if (!j?.id || !j.display_name || seen.has(j.id)) continue
    if (j.billing_mode && j.billing_mode !== "token") continue
    seen.add(j.id)
    out.push(makePrice(j, j.id, j.display_name, outputWeight))
  }
  return out
}

function makePrice(j: FlightModel, id: string, rawName: string, outputWeight: number): Price {
  const name = cleanModelName(rawName)
  const { fallback, scores } = loadQuality()
  const quality = scores[id] ?? scores[name] ?? scores[name.toLowerCase()] ?? fallback
  const input = j.cost?.input ?? null
  const output = j.cost?.output ?? null
  const blended = input !== null && output !== null ? input + outputWeight * output : null
  const value = blended !== null && blended > 0 && quality > 0 ? quality / blended : null
  const tier = j.context_tier_pricing
  const tiers: ContextTier[] = tier
    ? [
        {
          thresholdTokens: typeof tier.threshold_tokens === "number" && tier.threshold_tokens > 0 ? tier.threshold_tokens : null,
          inputMultiplier: typeof tier.input_multiplier === "number" ? tier.input_multiplier : 1,
          outputMultiplier: typeof tier.output_multiplier === "number" ? tier.output_multiplier : 1,
        },
      ]
    : []
  return {
    modelID: id,
    name,
    provider: normalizeProvider(j.owned_by),
    discount: typeof j.discount_rate === "number" ? Math.round((1 - j.discount_rate) * 100) : null,
    context: formatCtx(j.context_window),
    unit: "tokens",
    listInput: j.list_cost?.input ?? null,
    listOutput: j.list_cost?.output ?? null,
    input,
    output,
    cacheIn: j.cost?.cached_input ?? j.cost?.cache_read ?? null,
    cacheOut: null,
    quality,
    blended,
    value,
    available: value !== null,
    tiered: tiers.length > 0,
    tiers,
    outputModalities: j.output_modalities ?? [],
    llm: isLlmModel("tokens", id, name, j.output_modalities),
  }
}

// --- Fallback: HTML table (used if the flight JSON is absent or changed) ----

const hrefRe = /href="\/models\/([^"?]+)"[^>]*>([^<]+)<\/a>/g
const discountRe = /(\d+(?:\.\d+)?)%\s*off/i
const providerRe = /text-text-tertiary">([^<]+)</
const contextRe = /<td class="px-3 py-5 tabular-nums text-text-secondary">([^<]+)<\/td>/
const pricePairRe = /line-through decoration-1">\$([\d.]+)<\/span><span class="[^"]*">\$([\d.]+)<\/span>/g

function parseTableRows(html: string, outputWeight: number): Price[] {
  const rows = html.split(/<tr[^>]*>/).slice(1)
  const prices: Price[] = []

  for (const row of rows) {
    const hrefMatch = [...row.matchAll(hrefRe)][0]
    if (!hrefMatch) continue
    const modelID = hrefMatch[1]
    const name = cleanModelName(hrefMatch[2])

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
    const { fallback, scores } = loadQuality()
    const quality = scores[modelID] ?? scores[name] ?? scores[name.toLowerCase()] ?? fallback
    const blended = teamoIn !== null && teamoOut !== null ? teamoIn + outputWeight * teamoOut : null
    const value = blended !== null && blended > 0 && quality > 0 ? quality / blended : null

    prices.push({
      modelID,
      name,
      provider: normalizeProvider(providerM?.[1]),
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
      tiered: false,
      tiers: [],
      outputModalities: [],
      llm: isLlmModel(unit, modelID, name),
    })
  }
  return prices
}

function dedupe(prices: Price[]): Price[] {
  const byID = new Map<string, Price>()
  for (const p of prices) {
    // Быстрые варианты моделей ("(fast)") не должны затирать основную запись.
    if (!byID.has(p.modelID)) byID.set(p.modelID, p)
  }
  return [...byID.values()]
}

function parseModelsHTML(html: string, outputWeight: number): Price[] {
  return dedupe([...parseFlightJSON(html, outputWeight), ...parseTableRows(html, outputWeight)])
}

async function fetchPricing(url: string, outputWeight: number, signal?: AbortSignal): Promise<Price[]> {
  const res = await fetch(url, {
    signal,
    headers: { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" },
  })
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`)
  const html = await res.text()
  const prices = parseModelsHTML(html, outputWeight)
  if (!prices.length) throw new Error(`Не удалось распарсить модели с ${url} (возможно, изменилась вёрстка)`)
  return prices
}

// ---------------------------------------------------------------------------
// Tier pricing helpers
// ---------------------------------------------------------------------------

function tierNote(p: Price): string {
  const t = p.tiers?.[0]
  if (!t) return ""
  const th = t.thresholdTokens ? `>${formatCtx(t.thresholdTokens)}` : "весь контекст"
  return `${th}: in ×${t.inputMultiplier}, out ×${t.outputMultiplier}`
}

function effectiveForContext(p: Price, contextTokens: number): { input: number | null; output: number | null } {
  let inMul = 1
  let outMul = 1
  for (const t of p.tiers) {
    if (t.thresholdTokens === null || contextTokens > t.thresholdTokens) {
      inMul *= t.inputMultiplier
      outMul *= t.outputMultiplier
    }
  }
  return {
    input: p.input !== null ? p.input * inMul : null,
    output: p.output !== null ? p.output * outMul : null,
  }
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

function money(v: number | null): string {
  if (v === null) return "—"
  // Убираем шум плавающей точки: 9.600000000000001 → 9.6
  return `$${Number(v.toFixed(6))}`
}

function formatValueTable(items: Price[]): string {
  const lines = ["| # | Модель | Провайдер | Quality | In $/1M | Out $/1M | Blend | Value (Q/$) | Скидка | Тарифы по контексту |", "|---|---|---|---|---|---|---|---|---|---|"]
  items.forEach((p, i) => {
    const blend = p.blended !== null ? `$${p.blended.toFixed(4)}` : "—"
    const val = p.value !== null ? p.value.toFixed(1) : "—"
    const disc = p.discount !== null ? `${p.discount}%` : "—"
    const tier = p.tiered ? tierNote(p) : "—"
    lines.push(
      `| ${i + 1} | ${p.name} | ${p.provider} | ${p.quality} | ${money(p.input)} | ${money(p.output)} | ${blend} | ${val} | ${disc} | ${tier} |`,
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
      intervalMinutes: 20,
      changeThresholdPct: 5, // report changes beyond this %
      outputWeight: 1, // value = quality / (input + outputWeight*output)
      defaultLimit: 10,
      includeNonTokens: false,
      minQuality: 0,
      excludeFree: true,
      maxSnapshots: 200,
      maxChanges: 200,
      fetchTimeoutMs: 15000,
      notify: "log", // "log" | "file" | "off" – how significant changes are reported
      updateUrl: "https://raw.githubusercontent.com/bddah/opencode-teamo-monitor/main/teamo-monitor/package.json",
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
      maxChanges: number
      fetchTimeoutMs: number
      notify: "log" | "file" | "off"
      updateUrl: string
    }

    // Проверка обновлений: сравнивает локальную версию с версией в package.json на GitHub (main).
    async function checkForUpdate(signal?: AbortSignal) {
      const checkedAt = Date.now()
      const base = { current: pluginVersion, latest: "", updateAvailable: false, url: REPO_URL, checkedAt, error: "" }
      try {
        const url = `${opts.updateUrl}${opts.updateUrl.includes("?") ? "&" : "?"}t=${checkedAt}`
        const text = await fetchRemoteText(url, opts.fetchTimeoutMs, signal)
        let json: { version?: unknown }
        try {
          json = JSON.parse(text) as { version?: unknown }
        } catch {
          throw new Error("не удалось разобрать ответ (не JSON)")
        }
        const latest = typeof json.version === "string" ? json.version.trim().replace(/^v/i, "") : ""
        if (!latest) throw new Error("в ответе нет поля version")
        const cmp = compareVersions(latest, pluginVersion)
        if (cmp === null) throw new Error(`не удалось разобрать версию ${latest}`)
        return { ...base, latest, updateAvailable: cmp > 0 }
      } catch (e) {
        return { ...base, error: e instanceof Error ? e.message : String(e) }
      }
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

    // Единая очередь записи: фоновой tick, refresh и updateModels не должны
    // перезатирать снапшоты друг друга.
    let writeQueue: Promise<void> = Promise.resolve()
    function enqueue<T>(fn: () => Promise<T>): Promise<T> {
      const next = writeQueue.then(fn)
      writeQueue = next.then(
        () => undefined,
        () => undefined,
      )
      return next
    }

    function detectChanges(prev: Snapshot | undefined, prices: Price[]): Change[] {
      const changes: Change[] = []
      const now = Date.now()
      if (prev) {
        const byID = new Map(prev.prices.map((p) => [p.modelID, p]))
        for (const p of prices) {
          const old = byID.get(p.modelID)
          if (!old) {
            changes.push({ at: now, modelID: p.modelID, name: p.name, field: "new", before: null, after: p.value, pct: null, note: `Новая модель ${p.name} (${p.provider}), value ${p.value?.toFixed(1)}` })
            continue
          }
          const th = opts.changeThresholdPct
          const check = (field: "input" | "output", before: number | null, after: number | null) => {
            if (before === null || after === null || before === 0) return
            const pct = ((after - before) / before) * 100
            if (Math.abs(pct) >= th) {
              changes.push({ at: now, modelID: p.modelID, name: p.name, field, before, after, pct, note: `${p.name}: ${field} ${before} → ${after} (${pct >= 0 ? "+" : ""}${pct.toFixed(1)}%)` })
            }
          }
          check("input", old.input, p.input)
          check("output", old.output, p.output)
          // Тарифы по длине контекста: сравниваем порог и множители.
          const tierKey = (x: Price) => JSON.stringify(x.tiers ?? [])
          if (tierKey(old) !== tierKey(p)) {
            const label = !old.tiered && p.tiered
              ? `появились (${tierNote(p)})`
              : old.tiered && !p.tiered
                ? "исчезли"
                : `изменились: было ${tierNote(old) || "—"} → стало ${tierNote(p) || "—"}`
            changes.push({ at: now, modelID: p.modelID, name: p.name, field: "tier", before: null, after: null, pct: null, note: `${p.name}: тарифы по контексту ${label}` })
          }
          // Скидки: отслеживаем каждое изменение в п.п. (порог не применяется).
          const discBefore = normDiscount(old.discount)
          const discAfter = normDiscount(p.discount)
          if (discBefore !== discAfter) {
            if (discBefore === null) {
              changes.push({ at: now, modelID: p.modelID, name: p.name, field: "discount", before: null, after: discAfter, pct: null, note: `${p.name}: появилась скидка ${discAfter}%` })
            } else if (discAfter === null) {
              changes.push({ at: now, modelID: p.modelID, name: p.name, field: "discount", before: discBefore, after: null, pct: null, note: `${p.name}: скидка исчезла (была ${discBefore}%)` })
            } else {
              const delta = Math.round((discAfter - discBefore) * 10) / 10
              changes.push({ at: now, modelID: p.modelID, name: p.name, field: "discount", before: discBefore, after: discAfter, pct: delta, note: `${p.name}: скидка ${discBefore}% → ${discAfter}% (${delta >= 0 ? "+" : ""}${delta} п.п.)` })
            }
          }
        }
        for (const old of prev.prices) {
          if (!prices.some((p) => p.modelID === old.modelID)) {
            changes.push({ at: now, modelID: old.modelID, name: old.name, field: "removed", before: null, after: null, pct: null, note: `Модель ${old.name} исчезла из прайса` })
          }
        }
      }
      return changes
    }

    async function persistPrices(prices: Price[], withChangeDetection: boolean): Promise<Change[]> {
      return enqueue(async () => {
        const snapshots = await loadSnapshots()
        const prev = snapshots.at(-1)
        const changes = withChangeDetection ? detectChanges(prev, prices) : []
        // Дедупликация: если последний снапшот свежее 5 минут, не создаём дубликат.
        if (prev && Date.now() - prev.at < 5 * 60_000) {
          snapshots[snapshots.length - 1] = { at: Date.now(), prices }
        } else {
          snapshots.push({ at: Date.now(), prices })
        }
        while (snapshots.length > opts.maxSnapshots) snapshots.shift()
        await ctx.storage.set(snapKey, snapshots)

        if (changes.length) {
          const all = await loadChanges()
          all.push(...changes)
          await ctx.storage.set(changeKey, all.slice(-opts.maxChanges))
          if (opts.notify !== "off") {
            for (const c of changes) console.log(`[teamo-monitor] ${c.note}`)
            if (opts.notify === "file" || opts.notify === "log") {
              try {
                writeFileSync(reportPath, renderReport(prices, changes), "utf8")
              } catch (e) {
                console.error("[teamo-monitor] Не удалось записать отчёт:", e)
              }
            }
          }
        }
        return changes
      })
    }

    async function runCheck(signal?: AbortSignal): Promise<{ prices: Price[]; changes: Change[] }> {
      const prices = await fetchPricing(opts.fetchUrl, opts.outputWeight, signal)
      const changes = await persistPrices(prices, true)
      return { prices, changes }
    }

    function renderReport(prices: Price[], changes: Change[]): string {
      const top = rankByValue(prices, opts.defaultLimit, opts.includeNonTokens, opts.minQuality, opts.excludeFree)
      const parts: string[] = []
      parts.push(`# TeamoRouter мониторинг – ${new Date().toLocaleString("ru-RU")}`)
      parts.push("")
      parts.push("## Топ по цене/качеству (качество / $ за 1M вход+выход)")
      parts.push(formatValueTable(top))
      parts.push("")
      const discounted = prices
        .filter((p) => normDiscount(p.discount) !== null)
        .sort((a, b) => (normDiscount(b.discount) ?? 0) - (normDiscount(a.discount) ?? 0))
      parts.push(`## Скидки (${discounted.length} моделей)`)
      if (discounted.length) {
        parts.push("| Модель | Провайдер | Скидка | In $/1M | Out $/1M |", "|---|---|---|---|---|")
        for (const p of discounted) parts.push(`| ${p.name} | ${p.provider} | ${p.discount}% | ${money(p.input)} | ${money(p.output)} |`)
      } else {
        parts.push("- Моделей со скидкой нет")
      }
      parts.push("")
      parts.push("## Последние изменения")
      if (changes.length) {
        for (const c of changes) parts.push(`- ${c.note}`)
      } else {
        parts.push("- Изменений нет")
      }
      parts.push("")
      const tiered = prices.filter((p) => p.tiered)
      parts.push(`## Тарифы по длине контекста (${tiered.length} моделей)`)
      if (tiered.length) {
        const lines = tiered.map((p) => `- **${p.name}** (${p.provider}): базовые in ${money(p.input)} / out ${money(p.output)} $/1M; ${tierNote(p)}`)
        parts.push(...lines)
      } else {
        parts.push("- Нет моделей с контекстными тарифами")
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
        name: cleanModelName(p.name),
        provider: normalizeProvider(p.provider),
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
        llm: typeof p.llm === "boolean" ? p.llm : isLlmModel(p.unit, p.modelID, p.name, p.outputModalities),
        outputModalities: p.outputModalities ?? [],
        tiered: p.tiered,
        tiers: p.tiers,
      }
    }

    const rpcRegistration = await ctx.rpc.register(TeamoRpc, {
      snapshot: async () => {
        const snapshots = await loadSnapshots()
        const last = snapshots.at(-1)
        const qualitySource = loadQuality().source
        if (!last) {
          const prices = await fetchPricing(opts.fetchUrl, opts.outputWeight)
          await persistPrices(prices, false)
          return { at: Date.now(), prices: prices.map(toWire), qualitySource, version: pluginVersion }
        }
        return { at: last.at, prices: last.prices.map(toWire), qualitySource, version: pluginVersion }
      },
      refresh: async (_input, context) => {
        const prices = await fetchPricing(opts.fetchUrl, opts.outputWeight, context.signal)
        await persistPrices(prices, true)
        return { at: Date.now(), prices: prices.map(toWire), qualitySource: loadQuality().source, version: pluginVersion }
      },
      checkUpdate: async (_input, context) => checkForUpdate(context?.signal),
      updateModels: async (_input, context) => {
        const prices = await fetchPricing(opts.fetchUrl, opts.outputWeight, context.signal)
        // Синхронизируем карту качества: новые модели получают fallback-оценку.
        const qPath = join(__dirname, "quality.json")
        let raw: { fallback: number; scores: Record<string, number> }
        try {
          raw = JSON.parse(readFileSync(qPath, "utf8")) as { fallback: number; scores: Record<string, number> }
        } catch {
          raw = { fallback: loadQuality().fallback, scores: { ...loadQuality().scores } }
        }
        let added = 0
        for (const p of prices) {
          if (raw.scores[p.modelID] === undefined && raw.scores[p.name] === undefined && raw.scores[p.name.toLowerCase()] === undefined) {
            raw.scores[p.modelID] = raw.fallback
            added++
          }
        }
        if (added) writeFileSync(qPath, JSON.stringify(raw, null, 2), "utf8")
        await persistPrices(prices, true)
        return { added, total: prices.length, at: Date.now() }
      },
      tieredPricing: async () => {
        const snapshots = await loadSnapshots()
        const last = snapshots.at(-1)
        const qualitySource = loadQuality().source
        if (!last) {
          const prices = await fetchPricing(opts.fetchUrl, opts.outputWeight)
          return { at: Date.now(), prices: prices.filter((p) => p.tiered).map(toWire), qualitySource, version: pluginVersion }
        }
        return { at: last.at, prices: last.prices.filter((p) => p.tiered).map(toWire), qualitySource, version: pluginVersion }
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
            contextTokens: { type: "number", description: "Пересчитать цены для этой длины контекста с учётом тарифов (напр. 500000)" },
          },
          additionalProperties: false,
        },
        execute: async (input, context) => {
          const { signal } = context
          const limit = input.limit ?? opts.defaultLimit
          const prices = await fetchPricing(opts.fetchUrl, opts.outputWeight, signal)
          let filtered = input.provider
            ? prices.filter((p) => p.provider.toLowerCase() === String(input.provider).toLowerCase())
            : prices
          if (typeof input.contextTokens === "number" && input.contextTokens > 0) {
            filtered = filtered.map((p) => {
              const eff = effectiveForContext(p, input.contextTokens as number)
              const blended = eff.input !== null && eff.output !== null ? eff.input + opts.outputWeight * eff.output : null
              return { ...p, input: eff.input, output: eff.output, blended, value: blended !== null && blended > 0 && p.quality > 0 ? p.quality / blended : null }
            })
          }
          const top = rankByValue(
            filtered,
            limit,
            input.includeNonTokens ?? opts.includeNonTokens,
            input.minQuality ?? opts.minQuality,
            !(input.includeFree ?? !opts.excludeFree),
          )
          const header = `Цены: ${new Date().toISOString()}\nvalue = quality / (input + output) $ за 1M токенов${typeof input.contextTokens === "number" ? `\nЦены пересчитаны для контекста > ${input.contextTokens} токенов (тарифы по контексту учтены)` : ""}\n\n`
          return { content: header + formatValueTable(top) }
        },
      })

      editor.add({
        ...toolBase,
        name: "prices",
        description:
          "Показать полный прайс-лист TeamoRouter (модель, провайдер, контекст, вход/выход $/1M, качество, скидка, тарифы по контексту). Опционально отфильтровать по провайдеру или ключевому слову.",
        input: {
          type: "object",
          properties: {
            provider: { type: "string", description: "Фильтр по провайдеру" },
            query: { type: "string", description: "Подстрока в имени модели" },
            sort: { type: "string", enum: ["price", "quality", "name"], description: "Сортировка (по умолчанию: цена)" },
            limit: { type: "number", description: "Максимум строк (по умолчанию 40)" },
            tieredOnly: { type: "boolean", description: "Только модели с тарифами по длине контекста" },
          },
          additionalProperties: false,
        },
        execute: async (input, context) => {
          const prices = await fetchPricing(opts.fetchUrl, opts.outputWeight, context.signal)
          let items = prices.filter((p) => p.available)
          if (input.provider) items = items.filter((p) => p.provider.toLowerCase() === String(input.provider).toLowerCase())
          if (input.query) items = items.filter((p) => p.name.toLowerCase().includes(String(input.query).toLowerCase()))
          if (input.tieredOnly) items = items.filter((p) => p.tiered)
          const sort = input.sort ?? "price"
          if (sort === "price") items.sort((a, b) => (a.blended ?? Infinity) - (b.blended ?? Infinity))
          else if (sort === "quality") items.sort((a, b) => b.quality - a.quality)
          else items.sort((a, b) => a.name.localeCompare(b.name))
          items = items.slice(0, input.limit ?? 40)

          const lines = ["| Модель | Провайдер | Контекст | In $/1M | Out $/1M | Качество | Скидка | Тарифы по контексту |", "|---|---|---|---|---|---|---|---|"]
          for (const p of items) {
            lines.push(
              `| ${p.name} | ${p.provider} | ${p.context} | ${money(p.input)} | ${money(p.output)} | ${p.quality} | ${p.discount !== null ? `${p.discount}%` : "—"} | ${p.tiered ? tierNote(p) : "—"} |`,
            )
          }
          return { content: `Прайс TeamoRouter (всего доступно: ${items.length})\n\n` + lines.join("\n") }
        },
      })

      editor.add({
        ...toolBase,
        name: "tiered",
        description:
          "Показать модели TeamoRouter с тарифами по длине контекста: базовые цены, порог токенов и множители входа/выхода свыше порога. Опционально пересчитать конкретную модель для заданной длины контекста.",
        input: {
          type: "object",
          properties: {
            query: { type: "string", description: "Подстрока в имени модели" },
            contextTokens: { type: "number", description: "Пересчитать цены для этой длины контекста (напр. 500000)" },
            limit: { type: "number", description: "Максимум строк (по умолчанию 40)" },
          },
          additionalProperties: false,
        },
        execute: async (input, context) => {
          const prices = await fetchPricing(opts.fetchUrl, opts.outputWeight, context.signal)
          let items = prices.filter((p) => p.tiered)
          if (input.query) items = items.filter((p) => p.name.toLowerCase().includes(String(input.query).toLowerCase()))
          items.sort((a, b) => (a.blended ?? Infinity) - (b.blended ?? Infinity))
          items = items.slice(0, input.limit ?? 40)
          if (!items.length) return { content: "Моделей с тарифами по длине контекста не найдено." }

          const ctxLabel = typeof input.contextTokens === "number" && input.contextTokens > 0 ? ` (цены для контекста ${input.contextTokens} токенов)` : ""
          const lines = ["| Модель | Контекст | In базовая | Out базовая | Порог | In × | Out × | In при вашем контексте | Out при вашем контексте |", "|---|---|---|---|---|---|---|---|---|"]
          for (const p of items) {
            const t = p.tiers[0]
            const eff = typeof input.contextTokens === "number" && input.contextTokens > 0 ? effectiveForContext(p, input.contextTokens as number) : null
            lines.push(
              `| ${p.name} | ${p.context} | ${money(p.input)} | ${money(p.output)} | ${t?.thresholdTokens ? formatCtx(t.thresholdTokens) : "—"} | ×${t?.inputMultiplier ?? 1} | ×${t?.outputMultiplier ?? 1} | ${eff ? money(eff.input) : "—"} | ${eff ? money(eff.output) : "—"} |`,
            )
          }
          return { content: `Модели с тарифами по длине контекста TeamoRouter${ctxLabel}:\n\n` + lines.join("\n") }
        },
      })

      editor.add({
        ...toolBase,
        name: "discounts",
        description:
          "Показать текущие скидки TeamoRouter (отсортированы по размеру скидки), как они изменились за последние часы (было / лучшая), и последние события по скидкам. Использует последний снапшот фонового мониторинга.",
        input: {
          type: "object",
          properties: {
            query: { type: "string", description: "Подстрока в имени модели" },
            provider: { type: "string", description: "Фильтр по провайдеру" },
            minDiscount: { type: "number", description: "Минимальная скидка в % (например 50)" },
            sinceHours: { type: "number", description: "Окно истории в часах (по умолчанию 24)" },
            limit: { type: "number", description: "Максимум строк (по умолчанию 20)" },
          },
          additionalProperties: false,
        },
        execute: async (input) => {
          let snapshots = await loadSnapshots()
          let last = snapshots.at(-1)
          if (!last) {
            const prices = await fetchPricing(opts.fetchUrl, opts.outputWeight)
            await persistPrices(prices, false)
            snapshots = await loadSnapshots()
            last = snapshots.at(-1) ?? { at: Date.now(), prices }
          }
          const sinceHours = typeof input?.sinceHours === "number" && input.sinceHours > 0 ? input.sinceHours : 24
          const windowStart = Date.now() - sinceHours * 3600_000
          let hist = snapshots.filter((s) => s.at >= windowStart)
          if (!hist.includes(last)) hist = [...hist, last]

          const best = new Map<string, number>()
          for (const s of hist) {
            for (const p of s.prices) {
              const d = normDiscount(p.discount)
              if (d === null) continue
              const cur = best.get(p.modelID)
              if (cur === undefined || d > cur) best.set(p.modelID, d)
            }
          }
          const first = new Map((hist[0]?.prices ?? []).map((p) => [p.modelID, p]))

          const q = input?.query ? String(input.query).toLowerCase() : ""
          const prov = input?.provider ? normalizeProvider(input.provider) : ""
          const current = last.prices.filter(
            (p) =>
              normDiscount(p.discount) !== null &&
              (!q || p.name.toLowerCase().includes(q) || p.modelID.toLowerCase().includes(q)) &&
              (!prov || normalizeProvider(p.provider) === prov),
          )
          const minDiscount = typeof input?.minDiscount === "number" ? input.minDiscount : null
          const rows = (minDiscount !== null ? current.filter((p) => (normDiscount(p.discount) ?? 0) >= minDiscount) : current)
            .slice()
            .sort((a, b) => (normDiscount(b.discount) ?? 0) - (normDiscount(a.discount) ?? 0) || a.name.localeCompare(b.name))
            .slice(0, input?.limit ?? 20)

          const pct = (v: number | null | undefined) => (v === null || v === undefined ? "—" : `${v}%`)
          const lines = [
            `| Модель | Провайдер | Скидка | Было (${sinceHours}ч назад) | Лучшая (${sinceHours}ч) | In $/1M | Out $/1M | Quality |`,
            "|---|---|---|---|---|---|---|---|",
          ]
          for (const p of rows) {
            const old = first.get(p.modelID)
            lines.push(
              `| ${p.name} | ${p.provider} | ${pct(normDiscount(p.discount))} | ${pct(normDiscount(old?.discount))} | ${pct(best.get(p.modelID) ?? null)} | ${money(p.input)} | ${money(p.output)} | ${p.quality} |`,
            )
          }

          const changes = await loadChanges()
          const discChanges = changes.filter((c) => {
            if (c.field !== "discount" || c.at < windowStart) return false
            if (q && !c.name.toLowerCase().includes(q) && !c.modelID.toLowerCase().includes(q)) return false
            if (prov) {
              const cur = last.prices.find((x) => x.modelID === c.modelID)
              if (!cur || normalizeProvider(cur.provider) !== prov) return false
            }
            return true
          })

          const parts: string[] = []
          parts.push(
            `Скидки TeamoRouter на ${new Date(last.at).toLocaleString("ru-RU")}: моделей со скидкой: ${current.length} из ${last.prices.length}${minDiscount !== null ? ` (показаны от ${minDiscount}%)` : ""}`,
          )
          parts.push("")
          parts.push(rows.length ? lines.join("\n") : "Моделей со скидкой не найдено.")
          parts.push("")
          parts.push(`Последние изменения скидок за ${sinceHours} ч:`)
          if (discChanges.length) {
            for (const c of discChanges.slice(-30)) parts.push(`- ${new Date(c.at).toLocaleString("ru-RU")} – ${c.note}`)
          } else {
            parts.push("- Изменений скидок нет")
          }
          return { content: parts.join("\n") }
        },
      })

      editor.add({
        ...toolBase,
        name: "changes",
        description: "Показать последние изменения цен и скидок TeamoRouter (включая тарифы по длине контекста и новые/исчезнувшие модели), обнаруженные фоновым мониторингом.",
        input: {
          type: "object",
          properties: {
            limit: { type: "number", description: "Сколько изменений показать (по умолчанию 30)" },
            type: { type: "string", enum: ["all", "price", "discount"], description: "Тип изменений: all – все, price – цены/тарифы/модели, discount – только скидки (по умолчанию all)" },
          },
          additionalProperties: false,
        },
        execute: async (input) => {
          const changes = await loadChanges()
          const type = input?.type ?? "all"
          const filtered =
            type === "discount" ? changes.filter((c) => c.field === "discount") : type === "price" ? changes.filter((c) => c.field !== "discount") : changes
          const recent = filtered.slice(-(input?.limit ?? 30))
          if (!recent.length) return { content: "Изменений ещё не зафиксировано." }
          const lines = recent.map((c) => `- ${new Date(c.at).toLocaleString("ru-RU")} – ${c.note}`)
          return { content: `Последние изменения TeamoRouter:\n\n${lines.join("\n")}` }
        },
      })

      editor.add({
        ...toolBase,
        name: "status",
        description: "Статус мониторинга: время последней проверки, интервал, число снапшотов, статистика скидок, путь к отчёту.",
        input: { type: "object", properties: {}, additionalProperties: false },
        execute: async () => {
          const snapshots = await loadSnapshots()
          const last = snapshots.at(-1)
          const changes = await loadChanges()
          const lastAt = last ? new Date(last.at).toLocaleString("ru-RU") : "—"
          const total = last ? last.prices.length : 0
          const available = last ? last.prices.filter((p) => p.available).length : 0
          const tiered = last ? last.prices.filter((p) => p.tiered).length : 0
          const discounted = last ? last.prices.filter((p) => normDiscount(p.discount) !== null).length : 0
          const discEvents = changes.filter((c) => c.field === "discount")
          const lastDisc = discEvents.at(-1)
          return {
            content: [
              `Плагин teamo-monitor (глобально)`,
              `Версия плагина: ${pluginVersion} (${REPO_URL})`,
              `Источник: ${opts.fetchUrl}`,
              `Последняя проверка: ${lastAt}`,
              `Интервал проверки: ${opts.intervalMinutes} мин`,
              `Снапшотов в истории: ${snapshots.length} (лимит ${opts.maxSnapshots})`,
              `Доступных моделей: ${available} (с тарифами по контексту: ${tiered})`,
              `Скидки: моделей со скидкой ${discounted} из ${total}, событий по скидкам: ${discEvents.length}`,
              `Последнее изменение скидки: ${lastDisc ? `${new Date(lastDisc.at).toLocaleString("ru-RU")} – ${lastDisc.note}` : "—"}`,
              `Зафиксировано изменений: ${changes.length} (лимит ${opts.maxChanges})`,
              `Отчёт: ${reportPath}`,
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
        await Promise.race([
          runCheck(),
          new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), opts.fetchTimeoutMs * 2)),
        ])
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
