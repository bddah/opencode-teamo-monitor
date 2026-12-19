"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),s=require("solid-js"),Ie=require("@opencode/plugin/gui"),St=require("@opencode/plugin/rpc"),wt={type:"object",properties:{name:{type:"string"},url:{type:"string"}},required:["name","url"],additionalProperties:!1},Xe={type:"object",properties:{at:{type:"number"},prices:{type:"array"},qualitySource:wt},required:["at","prices"],additionalProperties:!1},Ke=St.Rpc.define({id:"teamo-monitor",methods:{snapshot:{input:{type:"object",additionalProperties:!1},output:Xe},refresh:{input:{type:"object",additionalProperties:!1},output:Xe},updateModels:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{added:{type:"number"},total:{type:"number"},at:{type:"number"}},required:["added","total","at"],additionalProperties:!1}},tieredPricing:{input:{type:"object",additionalProperties:!1},output:Xe}},events:{}});var Ct=e.template("<svg><path fill=none stroke=#22d3ee stroke-width=2 stroke-linejoin=round opacity=0.9></svg>",!1,!0,!1),_t=e.template("<div style=position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#8a8a95;font-size:12px;pointer-events:none>"),kt=e.template('<div class=tp-chart><div class=tp-chart-bar><span class=tp-chart-hint></span><div style=display:flex;gap:2px;margin-left:auto><button type=button class=tp-icon-btn><svg width=12 height=12 viewBox="0 0 12 12"fill=none aria-hidden=true><path d="M6 2.5v7M2.5 6h7"stroke=currentColor stroke-width=1.5 stroke-linecap=round></path></svg></button><button type=button class=tp-icon-btn><svg width=12 height=12 viewBox="0 0 12 12"fill=none aria-hidden=true><path d="M2.5 6h7"stroke=currentColor stroke-width=1.5 stroke-linecap=round></path></svg></button><button type=button class=tp-icon-btn><svg width=12 height=12 viewBox="0 0 12 12"fill=none aria-hidden=true><path d="M2.5 6a3.5 3.5 0 1 0 1.1-2.55M2.5 2.5v2.2h2.2"stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round></path></svg></button></div></div><div style=position:relative;width:100%><svg width=100% viewBox="0 0 640 460"role=img style=display:block;touch-action:none><defs><clipPath id=tp-plot-clip><rect rx=6></rect></clipPath></defs><g clip-path=url(#tp-plot-clip)>'),At=e.template("<svg><text text-anchor=middle fill=#6b7280 font-size=10>Free</svg>",!1,!0,!1),qt=e.template('<svg><g><rect rx=6 fill=#0f0f16 stroke="rgba(255, 255, 255, 0.08)"stroke-width=1></rect><text text-anchor=end fill=#8a8a95 font-size=11></text><text y=456 text-anchor=middle fill=#8a8a95 font-size=11></svg>',!1,!0,!1),Tt=e.template("<svg><line stroke-width=0.5></svg>",!1,!0,!1),Pt=e.template("<svg><g><line stroke=#30303c stroke-width=0.5></line><text text-anchor=end fill=#8a8a95 font-size=11></svg>",!1,!0,!1),Lt=e.template("<svg><g><line stroke=#3a3a45></line><text text-anchor=middle fill=#8a8a95 font-size=10></svg>",!1,!0,!1),zt=e.template("<title>"),It=e.template("<svg><circle fill=transparent style=pointer-events:all></svg>",!1,!0,!1),Dt=e.template("<svg><text text-anchor=middle font-size=8 style=pointer-events:none></svg>",!1,!0,!1),Et=e.template("<svg><g><circle stroke-width=1 style=pointer-events:none></svg>",!1,!0,!1),Ft=e.template("<svg><text font-size=10 style=pointer-events:none></svg>",!1,!0,!1),Ot=e.template("<div style=color:#a78bfa;margin-top:2px>"),Rt=e.template('<div style="position:absolute;max-width:240px;min-width:150px;padding:8px 10px;background:#1e1e28;border-radius:8px;color:#e4e4e7;font-size:12px;line-height:1.45;font-variant-numeric:tabular-nums;pointer-events:none;box-shadow:0 4px 16px rgba(0,0,0,0.5);z-index:10"><div style=font-weight:600;white-space:normal;word-break:break-word></div><div style=color:#a1a1aa> · <!> </div><div> <b></b>/100 · <!> <b></b></div><div> <b></b> · <!> <b>%'),jt=e.template('<div class="tp-banner tp-banner-ok"role=status>'),Nt=e.template("<span style=display:inline-flex;align-items:center;gap:4px><span style=color:#4b5563;opacity:0.6>●"),Qt=e.template('<div class="tp-banner tp-banner-err"role=alert><span style="flex:1 1 auto;min-width:0;overflow-wrap:anywhere"></span><button type=button class=tp-btn>'),Bt=e.template("<div class=tp-tier-box><div style=color:#a78bfa;font-weight:600;margin-bottom:3px></div><div></div><div style=margin-top:2px> <b></b> · in <b></b> · out <b></b></div><div style=margin-top:2px;color:#a1a1aa>"),Vt=e.template('<section class=tp-card><div style=display:flex;align-items:flex-start;gap:8px><div style="flex:1 1 auto;min-width:0"><div style=font-weight:600;font-size:14px;overflow-wrap:anywhere></div><div class=tp-muted style=font-size:12px;margin-top:2px></div></div><button type=button class=tp-icon-btn><svg width=12 height=12 viewBox="0 0 12 12"fill=none aria-hidden=true><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"stroke=currentColor stroke-width=1.5 stroke-linecap=round></path></svg></button></div><div style="display:grid;grid-template-columns:auto 1fr;gap:3px 12px;margin-top:8px;align-items:baseline"><span class=tp-muted></span><span><a class=tp-link target=_blank rel="noopener noreferrer"> / 100<svg width=10 height=10 viewBox="0 0 10 10"fill=none aria-hidden=true><path d="M3 7.5L7.5 3M3.75 3H7.5v3.75"stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round></path></svg></a></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num>'),Ht=e.template("<span class=tp-muted>"),Ut=e.template("<details style=margin-top:2px><summary class=tp-summary> </summary><div style=margin-top:6px;display:flex;flex-direction:column;gap:4px;font-size:12px>"),Yt=e.template(`<div class=tp-root style=padding:12px;display:flex;flex-direction:column;gap:10px;font-size:13px><style>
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
.tp-icon-btn:hover:not(:disabled) { background: rgba(255, 255, 255, 0.07); color: #e4e4e7; }
.tp-icon-btn:active:not(:disabled) { scale: 0.96; }
.tp-icon-btn:disabled { opacity: 0.4; cursor: default; }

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
.tp-chart { min-width: 0; }
.tp-chart-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 2px 4px;
  min-height: 24px;
}
.tp-chart-hint { color: #6b7280; font-size: 11px; line-height: 1.3; }
.tp-chip {
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  color: #8a8a95;
  font-size: 11px;
  line-height: 1.4;
  cursor: default;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.05);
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
</style><div style=display:flex;align-items:center;gap:6px;flex-wrap:wrap;row-gap:8px><strong style=font-size:14px;letter-spacing:-0.01em>TeamoRouter · Pareto frontier</strong><div style=margin-left:auto;display:flex;align-items:center;gap:6px;flex-wrap:wrap><button type=button class=tp-btn></button><button type=button class=tp-btn></button><div class=tp-seg role=group></div></div></div><div class=tp-num style=color:#8a8a95;font-size:12px;line-height:1.4></div><div style=display:flex;gap:6px;flex-wrap:wrap;align-items:center><select class=tp-field style="max-width:170px;flex:0 1 auto"><option value></option></select><input type=text class=tp-field style="flex:1 1 120px;min-width:110px"></div><div style="display:flex;gap:4px 14px;flex-wrap:wrap"><label class=tp-label><input type=checkbox class=tp-check></label><label class=tp-label><input type=checkbox class=tp-check></label><label class=tp-label><input type=checkbox class=tp-check></label></div><div style="display:flex;flex-wrap:wrap;gap:4px 12px;color:#8a8a95;font-size:12px"><span style=display:inline-flex;align-items:center;gap:4px><span style=color:#22d3ee>●</span></span><span style=display:inline-flex;align-items:center;gap:4px><span style=color:#a78bfa>● ×N</span></span><span style=display:inline-flex;align-items:center;gap:4px><span style=color:#4b5563>●</span></span></div><details style=margin-top:2px><summary class=tp-summary></summary><ol style=padding-left:20px;margin-top:6px;display:flex;flex-direction:column;gap:4px></ol></details><details style=margin-top:2px><summary class=tp-summary></summary> <div style=margin-top:6px;display:flex;flex-direction:column;gap:4px;font-size:12px>`),Xt=e.template("<button type=button class=tp-lang-btn>"),Kt=e.template("<option>"),Gt=e.template("<span style=color:#a78bfa> · "),Jt=e.template("<li><button type=button class=tp-text-btn> – <!> <!> · <!> "),Wt=e.template('<div style=display:flex;gap:6px;flex-wrap:wrap;align-items:baseline><button type=button class=tp-text-btn style=font-weight:600></button><span class="tp-muted tp-num"> / <!> $/1M · '),Zt=e.template('<div style=display:flex;gap:6px;flex-wrap:wrap;align-items:baseline;color:#71717a><span></span><span class="tp-muted tp-num"> · '),en=e.template('<button type=button title="Pareto frontier – TeamoRouter price/quality"style="background:transparent;border:1px solid #3a3a45;border-radius:6px;color:#22d3ee;cursor:pointer;padding:2px 8px;font-size:12px">Pareto');const bt="teamo-pareto:lang";function tn(){try{const n=localStorage.getItem(bt);if(n==="en"||n==="ru")return n}catch{}return"ru"}const[Ge,nn]=s.createSignal(tn());function rn(n){nn(n);try{localStorage.setItem(bt,n)}catch{}}const ln={ru:{updateModels:"Обновить модели",updateModelsTitle:"Перечитать список моделей с teamorouter.com",refresh:"Обновить",refreshTitle:"Обновить цены",language:"Язык интерфейса",updateDone:(n,c)=>`Моделей: ${n}. Добавлено новых: ${c}${c?" (им присвоена базовая оценка качества)":""}.`,snapshotLine:(n,c,T,H)=>`Снапшот: ${n} · моделей: ${c} · на фронтьере: ${T} · с тарифами по контексту: ${H}`,allProviders:"Все провайдеры",searchPlaceholder:"Поиск модели…",free:"Free-модели (цена ~0)",textOnly:"Только текстовые (LLM)",textOnlyTitle:"Неактивные модели с генерацией изображений/видео и структурированным выводом (Jev): остаются на графике серыми, без выбора",tieredOnly:"С надбавкой за длинный контекст",tieredOnlyTitle:"Модели, у которых цены входа/выхода свыше порога контекста умножаются (например ×2 свыше 272K токенов)",legendFrontier:"фронтьер",legendTier:"тариф по контексту (цены свыше порога умножаются)",legendFree:"free",error:"Ошибка: ",retry:"Повторить",noModels:"Нет моделей под текущие фильтры",aria:"Pareto frontier: качество по вертикали, цена по горизонтали",qualityAxis:"Качество",priceAxis:"Цена $ за 1M токенов (вход + выход, лог. шкала)",context:"контекст",qualityCol:"Качество:",priceCol:"цена:",valueCol:"Value:",discountCol:"скидка:",tierLine:"Тарифы по контексту: ",wholeContext:"весь контекст",per1M:"за 1M",freePrice:"бесплатно",clickHint:"нажмите для деталей",cQuality:"Качество",cInput:"Вход $/1M",cOutput:"Выход $/1M",cTotal:"Сумма $/1M",cValue:"Цена/качество",cDiscount:"Скидка",cContext:"Контекст",qualityLinkTitle:n=>`Оценка из локальной карты quality.json (seed: ${n}). Открыть бенчмарк`,qualityLinkAria:(n,c)=>`Качество ${n} из 100 – открыть бенчмарк ${c}`,closeCard:"Закрыть карточку",tierTitle:"Тарифы по длине контекста",tierDesc:"Базовые цены действуют до порога; свыше него применяются множители.",tierThreshold:"Порог:",tierExample:(n,c)=>`Пример: контекст 500K → in ${n} / out ${c} $/1M`,frontierTop:n=>`Топ на фронтьере (${n})`,pts:"очков",tierListTitle:n=>`Тарифы по длине контекста (${n})`,tierListEmpty:"Нет моделей с контекстными тарифами.",zoomIn:"Приблизить",zoomOut:"Отдалить",zoomReset:"Сбросить масштаб",zoomHint:"Колесо мыши – масштаб, перетаскивание – сдвиг, двойной клик – сброс",inactiveTitle:"Неактивные модели (без цены за 1M токенов)",legendInactive:"неактивные (image / video / structured)"},en:{updateModels:"Update models",updateModelsTitle:"Re-read the model list from teamorouter.com",refresh:"Refresh",refreshTitle:"Refresh prices",language:"Interface language",updateDone:(n,c)=>`Models: ${n}. Newly added: ${c}${c?" (base quality score assigned)":""}.`,snapshotLine:(n,c,T,H)=>`Snapshot: ${n} · models: ${c} · on frontier: ${T} · context-tiered: ${H}`,allProviders:"All providers",searchPlaceholder:"Search model…",free:"Free models (price ≈ 0)",textOnly:"Text-only (LLM)",textOnlyTitle:"Inactive image/video-generation and structured-output (Jev) models: stay on the chart greyed out and unclickable",tieredOnly:"Long-context surcharge",tieredOnlyTitle:"Models whose input/output prices are multiplied above a context threshold (e.g. ×2 above 272K tokens)",legendFrontier:"frontier",legendTier:"context tier (prices above the threshold are multiplied)",legendFree:"free",error:"Error: ",retry:"Retry",noModels:"No models match the current filters",aria:"Pareto frontier: quality vertical, price horizontal",qualityAxis:"Quality",priceAxis:"Price $ per 1M tokens (input + output, log scale)",context:"context",qualityCol:"Quality:",priceCol:"price:",valueCol:"Value:",discountCol:"discount:",tierLine:"Context tiers: ",wholeContext:"whole context",per1M:"per 1M",freePrice:"free",clickHint:"click for details",cQuality:"Quality",cInput:"Input $/1M",cOutput:"Output $/1M",cTotal:"Total $/1M",cValue:"Price/quality",cDiscount:"Discount",cContext:"Context",qualityLinkTitle:n=>`Score from the local quality.json map (seeded from ${n}). Open benchmark`,qualityLinkAria:(n,c)=>`Quality ${n} out of 100 – open ${c} benchmark`,closeCard:"Close details",tierTitle:"Context-tiered pricing",tierDesc:"Base prices apply below the threshold; above it, multipliers are applied.",tierThreshold:"Threshold:",tierExample:(n,c)=>`Example: 500K context → in ${n} / out ${c} $/1M`,frontierTop:n=>`Frontier top (${n})`,pts:"pts",tierListTitle:n=>`Context-tiered pricing (${n})`,tierListEmpty:"No context-tiered models.",zoomIn:"Zoom in",zoomOut:"Zoom out",zoomReset:"Reset zoom",zoomHint:"Mouse wheel – zoom, drag – pan, double click – reset",inactiveTitle:"Inactive models (no per-1M-token price)",legendInactive:"inactive (image / video / structured)"}},u=()=>ln[Ge()],on={name:"Arena Agent Leaderboard",url:"https://arena.ai/leaderboard/agent"},gt=/image|imagine|upscale|video|seedream|nano[\s_-]?banana|flux|imagen|dall-?e|midjourney|\bmj\b|^jev\b|sora|\bveo\b|kling|runway/i;function Ve(n){return typeof n.llm=="boolean"?n.llm:n.unit&&n.unit!=="tokens"?!1:!gt.test(n.modelID)&&!gt.test(n.name)}function an(n){const c=[...n].filter(O=>O.blended!==null&&O.blended>0).sort((O,ee)=>(O.blended??0)-(ee.blended??0)||ee.quality-O.quality),T=[];let H=-1/0;for(const O of c)O.quality>H&&(T.push(O),H=O.quality);return T}const Z=n=>n===null?"—":n>=1?`$${n}`:`$${n.toFixed(n<.01?4:2)}`,xt=n=>n?n>=1e6?`${Number((n/1e6).toFixed(1))}M`:`${Math.round(n/1e3)}K`:"—",He=n=>`×${String(n).replace(/\.0+$/,"")}`,Je=n=>{const c=n.tiers?.[0];return c?`${c.thresholdTokens?`>${xt(c.thresholdTokens)}`:u().wholeContext}: in ${He(c.inputMultiplier)}, out ${He(c.outputMultiplier)}`:""},sn=n=>{const c=n.tiers?.[0];return c&&(!c.thresholdTokens||5e5>c.thresholdTokens)?c.inputMultiplier:1},cn=n=>{const c=n.tiers?.[0];return c&&(!c.thresholdTokens||5e5>c.thresholdTokens)?c.outputMultiplier:1},dn=n=>{const c=n.input!==null?Z(n.input*sn(n)):"—",T=n.output!==null?Z(n.output*cn(n)):"—";return u().tierExample(c,T)},un=n=>{const c=u(),T=(n.blended??0)<=0?c.freePrice:`${Z(n.blended)} ${c.per1M}`;return`${n.name} · ${n.provider}
${c.cQuality} ${n.quality}/100 · ${c.priceCol} ${T}
${c.valueCol} ${n.value?.toFixed(1)??"—"} · ${c.discountCol} ${n.discount??"—"}%
(${c.clickHint})`},G=640,Y=460,h={l:64,r:16,t:24,b:44},ge=G-h.l-h.r,be=Y-h.t-h.b;function ye(n,c,T,H,O){const ee=H-T,ie=Math.min(Math.max(c-n,Math.min(O,ee)),ee);let I=n;return I<T&&(I=T),I+ie>H&&(I=H-ie),[I,I+ie]}function pn(n){const[c,T]=s.createSignal(null),[H,O]=s.createSignal(null),[ee,ie]=s.createSignal(!1);let I;const re=s.createMemo(()=>n.models.filter(t=>t.blended!==null&&t.blended>=0&&t.unit==="tokens"&&t.quality>0)),$e=s.createMemo(()=>new Set(n.frontier.map(t=>t.modelID)));s.createEffect(s.on(()=>n.models,()=>O(null),{defer:!0}));const ne=s.createMemo(()=>{const t=re();if(!t.length)return null;const p=t.map(m=>m.blended??0).filter(m=>m>0),f=100,v=Math.max(0,Math.floor(Math.min(...t.map(m=>m.quality))/10)*10-10);let l=p.length?Math.log10(Math.min(...p)):0,b=p.length?Math.log10(Math.max(...p)):1;if(b-l<.5){const m=(l+b)/2;l=m-.25,b=m+.25}return{logMin:l,logMax:b,qMin:v,qMax:f}}),le=()=>{const t=ne();return t?Math.max(.05,(t.logMax-t.logMin)/40):.05},ae=()=>{const t=ne();return t?Math.max(4,(t.qMax-t.qMin)/25):4},De=s.createMemo(()=>{const t=ne();if(!t)return null;const p=H();if(!p)return t;const[f,v]=ye(p.logMin,p.logMax,t.logMin,t.logMax,le()),[l,b]=ye(p.qMin,p.qMax,t.qMin,t.qMax,ae());return{logMin:f,logMax:v,qMin:l,qMax:b}}),z=s.createMemo(()=>{const t=De(),p=ne();if(!t||!p)return null;const f=t.logMax-t.logMin||1,v=t.qMax-t.qMin||1;return{...t,px:l=>{const b=l>0?Math.log10(l):p.logMin;return h.l+(b-t.logMin)/f*ge},py:l=>Y-h.b-(l-t.qMin)/v*be,logAt:l=>t.logMin+(l-h.l)/ge*f,qAt:l=>t.qMin+(Y-h.b-l)/be*v}}),oe=(t,p)=>{const f=I.getBoundingClientRect();return{x:(t-f.left)/f.width*G,y:(p-f.top)/f.height*Y}},se=(t,p)=>t>=h.l&&t<=G-h.r&&p>=h.t&&p<=Y-h.b,Me=(t,p,f)=>{const v=ne(),l=z();if(!v||!l)return;const b=Math.min(1,Math.max(0,(p-h.l)/ge)),m=Math.min(1,Math.max(0,(f-h.t)/be)),D=l.logAt(p),k=l.qAt(f),j=Math.min(v.logMax-v.logMin,Math.max(le(),(l.logMax-l.logMin)*t)),A=Math.min(v.qMax-v.qMin,Math.max(ae(),(l.qMax-l.qMin)*t)),[r,q]=ye(D-b*j,D-b*j+j,v.logMin,v.logMax,le()),[i,y]=ye(k-(1-m)*A,k+m*A,v.qMin,v.qMax,ae());T(null),O({logMin:r,logMax:q,qMin:i,qMax:y})},Ee=t=>{if(!I||!z())return;const{x:p,y:f}=oe(t.clientX,t.clientY);se(p,f)&&(t.preventDefault(),Me(t.deltaY>0?1.15:1/1.15,p,f))};let R=null;const Ue=t=>{if(t.button!==0||!I||!z()||t.target?.closest("[data-point]"))return;const{x:p,y:f}=oe(t.clientX,t.clientY);if(!se(p,f))return;const v=z();R={cx:t.clientX,cy:t.clientY,v:{logMin:v.logMin,logMax:v.logMax,qMin:v.qMin,qMax:v.qMax}},ie(!0),T(null),I.setPointerCapture(t.pointerId)},Fe=t=>{if(!R||!I)return;const p=ne();if(!p)return;const f=I.getBoundingClientRect(),v=(t.clientX-R.cx)/f.width*G,l=(t.clientY-R.cy)/f.height*Y,b=-(v/ge)*(R.v.logMax-R.v.logMin),m=l/be*(R.v.qMax-R.v.qMin),[D,k]=ye(R.v.logMin+b,R.v.logMax+b,p.logMin,p.logMax,le()),[j,A]=ye(R.v.qMin+m,R.v.qMax+m,p.qMin,p.qMax,ae());O({logMin:D,logMax:k,qMin:j,qMax:A})},Oe=t=>{R&&(R=null,ie(!1),I?.hasPointerCapture(t.pointerId)&&I.releasePointerCapture(t.pointerId))};s.onCleanup(()=>I?.removeEventListener("wheel",Ee));const ce=t=>Me(t,h.l+ge/2,h.t+be/2),Se=s.createMemo(()=>{const t=z();if(!t)return[];const p=new Map,f=re().map(l=>{const b=t.px(l.blended??0),m=t.py(l.quality);return b<h.l-60||b>G-h.r+60||m<h.t-30||m>Y-h.b+30?null:{m:l,x0:b,y0:m,frontier:$e().has(l.modelID),inactive:n.dimNonLlm&&!Ve(l)}}).filter(l=>l!==null);f.sort((l,b)=>Number(b.inactive)-Number(l.inactive));for(const l of f){const b=`${l.x0.toFixed(0)}:${l.y0.toFixed(0)}`,m=p.get(b)??[];m.push(l),p.set(b,m)}const v=[];for(const l of p.values()){const b=l.length;l.forEach((m,D)=>{const k=b>1?(D-(b-1)/2)*4:0,j=b>1?D%2===0?-3:3:0;v.push({m:m.m,x:m.x0+k,y:m.y0+j,frontier:m.frontier,inactive:m.inactive})})}return v}),we=s.createMemo(()=>{const t=z();if(!t)return"";const p=n.frontier.filter(f=>f.blended!==null).sort((f,v)=>(f.blended??0)-(v.blended??0));return p.length?p.map((f,v)=>`${v===0?"M":"L"}${t.px(f.blended??0).toFixed(1)},${t.py(f.quality).toFixed(1)}`).join(" "):""}),Re=s.createMemo(()=>{const t=z();if(!t)return[];const p=t.logMax-t.logMin,f=p<1.3?[1,2,5]:p<2.5?[1,2]:[1],v=[];for(let l=Math.floor(t.logMin)-1;l<=Math.ceil(t.logMax)+1;l++)for(const b of f){const m=b*Math.pow(10,l),D=Math.log10(m);if(D<t.logMin-1e-9||D>t.logMax+1e-9)continue;const k=t.px(m);k<h.l-1||k>G-h.r+1||v.push(m)}return[...new Set(v)].sort((l,b)=>l-b)}),Ce=s.createMemo(()=>{const t=z();if(!t)return[];const f=t.logMax-t.logMin<.7?[1,1.5,2,3,4,5,6,8]:[1,2,5],v=[];for(let l=Math.floor(t.logMin)-1;l<=Math.ceil(t.logMax)+1;l++)for(const b of f){const m=b*Math.pow(10,l),D=Math.log10(m);if(D<t.logMin-1e-9||D>t.logMax+1e-9)continue;const k=t.px(m);k<h.l-.5||k>G-h.r+.5||v.push(m)}return[...new Set(v)].sort((l,b)=>l-b)}),je=t=>Re().some(p=>Math.abs(p-t)<=Math.abs(t)*1e-6),Ne=s.createMemo(()=>{const t=z();if(!t)return[];const p=t.qMax-t.qMin,f=p>60?25:p>30?10:p>14?5:p>6?2:1,v=[],l=Math.ceil((t.qMin-1e-9)/f)*f;for(let b=l;b<=t.qMax+1e-9;b+=f)v.push(Math.round(b*10)/10);return v}),Qe=s.createMemo(()=>re().some(t=>(t.blended??1)<=0)),de=()=>{const t=z();if(!t||!Qe())return!1;const p=t.px(0);return p>=h.l-1&&p<=G-h.r+1},xe=s.createMemo(()=>{const t=z();if(!t)return[];const p=[...n.frontier].filter(A=>A.blended!==null).sort((A,r)=>(A.blended??0)-(r.blended??0)||r.quality-A.quality),f=Se(),v=[],l=[],b=h.l+2,m=G-2,D=2,k=Y-h.b-2,j=A=>v.some(r=>A.x0<r.x1+2&&A.x1>r.x0-2&&A.y0<r.y1+1&&A.y1>r.y0-1)||f.some(r=>r.x>A.x0-4&&r.x<A.x1+4&&r.y>A.y0-5&&r.y<A.y1+5);for(const A of p){const r=t.px(A.blended??0),q=t.py(A.quality);if(r<h.l-2||r>G-h.r+2||q<h.t-2||q>Y-h.b+2)continue;const i=A.name.length*5.8+2,y=11,_=[{x:r-7,y:q-7,anchor:"end"},{x:r+7,y:q-7,anchor:"start"},{x:r,y:q-10,anchor:"middle"},{x:r,y:q+14,anchor:"middle"},{x:r+7,y:q+13,anchor:"start"},{x:r-7,y:q+13,anchor:"end"}];for(const M of _){const C=M.anchor==="start"?M.x:M.anchor==="end"?M.x-i:M.x-i/2,d={x0:C,y0:M.y-y,x1:C+i,y1:M.y+2};if(!(d.x0<b||d.x1>m||d.y0<D||d.y1>k)&&!j(d)){v.push(d),l.push({m:A,x:M.x,y:M.y,anchor:M.anchor});break}}}return l});return(()=>{var t=kt(),p=t.firstChild,f=p.firstChild,v=f.nextSibling,l=v.firstChild,b=l.nextSibling,m=b.nextSibling,D=p.nextSibling,k=D.firstChild,j=k.firstChild,A=j.firstChild,r=A.firstChild,q=j.nextSibling;return e.insert(f,()=>u().zoomHint),l.$$click=()=>ce(1/1.4),b.$$click=()=>ce(1.4),m.$$click=()=>O(null),k.$$dblclick=i=>{i.target?.closest("[data-point]")||O(null)},k.addEventListener("pointercancel",Oe),k.$$pointerup=Oe,k.$$pointermove=Fe,k.$$pointerdown=Ue,e.use(i=>{I=i,i.addEventListener("wheel",Ee,{passive:!1})},k),e.setAttribute(r,"width",ge),e.setAttribute(r,"height",be),e.insert(k,e.createComponent(s.Show,{get when(){return z()},children:i=>(()=>{var y=qt(),_=y.firstChild,M=_.nextSibling,C=M.nextSibling;return e.setAttribute(_,"width",ge),e.setAttribute(_,"height",be),e.insert(y,e.createComponent(s.For,{get each(){return Ce()},children:d=>(()=>{var a=Tt();return e.effect(g=>{var $=i().px(d),x=h.t,w=i().px(d),L=Y-h.b,E=je(d)?"#30303c":"#262631";return $!==g.e&&e.setAttribute(a,"x1",g.e=$),x!==g.t&&e.setAttribute(a,"y1",g.t=x),w!==g.a&&e.setAttribute(a,"x2",g.a=w),L!==g.o&&e.setAttribute(a,"y2",g.o=L),E!==g.i&&e.setAttribute(a,"stroke",g.i=E),g},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),a})()}),M),e.insert(y,e.createComponent(s.For,{get each(){return Ne()},children:d=>(()=>{var a=Pt(),g=a.firstChild,$=g.nextSibling;return e.insert($,d),e.effect(x=>{var w=h.l,L=i().py(d),E=G-h.r,N=i().py(d),Q=h.l-8,X=i().py(d)+4;return w!==x.e&&e.setAttribute(g,"x1",x.e=w),L!==x.t&&e.setAttribute(g,"y1",x.t=L),E!==x.a&&e.setAttribute(g,"x2",x.a=E),N!==x.o&&e.setAttribute(g,"y2",x.o=N),Q!==x.i&&e.setAttribute($,"x",x.i=Q),X!==x.n&&e.setAttribute($,"y",x.n=X),x},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),a})()}),M),e.insert(M,()=>u().qualityAxis),e.insert(y,e.createComponent(s.For,{get each(){return Re()},children:d=>(()=>{var a=Lt(),g=a.firstChild,$=g.nextSibling;return e.insert($,()=>Z(d)),e.effect(x=>{var w=i().px(d),L=Y-h.b,E=i().px(d),N=Y-h.b+4,Q=i().px(d),X=Y-h.b+18;return w!==x.e&&e.setAttribute(g,"x1",x.e=w),L!==x.t&&e.setAttribute(g,"y1",x.t=L),E!==x.a&&e.setAttribute(g,"x2",x.a=E),N!==x.o&&e.setAttribute(g,"y2",x.o=N),Q!==x.i&&e.setAttribute($,"x",x.i=Q),X!==x.n&&e.setAttribute($,"y",x.n=X),x},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),a})()}),C),e.insert(y,e.createComponent(s.Show,{get when(){return de()},get children(){var d=At();return e.effect(a=>{var g=i().px(0),$=Y-h.b+18;return g!==a.e&&e.setAttribute(d,"x",a.e=g),$!==a.t&&e.setAttribute(d,"y",a.t=$),a},{e:void 0,t:void 0}),d}}),C),e.insert(C,()=>u().priceAxis),e.effect(d=>{var a=h.l,g=h.t,$=ee()?"grabbing":"grab",x=h.l-8,w=h.t-6,L=(h.l+G-h.r)/2;return a!==d.e&&e.setAttribute(_,"x",d.e=a),g!==d.t&&e.setAttribute(_,"y",d.t=g),$!==d.a&&e.setStyleProperty(_,"cursor",d.a=$),x!==d.o&&e.setAttribute(M,"x",d.o=x),w!==d.i&&e.setAttribute(M,"y",d.i=w),L!==d.n&&e.setAttribute(C,"x",d.n=L),d},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),y})()}),q),e.insert(q,e.createComponent(s.Show,{get when(){return we()},get children(){var i=Ct();return e.effect(()=>e.setAttribute(i,"d",we())),i}}),null),e.insert(q,e.createComponent(s.For,{get each(){return Se()},children:i=>{const y=()=>n.selectedID===i.m.modelID,_=()=>i.inactive?"#4b5563":y()?"#f59e0b":i.frontier?"#22d3ee":(i.m.blended??1)<=0?"#4b5563":i.m.tiered?"#a78bfa":"#71717a",M=()=>i.inactive?3.5:y()?7:i.frontier?5:4;return(()=>{var C=Et(),d=C.firstChild;return e.use(a=>{i.inactive||(a.addEventListener("click",()=>n.onSelect(i.m.modelID)),a.addEventListener("mouseenter",()=>T({m:i.m,x:i.x,y:i.y})),a.addEventListener("mouseleave",()=>T(null)))},C),e.insert(C,e.createComponent(s.Show,{get when(){return!i.inactive},get children(){return[(()=>{var a=zt();return e.insert(a,()=>un(i.m)),a})(),(()=>{var a=It();return e.effect(g=>{var $=i.x,x=i.y,w=M()+7;return $!==g.e&&e.setAttribute(a,"cx",g.e=$),x!==g.t&&e.setAttribute(a,"cy",g.t=x),w!==g.a&&e.setAttribute(a,"r",g.a=w),g},{e:void 0,t:void 0,a:void 0}),a})()]}}),d),e.insert(C,e.createComponent(s.Show,{get when(){return e.memo(()=>!!i.m.tiered)()&&!i.inactive},get children(){var a=Dt();return e.insert(a,()=>`×${i.m.tiers?.[0]?.inputMultiplier??1}`),e.effect(g=>{var $=i.x,x=i.y-12,w=y()?"#f59e0b":"#a78bfa";return $!==g.e&&e.setAttribute(a,"x",g.e=$),x!==g.t&&e.setAttribute(a,"y",g.t=x),w!==g.a&&e.setAttribute(a,"fill",g.a=w),g},{e:void 0,t:void 0,a:void 0}),a}}),null),e.effect(a=>{var g=i.inactive?void 0:"1",$=i.inactive?"default":"pointer",x=i.inactive?"none":"auto",w=i.x,L=i.y,E=M(),N=_(),Q=i.inactive?.4:1,X=i.frontier&&!i.inactive?"#0f172a":"none";return g!==a.e&&e.setAttribute(C,"data-point",a.e=g),$!==a.t&&e.setStyleProperty(C,"cursor",a.t=$),x!==a.a&&e.setStyleProperty(C,"pointer-events",a.a=x),w!==a.o&&e.setAttribute(d,"cx",a.o=w),L!==a.i&&e.setAttribute(d,"cy",a.i=L),E!==a.n&&e.setAttribute(d,"r",a.n=E),N!==a.s&&e.setAttribute(d,"fill",a.s=N),Q!==a.h&&e.setAttribute(d,"opacity",a.h=Q),X!==a.r&&e.setAttribute(d,"stroke",a.r=X),a},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0}),C})()}}),null),e.insert(k,e.createComponent(s.For,{get each(){return xe()},children:i=>(()=>{var y=Ft();return e.insert(y,()=>i.m.name),e.effect(_=>{var M=i.x,C=i.y,d=i.anchor,a=n.selectedID===i.m.modelID?"#f59e0b":"#22d3ee";return M!==_.e&&e.setAttribute(y,"x",_.e=M),C!==_.t&&e.setAttribute(y,"y",_.t=C),d!==_.a&&e.setAttribute(y,"text-anchor",_.a=d),a!==_.o&&e.setAttribute(y,"fill",_.o=a),_},{e:void 0,t:void 0,a:void 0,o:void 0}),y})()}),null),e.insert(D,e.createComponent(s.Show,{get when(){return!z()},get children(){var i=_t();return e.insert(i,()=>u().noModels),i}}),null),e.insert(D,e.createComponent(s.Show,{get when(){return c()},children:i=>{const y=i().m,_=!!y.tiers?.length,M=Math.min(58,Math.max(1,i().x/G*100+2)),C=Math.min(62,Math.max(2,i().y/Y*100-18));return(()=>{var d=Rt(),a=d.firstChild,g=a.nextSibling,$=g.firstChild,x=$.nextSibling;x.nextSibling;var w=g.nextSibling,L=w.firstChild,E=L.nextSibling,N=E.nextSibling,Q=N.nextSibling,X=Q.nextSibling,_e=X.nextSibling,fe=w.nextSibling,he=fe.firstChild,ve=he.nextSibling,ke=ve.nextSibling,Ae=ke.nextSibling,ue=Ae.nextSibling,qe=ue.nextSibling,Ye=qe.firstChild;return e.setStyleProperty(d,"left",`${M}%`),e.setStyleProperty(d,"top",`${C}%`),e.setStyleProperty(d,"border",`1px solid ${_?"#a78bfa":"#22d3ee"}`),e.setStyleProperty(a,"color",_?"#a78bfa":"#22d3ee"),e.insert(a,()=>y.name),e.insert(g,()=>y.provider,$),e.insert(g,()=>u().context,x),e.insert(g,()=>y.context,null),e.insert(w,()=>u().qualityCol,L),e.insert(E,()=>y.quality),e.insert(w,()=>u().priceCol,Q),e.insert(_e,(()=>{var pe=e.memo(()=>(y.blended??0)<=0);return()=>pe()?u().freePrice:Z(y.blended)})()),e.insert(w,()=>(y.blended??1)>0?"/1M":"",null),e.insert(fe,()=>u().valueCol,he),e.insert(ve,()=>y.value?.toFixed(1)??"—"),e.insert(fe,()=>u().discountCol,Ae),e.insert(qe,()=>y.discount??"—",Ye),e.insert(d,e.createComponent(s.Show,{when:_,get children(){var pe=Ot();return e.insert(pe,()=>u().tierLine,null),e.insert(pe,()=>Je(y),null),pe}}),null),d})()}}),null),e.effect(i=>{var y=u().zoomIn,_=u().zoomIn,M=!z(),C=u().zoomOut,d=u().zoomOut,a=!z(),g=u().zoomReset,$=u().zoomReset,x=H()===null,w=u().aria,L=ee()?"grabbing":"default",E=h.l,N=h.t;return y!==i.e&&e.setAttribute(l,"title",i.e=y),_!==i.t&&e.setAttribute(l,"aria-label",i.t=_),M!==i.a&&(l.disabled=i.a=M),C!==i.o&&e.setAttribute(b,"title",i.o=C),d!==i.i&&e.setAttribute(b,"aria-label",i.i=d),a!==i.n&&(b.disabled=i.n=a),g!==i.s&&e.setAttribute(m,"title",i.s=g),$!==i.h&&e.setAttribute(m,"aria-label",i.h=$),x!==i.r&&(m.disabled=i.r=x),w!==i.d&&e.setAttribute(k,"aria-label",i.d=w),L!==i.l&&e.setStyleProperty(k,"cursor",i.l=L),E!==i.u&&e.setAttribute(r,"x",i.u=E),N!==i.c&&e.setAttribute(r,"y",i.c=N),i},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0}),t})()}function gn(n){const[c,T]=s.createSignal([]),[H,O]=s.createSignal(null),[ee,ie]=s.createSignal(null),[I,re]=s.createSignal(!0),[$e,ne]=s.createSignal(!1),[le,ae]=s.createSignal(null),[De,z]=s.createSignal(null),[oe,se]=s.createSignal(null),[Me,Ee]=s.createSignal(!1),[R,Ue]=s.createSignal(!0),[Fe,Oe]=s.createSignal(!1),[ce,Se]=s.createSignal(""),[we,Re]=s.createSignal(""),Ce=()=>ee()??on,je=r=>(r??"").trim().toLowerCase()||"-",Ne=s.createMemo(()=>{let r=c();return Me()||(r=r.filter(q=>!((q.blended??1)<.01))),Fe()&&(r=r.filter(q=>q.tiered)),r}),Qe=s.createMemo(()=>[...new Set(Ne().filter(r=>r.unit==="tokens"&&r.blended!==null&&r.quality>0).map(r=>je(r.provider)))].sort());s.createEffect(()=>{const r=ce();r&&!Qe().includes(r)&&Se("")});const de=s.createMemo(()=>{let r=Ne();ce()&&(r=r.filter(i=>je(i.provider)===ce()));const q=we().trim().toLowerCase();return q&&(r=r.filter(i=>i.name.toLowerCase().includes(q))),r}),xe=s.createMemo(()=>an(de().filter(Ve))),t=s.createMemo(()=>de().filter(r=>!Ve(r)&&!(r.unit==="tokens"&&r.blended!==null&&r.quality>0))),p=s.createMemo(()=>de().some(r=>!Ve(r))),f=s.createMemo(()=>c().filter(r=>r.tiered).length),v=s.createMemo(()=>c().find(r=>r.modelID===oe())??null),l=()=>v(),b=r=>{T(r.prices),O(r.at);const q=r.qualitySource;q&&q.url&&ie(q)},m=async()=>{re(!0),z(null);try{b(await n.client.rpc(Ke).snapshot({}))}catch(r){z(String(r))}finally{re(!1)}},D=async()=>{re(!0),z(null);try{b(await n.client.rpc(Ke).refresh({}))}catch(r){z(String(r))}finally{re(!1)}},k=async()=>{ne(!0),z(null),ae(null);try{const r=await n.client.rpc(Ke).updateModels({});ae({total:r.total,added:r.added}),await m()}catch(r){z(String(r))}finally{ne(!1)}};s.onMount(m);let j;s.createEffect(()=>{oe()&&j?.scrollIntoView({block:"nearest",behavior:"smooth"})});const A=r=>r?new Date(r).toLocaleString(Ge()==="ru"?"ru-RU":"en-US"):"—";return(()=>{var r=Yt(),q=r.firstChild,i=q.nextSibling,y=i.firstChild,_=y.nextSibling,M=_.firstChild,C=M.nextSibling,d=C.nextSibling,a=i.nextSibling,g=a.nextSibling,$=g.firstChild,x=$.firstChild,w=$.nextSibling,L=g.nextSibling,E=L.firstChild,N=E.firstChild,Q=E.nextSibling,X=Q.firstChild,_e=Q.nextSibling,fe=_e.firstChild,he=L.nextSibling,ve=he.firstChild;ve.firstChild;var ke=ve.nextSibling;ke.firstChild;var Ae=ke.nextSibling;Ae.firstChild;var ue=he.nextSibling,qe=ue.firstChild,Ye=qe.nextSibling,pe=ue.nextSibling,We=pe.firstChild,ft=We.nextSibling,Ze=ft.nextSibling;return M.$$click=()=>{k()},e.insert(M,(()=>{var o=e.memo(()=>!!$e());return()=>o()?"…":u().updateModels})()),C.$$click=()=>{D()},e.insert(C,(()=>{var o=e.memo(()=>!!I());return()=>o()?"…":u().refresh})()),e.insert(d,e.createComponent(s.For,{each:["en","ru"],children:o=>(()=>{var S=Xt();return S.$$click=()=>rn(o),e.setAttribute(S,"title",o==="en"?"English":"Русский"),e.insert(S,()=>o.toUpperCase()),e.effect(()=>e.setAttribute(S,"aria-pressed",Ge()===o)),S})()})),e.insert(r,e.createComponent(s.Show,{get when(){return le()},get children(){var o=jt();return e.insert(o,()=>u().updateDone(le().total,le().added)),o}}),a),e.insert(a,()=>u().snapshotLine(A(H()),de().length,xe().length,f())),$.addEventListener("change",o=>Se(o.currentTarget.value)),e.insert(x,()=>u().allProviders),e.insert($,e.createComponent(s.For,{get each(){return Qe()},children:o=>(()=>{var S=Kt();return S.value=o,e.insert(S,o),S})()}),null),w.$$input=o=>Re(o.currentTarget.value),N.addEventListener("change",o=>Ee(o.currentTarget.checked)),e.insert(E,()=>u().free,null),X.addEventListener("change",o=>Ue(o.currentTarget.checked)),e.insert(Q,()=>u().textOnly,null),fe.addEventListener("change",o=>Oe(o.currentTarget.checked)),e.insert(_e,()=>u().tieredOnly,null),e.insert(ve,()=>u().legendFrontier,null),e.insert(ke,()=>u().legendTier,null),e.insert(Ae,()=>u().legendFree,null),e.insert(he,e.createComponent(s.Show,{get when(){return e.memo(()=>!!R())()&&p()},get children(){var o=Nt();return o.firstChild,e.insert(o,()=>u().legendInactive,null),o}}),null),e.insert(r,e.createComponent(s.Show,{get when(){return De()},get children(){var o=Qt(),S=o.firstChild,P=S.nextSibling;return e.insert(S,()=>u().error,null),e.insert(S,De,null),P.$$click=()=>{m()},e.insert(P,()=>u().retry),o}}),ue),e.insert(r,e.createComponent(pn,{get models(){return de()},get frontier(){return xe()},get dimNonLlm(){return R()},get selectedID(){return oe()},onSelect:se}),ue),e.insert(r,e.createComponent(s.Show,{get when(){return v()},get children(){var o=Vt(),S=o.firstChild,P=S.firstChild,U=P.firstChild,B=U.nextSibling,V=P.nextSibling,J=S.nextSibling,W=J.firstChild,te=W.nextSibling,K=te.firstChild,ht=K.firstChild,et=te.nextSibling,tt=et.nextSibling,nt=tt.nextSibling,it=nt.nextSibling,rt=it.nextSibling,lt=rt.nextSibling,ot=lt.nextSibling,at=ot.nextSibling,st=at.nextSibling,ct=st.nextSibling,dt=ct.nextSibling,vt=dt.nextSibling,ut=j;return typeof ut=="function"?e.use(ut,o):j=o,e.insert(U,()=>l().name),e.insert(B,()=>l().provider),V.$$click=()=>se(null),e.insert(W,()=>u().cQuality),e.insert(K,()=>l().quality,ht),e.insert(et,()=>u().cInput),e.insert(tt,()=>Z(l().input)),e.insert(nt,()=>u().cOutput),e.insert(it,()=>Z(l().output)),e.insert(rt,()=>u().cTotal),e.insert(lt,()=>Z(l().blended)),e.insert(ot,()=>u().cValue),e.insert(at,(()=>{var F=e.memo(()=>l().value!==null);return()=>F()?l().value.toFixed(1):"—"})()),e.insert(st,()=>u().cDiscount),e.insert(ct,(()=>{var F=e.memo(()=>l().discount!==null);return()=>F()?`${l().discount}%`:"—"})()),e.insert(dt,()=>u().cContext),e.insert(vt,()=>l().context),e.insert(o,e.createComponent(s.Show,{get when(){return l().tiered},get children(){var F=Bt(),Te=F.firstChild,Pe=Te.nextSibling,me=Pe.nextSibling,Le=me.firstChild,ze=Le.nextSibling,Be=ze.nextSibling,pt=Be.nextSibling,mt=pt.nextSibling,yt=mt.nextSibling,$t=me.nextSibling;return e.insert(Te,()=>u().tierTitle),e.insert(Pe,()=>u().tierDesc),e.insert(me,()=>u().tierThreshold,Le),e.insert(ze,(()=>{var Mt=e.memo(()=>!!l().tiers?.[0]?.thresholdTokens);return()=>Mt()?`>${xt(l().tiers[0].thresholdTokens)}`:"—"})()),e.insert(pt,()=>He(l().tiers?.[0]?.inputMultiplier??1)),e.insert(yt,()=>He(l().tiers?.[0]?.outputMultiplier??1)),e.insert($t,()=>dn(l())),F}}),null),e.effect(F=>{var Te=l().tiered?"#a78bfa":"#22d3ee",Pe=u().closeCard,me=u().closeCard,Le=Ce().url,ze=u().qualityLinkTitle(Ce().name),Be=u().qualityLinkAria(l().quality,Ce().name);return Te!==F.e&&e.setStyleProperty(o,"border-color",F.e=Te),Pe!==F.t&&e.setAttribute(V,"title",F.t=Pe),me!==F.a&&e.setAttribute(V,"aria-label",F.a=me),Le!==F.o&&e.setAttribute(K,"href",F.o=Le),ze!==F.i&&e.setAttribute(K,"title",F.i=ze),Be!==F.n&&e.setAttribute(K,"aria-label",F.n=Be),F},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),o}}),ue),e.insert(qe,()=>u().frontierTop(xe().length)),e.insert(Ye,e.createComponent(s.For,{get each(){return[...xe()].sort((o,S)=>(o.blended??0)-(S.blended??0))},children:o=>(()=>{var S=Jt(),P=S.firstChild,U=P.firstChild,B=U.nextSibling,V=B.nextSibling,J=V.nextSibling,W=J.nextSibling,te=W.nextSibling;return te.nextSibling,P.$$click=()=>se(o.modelID),e.insert(P,()=>o.name,U),e.insert(P,()=>o.quality,B),e.insert(P,()=>u().pts,J),e.insert(P,()=>Z(o.blended),te),e.insert(P,()=>u().per1M,null),e.insert(P,e.createComponent(s.Show,{get when(){return o.tiered},get children(){var K=Gt();return K.firstChild,e.insert(K,()=>Je(o),null),K}}),null),e.effect(K=>e.setStyleProperty(P,"color",oe()===o.modelID?"#f59e0b":"#e4e4e7")),S})()})),e.insert(We,()=>u().tierListTitle(f())),e.insert(Ze,e.createComponent(s.Show,{get when(){return f()===0},get children(){var o=Ht();return e.insert(o,()=>u().tierListEmpty),o}}),null),e.insert(Ze,e.createComponent(s.For,{get each(){return c().filter(o=>o.tiered).sort((o,S)=>(o.blended??1/0)-(S.blended??1/0))},children:o=>(()=>{var S=Wt(),P=S.firstChild,U=P.nextSibling,B=U.firstChild,V=B.nextSibling;return V.nextSibling,P.$$click=()=>se(o.modelID),e.insert(P,()=>o.name),e.insert(U,()=>Z(o.input),B),e.insert(U,()=>Z(o.output),V),e.insert(U,()=>Je(o),null),e.effect(J=>e.setStyleProperty(P,"color",oe()===o.modelID?"#f59e0b":"#e4e4e7")),S})()}),null),e.insert(r,e.createComponent(s.Show,{get when(){return t().length>0},get children(){var o=Ut(),S=o.firstChild,P=S.firstChild,U=S.nextSibling;return e.insert(S,()=>u().inactiveTitle,P),e.insert(S,()=>t().length,null),e.insert(U,e.createComponent(s.For,{get each(){return[...t()].sort((B,V)=>B.name.localeCompare(V.name))},children:B=>(()=>{var V=Zt(),J=V.firstChild,W=J.nextSibling,te=W.firstChild;return e.insert(J,()=>B.name),e.insert(W,()=>B.provider,te),e.insert(W,()=>B.unit,null),V})()})),o}}),null),e.effect(o=>{var S=I()||$e(),P=u().updateModelsTitle,U=I()||$e(),B=u().refreshTitle,V=u().language,J=u().allProviders,W=u().searchPlaceholder,te=u().textOnlyTitle,K=u().tieredOnlyTitle;return S!==o.e&&(M.disabled=o.e=S),P!==o.t&&e.setAttribute(M,"title",o.t=P),U!==o.a&&(C.disabled=o.a=U),B!==o.o&&e.setAttribute(C,"title",o.o=B),V!==o.i&&e.setAttribute(d,"aria-label",o.i=V),J!==o.n&&e.setAttribute($,"title",o.n=J),W!==o.s&&e.setAttribute(w,"placeholder",o.s=W),te!==o.h&&e.setAttribute(Q,"title",o.h=te),K!==o.r&&e.setAttribute(_e,"title",o.r=K),o},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0}),e.effect(()=>$.value=ce()),e.effect(()=>w.value=we()),e.effect(()=>N.checked=Me()),e.effect(()=>X.checked=R()),e.effect(()=>fe.checked=Fe()),r})()}const bn={id:"pareto",get title(){return"Pareto frontier"},pinned:!0,closable:!1,fallback:!0},xn=Ie.Plugin.define({setup(n){n.add(Ie.Panel,{id:"pareto",region:"side",mobile:{title:"Pareto frontier",order:40,kind:"menu",icon:"server"},list:()=>[bn],render:()=>e.createComponent(gn,{get client(){return n.client}})}),n.add(Ie.MenuItem,()=>{const c=n.sessions.current();return{menu:"session.panel",id:"open",title:"Pareto frontier",icon:"server",order:40,description:"TeamoRouter price/quality",keybind:`${n.id}.open-pareto`,opened:!!c&&n.layout.state(`${n.id}:pareto`,c)!=="closed",run:()=>{c&&n.layout.open(`${n.id}:pareto`,c)}}}),n.add(Ie.Command,()=>({id:"open-pareto",title:"Pareto frontier – TeamoRouter price/quality",keywords:"teamo teamorouter price quality pareto tiered context",section:"model",slash:{name:"pareto"},bind:"mod+shift+p",run:()=>{const c=n.sessions.current();c&&n.layout.open(`${n.id}:pareto`,c)}})),n.add(Ie.Slot,{at:"session.header",order:50,render:c=>(()=>{var T=en();return T.$$click=()=>n.layout.open(`${n.id}:pareto`,c.session),T})()})}});e.delegateEvents(["click","pointerdown","pointermove","pointerup","dblclick","input"]);exports.default=xn;
