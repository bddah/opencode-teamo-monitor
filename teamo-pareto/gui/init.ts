import plugin from "@opencode/plugin"
import ui from "@opencode/ui"

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface Tier {
  thresholdTokens: number | null
  inputMultiplier: number
  outputMultiplier: number
}

interface ModelWire {
  modelID: string
  name: string
  provider: string
  quality: number
  input: number | null
  output: number | null
  cacheIn: number | null
  cacheOut: number | null
  blended: number | null
  value: number | null
  discount: number | null
  context: string
  unit: string
  llm: boolean
  outputModalities: string[]
  tiered: boolean
  tiers: Tier[]
}

interface QualitySource {
  name: string
  url: string
}

interface Snapshot {
  at: number
  prices: ModelWire[]
  qualitySource?: QualitySource
  version?: string
}

type Lang = "en" | "ru"

// ---------------------------------------------------------------------------
// i18n (EN / RU), выбор сохраняется в Store
// ---------------------------------------------------------------------------

const STRINGS = {
  ru: {
    updateModels: "Синхронизировать модели",
    updateModelsTitle: "Перечитать список моделей с teamorouter.com; новые модели получат базовую оценку качества в quality.json",
    refresh: "Обновить цены",
    refreshTitle: "Загрузить свежие цены с teamorouter.com",
    checkUpdates: "Проверить обновления плагина",
    checkUpdatesTitle: "Сверить установленную версию плагина с репозиторием на GitHub",
    upToDate: (v: string) => `Установлена последняя версия плагина: v${v}`,
    updateAvailable: (latest: string, current: string) =>
      `Доступна новая версия плагина: v${latest} (установлена v${current}). Скачайте обновление из репозитория:`,
    openRepo: "Открыть репозиторий на GitHub",
    updateCheckFailed: (msg: string) => `Не удалось проверить обновления: ${msg}`,
    language: "Язык интерфейса",
    updateDone: (total: number, added: number) =>
      `Моделей: ${total}. Добавлено новых: ${added}${added ? " (им присвоена базовая оценка качества)" : ""}.`,
    snapshotLine: (t: string, n: number, f: number, c: number) =>
      `Снапшот: ${t} · моделей: ${n} · на фронтьере: ${f} · с тарифами по контексту: ${c}`,
    allProviders: "Все провайдеры",
    searchPlaceholder: "Поиск модели…",
    free: "Free-модели (цена ~0)",
    textOnly: "Только текстовые (LLM)",
    textOnlyTitle:
      "Неактивные модели с генерацией изображений/видео и структурированным выводом (Jev): остаются на графике серыми, без выбора",
    tieredOnly: "С надбавкой за длинный контекст",
    tieredOnlyTitle:
      "Модели, у которых цены входа/выхода свыше порога контекста умножаются (например ×2 свыше 272K токенов)",
    legendFrontier: "фронтьер",
    legendTier: "тариф по контексту (цены свыше порога умножаются)",
    legendFree: "free",
    error: "Ошибка: ",
    retry: "Повторить",
    noModels: "Нет моделей под текущие фильтры",
    aria: "Pareto frontier: качество по вертикали, цена по горизонтали",
    qualityAxis: "Качество",
    priceAxis: "Цена $ за 1M токенов (вход + выход, лог. шкала)",
    context: "контекст",
    qualityCol: "Качество:",
    priceCol: "цена:",
    valueCol: "Value:",
    discountCol: "скидка:",
    tierLine: "Тарифы по контексту: ",
    wholeContext: "весь контекст",
    per1M: "за 1M",
    freePrice: "бесплатно",
    clickHint: "Наведите на точку для подсказки, нажмите для деталей",
    cQuality: "Качество",
    cInput: "Вход $/1M",
    cOutput: "Выход $/1M",
    cTotal: "Сумма $/1M",
    cValue: "Цена/качество",
    cDiscount: "Скидка",
    cContext: "Контекст",
    qualityLinkTitle: (name: string) =>
      `Оценка из локальной карты quality.json (seed: ${name}). Открыть бенчмарк`,
    qualityLinkAria: (score: number, name: string) => `Качество ${score} из 100 – открыть бенчмарк ${name}`,
    closeCard: "Закрыть карточку",
    tierTitle: "Тарифы по длине контекста",
    tierDesc: "Базовые цены действуют до порога; свыше него применяются множители.",
    tierThreshold: "Порог:",
    tierExample: (a: string, b: string) => `Пример: контекст 500K → in ${a} / out ${b} $/1M`,
    frontierTop: (n: number) => `Топ на фронтьере (${n})`,
    pts: "очков",
    tierListTitle: (n: number) => `Тарифы по длине контекста (${n})`,
    tierListEmpty: "Нет моделей с контекстными тарифами.",
    zoomIn: "Приблизить",
    zoomOut: "Отдалить",
    zoomReset: "Сбросить масштаб",
    zoomHint: "Колесо мыши – масштаб, перетаскивание – сдвиг",
    inactiveTitle: "Неактивные модели (без цены за 1M токенов)",
    legendInactive: "неактивные (image / video / structured)",
  },
  en: {
    updateModels: "Sync models",
    updateModelsTitle:
      "Re-read the model list from teamorouter.com; new models get a base quality score in quality.json",
    refresh: "Refresh prices",
    refreshTitle: "Fetch fresh prices from teamorouter.com",
    checkUpdates: "Check plugin updates",
    checkUpdatesTitle: "Compare the installed plugin version with the GitHub repository",
    upToDate: (v: string) => `You have the latest plugin version: v${v}`,
    updateAvailable: (latest: string, current: string) =>
      `A new plugin version is available: v${latest} (installed v${current}). Download the update from the repository:`,
    openRepo: "Open the repository on GitHub",
    updateCheckFailed: (msg: string) => `Could not check for updates: ${msg}`,
    language: "Interface language",
    updateDone: (total: number, added: number) =>
      `Models: ${total}. Newly added: ${added}${added ? " (base quality score assigned)" : ""}.`,
    snapshotLine: (t: string, n: number, f: number, c: number) =>
      `Snapshot: ${t} · models: ${n} · on frontier: ${f} · context-tiered: ${c}`,
    allProviders: "All providers",
    searchPlaceholder: "Search model…",
    free: "Free models (price ≈ 0)",
    textOnly: "Text-only (LLM)",
    textOnlyTitle:
      "Inactive image/video-generation and structured-output (Jev) models: stay on the chart greyed out and unclickable",
    tieredOnly: "Long-context surcharge",
    tieredOnlyTitle:
      "Models whose input/output prices are multiplied above a context threshold (e.g. ×2 above 272K tokens)",
    legendFrontier: "frontier",
    legendTier: "context tier (prices above the threshold are multiplied)",
    legendFree: "free",
    error: "Error: ",
    retry: "Retry",
    noModels: "No models match the current filters",
    aria: "Pareto frontier: quality vertical, price horizontal",
    qualityAxis: "Quality",
    priceAxis: "Price $ per 1M tokens (input + output, log scale)",
    context: "context",
    qualityCol: "Quality:",
    priceCol: "price:",
    valueCol: "Value:",
    discountCol: "discount:",
    tierLine: "Context tiers: ",
    wholeContext: "whole context",
    per1M: "per 1M",
    freePrice: "free",
    clickHint: "Hover a point for details, click to pin the card",
    cQuality: "Quality",
    cInput: "Input $/1M",
    cOutput: "Output $/1M",
    cTotal: "Total $/1M",
    cValue: "Price/quality",
    cDiscount: "Discount",
    cContext: "Context",
    qualityLinkTitle: (name: string) =>
      `Score from the local quality.json map (seeded from ${name}). Open benchmark`,
    qualityLinkAria: (score: number, name: string) => `Quality ${score} out of 100 – open ${name} benchmark`,
    closeCard: "Close details",
    tierTitle: "Context-tiered pricing",
    tierDesc: "Base prices apply below the threshold; above it, multipliers are applied.",
    tierThreshold: "Threshold:",
    tierExample: (a: string, b: string) => `Example: 500K context → in ${a} / out ${b} $/1M`,
    frontierTop: (n: number) => `Frontier top (${n})`,
    pts: "pts",
    tierListTitle: (n: number) => `Context-tiered pricing (${n})`,
    tierListEmpty: "No context-tiered models.",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    zoomReset: "Reset zoom",
    zoomHint: "Mouse wheel – zoom, drag – pan",
    inactiveTitle: "Inactive models (no per-1M-token price)",
    legendInactive: "inactive (image / video / structured)",
  },
} as const

const DEFAULT_QUALITY_SOURCE: QualitySource = {
  name: "Arena Agent Leaderboard",
  url: "https://arena.ai/leaderboard/agent",
}

const REPO_URL = "https://github.com/bddah/opencode-teamo-monitor"

const NON_TEXT_MODEL_RE =
  /image|imagine|upscale|video|seedream|nano[\s_-]?banana|flux|imagen|dall-?e|midjourney|\bmj\b|^jev\b|sora|\bveo\b|kling|runway/i

// Активная (LLM) модель: признак llm с сервера, для старых снапшотов – по unit и имени/id.
function isTextModel(m: ModelWire): boolean {
  if (typeof m.llm === "boolean") return m.llm
  if (m.unit && m.unit !== "tokens") return false
  return !NON_TEXT_MODEL_RE.test(m.modelID) && !NON_TEXT_MODEL_RE.test(m.name)
}

// ---------------------------------------------------------------------------
// Pareto frontier computation & formatting
// ---------------------------------------------------------------------------

function paretoFrontier(models: ModelWire[]): ModelWire[] {
  const sorted = [...models]
    .filter((m) => m.blended !== null && m.blended > 0)
    .sort((a, b) => (a.blended ?? 0) - (b.blended ?? 0) || b.quality - a.quality)
  const frontier: ModelWire[] = []
  let bestQuality = -Infinity
  for (const m of sorted) {
    if (m.quality > bestQuality) {
      frontier.push(m)
      bestQuality = m.quality
    }
  }
  return frontier
}

const fmt = (v: number | null) => {
  if (v === null) return "—"
  // Округляем, чтобы произведения множителей тарифов не давали 1.2000000000000002.
  const r = Math.round(v * 1e6) / 1e6
  if (r >= 1) return `$${Number(r.toFixed(4))}`
  return `$${r.toFixed(r < 0.01 ? 4 : 2)}`
}

const fmtCtx = (tokens: number | null) => {
  if (!tokens) return "—"
  return tokens >= 1_000_000 ? `${Number((tokens / 1_000_000).toFixed(1))}M` : `${Math.round(tokens / 1000)}K`
}

const fmtMul = (n: number) => `×${String(n).replace(/\.0+$/, "")}`

const tierLabel = (m: ModelWire, wholeContext: string): string => {
  const t = m.tiers?.[0]
  if (!t) return ""
  const th = t.thresholdTokens ? `>${fmtCtx(t.thresholdTokens)}` : wholeContext
  return `${th}: in ${fmtMul(t.inputMultiplier)}, out ${fmtMul(t.outputMultiplier)}`
}

// Множители для примера с контекстом 500K (совпадает с карточкой модели).
const tierMulIn = (m: ModelWire) => {
  const t = m.tiers?.[0]
  return t && (!t.thresholdTokens || 500_000 > t.thresholdTokens) ? t.inputMultiplier : 1
}
const tierMulOut = (m: ModelWire) => {
  const t = m.tiers?.[0]
  return t && (!t.thresholdTokens || 500_000 > t.thresholdTokens) ? t.outputMultiplier : 1
}

const tierExample = (m: ModelWire, template: (a: string, b: string) => string): string => {
  const inV = m.input !== null ? fmt(m.input * tierMulIn(m)) : "—"
  const outV = m.output !== null ? fmt(m.output * tierMulOut(m)) : "—"
  return template(inV, outV)
}

// ---------------------------------------------------------------------------
// Chart geometry (viewBox units)
// ---------------------------------------------------------------------------

const W = 640
const H = 420
const PAD = { l: 44, r: 12, t: 14, b: 34 }
const PLOT_W = W - PAD.l - PAD.r
const PLOT_H = H - PAD.t - PAD.b
const CHART_ASPECT = W / H

interface ChartBounds {
  logMin: number
  logMax: number
  qMin: number
  qMax: number
}

interface ChartPoint {
  m: ModelWire
  x: number
  y: number
  frontier: boolean
  inactive: boolean
}

interface ChartScale extends ChartBounds {
  px(price: number): number
  py(quality: number): number
  logAt(x: number): number
  qAt(y: number): number
}

interface ChartData {
  displayed: ModelWire[]
  frontier: ModelWire[]
  bounds: ChartBounds | null
  scale: ChartScale | null
  minSpanX: number
  minSpanY: number
  points: ChartPoint[]
  priceTicks: number[]
  priceGrid: number[]
  qTicks: number[]
  freeInView: boolean
}

function clampAxis(min: number, max: number, baseMin: number, baseMax: number, minSpan: number): [number, number] {
  const baseSpan = baseMax - baseMin
  const span = Math.min(Math.max(max - min, Math.min(minSpan, baseSpan)), baseSpan)
  let lo = min
  if (lo < baseMin) lo = baseMin
  if (lo + span > baseMax) lo = baseMax - span
  return [lo, lo + span]
}

// ---------------------------------------------------------------------------
// Plugin
// ---------------------------------------------------------------------------

export default plugin.defineWindow((ctx) => {
  const Server = ctx.GetService("Server")
  const Store = ctx.GetService("Store")
  const Layout = ctx.GetService("Layout")
  const System = ctx.GetService("System")

  const changed = ctx.CreateSignal()
  const langStore = Store.Value<Lang>("lang", "ru")
  const searchEditor = ctx.CreateEditor("")

  const CYAN = ui.hex("#22d3ee")
  const PURPLE = ui.hex("#a78bfa")
  const AMBER = ui.hex("#f59e0b")
  const DARK_STROKE = ui.hex("#0f172a")

  // --- state -----------------------------------------------------------------

  let lang: Lang = langStore.Get() === "en" ? "en" : "ru"
  let models: ModelWire[] = []
  let at: number | null = null
  let qualitySource: QualitySource | null = null
  let loading = true
  let updating = false
  let updateInfo: { total: number; added: number } | null = null
  let pluginVersion: string | null = null
  let checkingUpdate = false
  let updateCheck: { current: string; latest: string; updateAvailable: boolean; url: string } | null = null
  let updateCheckError: string | null = null
  let error: string | null = null
  let selectedID: string | null = null
  let hoverID: string | null = null
  let showFree = false
  let textOnly = true
  let tieredOnly = false
  let provider = ""
  let query = ""
  let chartView: ChartBounds | null = null
  let showFrontier = false
  let showTiered = false
  let showInactive = false
  let lastLoadedAt = 0
  let drag: { x: number; y: number; v: ChartBounds } | null = null
  let dragging = false

  const L = () => STRINGS[lang]

  searchEditor.Changed.Connect((text) => {
    query = text
    chartView = null
    changed.Fire()
  })
  langStore.Changed.Connect((v) => {
    lang = v === "en" ? "en" : "ru"
    changed.Fire()
  })

  function setLang(v: Lang) {
    lang = v
    langStore.Set(v)
    changed.Fire()
  }

  function errorText(e: unknown): string {
    if (e && typeof e === "object" && "message" in e) return String((e as { message: unknown }).message)
    return String(e)
  }

  // --- RPC -------------------------------------------------------------------

  async function callRpc<T = any>(method: string): Promise<T> {
    const res = await Server.RpcAsync("teamo-monitor", method, {})
    if (!res.ok) {
      const detail = res.error || (res.text ? res.text.slice(0, 300) : `HTTP ${res.status}`)
      throw new Error(detail)
    }
    const body = res.json as any
    return (body && typeof body === "object" && "output" in body ? body.output : body) as T
  }

  function applySnapshot(data: Snapshot | undefined | null) {
    if (!data || !Array.isArray(data.prices)) return
    models = data.prices
    at = typeof data.at === "number" ? data.at : null
    if (typeof data.version === "string" && data.version) pluginVersion = data.version
    const src = data.qualitySource
    if (src && src.url) qualitySource = src
    lastLoadedAt = Date.now()
  }

  async function load() {
    loading = true
    error = null
    changed.Fire()
    try {
      applySnapshot(await callRpc<Snapshot>("snapshot"))
    } catch (e) {
      error = errorText(e)
    } finally {
      loading = false
      changed.Fire()
    }
  }

  async function refresh() {
    if (loading || updating) return
    loading = true
    error = null
    updateInfo = null
    changed.Fire()
    try {
      applySnapshot(await callRpc<Snapshot>("refresh"))
    } catch (e) {
      error = errorText(e)
    } finally {
      loading = false
      changed.Fire()
    }
  }

  async function updateModels() {
    if (loading || updating) return
    updating = true
    error = null
    updateInfo = null
    changed.Fire()
    try {
      const result = await callRpc<{ added: number; total: number; at: number }>("updateModels")
      updateInfo = { total: result.total, added: result.added }
      applySnapshot(await callRpc<Snapshot>("snapshot"))
    } catch (e) {
      error = errorText(e)
    } finally {
      updating = false
      changed.Fire()
    }
  }

  async function checkForUpdates() {
    if (checkingUpdate) return
    checkingUpdate = true
    updateCheck = null
    updateCheckError = null
    changed.Fire()
    try {
      const res = await callRpc<{
        current: string
        latest: string
        updateAvailable: boolean
        url: string
        checkedAt: number
        error: string
      }>("checkUpdate")
      if (!res || typeof res !== "object") throw new Error("пустой ответ сервера")
      if (typeof res.current === "string" && res.current) pluginVersion = res.current
      if (res.error) {
        updateCheckError = res.error
      } else {
        updateCheck = {
          current: res.current || pluginVersion || "",
          latest: res.latest || "",
          updateAvailable: !!res.updateAvailable,
          url: res.url || REPO_URL,
        }
      }
    } catch (e) {
      updateCheckError = errorText(e)
    } finally {
      checkingUpdate = false
      changed.Fire()
    }
  }

  // --- filters ---------------------------------------------------------------

  function provKey(p: string | undefined): string {
    return (p ?? "").trim().toLowerCase() || "-"
  }

  function baseModels(): ModelWire[] {
    let list = models
    if (!showFree) list = list.filter((m) => !((m.blended ?? 1) < 0.01))
    if (tieredOnly) list = list.filter((m) => m.tiered)
    return list
  }

  function providerList(): string[] {
    return [
      ...new Set(
        baseModels()
          .filter((m) => m.unit === "tokens" && m.blended !== null && m.quality > 0)
          .map((m) => provKey(m.provider)),
      ),
    ].sort()
  }

  function activeProvider(): string {
    const provs = providerList()
    return provs.includes(provider) ? provider : ""
  }

  function visibleModels(): ModelWire[] {
    let list = baseModels()
    const prov = activeProvider()
    if (prov) list = list.filter((m) => provKey(m.provider) === prov)
    const q = query.trim().toLowerCase()
    if (q) list = list.filter((m) => m.name.toLowerCase().includes(q))
    return list
  }

  function frontierModels(): ModelWire[] {
    return paretoFrontier(visibleModels().filter(isTextModel))
  }

  function selectModel(id: string | null) {
    selectedID = id
    changed.Fire()
  }

  function resetFilterView() {
    chartView = null
    hoverID = null
  }

  // --- chart data ------------------------------------------------------------

  function chartData(): ChartData {
    const visible = visibleModels()
    const frontier = paretoFrontier(visible.filter(isTextModel))
    const frontierIDs = new Set(frontier.map((m) => m.modelID))
    const displayed = visible.filter(
      (m) => m.blended !== null && m.blended >= 0 && m.unit === "tokens" && m.quality > 0,
    )

    const empty: ChartData = {
      displayed,
      frontier,
      bounds: null,
      scale: null,
      minSpanX: 0.05,
      minSpanY: 4,
      points: [],
      priceTicks: [],
      priceGrid: [],
      qTicks: [],
      freeInView: false,
    }
    if (!displayed.length) return empty

    const prices = displayed.map((m) => m.blended ?? 0).filter((v) => v > 0)
    const qMax = 100
    const qMin = Math.max(
      0,
      Math.floor(Math.min(...displayed.map((m) => m.quality)) / 10) * 10 - 10,
    )
    let logMin = prices.length ? Math.log10(Math.min(...prices)) : 0
    let logMax = prices.length ? Math.log10(Math.max(...prices)) : 1
    if (logMax - logMin < 0.5) {
      const mid = (logMin + logMax) / 2
      logMin = mid - 0.25
      logMax = mid + 0.25
    }
    // Небольшой отступ по краям, чтобы крайние точки целиком помещались в области построения.
    const logPad = Math.max(0.03, (logMax - logMin) * 0.04)
    logMin -= logPad
    logMax += logPad
    const bounds: ChartBounds = { logMin, logMax, qMin, qMax }

    const minSpanX = Math.max(0.05, (bounds.logMax - bounds.logMin) / 40)
    const minSpanY = Math.max(4, (bounds.qMax - bounds.qMin) / 25)

    let v: ChartBounds
    if (chartView) {
      const [lmin, lmax] = clampAxis(chartView.logMin, chartView.logMax, bounds.logMin, bounds.logMax, minSpanX)
      const [qmin, qmax] = clampAxis(chartView.qMin, chartView.qMax, bounds.qMin, bounds.qMax, minSpanY)
      v = { logMin: lmin, logMax: lmax, qMin: qmin, qMax: qmax }
    } else {
      v = bounds
    }

    const spanX = v.logMax - v.logMin || 1
    const spanY = v.qMax - v.qMin || 1
    const px = (price: number) => {
      const lp = price > 0 ? Math.log10(price) : bounds.logMin
      return PAD.l + ((lp - v.logMin) / spanX) * PLOT_W
    }
    const py = (quality: number) => H - PAD.b - ((quality - v.qMin) / spanY) * PLOT_H
    const logAt = (x: number) => v.logMin + ((x - PAD.l) / PLOT_W) * spanX
    const qAt = (y: number) => v.qMin + ((H - PAD.b - y) / PLOT_H) * spanY
    const scale: ChartScale = { ...v, px, py, logAt, qAt }

    const raw = displayed
      .map((m) => {
        const x = px(m.blended ?? 0)
        const y = py(m.quality)
        // За пределами области построения точки не рисуем (canvas не поддерживает clip).
        if (x < PAD.l || x > W - PAD.r || y < PAD.t || y > H - PAD.b) return null
        return {
          m,
          x0: x,
          y0: y,
          frontier: frontierIDs.has(m.modelID),
          inactive: textOnly && !isTextModel(m),
        }
      })
      .filter((p): p is NonNullable<typeof p> => p !== null)

    // Неактивные рисуем первыми, чтобы активные точки были поверх.
    raw.sort((a, b) => Number(b.inactive) - Number(a.inactive))
    const groups = new Map<string, typeof raw>()
    for (const p of raw) {
      const key = `${p.x0.toFixed(0)}:${p.y0.toFixed(0)}`
      const arr = groups.get(key) ?? []
      arr.push(p)
      groups.set(key, arr)
    }
    const points: ChartPoint[] = []
    for (const arr of groups.values()) {
      const n = arr.length
      arr.forEach((p, i) => {
        // Разводим совпадающие координаты, чтобы точки не лежали друг на друге.
        const dx = n > 1 ? (i - (n - 1) / 2) * 7 : 0
        const dy = n > 1 ? (i % 2 === 0 ? -5 : 5) : 0
        const x = p.x0 + dx
        const y = p.y0 + dy
        if (x < PAD.l || x > W - PAD.r || y < PAD.t || y > H - PAD.b) return
        points.push({ m: p.m, x, y, frontier: p.frontier, inactive: p.inactive })
      })
    }

    const span = v.logMax - v.logMin
    const tickMults = span < 1.3 ? [1, 2, 5] : span < 2.5 ? [1, 2] : [1]
    const tickSet: number[] = []
    for (let e = Math.floor(v.logMin) - 1; e <= Math.ceil(v.logMax) + 1; e++) {
      for (const mul of tickMults) {
        const val = mul * Math.pow(10, e)
        const lx = Math.log10(val)
        if (lx < v.logMin - 1e-9 || lx > v.logMax + 1e-9) continue
        const x = px(val)
        if (x < PAD.l - 1 || x > W - PAD.r + 1) continue
        tickSet.push(val)
      }
    }
    const priceTicks = [...new Set(tickSet)].sort((a, b) => a - b)

    const gridMults = span < 0.7 ? [1, 1.5, 2, 3, 4, 5, 6, 8] : [1, 2, 5]
    const gridSet: number[] = []
    for (let e = Math.floor(v.logMin) - 1; e <= Math.ceil(v.logMax) + 1; e++) {
      for (const mul of gridMults) {
        const val = mul * Math.pow(10, e)
        const lx = Math.log10(val)
        if (lx < v.logMin - 1e-9 || lx > v.logMax + 1e-9) continue
        const x = px(val)
        if (x < PAD.l - 0.5 || x > W - PAD.r + 0.5) continue
        gridSet.push(val)
      }
    }
    const priceGrid = [...new Set(gridSet)].sort((a, b) => a - b)

    const qSpan = v.qMax - v.qMin
    const qStep = qSpan > 60 ? 25 : qSpan > 30 ? 10 : qSpan > 14 ? 5 : qSpan > 6 ? 2 : 1
    const qTicks: number[] = []
    const qStart = Math.ceil((v.qMin - 1e-9) / qStep) * qStep
    for (let q = qStart; q <= v.qMax + 1e-9; q += qStep) qTicks.push(Math.round(q * 10) / 10)

    const hasFree = displayed.some((m) => (m.blended ?? 1) <= 0)
    const freeX = px(0)
    const freeInView = hasFree && freeX >= PAD.l - 1 && freeX <= W - PAD.r + 1

    return {
      displayed,
      frontier,
      bounds,
      scale,
      minSpanX,
      minSpanY,
      points,
      priceTicks,
      priceGrid,
      qTicks,
      freeInView,
    }
  }

  function isLabeledPrice(val: number, ticks: number[]): boolean {
    return ticks.some((t) => Math.abs(t - val) <= Math.abs(val) * 1e-6)
  }

  // Liang–Barsky: обрезает отрезок прямоугольником области построения.
  function clipSegment(
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    xmin: number,
    xmax: number,
    ymin: number,
    ymax: number,
  ): number[] | null {
    let t0 = 0
    let t1 = 1
    const dx = x1 - x0
    const dy = y1 - y0
    const accept = (p: number, q: number): boolean => {
      if (p === 0) return q >= 0
      const r = q / p
      if (p < 0) {
        if (r > t1) return false
        if (r > t0) t0 = r
      } else {
        if (r < t0) return false
        if (r < t1) t1 = r
      }
      return true
    }
    if (!accept(-dx, x0 - xmin)) return null
    if (!accept(dx, xmax - x0)) return null
    if (!accept(-dy, y0 - ymin)) return null
    if (!accept(dy, ymax - y0)) return null
    return [x0 + t0 * dx, y0 + t0 * dy, x0 + t1 * dx, y0 + t1 * dy]
  }

  // Линия фронтьера, обрезанная по прямоугольнику графика (в координатах log10(цена) × качество).
  function frontierRuns(g: ChartData): number[][][] {
    const s = g.scale
    if (!s) return []
    const f = [...g.frontier]
      .filter((m) => m.blended !== null && m.blended > 0)
      .sort((a, b) => (a.blended ?? 0) - (b.blended ?? 0))
    if (f.length < 2) return []
    const spanX = s.logMax - s.logMin || 1
    const spanY = s.qMax - s.qMin || 1
    const xAt = (lx: number) => PAD.l + ((lx - s.logMin) / spanX) * PLOT_W
    const yAt = (q: number) => H - PAD.b - ((q - s.qMin) / spanY) * PLOT_H
    const runs: number[][][] = []
    let current: number[][] = []
    const flush = () => {
      if (current.length >= 2) runs.push(current)
      current = []
    }
    for (let i = 0; i < f.length - 1; i++) {
      const a = f[i]
      const b = f[i + 1]
      const seg = clipSegment(
        Math.log10(a.blended as number),
        a.quality,
        Math.log10(b.blended as number),
        b.quality,
        s.logMin,
        s.logMax,
        s.qMin,
        s.qMax,
      )
      if (!seg) {
        flush()
        continue
      }
      const p0 = [xAt(seg[0]), yAt(seg[1])]
      const p1 = [xAt(seg[2]), yAt(seg[3])]
      const last = current[current.length - 1]
      if (!last || Math.abs(last[0] - p0[0]) > 0.5 || Math.abs(last[1] - p0[1]) > 0.5) {
        flush()
        current.push(p0)
      }
      current.push(p1)
    }
    flush()
    return runs
  }

  function buildShapes(g: ChartData): CanvasOp[] {
    const shapes: CanvasOp[] = []
    if (!g.scale) return shapes
    const s = g.scale

    shapes.push({
      kind: "rect",
      rect: [PAD.l, PAD.t, PLOT_W, PLOT_H],
      radius: 6,
      fill: "bg-weak",
      stroke: "border-weak",
      strokeWidth: 1,
    })

    for (const val of g.priceGrid) {
      const x = s.px(val)
      shapes.push({
        kind: "line",
        from: [x, PAD.t],
        to: [x, H - PAD.b],
        color: isLabeledPrice(val, g.priceTicks) ? "border-base" : "border-weak",
        width: 1,
      })
    }
    for (const q of g.qTicks) {
      const y = s.py(q)
      shapes.push({ kind: "line", from: [PAD.l, y], to: [W - PAD.r, y], color: "border-weak", width: 1 })
    }

    for (const run of frontierRuns(g)) {
      shapes.push({
        kind: "polyline",
        points: run,
        color: CYAN,
        width: 2.5,
        join: "round",
        cap: "round",
      })
    }

    for (const p of g.points) {
      const isSelected = selectedID === p.m.modelID
      const isHover = hoverID === p.m.modelID
      const color: Color = p.inactive
        ? "text-weaker"
        : isSelected
          ? AMBER
          : p.frontier
            ? CYAN
            : (p.m.blended ?? 1) <= 0
              ? "text-weaker"
              : p.m.tiered
                ? PURPLE
                : "text-weak"
      const r = p.inactive ? 5 : isSelected ? 9 : p.frontier ? 7.5 : 6
      shapes.push({
        kind: "circle",
        center: [p.x, p.y],
        radius: r,
        fill: color,
        stroke: p.frontier && !p.inactive ? DARK_STROKE : undefined,
        strokeWidth: 1.5,
      })
      if (p.m.tiered && !p.inactive) {
        shapes.push({ kind: "circle", center: [p.x, p.y], radius: r + 3, stroke: PURPLE, strokeWidth: 1.5 })
      }
      if (isHover && !p.inactive) {
        shapes.push({ kind: "circle", center: [p.x, p.y], radius: r + 5, stroke: "text-strong", strokeWidth: 1.5 })
      }
    }
    return shapes
  }

  // --- chart interaction -----------------------------------------------------

  function eventPoint(e: UiEvent): { x: number; y: number } {
    const nx = typeof e.nx === "number" ? e.nx : e.width ? (e.x ?? 0) / e.width : 0
    const ny = typeof e.ny === "number" ? e.ny : e.height ? (e.y ?? 0) / e.height : 0
    return { x: nx * W, y: ny * H }
  }

  function inPlot(x: number, y: number): boolean {
    return x >= PAD.l && x <= W - PAD.r && y >= PAD.t && y <= H - PAD.b
  }

  function findPoint(g: ChartData, x: number, y: number): ChartPoint | null {
    let best: ChartPoint | null = null
    let bestD = 18 * 18
    for (const p of g.points) {
      if (p.inactive) continue
      const dx = p.x - x
      const dy = p.y - y
      const d = dx * dx + dy * dy
      if (d <= bestD) {
        bestD = d
        best = p
      }
    }
    return best
  }

  function zoomAt(factor: number, vx: number, vy: number) {
    const g = chartData()
    if (!g.scale || !g.bounds) return
    const s = g.scale
    const b = g.bounds
    const fx = Math.min(1, Math.max(0, (vx - PAD.l) / PLOT_W))
    const fy = Math.min(1, Math.max(0, (vy - PAD.t) / PLOT_H))
    const logAt = s.logAt(vx)
    const qAt = s.qAt(vy)
    const spanX = Math.min(b.logMax - b.logMin, Math.max(g.minSpanX, (s.logMax - s.logMin) * factor))
    const spanY = Math.min(b.qMax - b.qMin, Math.max(g.minSpanY, (s.qMax - s.qMin) * factor))
    const [logMin, logMax] = clampAxis(
      logAt - fx * spanX,
      logAt - fx * spanX + spanX,
      b.logMin,
      b.logMax,
      g.minSpanX,
    )
    const [qMin, qMax] = clampAxis(qAt - (1 - fy) * spanY, qAt + fy * spanY, b.qMin, b.qMax, g.minSpanY)
    hoverID = null
    chartView = { logMin, logMax, qMin, qMax }
    changed.Fire()
  }

  function zoomBy(factor: number) {
    zoomAt(factor, PAD.l + PLOT_W / 2, PAD.t + PLOT_H / 2)
  }

  function onPointerDown(e: UiEvent) {
    if (e.button !== undefined && e.button !== "left") return
    const g = chartData()
    if (!g.scale || !g.bounds) return
    const { x, y } = eventPoint(e)
    const hit = findPoint(g, x, y)
    if (hit) {
      selectedID = hit.m.modelID
      changed.Fire()
      return
    }
    if (!inPlot(x, y)) return
    drag = {
      x,
      y,
      v: { logMin: g.scale.logMin, logMax: g.scale.logMax, qMin: g.scale.qMin, qMax: g.scale.qMax },
    }
    dragging = true
    hoverID = null
    changed.Fire()
  }

  function onPointerMove(e: UiEvent) {
    const g = chartData()
    if (!g.scale || !g.bounds) return
    const { x, y } = eventPoint(e)
    if (drag) {
      const dx = x - drag.x
      const dy = y - drag.y
      const spanX = drag.v.logMax - drag.v.logMin
      const spanY = drag.v.qMax - drag.v.qMin
      const dLog = -(dx / PLOT_W) * spanX
      const dQ = (dy / PLOT_H) * spanY
      const b = g.bounds
      const [logMin, logMax] = clampAxis(
        drag.v.logMin + dLog,
        drag.v.logMax + dLog,
        b.logMin,
        b.logMax,
        g.minSpanX,
      )
      const [qMin, qMax] = clampAxis(drag.v.qMin + dQ, drag.v.qMax + dQ, b.qMin, b.qMax, g.minSpanY)
      chartView = { logMin, logMax, qMin, qMax }
      changed.Fire()
      return
    }
    const hit = inPlot(x, y) ? findPoint(g, x, y) : null
    const next = hit ? hit.m.modelID : null
    if (next !== hoverID) {
      hoverID = next
      changed.Fire()
    }
  }

  function onPointerUp(_e: UiEvent) {
    if (!drag) return
    drag = null
    dragging = false
    changed.Fire()
  }

  function onScroll(e: UiEvent) {
    const g = chartData()
    if (!g.scale) return
    const { x, y } = eventPoint(e)
    if (!inPlot(x, y)) return
    const dy = e.dy ?? 0
    if (!dy) return
    zoomAt(dy > 0 ? 1.15 : 1 / 1.15, x, y)
  }

  // --- panel UI --------------------------------------------------------------

  function fmtTime(t: number | null): string {
    if (!t) return "—"
    return new Date(t).toLocaleString(lang === "ru" ? "ru-RU" : "en-US")
  }

  function legendItem(color: Color, text: string, opacity?: number): UiNode {
    return ui.row({ gap: 4, align: "center" }, [
      ui.text("●", { size: 11, color, opacity }),
      ui.text(text, { size: 11, color: "text-weak" }),
    ])
  }

  function buildPanel(view: View, props: PanelProps): UiNode {
    const l = L()
    const width = Math.max(280, props.width || 400)
    const contentW = Math.max(240, width - 24)
    const yAxisW = 28
    const chartW = Math.max(160, contentW - yAxisW - 4)
    // Высота canvas считается из ширины, чтобы viewBox масштабировался равномерно
    // и круглые точки не превращались в эллипсы при изменении ширины окна.
    const chartH = Math.max(120, Math.round((chartW * H) / W))

    const visible = visibleModels()
    const frontier = frontierModels()
    const provs = providerList()
    const activeProv = provs.includes(provider) ? provider : ""
    const inactiveUnplottable = visible.filter(
      (mm) => !isTextModel(mm) && !(mm.unit === "tokens" && mm.blended !== null && mm.quality > 0),
    )
    const hasInactive = visible.some((mm) => !isTextModel(mm))
    const tieredCount = models.filter((m) => m.tiered).length
    const selected = models.find((m) => m.modelID === selectedID) ?? null
    const hovered = hoverID ? (models.find((m) => m.modelID === hoverID) ?? null) : null
    const qs = qualitySource ?? DEFAULT_QUALITY_SOURCE

    const g = chartData()
    const shapes = buildShapes(g)

    const children: UiNode[] = []

    // Header: only the title and the language toggle.
    children.push(
      ui.row({ w: "full", gap: 6, align: "center", wrap: true }, [
        ui.text("TeamoRouter · Pareto frontier", { size: 14, weight: "semibold", grow: 1 }),
        ui.segmented({
          items: [
            { id: "en", label: "EN" },
            { id: "ru", label: "RU" },
          ],
          value: lang,
          showLabels: true,
          label: l.language,
          onChange: (e) => setLang(e.value === "en" ? "en" : "ru"),
        }),
      ]),
    )

    // Data block: the snapshot timestamp plus the two actions that fetch site data
    // ("Refresh prices" updates prices only; "Sync models" also adds new models to quality.json).
    children.push(
      ui.col({ w: "full", gap: 6 }, [
        ui.text(l.snapshotLine(fmtTime(at), visible.length, frontier.length, tieredCount), {
          size: 12,
          color: "text-weak",
          tabular: true,
          wrap: true,
        }),
        ui.row({ w: "full", gap: 6, align: "center", wrap: true }, [
          ui.button({
            text: l.refresh,
            size: "small",
            disabled: loading || updating,
            loading: loading,
            help: l.refreshTitle,
            onPress: () => {
              void refresh()
            },
          }),
          ui.button({
            text: l.updateModels,
            size: "small",
            variant: "ghost",
            disabled: loading || updating,
            loading: updating,
            help: l.updateModelsTitle,
            onPress: () => {
              void updateModels()
            },
          }),
        ]),
      ]),
    )

    if (updateInfo) {
      children.push(
        ui.box({ w: "full", pad: 6, radius: 8, fill: "status-success-bg" }, [
          ui.text(l.updateDone(updateInfo.total, updateInfo.added), { size: 12, color: "status-success", wrap: true }),
        ]),
      )
    }

    // Filters
    children.push(
      ui.row({ w: "full", gap: 6, align: "center" }, [
        ui.select({
          value: activeProv,
          options: [{ value: "", label: l.allProviders }, ...provs.map((p) => ({ value: p, label: p }))],
          w: 150,
          help: l.allProviders,
          onChange: (e) => {
            provider = e.value ?? ""
            resetFilterView()
            changed.Fire()
          },
        }),
        ui.field({
          editor: searchEditor,
          placeholder: l.searchPlaceholder,
          size: "small",
          grow: 1,
          minW: 110,
          clearable: searchEditor.Text().length > 0,
        }),
      ]),
    )

    children.push(
      ui.row({ w: "full", gap: 12, wrap: true, align: "center" }, [
        ui.checkbox({
          text: l.free,
          checked: showFree,
          onChange: (e) => {
            showFree = !!e.checked
            resetFilterView()
            changed.Fire()
          },
        }),
        ui.checkbox({
          text: l.textOnly,
          checked: textOnly,
          help: l.textOnlyTitle,
          onChange: (e) => {
            textOnly = !!e.checked
            resetFilterView()
            changed.Fire()
          },
        }),
        ui.checkbox({
          text: l.tieredOnly,
          checked: tieredOnly,
          help: l.tieredOnlyTitle,
          onChange: (e) => {
            tieredOnly = !!e.checked
            resetFilterView()
            changed.Fire()
          },
        }),
      ]),
    )

    // Legend
    children.push(
      ui.row({ w: "full", gap: 12, wrap: true, align: "center" }, [
        legendItem(CYAN, l.legendFrontier),
        legendItem(PURPLE, l.legendTier),
        legendItem("text-weaker", l.legendFree),
        textOnly && hasInactive ? legendItem("text-weaker", l.legendInactive, 0.6) : null,
      ]),
    )

    // Error
    if (error) {
      children.push(
        ui.row({ w: "full", gap: 8, align: "center", pad: 6, radius: 8, fill: "status-danger-bg" }, [
          ui.text(l.error + error, { size: 12, color: "status-danger", grow: 1, wrap: true }),
          ui.button({
            text: l.retry,
            size: "small",
            onPress: () => {
              void load()
            },
          }),
        ]),
      )
    }

    // Chart toolbar
    children.push(
      ui.row({ w: "full", gap: 4, align: "center" }, [
        ui.text(l.zoomHint, { size: 10, color: "text-weaker", grow: 1, wrap: true }),
        ui.iconButton({
          icon: "plus",
          label: l.zoomIn,
          size: "small",
          disabled: !g.scale,
          onPress: () => zoomBy(1 / 1.4),
        }),
        ui.iconButton({
          icon: "minus",
          label: l.zoomOut,
          size: "small",
          disabled: !g.scale,
          onPress: () => zoomBy(1.4),
        }),
        ui.iconButton({
          icon: "rotate-ccw",
          label: l.zoomReset,
          size: "small",
          disabled: chartView === null,
          onPress: () => {
            chartView = null
            changed.Fire()
          },
        }),
      ]),
    )

    // Chart
    if (g.scale) {
      const s = g.scale
      const yPadTop = Math.max(0, (PAD.t / H) * chartH - 6)
      const yPadBottom = Math.max(0, (PAD.b / H) * chartH - 6)
      const qDesc = [...g.qTicks].reverse()
      const xLabels: UiNode[] = g.priceTicks.map((t) => {
        const left = Math.max(0, Math.min(chartW - 28, (s.px(t) / W) * chartW - 12))
        return ui.text(fmt(t), { size: 10, color: "text-weaker", tabular: true, pin: { left, top: 0 } })
      })
      if (g.freeInView) {
        const left = Math.max(0, Math.min(chartW - 28, (s.px(0) / W) * chartW - 12))
        xLabels.push(ui.text("Free", { size: 10, color: "text-weaker", pin: { left, top: 0 } }))
      }
      children.push(
        ui.col({ w: "full", gap: 2 }, [
          ui.text(l.qualityAxis, { size: 10, color: "text-weaker", pl: 2 }),
          ui.row({ w: "full", gap: 4, align: "start" }, [
            ui.col(
              { w: yAxisW, h: chartH, pt: yPadTop, pb: yPadBottom, justify: "between", align: "end" },
              qDesc.map((q) => ui.text(String(q), { size: 10, color: "text-weaker", tabular: true })),
            ),
            ui.col({ gap: 2, grow: 1, minW: 0 }, [
              ui.canvas({
                w: "full",
                h: chartH,
                aspect: CHART_ASPECT,
                viewBox: [W, H],
                shapes,
                cursor: dragging ? "grabbing" : "crosshair",
                label: l.aria,
                onPointerDown,
                onPointerMove,
                onPointerUp,
                onScroll,
              }),
              ui.box({ w: "full", h: 14 }, xLabels),
              ui.text(l.priceAxis, { size: 10, color: "text-weaker", textAlign: "center", w: "full" }),
            ]),
          ]),
        ]),
      )
    } else {
      children.push(
        ui.box({ w: "full", h: chartH, center: true, fill: "bg-weak", radius: 6 }, [
          ui.text(l.noModels, { size: 12, color: "text-weak" }),
        ]),
      )
    }

    // Hover info / hint
    if (hovered) {
      const hm = hovered
      children.push(
        ui.row({ w: "full", gap: 6, align: "center", wrap: true, pad: 6, radius: 6, fill: "surface-2" }, [
          ui.text(hm.name, { size: 12, weight: "semibold", color: hm.tiered ? PURPLE : CYAN, wrap: true }),
          ui.text(
            `${hm.provider} · ${l.context} ${hm.context} · ${l.qualityCol} ${hm.quality}/100 · ${l.priceCol} ${
              (hm.blended ?? 0) <= 0 ? l.freePrice : fmt(hm.blended)
            } · ${l.valueCol} ${hm.value !== null ? hm.value.toFixed(1) : "—"} · ${l.discountCol} ${
              hm.discount !== null ? `${hm.discount}%` : "—"
            }`,
            { size: 11, color: "text-weak", tabular: true, wrap: true },
          ),
        ]),
      )
    } else if (g.scale) {
      children.push(ui.text(l.clickHint, { size: 11, color: "text-weaker", wrap: true }))
    }

    // Selected model card
    if (selected) {
      const m = selected
      const card: UiNode[] = []
      card.push(
        ui.row({ w: "full", gap: 8, align: "start" }, [
          ui.col({ gap: 2, grow: 1, minW: 0 }, [
            ui.text(m.name, { size: 14, weight: "semibold", wrap: true }),
            ui.text(m.provider, { size: 12, color: "text-weak" }),
          ]),
          ui.iconButton({
            icon: "x",
            label: l.closeCard,
            size: "small",
            variant: "ghost",
            onPress: () => selectModel(null),
          }),
        ]),
      )

      const metricRows: Array<[string, UiNode]> = [
        [
          l.cQuality,
          ui.rich([{ text: `${m.quality} / 100`, href: qs.url, underline: true, color: "text-interactive" }], {
            size: 12,
            tabular: true,
            help: l.qualityLinkTitle(qs.name),
            label: l.qualityLinkAria(m.quality, qs.name),
            onLink: (e) => {
              if (e.href) System.OpenExternal(e.href)
            },
          }),
        ],
        [l.cInput, ui.text(fmt(m.input), { size: 12, tabular: true })],
        [l.cOutput, ui.text(fmt(m.output), { size: 12, tabular: true })],
        [l.cTotal, ui.text(fmt(m.blended), { size: 12, tabular: true })],
        [l.cValue, ui.text(m.value !== null ? m.value.toFixed(1) : "—", { size: 12, tabular: true })],
        [l.cDiscount, ui.text(m.discount !== null ? `${m.discount}%` : "—", { size: 12, tabular: true })],
        [l.cContext, ui.text(m.context, { size: 12, tabular: true })],
      ]
      for (const [label, node] of metricRows) {
        card.push(
          ui.row({ w: "full", gap: 8, align: "center" }, [
            ui.text(label, { size: 12, color: "text-weak", w: 110 }),
            node,
          ]),
        )
      }

      if (m.tiered) {
        card.push(
          ui.col({ w: "full", gap: 2, pad: 8, radius: 6, fill: "surface-2", border: PURPLE, borderWidth: 1 }, [
            ui.text(l.tierTitle, { size: 12, weight: "semibold", color: PURPLE }),
            ui.text(l.tierDesc, { size: 11, color: "text-base", wrap: true }),
            ui.text(
              `${l.tierThreshold} ${
                m.tiers?.[0]?.thresholdTokens ? `>${fmtCtx(m.tiers[0].thresholdTokens)}` : "—"
              } · in ${fmtMul(m.tiers?.[0]?.inputMultiplier ?? 1)} · out ${fmtMul(
                m.tiers?.[0]?.outputMultiplier ?? 1,
              )}`,
              { size: 11, tabular: true, wrap: true },
            ),
            ui.text(tierExample(m, l.tierExample), { size: 11, color: "text-weak", wrap: true }),
          ]),
        )
      }

      children.push(
        ui.col(
          {
            w: "full",
            gap: 6,
            pad: 10,
            radius: 12,
            fill: "surface-1",
            border: m.tiered ? PURPLE : CYAN,
            borderWidth: 1,
          },
          card,
        ),
      )
    }

    // Frontier top list
    const frontierSorted = [...frontier].sort((a, b) => (a.blended ?? 0) - (b.blended ?? 0))
    children.push(
      ui.collapsible(
        {
          title: l.frontierTop(frontierSorted.length),
          open: showFrontier,
          size: "small",
          onToggle: (e) => {
            showFrontier = !!e.open
            changed.Fire()
          },
        },
        [
          ui.col(
            { gap: 2, pt: 4 },
            frontierSorted.map((fm) =>
              ui.row(
                {
                  key: `f:${fm.modelID}`,
                  w: "full",
                  gap: 6,
                  align: "center",
                  wrap: true,
                  px: 4,
                  py: 2,
                  radius: 4,
                  hover: "surface-hover",
                  cursor: "pointer",
                  onPress: () => selectModel(fm.modelID),
                },
                [
                  ui.text(fm.name, {
                    size: 12,
                    weight: selectedID === fm.modelID ? "semibold" : "medium",
                    color: selectedID === fm.modelID ? AMBER : "text-base",
                    wrap: true,
                    grow: 1,
                  }),
                  ui.text(
                    `${fm.quality} ${l.pts} · ${fmt(fm.blended)} ${l.per1M}${
                      fm.tiered ? " · " + tierLabel(fm, l.wholeContext) : ""
                    }`,
                    { size: 11, color: fm.tiered ? PURPLE : "text-weak", tabular: true, wrap: true },
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    )

    // Context-tiered list
    const tieredModels = models
      .filter((mm) => mm.tiered)
      .sort((a, b) => (a.blended ?? Infinity) - (b.blended ?? Infinity))
    children.push(
      ui.collapsible(
        {
          title: l.tierListTitle(tieredCount),
          open: showTiered,
          size: "small",
          onToggle: (e) => {
            showTiered = !!e.open
            changed.Fire()
          },
        },
        [
          tieredModels.length === 0
            ? ui.text(l.tierListEmpty, { size: 11, color: "text-weak", pt: 4 })
            : ui.col(
                { gap: 2, pt: 4 },
                tieredModels.map((tm) =>
                  ui.row(
                    {
                      key: `t:${tm.modelID}`,
                      w: "full",
                      gap: 6,
                      align: "center",
                      wrap: true,
                      px: 4,
                      py: 2,
                      radius: 4,
                      hover: "surface-hover",
                      cursor: "pointer",
                      onPress: () => selectModel(tm.modelID),
                    },
                    [
                      ui.text(tm.name, {
                        size: 12,
                        weight: "semibold",
                        color: selectedID === tm.modelID ? AMBER : "text-base",
                        wrap: true,
                      }),
                      ui.text(
                        `${fmt(tm.input)} / ${fmt(tm.output)} $/1M · ${tierLabel(tm, l.wholeContext)}`,
                        { size: 11, color: "text-weak", tabular: true, wrap: true },
                      ),
                    ],
                  ),
                ),
              ),
        ],
      ),
    )

    // Inactive models list
    if (inactiveUnplottable.length > 0) {
      const inactiveSorted = [...inactiveUnplottable].sort((a, b) => a.name.localeCompare(b.name))
      children.push(
        ui.collapsible(
          {
            title: `${l.inactiveTitle} ${inactiveSorted.length}`,
            open: showInactive,
            size: "small",
            onToggle: (e) => {
              showInactive = !!e.open
              changed.Fire()
            },
          },
          [
            ui.col(
              { gap: 2, pt: 4 },
              inactiveSorted.map((im) =>
                ui.row({ key: `i:${im.modelID}`, w: "full", gap: 6, wrap: true, align: "center" }, [
                  ui.text(im.name, { size: 12, color: "text-weak", wrap: true }),
                  ui.text(`${im.provider} · ${im.unit}`, { size: 11, color: "text-weaker", tabular: true }),
                ]),
              ),
            ),
          ],
        ),
      )
    }

    // Footer: plugin itself – version badge and the update check, with its result banners.
    children.push(
      ui.row({ w: "full", gap: 6, align: "center", wrap: true, pt: 6 }, [
        pluginVersion
          ? ui.text(`v${pluginVersion}`, { size: 11, color: "text-weaker", tabular: true, grow: 1 })
          : ui.spacer(),
        ui.button({
          text: l.checkUpdates,
          size: "small",
          variant: "ghost",
          disabled: loading || updating || checkingUpdate,
          loading: checkingUpdate,
          help: l.checkUpdatesTitle,
          onPress: () => {
            void checkForUpdates()
          },
        }),
      ]),
    )

    if (updateCheck && !checkingUpdate) {
      if (updateCheck.updateAvailable) {
        children.push(
          ui.box({ w: "full", pad: 6, radius: 8, fill: "bg-weak" }, [
            ui.col({ gap: 2 }, [
              ui.text(l.updateAvailable(updateCheck.latest, updateCheck.current), { size: 12, color: "text-base", wrap: true }),
              ui.rich([{ text: l.openRepo, href: updateCheck.url, underline: true, color: "text-interactive" }], {
                size: 12,
                onLink: (e) => {
                  if (e.href) System.OpenExternal(e.href)
                },
              }),
            ]),
          ]),
        )
      } else {
        children.push(
          ui.box({ w: "full", pad: 6, radius: 8, fill: "status-success-bg" }, [
            ui.text(l.upToDate(updateCheck.current), { size: 12, color: "status-success", wrap: true }),
          ]),
        )
      }
    }

    if (updateCheckError && !checkingUpdate) {
      children.push(
        ui.box({ w: "full", pad: 6, radius: 8, fill: "status-danger-bg" }, [
          ui.text(l.updateCheckFailed(updateCheckError), { size: 12, color: "status-danger", wrap: true }),
        ]),
      )
    }

    return ui.col({ w: "full", h: "full", pad: 12, gap: 10, scrollY: true }, children)
  }

  function renderPanel(view: View, props: PanelProps): UiNode | null {
    const version = `${changed.Version()}:${langStore.Version()}:${searchEditor.Version()}:${Math.round(
      props.width,
    )}:${view.dark ? 1 : 0}`
    return view.Memo("teamo-pareto-panel", version, () => buildPanel(view, props))
  }

  // --- contributions ---------------------------------------------------------

  ctx.AddPanel({
    id: "pareto",
    title: "Pareto frontier",
    description: "TeamoRouter price/quality",
    icon: "server",
    order: 40,
    width: 440,
    first: true,
    fallback: true,
    mobile: { title: "Pareto frontier", order: 40, kind: "menu", icon: "server" },
    render: renderPanel,
    onFocus: () => {
      if (!lastLoadedAt || Date.now() - lastLoadedAt > 60_000) void load()
    },
  })

  ctx.AddMenuItem({
    menu: "session.panel",
    id: "open",
    title: "Pareto frontier",
    icon: "server",
    order: 40,
    description: "TeamoRouter price/quality",
    keybind: `${ctx.id}.open-pareto`,
    opened: (sessionId) => Layout.PanelState("pareto", sessionId) !== "closed",
    run: (target) => {
      Layout.OpenPanel("pareto", target ? { sessionId: target } : undefined)
    },
  })

  ctx.AddCommand({
    id: "open-pareto",
    title: "Pareto frontier – TeamoRouter price/quality",
    description: "Open the TeamoRouter price/quality Pareto frontier panel",
    keywords: "teamo teamorouter price quality pareto tiered context",
    section: "model",
    slash: { name: "pareto" },
    bind: "mod+shift+p",
    run: () => {
      Layout.OpenPanel("pareto")
    },
  })

  ctx.AddSlot({
    id: "header",
    at: "session.header",
    order: 50,
    render: () =>
      ui.button({
        text: "Pareto",
        size: "small",
        variant: "ghost",
        help: "Pareto frontier – TeamoRouter price/quality",
        onPress: () => Layout.OpenPanel("pareto"),
      }),
  })

  // --- initial load ----------------------------------------------------------

  void load()
  Server.Connected.Connect((connected) => {
    if (connected) void load()
  })
})
