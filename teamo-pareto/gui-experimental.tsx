import { For, createMemo, createSignal, onMount, Show } from "solid-js"
import { Command, MenuItem, Panel, Plugin, Slot, type PanelTab } from "@opencode/plugin/gui"
import { TeamoRpc, type ModelWire } from "./rpc"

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
  const displayed = createMemo(() => props.models.filter((m) => m.blended !== null && m.blended > 0 && m.quality > 0))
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
      px: (price: number) => PAD.l + ((Math.log10(price) - logMin) / span) * (W - PAD.l - PAD.r),
      py: (quality: number) => H - PAD.b - ((quality - qMin) / (qMax - qMin)) * (H - PAD.t - PAD.b),
    }
  })

  const points = createMemo<ChartPoint[]>(() => {
    const s = scale()
    if (!s) return []
    return displayed().map((m) => ({
      m,
      x: s.px(m.blended ?? 0),
      y: s.py(m.quality),
      frontier: frontierIDs().has(m.modelID),
    }))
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

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Pareto frontier: качество по вертикали, цена по горизонтали">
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
            <text x={PAD.l - 8} y={PAD.t - 6} text-anchor="end" fill="#8a8a95" font-size="11">Качество</text>
            {priceTicks().map((t) => (
              <g>
                <line x1={s().px(t)} y1={H - PAD.b} x2={s().px(t)} y2={H - PAD.b + 4} stroke="#3a3a45" />
                <text x={s().px(t)} y={H - PAD.b + 18} text-anchor="middle" fill="#8a8a95" font-size="10">{fmt(t)}</text>
              </g>
            ))}
            <text x={(PAD.l + W - PAD.r) / 2} y={H - 4} text-anchor="middle" fill="#8a8a95" font-size="11">
              Цена $ за 1M токенов (вход + выход, лог. шкала)
            </text>
          </g>
        )}
      </Show>

      <Show when={frontierPath()}>
        <path d={frontierPath()} fill="none" stroke="#22d3ee" stroke-width="2" stroke-linejoin="round" opacity="0.9" />
      </Show>

      <For each={points()}>
        {(p) => {
          const selected = props.selectedID === p.m.modelID
          const color = selected ? "#f59e0b" : p.frontier ? "#22d3ee" : p.m.blended !== null && p.m.blended < 0.01 ? "#55555f" : "#71717a"
          const r = selected ? 7 : p.frontier ? 5 : 4
          // Нативные слушатели: делегированные Solid-события на SVG ненадёжны.
          return (
            <g
              ref={(el) => {
                el.addEventListener("click", () => props.onSelect(p.m.modelID))
                el.addEventListener("mouseenter", () => setHover({ m: p.m, x: p.x, y: p.y }))
                el.addEventListener("mouseleave", () => setHover(null))
              }}
              style={{ cursor: "pointer" }}
            >
              <title>{`${p.m.name} · ${p.m.provider}\nКачество ${p.m.quality}/100 · ${fmt(p.m.blended)} за 1M\nValue ${p.m.value?.toFixed(1) ?? "—"} · скидка ${p.m.discount ?? "—"}%\n(нажмите для деталей)`}</title>
              <circle cx={p.x} cy={p.y} r={r + 7} fill="transparent" style={{ "pointer-events": "all" }} />
              <circle cx={p.x} cy={p.y} r={r} fill={color} stroke={p.frontier ? "#0f172a" : "none"} stroke-width="1" style={{ "pointer-events": "none" }} />
              <Show when={p.frontier}>
                <text
                  x={p.x + 8}
                  y={p.y - 7}
                  fill={selected ? "#f59e0b" : "#22d3ee"}
                  font-size="9"
                  style={{ "pointer-events": "none" }}
                >
                  {p.m.name}
                </text>
              </Show>
            </g>
          )
        }}
      </For>
      </svg>
      <Show when={hover()}>
        {(h) => {
          const m = h().m
          // Позиция тултипа в百分比 ключа viewBox → контейнер.
          const left = Math.min(88, (h().x / W) * 100 + 2)
          const top = Math.max(2, (h().y / H) * 100 - 16)
          return (
            <div
              style={{
                position: "absolute",
                left: `${left}%`,
                top: `${top}%`,
                "max-width": "260px",
                "min-width": "150px",
                padding: "7px 9px",
                background: "#1e1e28",
                border: "1px solid #22d3ee",
                "border-radius": "6px",
                color: "#e4e4e7",
                "font-size": "12px",
                "line-height": "1.45",
                "pointer-events": "none",
                "box-shadow": "0 4px 16px rgba(0,0,0,0.5)",
                "z-index": 10,
              }}
            >
              <div style={{ "font-weight": 600, color: "#22d3ee", "white-space": "normal", "word-break": "break-word" }}>{m.name}</div>
              <div style={{ color: "#a1a1aa" }}>{m.provider} · контекст {m.context}</div>
              <div>Качество: <b>{m.quality}</b>/100 · цена: <b>{fmt(m.blended)}</b>/1M</div>
              <div>Value: <b>{m.value?.toFixed(1) ?? "—"}</b> · скидка: <b>{m.discount ?? "—"}%</b></div>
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
  const [updateMsg, setUpdateMsg] = createSignal<string | null>(null)
  const [error, setError] = createSignal<string | null>(null)
  const [selectedID, setSelectedID] = createSignal<string | null>(null)
  const [showFree, setShowFree] = createSignal(false)

  const visible = createMemo(() => {
    const list = models()
    return showFree() ? list : list.filter((m) => !(m.blended !== null && m.blended < 0.01))
  })
  const frontier = createMemo(() => paretoFrontier(visible()))
  const selected = createMemo(() => models().find((m) => m.modelID === selectedID()) ?? null)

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
    setUpdateMsg(null)
    try {
      const result = await props.client.rpc(TeamoRpc).updateModels({})
      setUpdateMsg(`Моделей: ${result.total}. Добавлено новых: ${result.added}${result.added ? " (им присвоена базовая оценка качества)" : ""}.`)
      await load()
    } catch (e) {
      setError(String(e))
    } finally {
      setUpdating(false)
    }
  }

  onMount(load)

  const fmtTime = (t: number | null) => (t ? new Date(t).toLocaleString("ru-RU") : "—")

  return (
    <div style={{ padding: "12px", display: "flex", "flex-direction": "column", gap: "10px", "font-size": "13px" }}>
      <div style={{ display: "flex", "align-items": "center", gap: "6px", "flex-wrap": "wrap" }}>
        <strong style={{ "font-size": "14px" }}>TeamoRouter · Pareto frontier</strong>
        <button onClick={() => void updateModels()} disabled={loading() || updating()} title="Перечитать список моделей с teamorouter.com">
          {updating() ? "…" : "Обновить модели"}
        </button>
        <button onClick={() => void refresh()} disabled={loading() || updating()} style={{ "margin-left": "auto" }} title="Обновить цены">
          {loading() ? "…" : "Обновить"}
        </button>
      </div>
      <Show when={updateMsg()}>
        <div style={{ color: "#4ade80" }}>{updateMsg()}</div>
      </Show>
      <div style={{ color: "#8a8a95" }}>
        Снапшот: {fmtTime(at())} · моделей: {visible().length} · на фронтьере: {frontier().length}
      </div>
      <label style={{ display: "flex", "align-items": "center", gap: "6px" }}>
        <input type="checkbox" checked={showFree()} onChange={(e) => setShowFree(e.currentTarget.checked)} />
        Показывать Free-модели (цена ~0)
      </label>
      <Show when={error()}>
        <div style={{ color: "#f87171" }}>Ошибка: {error()}</div>
      </Show>

      <Chart models={visible()} frontier={frontier()} selectedID={selectedID()} onSelect={setSelectedID} />

      <Show when={selected()}>
        {(sel) => {
          const m = sel()
          return (
            <div style={{ border: "1px solid #22d3ee", "border-radius": "8px", padding: "10px", background: "#16161d" }}>
              <strong>{m.name}</strong> <span style={{ color: "#8a8a95" }}>({m.provider})</span>
              <div style={{ display: "grid", "grid-template-columns": "auto 1fr", gap: "2px 12px", "margin-top": "6px" }}>
                <span style={{ color: "#8a8a95" }}>Качество</span><span>{m.quality} / 100</span>
                <span style={{ color: "#8a8a95" }}>Вход $/1M</span><span>{fmt(m.input)}</span>
                <span style={{ color: "#8a8a95" }}>Выход $/1M</span><span>{fmt(m.output)}</span>
                <span style={{ color: "#8a8a95" }}>Сумма $/1M</span><span>{fmt(m.blended)}</span>
                <span style={{ color: "#8a8a95" }}>Цена/качество</span><span>{m.value !== null ? m.value.toFixed(1) : "—"}</span>
                <span style={{ color: "#8a8a95" }}>Скидка</span><span>{m.discount !== null ? `${m.discount}%` : "—"}</span>
                <span style={{ color: "#8a8a95" }}>Контекст</span><span>{m.context}</span>
              </div>
            </div>
          )
        }}
      </Show>

      <details style={{ "margin-top": "4px" }}>
        <summary style={{ cursor: "pointer" }}>Топ на фронтьере ({frontier().length})</summary>
        <ol style={{ "padding-left": "20px", "margin-top": "6px", display: "flex", "flex-direction": "column", gap: "3px" }}>
          <For each={[...frontier()].sort((a, b) => (a.blended ?? 0) - (b.blended ?? 0))}>
            {(m) => (
              <li>
                <span style={{ cursor: "pointer" }} onClick={() => setSelectedID(m.modelID)}>
                  {m.name} — {m.quality} очков · {fmt(m.blended)} за 1M
                </span>
              </li>
            )}
          </For>
        </ol>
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
        description: "Цена/качество моделей TeamoRouter",
        keybind: `${ctx.id}.open-pareto`,
        opened: !!session && ctx.layout.state(`${ctx.id}:pareto`, session) !== "closed",
        run: () => {
          if (session) ctx.layout.open(`${ctx.id}:pareto`, session)
        },
      }
    })

    ctx.add(Command, () => ({
      id: "open-pareto",
      title: "Pareto frontier — цена/качество моделей",
      keywords: "teamo teamorouter price quality pareto",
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
          title="Pareto frontier — цена/качество моделей TeamoRouter"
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
