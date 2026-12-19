"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),o=require("solid-js"),Le=require("@opencode/plugin/gui"),St=require("@opencode/plugin/rpc"),wt={type:"object",properties:{name:{type:"string"},url:{type:"string"}},required:["name","url"],additionalProperties:!1},Ue={type:"object",properties:{at:{type:"number"},prices:{type:"array"},qualitySource:wt},required:["at","prices"],additionalProperties:!1},Ye=St.Rpc.define({id:"teamo-monitor",methods:{snapshot:{input:{type:"object",additionalProperties:!1},output:Ue},refresh:{input:{type:"object",additionalProperties:!1},output:Ue},updateModels:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{added:{type:"number"},total:{type:"number"},at:{type:"number"}},required:["added","total","at"],additionalProperties:!1}},tieredPricing:{input:{type:"object",additionalProperties:!1},output:Ue}},events:{}});var _t=e.template("<svg><path fill=none stroke=#22d3ee stroke-width=2 stroke-linejoin=round opacity=0.9></svg>",!1,!0,!1),Ct=e.template("<div style=position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#8a8a95;font-size:12px;pointer-events:none>"),kt=e.template('<div class=tp-chart><div class=tp-chart-bar><span class=tp-chart-hint></span><div style=display:flex;gap:2px;margin-left:auto><button type=button class=tp-icon-btn><svg width=12 height=12 viewBox="0 0 12 12"fill=none aria-hidden=true><path d="M6 2.5v7M2.5 6h7"stroke=currentColor stroke-width=1.5 stroke-linecap=round></path></svg></button><button type=button class=tp-icon-btn><svg width=12 height=12 viewBox="0 0 12 12"fill=none aria-hidden=true><path d="M2.5 6h7"stroke=currentColor stroke-width=1.5 stroke-linecap=round></path></svg></button><button type=button class=tp-icon-btn><svg width=12 height=12 viewBox="0 0 12 12"fill=none aria-hidden=true><path d="M2.5 6a3.5 3.5 0 1 0 1.1-2.55M2.5 2.5v2.2h2.2"stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round></path></svg></button></div></div><div style=position:relative;width:100%><svg width=100% viewBox="0 0 640 460"role=img style=display:block;touch-action:none><defs><clipPath id=tp-plot-clip><rect rx=6></rect></clipPath></defs><g clip-path=url(#tp-plot-clip)>'),qt=e.template("<svg><text text-anchor=middle fill=#6b7280 font-size=10>Free</svg>",!1,!0,!1),At=e.template('<svg><g><rect rx=6 fill=#0f0f16 stroke="rgba(255, 255, 255, 0.08)"stroke-width=1></rect><text text-anchor=end fill=#8a8a95 font-size=11></text><text y=456 text-anchor=middle fill=#8a8a95 font-size=11></svg>',!1,!0,!1),Tt=e.template("<svg><g><line stroke=#30303c stroke-width=0.5></line><text text-anchor=end fill=#8a8a95 font-size=11></svg>",!1,!0,!1),Pt=e.template("<svg><g><line stroke=#3a3a45></line><text text-anchor=middle fill=#8a8a95 font-size=10></svg>",!1,!0,!1),zt=e.template("<title>"),Lt=e.template("<svg><circle fill=transparent style=pointer-events:all></svg>",!1,!0,!1),It=e.template("<svg><text text-anchor=middle font-size=8 style=pointer-events:none></svg>",!1,!0,!1),Dt=e.template("<svg><g><circle stroke-width=1 style=pointer-events:none></svg>",!1,!0,!1),Et=e.template("<svg><text font-size=10 style=pointer-events:none></svg>",!1,!0,!1),Ft=e.template("<div style=color:#a78bfa;margin-top:2px>"),Ot=e.template('<div style="position:absolute;max-width:240px;min-width:150px;padding:8px 10px;background:#1e1e28;border-radius:8px;color:#e4e4e7;font-size:12px;line-height:1.45;font-variant-numeric:tabular-nums;pointer-events:none;box-shadow:0 4px 16px rgba(0,0,0,0.5);z-index:10"><div style=font-weight:600;white-space:normal;word-break:break-word></div><div style=color:#a1a1aa> · <!> </div><div> <b></b>/100 · <!> <b></b></div><div> <b></b> · <!> <b>%'),Rt=e.template('<div class="tp-banner tp-banner-ok"role=status>'),jt=e.template("<span style=display:inline-flex;align-items:center;gap:4px><span style=color:#4b5563;opacity:0.6>●"),Nt=e.template('<div class="tp-banner tp-banner-err"role=alert><span style="flex:1 1 auto;min-width:0;overflow-wrap:anywhere"></span><button type=button class=tp-btn>'),Qt=e.template("<div class=tp-tier-box><div style=color:#a78bfa;font-weight:600;margin-bottom:3px></div><div></div><div style=margin-top:2px> <b></b> · in <b></b> · out <b></b></div><div style=margin-top:2px;color:#a1a1aa>"),Bt=e.template('<section class=tp-card><div style=display:flex;align-items:flex-start;gap:8px><div style="flex:1 1 auto;min-width:0"><div style=font-weight:600;font-size:14px;overflow-wrap:anywhere></div><div class=tp-muted style=font-size:12px;margin-top:2px></div></div><button type=button class=tp-icon-btn><svg width=12 height=12 viewBox="0 0 12 12"fill=none aria-hidden=true><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"stroke=currentColor stroke-width=1.5 stroke-linecap=round></path></svg></button></div><div style="display:grid;grid-template-columns:auto 1fr;gap:3px 12px;margin-top:8px;align-items:baseline"><span class=tp-muted></span><span><a class=tp-link target=_blank rel="noopener noreferrer"> / 100<svg width=10 height=10 viewBox="0 0 10 10"fill=none aria-hidden=true><path d="M3 7.5L7.5 3M3.75 3H7.5v3.75"stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round></path></svg></a></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num>'),Vt=e.template("<span class=tp-muted>"),Ht=e.template("<details style=margin-top:2px><summary class=tp-summary> </summary><div style=margin-top:6px;display:flex;flex-direction:column;gap:4px;font-size:12px>"),Ut=e.template(`<div class=tp-root style=padding:12px;display:flex;flex-direction:column;gap:10px;font-size:13px><style>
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
</style><div style=display:flex;align-items:center;gap:6px;flex-wrap:wrap;row-gap:8px><strong style=font-size:14px;letter-spacing:-0.01em>TeamoRouter · Pareto frontier</strong><div style=margin-left:auto;display:flex;align-items:center;gap:6px;flex-wrap:wrap><button type=button class=tp-btn></button><button type=button class=tp-btn></button><div class=tp-seg role=group></div></div></div><div class=tp-num style=color:#8a8a95;font-size:12px;line-height:1.4></div><div style=display:flex;gap:6px;flex-wrap:wrap;align-items:center><select class=tp-field style="max-width:170px;flex:0 1 auto"><option value></option></select><input type=text class=tp-field style="flex:1 1 120px;min-width:110px"></div><div style="display:flex;gap:4px 14px;flex-wrap:wrap"><label class=tp-label><input type=checkbox class=tp-check></label><label class=tp-label><input type=checkbox class=tp-check></label><label class=tp-label><input type=checkbox class=tp-check></label></div><div style="display:flex;flex-wrap:wrap;gap:4px 12px;color:#8a8a95;font-size:12px"><span style=display:inline-flex;align-items:center;gap:4px><span style=color:#22d3ee>●</span></span><span style=display:inline-flex;align-items:center;gap:4px><span style=color:#a78bfa>● ×N</span></span><span style=display:inline-flex;align-items:center;gap:4px><span style=color:#4b5563>●</span></span></div><details style=margin-top:2px><summary class=tp-summary></summary><ol style=padding-left:20px;margin-top:6px;display:flex;flex-direction:column;gap:4px></ol></details><details style=margin-top:2px><summary class=tp-summary></summary> <div style=margin-top:6px;display:flex;flex-direction:column;gap:4px;font-size:12px>`),Yt=e.template("<button type=button class=tp-lang-btn>"),Xt=e.template("<option>"),Kt=e.template("<span style=color:#a78bfa> · "),Jt=e.template("<li><button type=button class=tp-text-btn> – <!> <!> · <!> "),Wt=e.template('<div style=display:flex;gap:6px;flex-wrap:wrap;align-items:baseline><button type=button class=tp-text-btn style=font-weight:600></button><span class="tp-muted tp-num"> / <!> $/1M · '),Gt=e.template('<div style=display:flex;gap:6px;flex-wrap:wrap;align-items:baseline;color:#71717a><span></span><span class="tp-muted tp-num"> · '),Zt=e.template('<button type=button title="Pareto frontier – TeamoRouter price/quality"style="background:transparent;border:1px solid #3a3a45;border-radius:6px;color:#22d3ee;cursor:pointer;padding:2px 8px;font-size:12px">Pareto');const pt="teamo-pareto:lang";function en(){try{const n=localStorage.getItem(pt);if(n==="en"||n==="ru")return n}catch{}return"ru"}const[Xe,tn]=o.createSignal(en());function nn(n){tn(n);try{localStorage.setItem(pt,n)}catch{}}const rn={ru:{updateModels:"Обновить модели",updateModelsTitle:"Перечитать список моделей с teamorouter.com",refresh:"Обновить",refreshTitle:"Обновить цены",language:"Язык интерфейса",updateDone:(n,a)=>`Моделей: ${n}. Добавлено новых: ${a}${a?" (им присвоена базовая оценка качества)":""}.`,snapshotLine:(n,a,A,B)=>`Снапшот: ${n} · моделей: ${a} · на фронтьере: ${A} · с тарифами по контексту: ${B}`,allProviders:"Все провайдеры",searchPlaceholder:"Поиск модели…",free:"Free-модели (цена ~0)",textOnly:"Только текстовые (LLM)",textOnlyTitle:"Неактивные модели с генерацией изображений/видео и структурированным выводом (Jev): остаются на графике серыми, без выбора",tieredOnly:"С надбавкой за длинный контекст",tieredOnlyTitle:"Модели, у которых цены входа/выхода свыше порога контекста умножаются (например ×2 свыше 272K токенов)",legendFrontier:"фронтьер",legendTier:"тариф по контексту (цены свыше порога умножаются)",legendFree:"free",error:"Ошибка: ",retry:"Повторить",noModels:"Нет моделей под текущие фильтры",aria:"Pareto frontier: качество по вертикали, цена по горизонтали",qualityAxis:"Качество",priceAxis:"Цена $ за 1M токенов (вход + выход, лог. шкала)",context:"контекст",qualityCol:"Качество:",priceCol:"цена:",valueCol:"Value:",discountCol:"скидка:",tierLine:"Тарифы по контексту: ",wholeContext:"весь контекст",per1M:"за 1M",freePrice:"бесплатно",clickHint:"нажмите для деталей",cQuality:"Качество",cInput:"Вход $/1M",cOutput:"Выход $/1M",cTotal:"Сумма $/1M",cValue:"Цена/качество",cDiscount:"Скидка",cContext:"Контекст",qualityLinkTitle:n=>`Оценка из локальной карты quality.json (seed: ${n}). Открыть бенчмарк`,qualityLinkAria:(n,a)=>`Качество ${n} из 100 – открыть бенчмарк ${a}`,closeCard:"Закрыть карточку",tierTitle:"Тарифы по длине контекста",tierDesc:"Базовые цены действуют до порога; свыше него применяются множители.",tierThreshold:"Порог:",tierExample:(n,a)=>`Пример: контекст 500K → in ${n} / out ${a} $/1M`,frontierTop:n=>`Топ на фронтьере (${n})`,pts:"очков",tierListTitle:n=>`Тарифы по длине контекста (${n})`,tierListEmpty:"Нет моделей с контекстными тарифами.",zoomIn:"Приблизить",zoomOut:"Отдалить",zoomReset:"Сбросить масштаб",zoomHint:"Колесо мыши – масштаб, перетаскивание – сдвиг, двойной клик – сброс",inactiveTitle:"Неактивные модели (без цены за 1M токенов)",legendInactive:"неактивные (image / video / structured)"},en:{updateModels:"Update models",updateModelsTitle:"Re-read the model list from teamorouter.com",refresh:"Refresh",refreshTitle:"Refresh prices",language:"Interface language",updateDone:(n,a)=>`Models: ${n}. Newly added: ${a}${a?" (base quality score assigned)":""}.`,snapshotLine:(n,a,A,B)=>`Snapshot: ${n} · models: ${a} · on frontier: ${A} · context-tiered: ${B}`,allProviders:"All providers",searchPlaceholder:"Search model…",free:"Free models (price ≈ 0)",textOnly:"Text-only (LLM)",textOnlyTitle:"Inactive image/video-generation and structured-output (Jev) models: stay on the chart greyed out and unclickable",tieredOnly:"Long-context surcharge",tieredOnlyTitle:"Models whose input/output prices are multiplied above a context threshold (e.g. ×2 above 272K tokens)",legendFrontier:"frontier",legendTier:"context tier (prices above the threshold are multiplied)",legendFree:"free",error:"Error: ",retry:"Retry",noModels:"No models match the current filters",aria:"Pareto frontier: quality vertical, price horizontal",qualityAxis:"Quality",priceAxis:"Price $ per 1M tokens (input + output, log scale)",context:"context",qualityCol:"Quality:",priceCol:"price:",valueCol:"Value:",discountCol:"discount:",tierLine:"Context tiers: ",wholeContext:"whole context",per1M:"per 1M",freePrice:"free",clickHint:"click for details",cQuality:"Quality",cInput:"Input $/1M",cOutput:"Output $/1M",cTotal:"Total $/1M",cValue:"Price/quality",cDiscount:"Discount",cContext:"Context",qualityLinkTitle:n=>`Score from the local quality.json map (seeded from ${n}). Open benchmark`,qualityLinkAria:(n,a)=>`Quality ${n} out of 100 – open ${a} benchmark`,closeCard:"Close details",tierTitle:"Context-tiered pricing",tierDesc:"Base prices apply below the threshold; above it, multipliers are applied.",tierThreshold:"Threshold:",tierExample:(n,a)=>`Example: 500K context → in ${n} / out ${a} $/1M`,frontierTop:n=>`Frontier top (${n})`,pts:"pts",tierListTitle:n=>`Context-tiered pricing (${n})`,tierListEmpty:"No context-tiered models.",zoomIn:"Zoom in",zoomOut:"Zoom out",zoomReset:"Reset zoom",zoomHint:"Mouse wheel – zoom, drag – pan, double click – reset",inactiveTitle:"Inactive models (no per-1M-token price)",legendInactive:"inactive (image / video / structured)"}},c=()=>rn[Xe()],ln={name:"Arena Agent Leaderboard",url:"https://arena.ai/leaderboard/agent"},ut=/image|imagine|upscale|video|seedream|nano[\s_-]?banana|flux|imagen|dall-?e|midjourney|\bmj\b|^jev\b|sora|\bveo\b|kling|runway/i;function Qe(n){return typeof n.llm=="boolean"?n.llm:n.unit&&n.unit!=="tokens"?!1:!ut.test(n.modelID)&&!ut.test(n.name)}function on(n){const a=[...n].filter(I=>I.blended!==null&&I.blended>0).sort((I,ee)=>(I.blended??0)-(ee.blended??0)||ee.quality-I.quality),A=[];let B=-1/0;for(const I of a)I.quality>B&&(A.push(I),B=I.quality);return A}const Z=n=>n===null?"—":n>=1?`$${n}`:`$${n.toFixed(n<.01?4:2)}`,gt=n=>n?n>=1e6?`${Number((n/1e6).toFixed(1))}M`:`${Math.round(n/1e3)}K`:"—",Be=n=>`×${String(n).replace(/\.0+$/,"")}`,Ke=n=>{const a=n.tiers?.[0];return a?`${a.thresholdTokens?`>${gt(a.thresholdTokens)}`:c().wholeContext}: in ${Be(a.inputMultiplier)}, out ${Be(a.outputMultiplier)}`:""},an=n=>{const a=n.tiers?.[0];return a&&(!a.thresholdTokens||5e5>a.thresholdTokens)?a.inputMultiplier:1},sn=n=>{const a=n.tiers?.[0];return a&&(!a.thresholdTokens||5e5>a.thresholdTokens)?a.outputMultiplier:1},cn=n=>{const a=n.input!==null?Z(n.input*an(n)):"—",A=n.output!==null?Z(n.output*sn(n)):"—";return c().tierExample(a,A)},dn=n=>{const a=c(),A=(n.blended??0)<=0?a.freePrice:`${Z(n.blended)} ${a.per1M}`;return`${n.name} · ${n.provider}
${a.cQuality} ${n.quality}/100 · ${a.priceCol} ${A}
${a.valueCol} ${n.value?.toFixed(1)??"—"} · ${a.discountCol} ${n.discount??"—"}%
(${a.clickHint})`},J=640,Y=460,v={l:64,r:16,t:24,b:44},pe=J-v.l-v.r,ge=Y-v.t-v.b;function me(n,a,A,B,I){const ee=B-A,ie=Math.min(Math.max(a-n,Math.min(I,ee)),ee);let P=n;return P<A&&(P=A),P+ie>B&&(P=B-ie),[P,P+ie]}function un(n){const[a,A]=o.createSignal(null),[B,I]=o.createSignal(null),[ee,ie]=o.createSignal(!1);let P;const re=o.createMemo(()=>n.models.filter(i=>i.blended!==null&&i.blended>=0&&i.unit==="tokens"&&i.quality>0)),ye=o.createMemo(()=>new Set(n.frontier.map(i=>i.modelID)));o.createEffect(o.on(()=>n.models,()=>I(null),{defer:!0}));const ne=o.createMemo(()=>{const i=re();if(!i.length)return null;const u=i.map(p=>p.blended??0).filter(p=>p>0),f=100,m=Math.max(0,Math.floor(Math.min(...i.map(p=>p.quality))/10)*10-10);let s=u.length?Math.log10(Math.min(...u)):0,h=u.length?Math.log10(Math.max(...u)):1;if(h-s<.5){const p=(s+h)/2;s=p-.25,h=p+.25}return{logMin:s,logMax:h,qMin:m,qMax:f}}),le=()=>{const i=ne();return i?Math.max(.05,(i.logMax-i.logMin)/40):.05},se=()=>{const i=ne();return i?Math.max(4,(i.qMax-i.qMin)/25):4},Ie=o.createMemo(()=>{const i=ne();if(!i)return null;const u=B();if(!u)return i;const[f,m]=me(u.logMin,u.logMax,i.logMin,i.logMax,le()),[s,h]=me(u.qMin,u.qMax,i.qMin,i.qMax,se());return{logMin:f,logMax:m,qMin:s,qMax:h}}),z=o.createMemo(()=>{const i=Ie(),u=ne();if(!i||!u)return null;const f=i.logMax-i.logMin||1,m=i.qMax-i.qMin||1;return{...i,px:s=>{const h=s>0?Math.log10(s):u.logMin;return v.l+(h-i.logMin)/f*pe},py:s=>Y-v.b-(s-i.qMin)/m*ge,logAt:s=>i.logMin+(s-v.l)/pe*f,qAt:s=>i.qMin+(Y-v.b-s)/ge*m}}),oe=(i,u)=>{const f=P.getBoundingClientRect();return{x:(i-f.left)/f.width*J,y:(u-f.top)/f.height*Y}},ce=(i,u)=>i>=v.l&&i<=J-v.r&&u>=v.t&&u<=Y-v.b,$e=(i,u,f)=>{const m=ne(),s=z();if(!m||!s)return;const h=Math.min(1,Math.max(0,(u-v.l)/pe)),p=Math.min(1,Math.max(0,(f-v.t)/ge)),D=s.logAt(u),C=s.qAt(f),U=Math.min(m.logMax-m.logMin,Math.max(le(),(s.logMax-s.logMin)*i)),k=Math.min(m.qMax-m.qMin,Math.max(se(),(s.qMax-s.qMin)*i)),[S,R]=me(D-h*U,D-h*U+U,m.logMin,m.logMax,le()),[t,g]=me(C-(1-p)*k,C+p*k,m.qMin,m.qMax,se());A(null),I({logMin:S,logMax:R,qMin:t,qMax:g})},De=i=>{if(!P||!z())return;const{x:u,y:f}=oe(i.clientX,i.clientY);ce(u,f)&&(i.preventDefault(),$e(i.deltaY>0?1.15:1/1.15,u,f))};let F=null;const Ve=i=>{if(i.button!==0||!P||!z()||i.target?.closest("[data-point]"))return;const{x:u,y:f}=oe(i.clientX,i.clientY);if(!ce(u,f))return;const m=z();F={cx:i.clientX,cy:i.clientY,v:{logMin:m.logMin,logMax:m.logMax,qMin:m.qMin,qMax:m.qMax}},ie(!0),A(null),P.setPointerCapture(i.pointerId)},Ee=i=>{if(!F||!P)return;const u=ne();if(!u)return;const f=P.getBoundingClientRect(),m=(i.clientX-F.cx)/f.width*J,s=(i.clientY-F.cy)/f.height*Y,h=-(m/pe)*(F.v.logMax-F.v.logMin),p=s/ge*(F.v.qMax-F.v.qMin),[D,C]=me(F.v.logMin+h,F.v.logMax+h,u.logMin,u.logMax,le()),[U,k]=me(F.v.qMin+p,F.v.qMax+p,u.qMin,u.qMax,se());I({logMin:D,logMax:C,qMin:U,qMax:k})},Fe=i=>{F&&(F=null,ie(!1),P?.hasPointerCapture(i.pointerId)&&P.releasePointerCapture(i.pointerId))};o.onCleanup(()=>P?.removeEventListener("wheel",De));const de=i=>$e(i,v.l+pe/2,v.t+ge/2),Me=o.createMemo(()=>{const i=z();if(!i)return[];const u=new Map,f=re().map(s=>{const h=i.px(s.blended??0),p=i.py(s.quality);return h<v.l-60||h>J-v.r+60||p<v.t-30||p>Y-v.b+30?null:{m:s,x0:h,y0:p,frontier:ye().has(s.modelID),inactive:n.dimNonLlm&&!Qe(s)}}).filter(s=>s!==null);f.sort((s,h)=>Number(h.inactive)-Number(s.inactive));for(const s of f){const h=`${s.x0.toFixed(0)}:${s.y0.toFixed(0)}`,p=u.get(h)??[];p.push(s),u.set(h,p)}const m=[];for(const s of u.values()){const h=s.length;s.forEach((p,D)=>{const C=h>1?(D-(h-1)/2)*4:0,U=h>1?D%2===0?-3:3:0;m.push({m:p.m,x:p.x0+C,y:p.y0+U,frontier:p.frontier,inactive:p.inactive})})}return m}),Se=o.createMemo(()=>{const i=z();if(!i)return"";const u=n.frontier.filter(f=>f.blended!==null).sort((f,m)=>(f.blended??0)-(m.blended??0));return u.length?u.map((f,m)=>`${m===0?"M":"L"}${i.px(f.blended??0).toFixed(1)},${i.py(f.quality).toFixed(1)}`).join(" "):""}),He=o.createMemo(()=>{const i=z();if(!i)return[];const u=i.logMax-i.logMin,f=u<1.3?[1,2,5]:u<2.5?[1,2]:[1],m=[];for(let s=Math.floor(i.logMin)-1;s<=Math.ceil(i.logMax)+1;s++)for(const h of f){const p=h*Math.pow(10,s),D=Math.log10(p);if(D<i.logMin-1e-9||D>i.logMax+1e-9)continue;const C=i.px(p);C<v.l-1||C>J-v.r+1||m.push(p)}return[...new Set(m)].sort((s,h)=>s-h)}),we=o.createMemo(()=>{const i=z();if(!i)return[];const u=i.qMax-i.qMin,f=u>60?25:u>30?10:u>14?5:u>6?2:1,m=[],s=Math.ceil((i.qMin-1e-9)/f)*f;for(let h=s;h<=i.qMax+1e-9;h+=f)m.push(Math.round(h*10)/10);return m}),Oe=o.createMemo(()=>re().some(i=>(i.blended??1)<=0)),Re=()=>{const i=z();if(!i||!Oe())return!1;const u=i.px(0);return u>=v.l-1&&u<=J-v.r+1},je=o.createMemo(()=>{const i=z();if(!i)return[];const u=[...n.frontier].filter(k=>k.blended!==null).sort((k,S)=>(k.blended??0)-(S.blended??0)||S.quality-k.quality),f=Me(),m=[],s=[],h=v.l+2,p=J-2,D=2,C=Y-v.b-2,U=k=>m.some(S=>k.x0<S.x1+2&&k.x1>S.x0-2&&k.y0<S.y1+1&&k.y1>S.y0-1)||f.some(S=>S.x>k.x0-4&&S.x<k.x1+4&&S.y>k.y0-5&&S.y<k.y1+5);for(const k of u){const S=i.px(k.blended??0),R=i.py(k.quality);if(S<v.l-2||S>J-v.r+2||R<v.t-2||R>Y-v.b+2)continue;const t=k.name.length*5.8+2,g=11,y=[{x:S-7,y:R-7,anchor:"end"},{x:S+7,y:R-7,anchor:"start"},{x:S,y:R-10,anchor:"middle"},{x:S,y:R+14,anchor:"middle"},{x:S+7,y:R+13,anchor:"start"},{x:S-7,y:R+13,anchor:"end"}];for(const _ of y){const q=_.anchor==="start"?_.x:_.anchor==="end"?_.x-t:_.x-t/2,d={x0:q,y0:_.y-g,x1:q+t,y1:_.y+2};if(!(d.x0<h||d.x1>p||d.y0<D||d.y1>C)&&!U(d)){m.push(d),s.push({m:k,x:_.x,y:_.y,anchor:_.anchor});break}}}return s});return(()=>{var i=kt(),u=i.firstChild,f=u.firstChild,m=f.nextSibling,s=m.firstChild,h=s.nextSibling,p=h.nextSibling,D=u.nextSibling,C=D.firstChild,U=C.firstChild,k=U.firstChild,S=k.firstChild,R=U.nextSibling;return e.insert(f,()=>c().zoomHint),s.$$click=()=>de(1/1.4),h.$$click=()=>de(1.4),p.$$click=()=>I(null),C.$$dblclick=t=>{t.target?.closest("[data-point]")||I(null)},C.addEventListener("pointercancel",Fe),C.$$pointerup=Fe,C.$$pointermove=Ee,C.$$pointerdown=Ve,e.use(t=>{P=t,t.addEventListener("wheel",De,{passive:!1})},C),e.setAttribute(S,"width",pe),e.setAttribute(S,"height",ge),e.insert(C,e.createComponent(o.Show,{get when(){return z()},children:t=>(()=>{var g=At(),y=g.firstChild,_=y.nextSibling,q=_.nextSibling;return e.setAttribute(y,"width",pe),e.setAttribute(y,"height",ge),e.insert(g,e.createComponent(o.For,{get each(){return we()},children:d=>(()=>{var l=Tt(),b=l.firstChild,w=b.nextSibling;return e.insert(w,d),e.effect(x=>{var M=v.l,E=t().py(d),O=J-v.r,j=t().py(d),V=v.l-8,X=t().py(d)+4;return M!==x.e&&e.setAttribute(b,"x1",x.e=M),E!==x.t&&e.setAttribute(b,"y1",x.t=E),O!==x.a&&e.setAttribute(b,"x2",x.a=O),j!==x.o&&e.setAttribute(b,"y2",x.o=j),V!==x.i&&e.setAttribute(w,"x",x.i=V),X!==x.n&&e.setAttribute(w,"y",x.n=X),x},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),l})()}),_),e.insert(_,()=>c().qualityAxis),e.insert(g,e.createComponent(o.For,{get each(){return He()},children:d=>(()=>{var l=Pt(),b=l.firstChild,w=b.nextSibling;return e.insert(w,()=>Z(d)),e.effect(x=>{var M=t().px(d),E=Y-v.b,O=t().px(d),j=Y-v.b+4,V=t().px(d),X=Y-v.b+18;return M!==x.e&&e.setAttribute(b,"x1",x.e=M),E!==x.t&&e.setAttribute(b,"y1",x.t=E),O!==x.a&&e.setAttribute(b,"x2",x.a=O),j!==x.o&&e.setAttribute(b,"y2",x.o=j),V!==x.i&&e.setAttribute(w,"x",x.i=V),X!==x.n&&e.setAttribute(w,"y",x.n=X),x},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),l})()}),q),e.insert(g,e.createComponent(o.Show,{get when(){return Re()},get children(){var d=qt();return e.effect(l=>{var b=t().px(0),w=Y-v.b+18;return b!==l.e&&e.setAttribute(d,"x",l.e=b),w!==l.t&&e.setAttribute(d,"y",l.t=w),l},{e:void 0,t:void 0}),d}}),q),e.insert(q,()=>c().priceAxis),e.effect(d=>{var l=v.l,b=v.t,w=ee()?"grabbing":"grab",x=v.l-8,M=v.t-6,E=(v.l+J-v.r)/2;return l!==d.e&&e.setAttribute(y,"x",d.e=l),b!==d.t&&e.setAttribute(y,"y",d.t=b),w!==d.a&&e.setStyleProperty(y,"cursor",d.a=w),x!==d.o&&e.setAttribute(_,"x",d.o=x),M!==d.i&&e.setAttribute(_,"y",d.i=M),E!==d.n&&e.setAttribute(q,"x",d.n=E),d},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),g})()}),R),e.insert(R,e.createComponent(o.Show,{get when(){return Se()},get children(){var t=_t();return e.effect(()=>e.setAttribute(t,"d",Se())),t}}),null),e.insert(R,e.createComponent(o.For,{get each(){return Me()},children:t=>{const g=()=>n.selectedID===t.m.modelID,y=()=>t.inactive?"#4b5563":g()?"#f59e0b":t.frontier?"#22d3ee":(t.m.blended??1)<=0?"#4b5563":t.m.tiered?"#a78bfa":"#71717a",_=()=>t.inactive?3.5:g()?7:t.frontier?5:4;return(()=>{var q=Dt(),d=q.firstChild;return e.use(l=>{t.inactive||(l.addEventListener("click",()=>n.onSelect(t.m.modelID)),l.addEventListener("mouseenter",()=>A({m:t.m,x:t.x,y:t.y})),l.addEventListener("mouseleave",()=>A(null)))},q),e.insert(q,e.createComponent(o.Show,{get when(){return!t.inactive},get children(){return[(()=>{var l=zt();return e.insert(l,()=>dn(t.m)),l})(),(()=>{var l=Lt();return e.effect(b=>{var w=t.x,x=t.y,M=_()+7;return w!==b.e&&e.setAttribute(l,"cx",b.e=w),x!==b.t&&e.setAttribute(l,"cy",b.t=x),M!==b.a&&e.setAttribute(l,"r",b.a=M),b},{e:void 0,t:void 0,a:void 0}),l})()]}}),d),e.insert(q,e.createComponent(o.Show,{get when(){return e.memo(()=>!!t.m.tiered)()&&!t.inactive},get children(){var l=It();return e.insert(l,()=>`×${t.m.tiers?.[0]?.inputMultiplier??1}`),e.effect(b=>{var w=t.x,x=t.y-12,M=g()?"#f59e0b":"#a78bfa";return w!==b.e&&e.setAttribute(l,"x",b.e=w),x!==b.t&&e.setAttribute(l,"y",b.t=x),M!==b.a&&e.setAttribute(l,"fill",b.a=M),b},{e:void 0,t:void 0,a:void 0}),l}}),null),e.effect(l=>{var b=t.inactive?void 0:"1",w=t.inactive?"default":"pointer",x=t.inactive?"none":"auto",M=t.x,E=t.y,O=_(),j=y(),V=t.inactive?.4:1,X=t.frontier&&!t.inactive?"#0f172a":"none";return b!==l.e&&e.setAttribute(q,"data-point",l.e=b),w!==l.t&&e.setStyleProperty(q,"cursor",l.t=w),x!==l.a&&e.setStyleProperty(q,"pointer-events",l.a=x),M!==l.o&&e.setAttribute(d,"cx",l.o=M),E!==l.i&&e.setAttribute(d,"cy",l.i=E),O!==l.n&&e.setAttribute(d,"r",l.n=O),j!==l.s&&e.setAttribute(d,"fill",l.s=j),V!==l.h&&e.setAttribute(d,"opacity",l.h=V),X!==l.r&&e.setAttribute(d,"stroke",l.r=X),l},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0}),q})()}}),null),e.insert(C,e.createComponent(o.For,{get each(){return je()},children:t=>(()=>{var g=Et();return e.insert(g,()=>t.m.name),e.effect(y=>{var _=t.x,q=t.y,d=t.anchor,l=n.selectedID===t.m.modelID?"#f59e0b":"#22d3ee";return _!==y.e&&e.setAttribute(g,"x",y.e=_),q!==y.t&&e.setAttribute(g,"y",y.t=q),d!==y.a&&e.setAttribute(g,"text-anchor",y.a=d),l!==y.o&&e.setAttribute(g,"fill",y.o=l),y},{e:void 0,t:void 0,a:void 0,o:void 0}),g})()}),null),e.insert(D,e.createComponent(o.Show,{get when(){return!z()},get children(){var t=Ct();return e.insert(t,()=>c().noModels),t}}),null),e.insert(D,e.createComponent(o.Show,{get when(){return a()},children:t=>{const g=t().m,y=!!g.tiers?.length,_=Math.min(58,Math.max(1,t().x/J*100+2)),q=Math.min(62,Math.max(2,t().y/Y*100-18));return(()=>{var d=Ot(),l=d.firstChild,b=l.nextSibling,w=b.firstChild,x=w.nextSibling;x.nextSibling;var M=b.nextSibling,E=M.firstChild,O=E.nextSibling,j=O.nextSibling,V=j.nextSibling,X=V.nextSibling,be=X.nextSibling,xe=M.nextSibling,fe=xe.firstChild,_e=fe.nextSibling,Ce=_e.nextSibling,he=Ce.nextSibling,ke=he.nextSibling,qe=ke.nextSibling,ue=qe.firstChild;return e.setStyleProperty(d,"left",`${_}%`),e.setStyleProperty(d,"top",`${q}%`),e.setStyleProperty(d,"border",`1px solid ${y?"#a78bfa":"#22d3ee"}`),e.setStyleProperty(l,"color",y?"#a78bfa":"#22d3ee"),e.insert(l,()=>g.name),e.insert(b,()=>g.provider,w),e.insert(b,()=>c().context,x),e.insert(b,()=>g.context,null),e.insert(M,()=>c().qualityCol,E),e.insert(O,()=>g.quality),e.insert(M,()=>c().priceCol,V),e.insert(be,(()=>{var ae=e.memo(()=>(g.blended??0)<=0);return()=>ae()?c().freePrice:Z(g.blended)})()),e.insert(M,()=>(g.blended??1)>0?"/1M":"",null),e.insert(xe,()=>c().valueCol,fe),e.insert(_e,()=>g.value?.toFixed(1)??"—"),e.insert(xe,()=>c().discountCol,he),e.insert(qe,()=>g.discount??"—",ue),e.insert(d,e.createComponent(o.Show,{when:y,get children(){var ae=Ft();return e.insert(ae,()=>c().tierLine,null),e.insert(ae,()=>Ke(g),null),ae}}),null),d})()}}),null),e.effect(t=>{var g=c().zoomIn,y=c().zoomIn,_=!z(),q=c().zoomOut,d=c().zoomOut,l=!z(),b=c().zoomReset,w=c().zoomReset,x=B()===null,M=c().aria,E=ee()?"grabbing":"default",O=v.l,j=v.t;return g!==t.e&&e.setAttribute(s,"title",t.e=g),y!==t.t&&e.setAttribute(s,"aria-label",t.t=y),_!==t.a&&(s.disabled=t.a=_),q!==t.o&&e.setAttribute(h,"title",t.o=q),d!==t.i&&e.setAttribute(h,"aria-label",t.i=d),l!==t.n&&(h.disabled=t.n=l),b!==t.s&&e.setAttribute(p,"title",t.s=b),w!==t.h&&e.setAttribute(p,"aria-label",t.h=w),x!==t.r&&(p.disabled=t.r=x),M!==t.d&&e.setAttribute(C,"aria-label",t.d=M),E!==t.l&&e.setStyleProperty(C,"cursor",t.l=E),O!==t.u&&e.setAttribute(S,"x",t.u=O),j!==t.c&&e.setAttribute(S,"y",t.c=j),t},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0}),i})()}function pn(n){const[a,A]=o.createSignal([]),[B,I]=o.createSignal(null),[ee,ie]=o.createSignal(null),[P,re]=o.createSignal(!0),[ye,ne]=o.createSignal(!1),[le,se]=o.createSignal(null),[Ie,z]=o.createSignal(null),[oe,ce]=o.createSignal(null),[$e,De]=o.createSignal(!1),[F,Ve]=o.createSignal(!0),[Ee,Fe]=o.createSignal(!1),[de,Me]=o.createSignal(""),[Se,He]=o.createSignal(""),we=()=>ee()??ln,Oe=t=>(t??"").trim().toLowerCase()||"-",Re=o.createMemo(()=>{let t=a();return $e()||(t=t.filter(g=>!((g.blended??1)<.01))),Ee()&&(t=t.filter(g=>g.tiered)),t}),je=o.createMemo(()=>[...new Set(Re().filter(t=>t.unit==="tokens"&&t.blended!==null&&t.quality>0).map(t=>Oe(t.provider)))].sort());o.createEffect(()=>{const t=de();t&&!je().includes(t)&&Me("")});const i=o.createMemo(()=>{let t=Re();de()&&(t=t.filter(y=>Oe(y.provider)===de()));const g=Se().trim().toLowerCase();return g&&(t=t.filter(y=>y.name.toLowerCase().includes(g))),t}),u=o.createMemo(()=>on(i().filter(Qe))),f=o.createMemo(()=>i().filter(t=>!Qe(t)&&!(t.unit==="tokens"&&t.blended!==null&&t.quality>0))),m=o.createMemo(()=>i().some(t=>!Qe(t))),s=o.createMemo(()=>a().filter(t=>t.tiered).length),h=o.createMemo(()=>a().find(t=>t.modelID===oe())??null),p=()=>h(),D=t=>{A(t.prices),I(t.at);const g=t.qualitySource;g&&g.url&&ie(g)},C=async()=>{re(!0),z(null);try{D(await n.client.rpc(Ye).snapshot({}))}catch(t){z(String(t))}finally{re(!1)}},U=async()=>{re(!0),z(null);try{D(await n.client.rpc(Ye).refresh({}))}catch(t){z(String(t))}finally{re(!1)}},k=async()=>{ne(!0),z(null),se(null);try{const t=await n.client.rpc(Ye).updateModels({});se({total:t.total,added:t.added}),await C()}catch(t){z(String(t))}finally{ne(!1)}};o.onMount(C);let S;o.createEffect(()=>{oe()&&S?.scrollIntoView({block:"nearest",behavior:"smooth"})});const R=t=>t?new Date(t).toLocaleString(Xe()==="ru"?"ru-RU":"en-US"):"—";return(()=>{var t=Ut(),g=t.firstChild,y=g.nextSibling,_=y.firstChild,q=_.nextSibling,d=q.firstChild,l=d.nextSibling,b=l.nextSibling,w=y.nextSibling,x=w.nextSibling,M=x.firstChild,E=M.firstChild,O=M.nextSibling,j=x.nextSibling,V=j.firstChild,X=V.firstChild,be=V.nextSibling,xe=be.firstChild,fe=be.nextSibling,_e=fe.firstChild,Ce=j.nextSibling,he=Ce.firstChild;he.firstChild;var ke=he.nextSibling;ke.firstChild;var qe=ke.nextSibling;qe.firstChild;var ue=Ce.nextSibling,ae=ue.firstChild,bt=ae.nextSibling,xt=ue.nextSibling,Je=xt.firstChild,ft=Je.nextSibling,We=ft.nextSibling;return d.$$click=()=>{k()},e.insert(d,(()=>{var r=e.memo(()=>!!ye());return()=>r()?"…":c().updateModels})()),l.$$click=()=>{U()},e.insert(l,(()=>{var r=e.memo(()=>!!P());return()=>r()?"…":c().refresh})()),e.insert(b,e.createComponent(o.For,{each:["en","ru"],children:r=>(()=>{var $=Yt();return $.$$click=()=>nn(r),e.setAttribute($,"title",r==="en"?"English":"Русский"),e.insert($,()=>r.toUpperCase()),e.effect(()=>e.setAttribute($,"aria-pressed",Xe()===r)),$})()})),e.insert(t,e.createComponent(o.Show,{get when(){return le()},get children(){var r=Rt();return e.insert(r,()=>c().updateDone(le().total,le().added)),r}}),w),e.insert(w,()=>c().snapshotLine(R(B()),i().length,u().length,s())),M.addEventListener("change",r=>Me(r.currentTarget.value)),e.insert(E,()=>c().allProviders),e.insert(M,e.createComponent(o.For,{get each(){return je()},children:r=>(()=>{var $=Xt();return $.value=r,e.insert($,r),$})()}),null),O.$$input=r=>He(r.currentTarget.value),X.addEventListener("change",r=>De(r.currentTarget.checked)),e.insert(V,()=>c().free,null),xe.addEventListener("change",r=>Ve(r.currentTarget.checked)),e.insert(be,()=>c().textOnly,null),_e.addEventListener("change",r=>Fe(r.currentTarget.checked)),e.insert(fe,()=>c().tieredOnly,null),e.insert(he,()=>c().legendFrontier,null),e.insert(ke,()=>c().legendTier,null),e.insert(qe,()=>c().legendFree,null),e.insert(Ce,e.createComponent(o.Show,{get when(){return e.memo(()=>!!F())()&&m()},get children(){var r=jt();return r.firstChild,e.insert(r,()=>c().legendInactive,null),r}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return Ie()},get children(){var r=Nt(),$=r.firstChild,T=$.nextSibling;return e.insert($,()=>c().error,null),e.insert($,Ie,null),T.$$click=()=>{C()},e.insert(T,()=>c().retry),r}}),ue),e.insert(t,e.createComponent(un,{get models(){return i()},get frontier(){return u()},get dimNonLlm(){return F()},get selectedID(){return oe()},onSelect:ce}),ue),e.insert(t,e.createComponent(o.Show,{get when(){return h()},get children(){var r=Bt(),$=r.firstChild,T=$.firstChild,H=T.firstChild,N=H.nextSibling,Q=T.nextSibling,W=$.nextSibling,G=W.firstChild,te=G.nextSibling,K=te.firstChild,ht=K.firstChild,Ge=te.nextSibling,Ze=Ge.nextSibling,et=Ze.nextSibling,tt=et.nextSibling,nt=tt.nextSibling,it=nt.nextSibling,rt=it.nextSibling,lt=rt.nextSibling,ot=lt.nextSibling,at=ot.nextSibling,st=at.nextSibling,vt=st.nextSibling,ct=S;return typeof ct=="function"?e.use(ct,r):S=r,e.insert(H,()=>p().name),e.insert(N,()=>p().provider),Q.$$click=()=>ce(null),e.insert(G,()=>c().cQuality),e.insert(K,()=>p().quality,ht),e.insert(Ge,()=>c().cInput),e.insert(Ze,()=>Z(p().input)),e.insert(et,()=>c().cOutput),e.insert(tt,()=>Z(p().output)),e.insert(nt,()=>c().cTotal),e.insert(it,()=>Z(p().blended)),e.insert(rt,()=>c().cValue),e.insert(lt,(()=>{var L=e.memo(()=>p().value!==null);return()=>L()?p().value.toFixed(1):"—"})()),e.insert(ot,()=>c().cDiscount),e.insert(at,(()=>{var L=e.memo(()=>p().discount!==null);return()=>L()?`${p().discount}%`:"—"})()),e.insert(st,()=>c().cContext),e.insert(vt,()=>p().context),e.insert(r,e.createComponent(o.Show,{get when(){return p().tiered},get children(){var L=Qt(),Ae=L.firstChild,Te=Ae.nextSibling,ve=Te.nextSibling,Pe=ve.firstChild,ze=Pe.nextSibling,Ne=ze.nextSibling,dt=Ne.nextSibling,mt=dt.nextSibling,yt=mt.nextSibling,$t=ve.nextSibling;return e.insert(Ae,()=>c().tierTitle),e.insert(Te,()=>c().tierDesc),e.insert(ve,()=>c().tierThreshold,Pe),e.insert(ze,(()=>{var Mt=e.memo(()=>!!p().tiers?.[0]?.thresholdTokens);return()=>Mt()?`>${gt(p().tiers[0].thresholdTokens)}`:"—"})()),e.insert(dt,()=>Be(p().tiers?.[0]?.inputMultiplier??1)),e.insert(yt,()=>Be(p().tiers?.[0]?.outputMultiplier??1)),e.insert($t,()=>cn(p())),L}}),null),e.effect(L=>{var Ae=p().tiered?"#a78bfa":"#22d3ee",Te=c().closeCard,ve=c().closeCard,Pe=we().url,ze=c().qualityLinkTitle(we().name),Ne=c().qualityLinkAria(p().quality,we().name);return Ae!==L.e&&e.setStyleProperty(r,"border-color",L.e=Ae),Te!==L.t&&e.setAttribute(Q,"title",L.t=Te),ve!==L.a&&e.setAttribute(Q,"aria-label",L.a=ve),Pe!==L.o&&e.setAttribute(K,"href",L.o=Pe),ze!==L.i&&e.setAttribute(K,"title",L.i=ze),Ne!==L.n&&e.setAttribute(K,"aria-label",L.n=Ne),L},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),r}}),ue),e.insert(ae,()=>c().frontierTop(u().length)),e.insert(bt,e.createComponent(o.For,{get each(){return[...u()].sort((r,$)=>(r.blended??0)-($.blended??0))},children:r=>(()=>{var $=Jt(),T=$.firstChild,H=T.firstChild,N=H.nextSibling,Q=N.nextSibling,W=Q.nextSibling,G=W.nextSibling,te=G.nextSibling;return te.nextSibling,T.$$click=()=>ce(r.modelID),e.insert(T,()=>r.name,H),e.insert(T,()=>r.quality,N),e.insert(T,()=>c().pts,W),e.insert(T,()=>Z(r.blended),te),e.insert(T,()=>c().per1M,null),e.insert(T,e.createComponent(o.Show,{get when(){return r.tiered},get children(){var K=Kt();return K.firstChild,e.insert(K,()=>Ke(r),null),K}}),null),e.effect(K=>e.setStyleProperty(T,"color",oe()===r.modelID?"#f59e0b":"#e4e4e7")),$})()})),e.insert(Je,()=>c().tierListTitle(s())),e.insert(We,e.createComponent(o.Show,{get when(){return s()===0},get children(){var r=Vt();return e.insert(r,()=>c().tierListEmpty),r}}),null),e.insert(We,e.createComponent(o.For,{get each(){return a().filter(r=>r.tiered).sort((r,$)=>(r.blended??1/0)-($.blended??1/0))},children:r=>(()=>{var $=Wt(),T=$.firstChild,H=T.nextSibling,N=H.firstChild,Q=N.nextSibling;return Q.nextSibling,T.$$click=()=>ce(r.modelID),e.insert(T,()=>r.name),e.insert(H,()=>Z(r.input),N),e.insert(H,()=>Z(r.output),Q),e.insert(H,()=>Ke(r),null),e.effect(W=>e.setStyleProperty(T,"color",oe()===r.modelID?"#f59e0b":"#e4e4e7")),$})()}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f().length>0},get children(){var r=Ht(),$=r.firstChild,T=$.firstChild,H=$.nextSibling;return e.insert($,()=>c().inactiveTitle,T),e.insert($,()=>f().length,null),e.insert(H,e.createComponent(o.For,{get each(){return[...f()].sort((N,Q)=>N.name.localeCompare(Q.name))},children:N=>(()=>{var Q=Gt(),W=Q.firstChild,G=W.nextSibling,te=G.firstChild;return e.insert(W,()=>N.name),e.insert(G,()=>N.provider,te),e.insert(G,()=>N.unit,null),Q})()})),r}}),null),e.effect(r=>{var $=P()||ye(),T=c().updateModelsTitle,H=P()||ye(),N=c().refreshTitle,Q=c().language,W=c().allProviders,G=c().searchPlaceholder,te=c().textOnlyTitle,K=c().tieredOnlyTitle;return $!==r.e&&(d.disabled=r.e=$),T!==r.t&&e.setAttribute(d,"title",r.t=T),H!==r.a&&(l.disabled=r.a=H),N!==r.o&&e.setAttribute(l,"title",r.o=N),Q!==r.i&&e.setAttribute(b,"aria-label",r.i=Q),W!==r.n&&e.setAttribute(M,"title",r.n=W),G!==r.s&&e.setAttribute(O,"placeholder",r.s=G),te!==r.h&&e.setAttribute(be,"title",r.h=te),K!==r.r&&e.setAttribute(fe,"title",r.r=K),r},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0}),e.effect(()=>M.value=de()),e.effect(()=>O.value=Se()),e.effect(()=>X.checked=$e()),e.effect(()=>xe.checked=F()),e.effect(()=>_e.checked=Ee()),t})()}const gn={id:"pareto",get title(){return"Pareto frontier"},pinned:!0,closable:!1,fallback:!0},bn=Le.Plugin.define({setup(n){n.add(Le.Panel,{id:"pareto",region:"side",mobile:{title:"Pareto frontier",order:40,kind:"menu",icon:"server"},list:()=>[gn],render:()=>e.createComponent(pn,{get client(){return n.client}})}),n.add(Le.MenuItem,()=>{const a=n.sessions.current();return{menu:"session.panel",id:"open",title:"Pareto frontier",icon:"server",order:40,description:"TeamoRouter price/quality",keybind:`${n.id}.open-pareto`,opened:!!a&&n.layout.state(`${n.id}:pareto`,a)!=="closed",run:()=>{a&&n.layout.open(`${n.id}:pareto`,a)}}}),n.add(Le.Command,()=>({id:"open-pareto",title:"Pareto frontier – TeamoRouter price/quality",keywords:"teamo teamorouter price quality pareto tiered context",section:"model",slash:{name:"pareto"},bind:"mod+shift+p",run:()=>{const a=n.sessions.current();a&&n.layout.open(`${n.id}:pareto`,a)}})),n.add(Le.Slot,{at:"session.header",order:50,render:a=>(()=>{var A=Zt();return A.$$click=()=>n.layout.open(`${n.id}:pareto`,a.session),A})()})}});e.delegateEvents(["click","pointerdown","pointermove","pointerup","dblclick","input"]);exports.default=bn;
