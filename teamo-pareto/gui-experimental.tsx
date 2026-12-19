import { For, createMemo, createSignal, onMount, Show } from "solid-js"
import { Command, MenuItem, Panel, Plugin, Slot, type PanelTab } from "@opencode/plugin/gui"
import { TeamoRpc, type ModelWire } from "./rpc"

// ---------------------------------------------------------------------------
// i18n (EN / RU), выбор сохраняется в localStorage
// ---------------------------------------------------------------------------

type Lang = "en" | "ru"
const LANG_KEY = "teamo-pareto:lang"

function readLang(): Lang {
  try {
    const v = localStorage.getItem(LANG_KEY)
    if (v === "en" || v === "ru") return v
  } catch {
    // localStorage недоступен – используем значение по умолчанию
  }
  return "ru"
}

const [lang, setLang] = createSignal<Lang>(readLang())

function setLangPersist(v: Lang) {
  setLang(v)
  try {
    localStorage.setItem(LANG_KEY, v)
  } catch {
    // игнорируем – язык действует до перезагрузки
  }
}

const STRINGS = {
  ru: {
    updateModels: "Обновить модели",
    updateModelsTitle: "Перечитать список моделей с teamorouter.com",
    refresh: "Обновить",
    refreshTitle: "Обновить цены",
    updateDone: (total: number, added: number) =>
      `Моделей: ${total}. Добавлено новых: ${added}${added ? " (им присвоена базовая оценка качества)" : ""}.`,
    snapshotLine: (t: string, n: number, f: number, c: number) =>
      `Снапшот: ${t} · моделей: ${n} · на фронтьере: ${f} · с тарифами по контексту: ${c}`,
    allProviders: "Все провайдеры",
    searchPlaceholder: "Поиск модели…",
    free: "Free-модели (цена ~0)",
    textOnly: "Только текстовые (LLM)",
    textOnlyTitle: "Скрыть image/video-модели – оставить только модели с токеновой тарификацией",
    tieredOnly: "С надбавкой за длинный контекст",
    tieredOnlyTitle: "Модели, у которых цены входа/выхода свыше порога контекста умножаются (например ×2 свыше 272K токенов)",
    legendFrontier: "фронтьер",
    legendTier: "тариф по контексту (цены свыше порога умножаются)",
    legendFree: "free",
    error: "Ошибка: ",
    retry: "Повторить",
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
    clickHint: "нажмите для деталей",
    cQuality: "Качество",
    cInput: "Вход $/1M",
    cOutput: "Выход $/1M",
    cTotal: "Сумма $/1M",
    cValue: "Цена/качество",
    cDiscount: "Скидка",
    cContext: "Контекст",
    tierTitle: "Тарифы по длине контекста",
    tierDesc: "Базовые цены действуют до порога; свыше него применяются множители.",
    tierThreshold: "Порог:",
    tierExample: (a: string, b: string) => `Пример: контекст 500K → in ${a} / out ${b} $/1M`,
    frontierTop: (n: number) => `Топ на фронтьере (${n})`,
    pts: "очков",
    tierListTitle: (n: number) => `Тарифы по длине контекста (${n})`,
    tierListEmpty: "Нет моделей с контекстными тарифами.",
  },
  en: {
    updateModels: "Update models",
    updateModelsTitle: "Re-read the model list from teamorouter.com",
    refresh: "Refresh",
    refreshTitle: "Refresh prices",
    updateDone: (total: number, added: number) =>
      `Models: ${total}. Newly added: ${added}${added ? " (base quality score assigned)" : ""}.`,
    snapshotLine: (t: string, n: number, f: number, c: number) =>
      `Snapshot: ${t} · models: ${n} · on frontier: ${f} · context-tiered: ${c}`,
    allProviders: "All providers",
    searchPlaceholder: "Search model…",
    free: "Free models (price ≈ 0)",
    textOnly: "Text-only (LLM)",
    textOnlyTitle: "Hide image/video models – keep token-priced models only",
    tieredOnly: "Long-context surcharge",
    tieredOnlyTitle: "Models whose input/output prices are multiplied above a context threshold (e.g. ×2 above 272K tokens)",
    legendFrontier: "frontier",
    legendTier: "context tier (prices above the threshold are multiplied)",
    legendFree: "free",
    error: "Error: ",
    retry: "Retry",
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
    clickHint: "click for details",
    cQuality: "Quality",
    cInput: "Input $/1M",
    cOutput: "Output $/1M",
    cTotal: "Total $/1M",
    cValue: "Price/quality",
    cDiscount: "Discount",
    cContext: "Context",
    tierTitle: "Context-tiered pricing",
    tierDesc: "Base prices apply below the threshold; above it, multipliers are applied.",
    tierThreshold: "Threshold:",
    tierExample: (a: string, b: string) => `Example: 500K context → in ${a} / out ${b} $/1M`,
    frontierTop: (n: number) => `Frontier top (${n})`,
    pts: "pts",
    tierListTitle: (n: number) => `Context-tiered pricing (${n})`,
    tierListEmpty: "No context-tiered models.",
  },
} as const

const L = () => STRINGS[lang()]

// ---------------------------------------------------------------------------
// Pareto frontier computation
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

const fmt = (v: number | null) => (v === null ? "—" : v >= 1 ? `$${v}` : `$${v.toFixed(v < 0.01 ? 4 : 2)}`)

const fmtCtx = (tokens: number | null) => {
  if (!tokens) return "—"
  return tokens >= 1_000_000 ? `${Number((tokens / 1_000_000).toFixed(1))}M` : `${Math.round(tokens / 1000)}K`
}

const fmtMul = (n: number) => `×${String(n).replace(/\.0+$/, "")}`

const tierLabel = (m: ModelWire): string => {
  const t = m.tiers?.[0]
  if (!t) return ""
  const th = t.thresholdTokens ? `>${fmtCtx(t.thresholdTokens)}` : L().wholeContext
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

const tierExample = (m: ModelWire): string => {
  const inV = m.input !== null ? fmt(m.input * tierMulIn(m)) : "—"
  const outV = m.output !== null ? fmt(m.output * tierMulOut(m)) : "—"
  return L().tierExample(inV, outV)
}

const pointTitle = (m: ModelWire): string => {
  const l = L()
  const price = (m.blended ?? 0) <= 0 ? l.freePrice : `${fmt(m.blended)} ${l.per1M}`
  return `${m.name} · ${m.provider}\n${l.cQuality} ${m.quality}/100 · ${l.priceCol} ${price}\n${l.valueCol} ${m.value?.toFixed(1) ?? "—"} · ${l.discountCol} ${m.discount ?? "—"}%\n(${l.clickHint})`
}

// ---------------------------------------------------------------------------
// Chart
// ---------------------------------------------------------------------------

const W = 640
const H = 460
const PAD = { l: 64, r: 16, t: 24, b: 44 }

interface ChartPoint {
  m: ModelWire
  x: number
  y: number
  frontier: boolean
}

function Chart(props: { models: ModelWire[]; frontier: ModelWire[]; selectedID: string | null; onSelect(id: string): void }) {
  const [hover, setHover] = createSignal<{ m: ModelWire; x: number; y: number } | null>(null)
  // На график попадают только токенные модели (ось X – $ за 1M токенов).
  const displayed = createMemo(() =>
    props.models.filter((m) => m.blended !== null && m.blended >= 0 && m.unit === "tokens" && m.quality > 0),
  )
  const frontierIDs = createMemo(() => new Set(props.frontier.map((m) => m.modelID)))

  const scale = createMemo(() => {
    const list = displayed()
    if (!list.length) return null
    const prices = list.map((m) => m.blended ?? 0).filter((v) => v > 0)
    const qMax = 100
    const qMin = Math.max(0, Math.floor(Math.min(...list.map((m) => m.quality)) / 10) * 10 - 10)
    const pMin = Math.min(...prices)
    const pMax = Math.max(...prices)
    const logMin = Math.log10(pMin)
    const logMax = Math.log10(pMax)
    const span = logMax - logMin || 1
    return {
      qMin,
      qMax,
      logMin,
      logMax,
      // Free-модели (цена ~0) рисуются в крайней левой позиции.
      px: (price: number) =>
        price > 0 ? PAD.l + ((Math.log10(price) - logMin) / span) * (W - PAD.l - PAD.r) : PAD.l,
      py: (quality: number) => H - PAD.b - ((quality - qMin) / (qMax - qMin)) * (H - PAD.t - PAD.b),
    }
  })

  const points = createMemo<ChartPoint[]>(() => {
    const s = scale()
    if (!s) return []
    // Разводим совпадающие координаты, чтобы точки не лежали друг на друге.
    const groups = new Map<string, ChartPoint[]>()
    const raw = displayed().map((m) => {
      const x = s.px(m.blended ?? 0)
      const y = s.py(m.quality)
      return { m, x0: x, y0: y, frontier: frontierIDs().has(m.modelID) }
    })
    for (const p of raw) {
      const key = `${p.x0.toFixed(0)}:${p.y0.toFixed(0)}`
      const arr = groups.get(key) ?? []
      arr.push(p as ChartPoint)
      groups.set(key, arr)
    }
    const out: ChartPoint[] = []
    for (const arr of groups.values()) {
      const n = arr.length
      arr.forEach((p, i) => {
        const dx = n > 1 ? (i - (n - 1) / 2) * 4 : 0
        const dy = n > 1 ? (i % 2 === 0 ? -3 : 3) : 0
        out.push({ m: p.m, x: p.x0 + dx, y: p.y0 + dy, frontier: p.frontier })
      })
    }
    return out
  })

  const frontierPath = createMemo(() => {
    const s = scale()
    if (!s) return ""
    const f = props.frontier
      .filter((m) => m.blended !== null)
      .sort((a, b) => (a.blended ?? 0) - (b.blended ?? 0))
    if (!f.length) return ""
    return f
      .map((m, i) => `${i === 0 ? "M" : "L"}${s.px(m.blended ?? 0).toFixed(1)},${s.py(m.quality).toFixed(1)}`)
      .join(" ")
  })

  const priceTicks = createMemo(() => {
    const s = scale()
    if (!s) return []
    const ticks: number[] = []
    for (let e = Math.ceil(s.logMin); e <= Math.floor(s.logMax); e++) {
      const v = Math.pow(10, e)
      if (s.px(v) > W - PAD.r + 1) break
      ticks.push(v)
    }
    return ticks
  })

  const hasFree = createMemo(() => displayed().some((m) => (m.blended ?? 1) <= 0))

  // Подписи фронтьера: без наложений и с выравниванием у правого края.
  const frontierLabels = createMemo(() => {
    const s = scale()
    if (!s) return []
    const f = [...props.frontier]
      .filter((m) => m.blended !== null)
      .sort((a, b) => (a.blended ?? 0) - (b.blended ?? 0))
    const out: Array<{ m: ModelWire; x: number; y: number; anchor: "start" | "end" }> = []
    let lastY = -Infinity
    for (const m of f) {
      const x = s.px(m.blended ?? 0)
      const y = s.py(m.quality)
      const anchor = x > W - 170 ? "end" : "start"
      const lx = anchor === "end" ? x - 8 : x + 8
      let ly = y - 7
      if (ly - lastY < 12) ly = lastY + 12
      if (ly > H - PAD.b - 4) continue
      lastY = ly
      out.push({ m, x: lx, y: ly, anchor })
    }
    return out
  })

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={L().aria}>
      <Show when={scale()}>
        {(s) => (
          <g>
            {[0, 25, 50, 75, 100].map((q) => (
              <g>
                <line x1={PAD.l} y1={s().py(q)} x2={W - PAD.r} y2={s().py(q)} stroke="#3a3a45" stroke-width="0.5" />
                <text x={PAD.l - 8} y={s().py(q) + 4} text-anchor="end" fill="#8a8a95" font-size="11">
                  {q}
                </text>
              </g>
            ))}
            <text x={PAD.l - 8} y={PAD.t - 6} text-anchor="end" fill="#8a8a95" font-size="11">{L().qualityAxis}</text>
            <For each={priceTicks()}>
              {(t) => (
                <g>
                  <line x1={s().px(t)} y1={H - PAD.b} x2={s().px(t)} y2={H - PAD.b + 4} stroke="#3a3a45" />
                  <text x={s().px(t)} y={H - PAD.b + 18} text-anchor="middle" fill="#8a8a95" font-size="10">{fmt(t)}</text>
                </g>
              )}
            </For>
            <Show when={hasFree()}>
              <text x={PAD.l} y={H - PAD.b + 18} text-anchor="middle" fill="#6b7280" font-size="10">Free</text>
            </Show>
            <text x={(PAD.l + W - PAD.r) / 2} y={H - 4} text-anchor="middle" fill="#8a8a95" font-size="11">
              {L().priceAxis}
            </text>
          </g>
        )}
      </Show>

      <Show when={frontierPath()}>
        <path d={frontierPath()} fill="none" stroke="#22d3ee" stroke-width="2" stroke-linejoin="round" opacity="0.9" />
      </Show>

      <For each={points()}>
        {(p) => {
          // Реактивный аксессор: цвет и радиус обновляются при смене selectedID.
          const selected = () => props.selectedID === p.m.modelID
          const color = () =>
            selected() ? "#f59e0b" : p.frontier ? "#22d3ee" : (p.m.blended ?? 1) <= 0 ? "#4b5563" : p.m.tiered ? "#a78bfa" : "#71717a"
          const r = () => (selected() ? 7 : p.frontier ? 5 : 4)
          return (
            <g
              ref={(el) => {
                el.addEventListener("click", () => props.onSelect(p.m.modelID))
                el.addEventListener("mouseenter", () => setHover({ m: p.m, x: p.x, y: p.y }))
                el.addEventListener("mouseleave", () => setHover(null))
              }}
              style={{ cursor: "pointer" }}
            >
              <title>{pointTitle(p.m)}</title>
              <circle cx={p.x} cy={p.y} r={r() + 7} fill="transparent" style={{ "pointer-events": "all" }} />
              <circle cx={p.x} cy={p.y} r={r()} fill={color()} stroke={p.frontier ? "#0f172a" : "none"} stroke-width="1" style={{ "pointer-events": "none" }} />
              <Show when={p.m.tiered}>
                <text
                  x={p.x}
                  y={p.y - 12}
                  text-anchor="middle"
                  fill={selected() ? "#f59e0b" : "#a78bfa"}
                  font-size="8"
                  style={{ "pointer-events": "none" }}
                >
                  {`×${p.m.tiers?.[0]?.inputMultiplier ?? 1}`}
                </text>
              </Show>
            </g>
          )
        }}
      </For>

      <For each={frontierLabels()}>
        {(l) => (
          <text x={l.x} y={l.y} text-anchor={l.anchor} fill={props.selectedID === l.m.modelID ? "#f59e0b" : "#22d3ee"} font-size="9" style={{ "pointer-events": "none" }}>
            {l.m.name}
          </text>
        )}
      </For>
      </svg>
      <Show when={hover()}>
        {(h) => {
          const m = h().m
          const tiered = !!(m.tiers?.length)
          const left = Math.min(62, (h().x / W) * 100 + 2)
          const top = Math.max(2, (h().y / H) * 100 - 18)
          return (
            <div
              style={{
                position: "absolute",
                left: `${left}%`,
                top: `${top}%`,
                "max-width": "240px",
                "min-width": "150px",
                padding: "7px 9px",
                background: "#1e1e28",
                border: `1px solid ${tiered ? "#a78bfa" : "#22d3ee"}`,
                "border-radius": "6px",
                color: "#e4e4e7",
                "font-size": "12px",
                "line-height": "1.45",
                "pointer-events": "none",
                "box-shadow": "0 4px 16px rgba(0,0,0,0.5)",
                "z-index": 10,
              }}
            >
              <div style={{ "font-weight": 600, color: tiered ? "#a78bfa" : "#22d3ee", "white-space": "normal", "word-break": "break-word" }}>{m.name}</div>
              <div style={{ color: "#a1a1aa" }}>{m.provider} · {L().context} {m.context}</div>
              <div>{L().qualityCol} <b>{m.quality}</b>/100 · {L().priceCol} <b>{(m.blended ?? 0) <= 0 ? L().freePrice : fmt(m.blended)}</b>{(m.blended ?? 1) > 0 ? "/1M" : ""}</div>
              <div>{L().valueCol} <b>{m.value?.toFixed(1) ?? "—"}</b> · {L().discountCol} <b>{m.discount ?? "—"}%</b></div>
              <Show when={tiered}>
                <div style={{ color: "#a78bfa", "margin-top": "2px" }}>{L().tierLine}{tierLabel(m)}</div>
              </Show>
            </div>
          )
        }}
      </Show>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Panel view
// ---------------------------------------------------------------------------

function ParetoPanel(props: { client: any }) {
  const [models, setModels] = createSignal<ModelWire[]>([])
  const [at, setAt] = createSignal<number | null>(null)
  const [loading, setLoading] = createSignal(true)
  const [updating, setUpdating] = createSignal(false)
  const [updateInfo, setUpdateInfo] = createSignal<{ total: number; added: number } | null>(null)
  const [error, setError] = createSignal<string | null>(null)
  const [selectedID, setSelectedID] = createSignal<string | null>(null)
  const [showFree, setShowFree] = createSignal(false)
  const [textOnly, setTextOnly] = createSignal(true)
  const [tieredOnly, setTieredOnly] = createSignal(false)
  const [provider, setProvider] = createSignal("")
  const [query, setQuery] = createSignal("")

  const providers = createMemo(() =>
    [...new Set(models().filter((m) => !textOnly() || isTextModel(m)).map((m) => m.provider))].sort(),
  )

  // Не-токенные модели (image/video/task) определяем по unit и по имени.
  const isTextModel = (m: ModelWire): boolean => {
    if (m.unit && m.unit !== "tokens") return false
    const n = m.name.toLowerCase()
    if (/\bimage|imagine|video|upscale|seedream|nano-banana|flux|imagen/.test(n)) return false
    return true
  }

  const visible = createMemo(() => {
    let list = models()
    if (!showFree()) list = list.filter((m) => !((m.blended ?? 1) < 0.01))
    if (tieredOnly()) list = list.filter((m) => m.tiered)
    if (textOnly()) list = list.filter(isTextModel)
    if (provider()) list = list.filter((m) => m.provider === provider())
    const q = query().trim().toLowerCase()
    if (q) list = list.filter((m) => m.name.toLowerCase().includes(q))
    return list
  })
  const frontier = createMemo(() => paretoFrontier(visible()))
  const tieredCount = createMemo(() => models().filter((m) => m.tiered).length)
  const selected = createMemo(() => models().find((m) => m.modelID === selectedID()) ?? null)
  // Аксессор для карточки: все обращения реактивны, поэтому карточка
  // переключается при каждом клике (без Show-коллбэка, который замирает).
  const m = () => selected() as ModelWire

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await props.client.rpc(TeamoRpc).snapshot({})
      setModels(result.prices as ModelWire[])
      setAt(result.at as number)
    } catch (e) {
      setError(String(e))
    } finally {
      setLoading(false)
    }
  }

  const refresh = async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await props.client.rpc(TeamoRpc).refresh({})
      setModels(result.prices as ModelWire[])
      setAt(result.at as number)
    } catch (e) {
      setError(String(e))
    } finally {
      setLoading(false)
    }
  }

  const updateModels = async () => {
    setUpdating(true)
    setError(null)
    setUpdateInfo(null)
    try {
      const result = await props.client.rpc(TeamoRpc).updateModels({})
      setUpdateInfo({ total: result.total as number, added: result.added as number })
      await load()
    } catch (e) {
      setError(String(e))
    } finally {
      setUpdating(false)
    }
  }

  onMount(load)

  const fmtTime = (t: number | null) => (t ? new Date(t).toLocaleString(lang() === "ru" ? "ru-RU" : "en-US") : "—")

  return (
    <div style={{ padding: "12px", display: "flex", "flex-direction": "column", gap: "10px", "font-size": "13px" }}>
      <div style={{ display: "flex", "align-items": "center", gap: "6px", "flex-wrap": "wrap" }}>
        <strong style={{ "font-size": "14px" }}>TeamoRouter · Pareto frontier</strong>
        <button onClick={() => void updateModels()} disabled={loading() || updating()} title={L().updateModelsTitle}>
          {updating() ? "…" : L().updateModels}
        </button>
        <div style={{ "margin-left": "auto", display: "flex", "align-items": "center", gap: "2px" }}>
          <button onClick={() => void refresh()} disabled={loading() || updating()} title={L().refreshTitle}>
            {loading() ? "…" : L().refresh}
          </button>
          <For each={["en", "ru"] as Lang[]}>
            {(code) => (
              <button
                onClick={() => setLangPersist(code)}
                title={code === "en" ? "English" : "Русский"}
                style={{
                  background: lang() === code ? "#22d3ee" : "transparent",
                  color: lang() === code ? "#0b0b10" : "#8a8a95",
                  border: "1px solid #3a3a45",
                  "border-radius": "5px",
                  cursor: "pointer",
                  padding: "1px 6px",
                  "font-size": "11px",
                  "font-weight": "600",
                }}
              >
                {code.toUpperCase()}
              </button>
            )}
          </For>
        </div>
      </div>
      <Show when={updateInfo()}>
        <div style={{ color: "#4ade80" }}>{L().updateDone(updateInfo()!.total, updateInfo()!.added)}</div>
      </Show>
      <div style={{ color: "#8a8a95" }}>
        {L().snapshotLine(fmtTime(at()), visible().length, frontier().length, tieredCount())}
      </div>
      <div style={{ display: "flex", gap: "6px", "flex-wrap": "wrap", "align-items": "center" }}>
        <select
          value={provider()}
          onChange={(e) => setProvider(e.currentTarget.value)}
          title={L().allProviders}
          style={{ background: "#1e1e28", color: "#e4e4e7", border: "1px solid #3a3a45", "border-radius": "6px", padding: "3px 6px", "font-size": "12px" }}
        >
          <option value="">{L().allProviders}</option>
          <For each={providers()}>{(p) => <option value={p}>{p}</option>}</For>
        </select>
        <input
          type="text"
          value={query()}
          onInput={(e) => setQuery(e.currentTarget.value)}
          placeholder={L().searchPlaceholder}
          style={{ background: "#1e1e28", color: "#e4e4e7", border: "1px solid #3a3a45", "border-radius": "6px", padding: "3px 8px", "font-size": "12px", width: "140px" }}
        />
      </div>
      <div style={{ display: "flex", gap: "14px", "flex-wrap": "wrap" }}>
        <label style={{ display: "flex", "align-items": "center", gap: "6px" }}>
          <input type="checkbox" checked={showFree()} onChange={(e) => setShowFree(e.currentTarget.checked)} />
          {L().free}
        </label>
        <label style={{ display: "flex", "align-items": "center", gap: "6px" }} title={L().textOnlyTitle}>
          <input type="checkbox" checked={textOnly()} onChange={(e) => setTextOnly(e.currentTarget.checked)} />
          {L().textOnly}
        </label>
        <label style={{ display: "flex", "align-items": "center", gap: "6px" }} title={L().tieredOnlyTitle}>
          <input type="checkbox" checked={tieredOnly()} onChange={(e) => setTieredOnly(e.currentTarget.checked)} />
          {L().tieredOnly}
        </label>
      </div>
      <div style={{ color: "#8a8a95", "font-size": "12px" }}>
        <span style={{ color: "#22d3ee" }}>●</span> {L().legendFrontier} · <span style={{ color: "#a78bfa" }}>● ×N</span> {L().legendTier} · <span style={{ color: "#4b5563" }}>●</span> {L().legendFree}
      </div>
      <Show when={error()}>
        <div style={{ display: "flex", "align-items": "center", gap: "8px" }}>
          <span style={{ color: "#f87171" }}>{L().error}{error()}</span>
          <button onClick={() => void load()}>{L().retry}</button>
        </div>
      </Show>

      <Chart models={visible()} frontier={frontier()} selectedID={selectedID()} onSelect={setSelectedID} />

      <Show when={selected()}>
        <div style={{ border: `1px solid ${m()!.tiered ? "#a78bfa" : "#22d3ee"}`, "border-radius": "8px", padding: "10px", background: "#16161d" }}>
          <strong>{m()!.name}</strong> <span style={{ color: "#8a8a95" }}>({m()!.provider})</span>
          <div style={{ display: "grid", "grid-template-columns": "auto 1fr", gap: "2px 12px", "margin-top": "6px" }}>
            <span style={{ color: "#8a8a95" }}>{L().cQuality}</span><span>{m()!.quality} / 100</span>
            <span style={{ color: "#8a8a95" }}>{L().cInput}</span><span>{fmt(m()!.input)}</span>
            <span style={{ color: "#8a8a95" }}>{L().cOutput}</span><span>{fmt(m()!.output)}</span>
            <span style={{ color: "#8a8a95" }}>{L().cTotal}</span><span>{fmt(m()!.blended)}</span>
            <span style={{ color: "#8a8a95" }}>{L().cValue}</span><span>{m()!.value !== null ? m()!.value.toFixed(1) : "—"}</span>
            <span style={{ color: "#8a8a95" }}>{L().cDiscount}</span><span>{m()!.discount !== null ? `${m()!.discount}%` : "—"}</span>
            <span style={{ color: "#8a8a95" }}>{L().cContext}</span><span>{m()!.context}</span>
          </div>
          <Show when={m()!.tiered}>
            <div style={{ "margin-top": "8px", padding: "7px 9px", background: "#1b1533", border: "1px solid #a78bfa", "border-radius": "6px", "font-size": "12px" }}>
              <div style={{ color: "#a78bfa", "font-weight": "600", "margin-bottom": "3px" }}>{L().tierTitle}</div>
              <div>{L().tierDesc}</div>
              <div style={{ "margin-top": "2px" }}>
                {L().tierThreshold} <b>{m()!.tiers?.[0]?.thresholdTokens ? `>${fmtCtx(m()!.tiers[0].thresholdTokens)}` : "—"}</b> · in <b>{fmtMul(m()!.tiers?.[0]?.inputMultiplier ?? 1)}</b> · out <b>{fmtMul(m()!.tiers?.[0]?.outputMultiplier ?? 1)}</b>
              </div>
              <div style={{ "margin-top": "2px", color: "#a1a1aa" }}>{tierExample(m()!)}</div>
            </div>
          </Show>
        </div>
      </Show>

      <details style={{ "margin-top": "4px" }}>
        <summary style={{ cursor: "pointer" }}>{L().frontierTop(frontier().length)}</summary>
        <ol style={{ "padding-left": "20px", "margin-top": "6px", display: "flex", "flex-direction": "column", gap: "3px" }}>
          <For each={[...frontier()].sort((a, b) => (a.blended ?? 0) - (b.blended ?? 0))}>
            {(fm) => (
              <li>
                <span style={{ cursor: "pointer" }} onClick={() => setSelectedID(fm.modelID)}>
                  {fm.name} – {fm.quality} {L().pts} · {fmt(fm.blended)} {L().per1M}
                  <Show when={fm.tiered}> <span style={{ color: "#a78bfa" }}>· {tierLabel(fm)}</span></Show>
                </span>
              </li>
            )}
          </For>
        </ol>
      </details>

      <details style={{ "margin-top": "2px" }}>
        <summary style={{ cursor: "pointer" }}>{L().tierListTitle(tieredCount())}</summary>
        <div style={{ "margin-top": "6px", display: "flex", "flex-direction": "column", gap: "4px", "font-size": "12px" }}>
          <Show when={tieredCount() === 0}>
            <span style={{ color: "#8a8a95" }}>{L().tierListEmpty}</span>
          </Show>
          <For each={models().filter((mm) => mm.tiered).sort((a, b) => (a.blended ?? Infinity) - (b.blended ?? Infinity))}>
            {(tm) => (
              <div style={{ display: "flex", gap: "6px", "flex-wrap": "wrap", "align-items": "baseline" }}>
                <span style={{ cursor: "pointer", color: selectedID() === tm.modelID ? "#f59e0b" : "#e4e4e7" }} onClick={() => setSelectedID(tm.modelID)}>
                  <b>{tm.name}</b>
                </span>
                <span style={{ color: "#8a8a95" }}>{fmt(tm.input)} / {fmt(tm.output)} $/1M · {tierLabel(tm)}</span>
              </div>
            )}
          </For>
        </div>
      </details>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Plugin
// ---------------------------------------------------------------------------

const tab: PanelTab = {
  id: "pareto",
  get title() {
    return "Pareto frontier"
  },
  pinned: true,
  closable: false,
  fallback: true,
}

export default Plugin.define({
  setup(ctx) {
    ctx.add(Panel, {
      id: "pareto",
      region: "side",
      mobile: { title: "Pareto frontier", order: 40, kind: "menu", icon: "server" },
      list: () => [tab],
      render: () => <ParetoPanel client={ctx.client} />,
    })

    ctx.add(MenuItem, () => {
      const session = ctx.sessions.current()
      return {
        menu: "session.panel",
        id: "open",
        title: "Pareto frontier",
        icon: "server",
        order: 40,
        description: "TeamoRouter price/quality",
        keybind: `${ctx.id}.open-pareto`,
        opened: !!session && ctx.layout.state(`${ctx.id}:pareto`, session) !== "closed",
        run: () => {
          if (session) ctx.layout.open(`${ctx.id}:pareto`, session)
        },
      }
    })

    ctx.add(Command, () => ({
      id: "open-pareto",
      title: "Pareto frontier – TeamoRouter price/quality",
      keywords: "teamo teamorouter price quality pareto tiered context",
      section: "model",
      slash: { name: "pareto" },
      bind: "mod+shift+p",
      run: () => {
        const session = ctx.sessions.current()
        if (session) ctx.layout.open(`${ctx.id}:pareto`, session)
      },
    }))

    ctx.add(Slot, {
      at: "session.header",
      order: 50,
      render: (input) => (
        <button
          type="button"
          onClick={() => ctx.layout.open(`${ctx.id}:pareto`, input.session)}
          title="Pareto frontier – TeamoRouter price/quality"
          style={{
            background: "transparent",
            border: "1px solid #3a3a45",
            "border-radius": "6px",
            color: "#22d3ee",
            cursor: "pointer",
            padding: "2px 8px",
            "font-size": "12px",
          }}
        >
          Pareto
        </button>
      ),
    })
  },
})
