import { For, createEffect, createMemo, createSignal, onMount, Show } from "solid-js"
import { Command, MenuItem, Panel, Plugin, Slot, type PanelTab } from "@opencode/plugin/gui"
import { TeamoRpc, type ModelWire, type QualitySource } from "./rpc"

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
      "Оставить модели с текстовым выводом: скрыть генерацию изображений/видео и структурированный вывод (Jev)",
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
    clickHint: "нажмите для деталей",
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
  },
  en: {
    updateModels: "Update models",
    updateModelsTitle: "Re-read the model list from teamorouter.com",
    refresh: "Refresh",
    refreshTitle: "Refresh prices",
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
      "Keep models with text output only: hide image/video generation and structured output (Jev)",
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
    clickHint: "click for details",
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
  },
} as const

const L = () => STRINGS[lang()]

const DEFAULT_QUALITY_SOURCE: QualitySource = {
  name: "Arena Agent Leaderboard",
  url: "https://arena.ai/leaderboard/agent",
}

const NON_TEXT_MODEL_RE =
  /image|imagine|upscale|video|seedream|nano[\s_-]?banana|flux|imagen|dall-?e|midjourney|\bmj\b|^jev\b|sora|\bveo\b|kling|runway/i

// ---------------------------------------------------------------------------
// Styles (scoped by tp- prefix)
// ---------------------------------------------------------------------------

const CSS = `
.tp-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 26px;
  padding: 0 10px;
  border: none;
  border-radius: 7px;
  background: #1e1e28;
  color: #e4e4e7;
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08), 0 1px 2px rgba(0, 0, 0, 0.35);
  transition-property: background-color, box-shadow, color, scale;
  transition-duration: 150ms;
  transition-timing-function: cubic-bezier(0.2, 0, 0, 1);
}
.tp-btn:hover:not(:disabled) {
  background: #272732;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.14), 0 1px 2px rgba(0, 0, 0, 0.4);
}
.tp-btn:active:not(:disabled) { scale: 0.96; }
.tp-btn:disabled { opacity: 0.55; cursor: default; }
.tp-btn:focus-visible, .tp-icon-btn:focus-visible, .tp-lang-btn:focus-visible,
.tp-link:focus-visible, .tp-text-btn:focus-visible, .tp-summary:focus-visible {
  outline: 2px solid #22d3ee;
  outline-offset: 2px;
}

.tp-icon-btn {
  display: inline-grid;
  place-items: center;
  flex: 0 0 auto;
  width: 26px;
  height: 26px;
  padding: 0;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: #8a8a95;
  cursor: pointer;
  transition-property: background-color, color, scale;
  transition-duration: 150ms;
  transition-timing-function: cubic-bezier(0.2, 0, 0, 1);
}
.tp-icon-btn:hover { background: rgba(255, 255, 255, 0.07); color: #e4e4e7; }
.tp-icon-btn:active { scale: 0.96; }

.tp-seg {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: 8px;
  background: #1e1e28;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08);
}
.tp-lang-btn {
  height: 22px;
  padding: 0 7px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: #8a8a95;
  font: inherit;
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  cursor: pointer;
  transition-property: background-color, color, scale;
  transition-duration: 150ms;
  transition-timing-function: cubic-bezier(0.2, 0, 0, 1);
}
.tp-lang-btn:hover { color: #e4e4e7; }
.tp-lang-btn[aria-pressed="true"] { background: #22d3ee; color: #0b0b10; }
.tp-lang-btn:active { scale: 0.96; }

.tp-field {
  box-sizing: border-box;
  height: 26px;
  padding: 0 8px;
  border: none;
  border-radius: 7px;
  background: #1e1e28;
  color: #e4e4e7;
  font: inherit;
  font-size: 12px;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08);
  outline: none;
  transition-property: box-shadow;
  transition-duration: 150ms;
  transition-timing-function: cubic-bezier(0.2, 0, 0, 1);
}
.tp-field::placeholder { color: #6b7280; }
.tp-field:hover { box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.15); }
.tp-field:focus { box-shadow: 0 0 0 1px #22d3ee, 0 0 0 3px rgba(34, 211, 238, 0.18); }

.tp-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #d4d4d8;
  font-size: 12px;
  line-height: 1.2;
  cursor: pointer;
}
.tp-check {
  width: 14px;
  height: 14px;
  margin: 0;
  accent-color: #22d3ee;
  cursor: pointer;
}
.tp-check:focus-visible { outline: 2px solid #22d3ee; outline-offset: 2px; }

.tp-card {
  border: 1px solid #22d3ee;
  border-radius: 16px;
  padding: 10px;
  background: #16161d;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.03), 0 8px 24px rgba(0, 0, 0, 0.35);
  scroll-margin: 8px;
}
.tp-root {
  box-sizing: border-box;
  flex: 1 1 auto;
  height: 100%;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-gutter: stable;
}
.tp-chart {
  padding: 6px 6px 2px;
  border-radius: 12px;
  background: #16161d;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07), 0 1px 2px rgba(0, 0, 0, 0.3);
}
.tp-tier-box {
  margin-top: 10px;
  padding: 8px;
  border-radius: 6px;
  background: #1b1533;
  box-shadow: inset 0 0 0 1px rgba(167, 139, 250, 0.35);
  font-size: 12px;
  line-height: 1.5;
}
.tp-muted { color: #8a8a95; }
.tp-num { font-variant-numeric: tabular-nums; }

.tp-link {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: #e4e4e7;
  font-variant-numeric: tabular-nums;
  text-decoration: underline dotted;
  text-underline-offset: 3px;
  border-radius: 3px;
  transition-property: color;
  transition-duration: 150ms;
  transition-timing-function: cubic-bezier(0.2, 0, 0, 1);
}
.tp-link:hover { color: #22d3ee; }

.tp-text-btn {
  padding: 0;
  border: none;
  border-radius: 4px;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition-property: color;
  transition-duration: 150ms;
  transition-timing-function: cubic-bezier(0.2, 0, 0, 1);
}
.tp-text-btn:hover { color: #f59e0b; }

.tp-summary {
  padding: 3px 0;
  border-radius: 4px;
  color: #a1a1aa;
  font-size: 12px;
  cursor: pointer;
  transition-property: color;
  transition-duration: 150ms;
  transition-timing-function: cubic-bezier(0.2, 0, 0, 1);
}
.tp-summary:hover { color: #e4e4e7; }

.tp-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border-radius: 8px;
  font-size: 12px;
  line-height: 1.4;
}
.tp-banner-ok { background: rgba(74, 222, 128, 0.1); color: #86efac; box-shadow: inset 0 0 0 1px rgba(74, 222, 128, 0.25); }
.tp-banner-err { background: rgba(248, 113, 113, 0.1); color: #fca5a5; box-shadow: inset 0 0 0 1px rgba(248, 113, 113, 0.3); }
`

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
    const pMin = prices.length ? Math.min(...prices) : 1
    const pMax = prices.length ? Math.max(...prices) : 1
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

  // Подписи фронтьера: каждая держится рядом со своей точкой. Если место
  // занято (другой подписью или точкой), пробуем соседние позиции, а не
  // сдвигаем подпись вниз по цепочке.
  const frontierLabels = createMemo(() => {
    const s = scale()
    if (!s) return []
    const f = [...props.frontier]
      .filter((m) => m.blended !== null)
      .sort((a, b) => (a.blended ?? 0) - (b.blended ?? 0) || b.quality - a.quality)
    const pts = points()
    const placed: Array<{ x0: number; y0: number; x1: number; y1: number }> = []
    const out: Array<{ m: ModelWire; x: number; y: number; anchor: "start" | "middle" | "end" }> = []
    const boxLeft = PAD.l + 2
    const boxRight = W - 2
    const boxTop = 2
    const boxBottom = H - PAD.b - 2
    const collides = (b: { x0: number; y0: number; x1: number; y1: number }) =>
      placed.some((p) => b.x0 < p.x1 + 2 && b.x1 > p.x0 - 2 && b.y0 < p.y1 + 1 && b.y1 > p.y0 - 1) ||
      pts.some((p) => p.x > b.x0 - 4 && p.x < b.x1 + 4 && p.y > b.y0 - 5 && p.y < b.y1 + 5)
    for (const m of f) {
      const x = s.px(m.blended ?? 0)
      const y = s.py(m.quality)
      const w = m.name.length * 5.8 + 2
      const h = 11
      const candidates: Array<{ x: number; y: number; anchor: "start" | "middle" | "end" }> = [
        { x: x - 7, y: y - 7, anchor: "end" },
        { x: x + 7, y: y - 7, anchor: "start" },
        { x, y: y - 10, anchor: "middle" },
        { x, y: y + 14, anchor: "middle" },
        { x: x + 7, y: y + 13, anchor: "start" },
        { x: x - 7, y: y + 13, anchor: "end" },
      ]
      for (const c of candidates) {
        const x0 = c.anchor === "start" ? c.x : c.anchor === "end" ? c.x - w : c.x - w / 2
        const box = { x0, y0: c.y - h, x1: x0 + w, y1: c.y + 2 }
        if (box.x0 < boxLeft || box.x1 > boxRight || box.y0 < boxTop || box.y1 > boxBottom) continue
        if (collides(box)) continue
        placed.push(box)
        out.push({ m, x: c.x, y: c.y, anchor: c.anchor })
        break
      }
    }
    return out
  })

  return (
    <div class="tp-chart">
      <div style={{ position: "relative", width: "100%" }}>
        <svg width="100%" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={L().aria}>
          <Show when={scale()}>
            {(s) => (
              <g>
                <rect
                  x={PAD.l}
                  y={PAD.t}
                  width={W - PAD.l - PAD.r}
                  height={H - PAD.t - PAD.b}
                  rx="6"
                  fill="#0f0f16"
                  stroke="rgba(255, 255, 255, 0.08)"
                  stroke-width="1"
                />
                {[0, 25, 50, 75, 100].map((q) => (
                  <g>
                    <line x1={PAD.l} y1={s().py(q)} x2={W - PAD.r} y2={s().py(q)} stroke="#30303c" stroke-width="0.5" />
                  <text x={PAD.l - 8} y={s().py(q) + 4} text-anchor="end" fill="#8a8a95" font-size="11">
                    {q}
                  </text>
                </g>
              ))}
              <text x={PAD.l - 8} y={PAD.t - 6} text-anchor="end" fill="#8a8a95" font-size="11">
                {L().qualityAxis}
              </text>
              <For each={priceTicks()}>
                {(t) => (
                  <g>
                    <line x1={s().px(t)} y1={H - PAD.b} x2={s().px(t)} y2={H - PAD.b + 4} stroke="#3a3a45" />
                    <text x={s().px(t)} y={H - PAD.b + 18} text-anchor="middle" fill="#8a8a95" font-size="10">
                      {fmt(t)}
                    </text>
                  </g>
                )}
              </For>
              <Show when={hasFree()}>
                <text x={PAD.l} y={H - PAD.b + 18} text-anchor="middle" fill="#6b7280" font-size="10">
                  Free
                </text>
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
              selected()
                ? "#f59e0b"
                : p.frontier
                  ? "#22d3ee"
                  : (p.m.blended ?? 1) <= 0
                    ? "#4b5563"
                    : p.m.tiered
                      ? "#a78bfa"
                      : "#71717a"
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
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={r()}
                  fill={color()}
                  stroke={p.frontier ? "#0f172a" : "none"}
                  stroke-width="1"
                  style={{ "pointer-events": "none" }}
                />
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
            <text
              x={l.x}
              y={l.y}
              text-anchor={l.anchor}
              fill={props.selectedID === l.m.modelID ? "#f59e0b" : "#22d3ee"}
              font-size="10"
              style={{ "pointer-events": "none" }}
            >
              {l.m.name}
            </text>
          )}
        </For>
      </svg>

      <Show when={!scale()}>
        <div
          style={{
            position: "absolute",
            inset: "0",
            display: "flex",
            "align-items": "center",
            "justify-content": "center",
            color: "#8a8a95",
            "font-size": "12px",
            "pointer-events": "none",
          }}
        >
          {L().noModels}
        </div>
      </Show>

      <Show when={hover()}>
        {(h) => {
          const m = h().m
          const tiered = !!(m.tiers?.length)
          const left = Math.min(58, Math.max(1, (h().x / W) * 100 + 2))
          const top = Math.min(62, Math.max(2, (h().y / H) * 100 - 18))
          return (
            <div
              style={{
                position: "absolute",
                left: `${left}%`,
                top: `${top}%`,
                "max-width": "240px",
                "min-width": "150px",
                padding: "8px 10px",
                background: "#1e1e28",
                border: `1px solid ${tiered ? "#a78bfa" : "#22d3ee"}`,
                "border-radius": "8px",
                color: "#e4e4e7",
                "font-size": "12px",
                "line-height": "1.45",
                "font-variant-numeric": "tabular-nums",
                "pointer-events": "none",
                "box-shadow": "0 4px 16px rgba(0,0,0,0.5)",
                "z-index": 10,
              }}
            >
              <div
                style={{
                  "font-weight": 600,
                  color: tiered ? "#a78bfa" : "#22d3ee",
                  "white-space": "normal",
                  "word-break": "break-word",
                }}
              >
                {m.name}
              </div>
              <div style={{ color: "#a1a1aa" }}>
                {m.provider} · {L().context} {m.context}
              </div>
              <div>
                {L().qualityCol} <b>{m.quality}</b>/100 · {L().priceCol}{" "}
                <b>{(m.blended ?? 0) <= 0 ? L().freePrice : fmt(m.blended)}</b>
                {(m.blended ?? 1) > 0 ? "/1M" : ""}
              </div>
              <div>
                {L().valueCol} <b>{m.value?.toFixed(1) ?? "—"}</b> · {L().discountCol}{" "}
                <b>{m.discount ?? "—"}%</b>
              </div>
              <Show when={tiered}>
                <div style={{ color: "#a78bfa", "margin-top": "2px" }}>
                  {L().tierLine}
                  {tierLabel(m)}
                </div>
              </Show>
            </div>
          )
        }}
      </Show>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Panel view
// ---------------------------------------------------------------------------

function ParetoPanel(props: { client: any }) {
  const [models, setModels] = createSignal<ModelWire[]>([])
  const [at, setAt] = createSignal<number | null>(null)
  const [qualitySource, setQualitySource] = createSignal<QualitySource | null>(null)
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

  const qs = () => qualitySource() ?? DEFAULT_QUALITY_SOURCE

  // Не-текстовые модели определяем по llm с сервера, а для старых снапшотов – по unit и имени/id.
  const isTextModel = (m: ModelWire): boolean => {
    if (typeof m.llm === "boolean") return m.llm
    if (m.unit && m.unit !== "tokens") return false
    return !NON_TEXT_MODEL_RE.test(m.modelID) && !NON_TEXT_MODEL_RE.test(m.name)
  }

  const provKey = (p: string | undefined) => (p ?? "").trim().toLowerCase() || "-"

  // Все фильтры, кроме провайдера: от этого набора зависит и список провайдеров.
  const base = createMemo(() => {
    let list = models()
    if (!showFree()) list = list.filter((m) => !((m.blended ?? 1) < 0.01))
    if (tieredOnly()) list = list.filter((m) => m.tiered)
    if (textOnly()) list = list.filter(isTextModel)
    return list
  })

  // В списке провайдеров – только те, у кого есть точки на графике
  // (без пустых пунктов от неоценённых или неподходящих моделей).
  const providers = createMemo(() =>
    [
      ...new Set(
        base()
          .filter((m) => m.unit === "tokens" && m.blended !== null && m.quality > 0)
          .map((m) => provKey(m.provider)),
      ),
    ].sort(),
  )

  createEffect(() => {
    const p = provider()
    if (p && !providers().includes(p)) setProvider("")
  })

  const visible = createMemo(() => {
    let list = base()
    if (provider()) list = list.filter((m) => provKey(m.provider) === provider())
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

  const applyResult = (result: any) => {
    setModels(result.prices as ModelWire[])
    setAt(result.at as number)
    const src = result.qualitySource as QualitySource | undefined
    if (src && src.url) setQualitySource(src)
  }

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      applyResult(await props.client.rpc(TeamoRpc).snapshot({}))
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
      applyResult(await props.client.rpc(TeamoRpc).refresh({}))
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

  let cardRef: HTMLElement | undefined
  createEffect(() => {
    if (selectedID()) cardRef?.scrollIntoView({ block: "nearest", behavior: "smooth" })
  })

  const fmtTime = (t: number | null) => (t ? new Date(t).toLocaleString(lang() === "ru" ? "ru-RU" : "en-US") : "—")

  return (
    <div
      class="tp-root"
      style={{ padding: "12px", display: "flex", "flex-direction": "column", gap: "10px", "font-size": "13px" }}
    >
      <style>{CSS}</style>

      <div style={{ display: "flex", "align-items": "center", gap: "6px", "flex-wrap": "wrap", "row-gap": "8px" }}>
        <strong style={{ "font-size": "14px", "letter-spacing": "-0.01em" }}>TeamoRouter · Pareto frontier</strong>
        <div style={{ "margin-left": "auto", display: "flex", "align-items": "center", gap: "6px", "flex-wrap": "wrap" }}>
          <button
            type="button"
            class="tp-btn"
            onClick={() => void updateModels()}
            disabled={loading() || updating()}
            title={L().updateModelsTitle}
          >
            {updating() ? "…" : L().updateModels}
          </button>
          <button
            type="button"
            class="tp-btn"
            onClick={() => void refresh()}
            disabled={loading() || updating()}
            title={L().refreshTitle}
          >
            {loading() ? "…" : L().refresh}
          </button>
          <div class="tp-seg" role="group" aria-label={L().language}>
            <For each={["en", "ru"] as Lang[]}>
              {(code) => (
                <button
                  type="button"
                  class="tp-lang-btn"
                  aria-pressed={lang() === code}
                  onClick={() => setLangPersist(code)}
                  title={code === "en" ? "English" : "Русский"}
                >
                  {code.toUpperCase()}
                </button>
              )}
            </For>
          </div>
        </div>
      </div>

      <Show when={updateInfo()}>
        <div class="tp-banner tp-banner-ok" role="status">
          {L().updateDone(updateInfo()!.total, updateInfo()!.added)}
        </div>
      </Show>

      <div class="tp-num" style={{ color: "#8a8a95", "font-size": "12px", "line-height": "1.4" }}>
        {L().snapshotLine(fmtTime(at()), visible().length, frontier().length, tieredCount())}
      </div>

      <div style={{ display: "flex", gap: "6px", "flex-wrap": "wrap", "align-items": "center" }}>
        <select
          class="tp-field"
          value={provider()}
          onChange={(e) => setProvider(e.currentTarget.value)}
          title={L().allProviders}
          style={{ "max-width": "170px", flex: "0 1 auto" }}
        >
          <option value="">{L().allProviders}</option>
          <For each={providers()}>{(p) => <option value={p}>{p}</option>}</For>
        </select>
        <input
          type="text"
          class="tp-field"
          value={query()}
          onInput={(e) => setQuery(e.currentTarget.value)}
          placeholder={L().searchPlaceholder}
          style={{ flex: "1 1 120px", "min-width": "110px" }}
        />
      </div>

      <div style={{ display: "flex", gap: "4px 14px", "flex-wrap": "wrap" }}>
        <label class="tp-label">
          <input
            type="checkbox"
            class="tp-check"
            checked={showFree()}
            onChange={(e) => setShowFree(e.currentTarget.checked)}
          />
          {L().free}
        </label>
        <label class="tp-label" title={L().textOnlyTitle}>
          <input
            type="checkbox"
            class="tp-check"
            checked={textOnly()}
            onChange={(e) => setTextOnly(e.currentTarget.checked)}
          />
          {L().textOnly}
        </label>
        <label class="tp-label" title={L().tieredOnlyTitle}>
          <input
            type="checkbox"
            class="tp-check"
            checked={tieredOnly()}
            onChange={(e) => setTieredOnly(e.currentTarget.checked)}
          />
          {L().tieredOnly}
        </label>
      </div>

      <div style={{ display: "flex", "flex-wrap": "wrap", gap: "4px 12px", color: "#8a8a95", "font-size": "12px" }}>
        <span style={{ display: "inline-flex", "align-items": "center", gap: "4px" }}>
          <span style={{ color: "#22d3ee" }}>●</span>
          {L().legendFrontier}
        </span>
        <span style={{ display: "inline-flex", "align-items": "center", gap: "4px" }}>
          <span style={{ color: "#a78bfa" }}>● ×N</span>
          {L().legendTier}
        </span>
        <span style={{ display: "inline-flex", "align-items": "center", gap: "4px" }}>
          <span style={{ color: "#4b5563" }}>●</span>
          {L().legendFree}
        </span>
      </div>

      <Show when={error()}>
        <div class="tp-banner tp-banner-err" role="alert">
          <span style={{ "flex": "1 1 auto", "min-width": "0", "overflow-wrap": "anywhere" }}>
            {L().error}
            {error()}
          </span>
          <button type="button" class="tp-btn" onClick={() => void load()}>
            {L().retry}
          </button>
        </div>
      </Show>

      <Chart models={visible()} frontier={frontier()} selectedID={selectedID()} onSelect={setSelectedID} />

      <Show when={selected()}>
        <section ref={cardRef} class="tp-card" style={{ "border-color": m().tiered ? "#a78bfa" : "#22d3ee" }}>
          <div style={{ display: "flex", "align-items": "flex-start", gap: "8px" }}>
            <div style={{ flex: "1 1 auto", "min-width": "0" }}>
              <div style={{ "font-weight": 600, "font-size": "14px", "overflow-wrap": "anywhere" }}>{m().name}</div>
              <div class="tp-muted" style={{ "font-size": "12px", "margin-top": "2px" }}>
                {m().provider}
              </div>
            </div>
            <button
              type="button"
              class="tp-icon-btn"
              onClick={() => setSelectedID(null)}
              title={L().closeCard}
              aria-label={L().closeCard}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
              </svg>
            </button>
          </div>

          <div style={{ display: "grid", "grid-template-columns": "auto 1fr", gap: "3px 12px", "margin-top": "8px", "align-items": "baseline" }}>
            <span class="tp-muted">{L().cQuality}</span>
            <span>
              <a
                class="tp-link"
                href={qs().url}
                target="_blank"
                rel="noopener noreferrer"
                title={L().qualityLinkTitle(qs().name)}
                aria-label={L().qualityLinkAria(m().quality, qs().name)}
              >
                {m().quality} / 100
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <path
                    d="M3 7.5L7.5 3M3.75 3H7.5v3.75"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </a>
            </span>
            <span class="tp-muted">{L().cInput}</span>
            <span class="tp-num">{fmt(m().input)}</span>
            <span class="tp-muted">{L().cOutput}</span>
            <span class="tp-num">{fmt(m().output)}</span>
            <span class="tp-muted">{L().cTotal}</span>
            <span class="tp-num">{fmt(m().blended)}</span>
            <span class="tp-muted">{L().cValue}</span>
            <span class="tp-num">{m().value !== null ? m().value.toFixed(1) : "—"}</span>
            <span class="tp-muted">{L().cDiscount}</span>
            <span class="tp-num">{m().discount !== null ? `${m().discount}%` : "—"}</span>
            <span class="tp-muted">{L().cContext}</span>
            <span class="tp-num">{m().context}</span>
          </div>

          <Show when={m().tiered}>
            <div class="tp-tier-box">
              <div style={{ color: "#a78bfa", "font-weight": 600, "margin-bottom": "3px" }}>{L().tierTitle}</div>
              <div>{L().tierDesc}</div>
              <div style={{ "margin-top": "2px" }}>
                {L().tierThreshold}{" "}
                <b>{m().tiers?.[0]?.thresholdTokens ? `>${fmtCtx(m().tiers[0].thresholdTokens)}` : "—"}</b> · in{" "}
                <b>{fmtMul(m().tiers?.[0]?.inputMultiplier ?? 1)}</b> · out{" "}
                <b>{fmtMul(m().tiers?.[0]?.outputMultiplier ?? 1)}</b>
              </div>
              <div style={{ "margin-top": "2px", color: "#a1a1aa" }}>{tierExample(m())}</div>
            </div>
          </Show>
        </section>
      </Show>

      <details style={{ "margin-top": "2px" }}>
        <summary class="tp-summary">{L().frontierTop(frontier().length)}</summary>
        <ol style={{ "padding-left": "20px", "margin-top": "6px", display: "flex", "flex-direction": "column", gap: "4px" }}>
          <For each={[...frontier()].sort((a, b) => (a.blended ?? 0) - (b.blended ?? 0))}>
            {(fm) => (
              <li>
                <button
                  type="button"
                  class="tp-text-btn"
                  style={{ color: selectedID() === fm.modelID ? "#f59e0b" : "#e4e4e7" }}
                  onClick={() => setSelectedID(fm.modelID)}
                >
                  {fm.name} – {fm.quality} {L().pts} · {fmt(fm.blended)} {L().per1M}
                  <Show when={fm.tiered}>
                    <span style={{ color: "#a78bfa" }}> · {tierLabel(fm)}</span>
                  </Show>
                </button>
              </li>
            )}
          </For>
        </ol>
      </details>

      <details style={{ "margin-top": "2px" }}>
        <summary class="tp-summary">{L().tierListTitle(tieredCount())}</summary>
        <div style={{ "margin-top": "6px", display: "flex", "flex-direction": "column", gap: "4px", "font-size": "12px" }}>
          <Show when={tieredCount() === 0}>
            <span class="tp-muted">{L().tierListEmpty}</span>
          </Show>
          <For each={models().filter((mm) => mm.tiered).sort((a, b) => (a.blended ?? Infinity) - (b.blended ?? Infinity))}>
            {(tm) => (
              <div style={{ display: "flex", gap: "6px", "flex-wrap": "wrap", "align-items": "baseline" }}>
                <button
                  type="button"
                  class="tp-text-btn"
                  style={{ color: selectedID() === tm.modelID ? "#f59e0b" : "#e4e4e7", "font-weight": 600 }}
                  onClick={() => setSelectedID(tm.modelID)}
                >
                  {tm.name}
                </button>
                <span class="tp-muted tp-num">
                  {fmt(tm.input)} / {fmt(tm.output)} $/1M · {tierLabel(tm)}
                </span>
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
