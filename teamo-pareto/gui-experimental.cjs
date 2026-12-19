"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),u=require("solid-js"),pe=require("@opencode/plugin/gui"),ft=require("@opencode/plugin/rpc"),gt={type:"object",properties:{name:{type:"string"},url:{type:"string"}},required:["name","url"],additionalProperties:!1},ke={type:"object",properties:{at:{type:"number"},prices:{type:"array"},qualitySource:gt},required:["at","prices"],additionalProperties:!1},Me=ft.Rpc.define({id:"teamo-monitor",methods:{snapshot:{input:{type:"object",additionalProperties:!1},output:ke},refresh:{input:{type:"object",additionalProperties:!1},output:ke},updateModels:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{added:{type:"number"},total:{type:"number"},at:{type:"number"}},required:["added","total","at"],additionalProperties:!1}},tieredPricing:{input:{type:"object",additionalProperties:!1},output:ke}},events:{}});var ht=e.template("<svg><path fill=none stroke=#22d3ee stroke-width=2 stroke-linejoin=round opacity=0.9></svg>",!1,!0,!1),mt=e.template("<div style=position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#8a8a95;font-size:12px;pointer-events:none>"),vt=e.template('<div class=tp-chart><div style=position:relative;width:100%><svg width=100% viewBox="0 0 640 460"role=img>'),yt=e.template("<svg><text text-anchor=middle fill=#6b7280 font-size=10>Free</svg>",!1,!0,!1),$t=e.template('<svg><g><rect rx=6 fill=#0f0f16 stroke="rgba(255, 255, 255, 0.08)"stroke-width=1></rect><text text-anchor=end fill=#8a8a95 font-size=11></text><text y=456 text-anchor=middle fill=#8a8a95 font-size=11></svg>',!1,!0,!1),St=e.template("<svg><g><line stroke=#30303c stroke-width=0.5></line><text text-anchor=end fill=#8a8a95 font-size=11></svg>",!1,!0,!1),_t=e.template("<svg><g><line stroke=#3a3a45></line><text text-anchor=middle fill=#8a8a95 font-size=10></svg>",!1,!0,!1),wt=e.template("<svg><text text-anchor=middle font-size=8 style=pointer-events:none></svg>",!1,!0,!1),Ct=e.template("<svg><g style=cursor:pointer><title></title><circle fill=transparent style=pointer-events:all></circle><circle stroke-width=1 style=pointer-events:none></svg>",!1,!0,!1),kt=e.template("<svg><text font-size=10 style=pointer-events:none></svg>",!1,!0,!1),Mt=e.template("<div style=color:#a78bfa;margin-top:2px>"),At=e.template('<div style="position:absolute;max-width:240px;min-width:150px;padding:8px 10px;background:#1e1e28;border-radius:8px;color:#e4e4e7;font-size:12px;line-height:1.45;font-variant-numeric:tabular-nums;pointer-events:none;box-shadow:0 4px 16px rgba(0,0,0,0.5);z-index:10"><div style=font-weight:600;white-space:normal;word-break:break-word></div><div style=color:#a1a1aa> · <!> </div><div> <b></b>/100 · <!> <b></b></div><div> <b></b> · <!> <b>%'),Tt=e.template('<div class="tp-banner tp-banner-ok"role=status>'),qt=e.template('<div class="tp-banner tp-banner-err"role=alert><span style="flex:1 1 auto;min-width:0;overflow-wrap:anywhere"></span><button type=button class=tp-btn>'),Lt=e.template("<div class=tp-tier-box><div style=color:#a78bfa;font-weight:600;margin-bottom:3px></div><div></div><div style=margin-top:2px> <b></b> · in <b></b> · out <b></b></div><div style=margin-top:2px;color:#a1a1aa>"),Pt=e.template('<section class=tp-card><div style=display:flex;align-items:flex-start;gap:8px><div style="flex:1 1 auto;min-width:0"><div style=font-weight:600;font-size:14px;overflow-wrap:anywhere></div><div class=tp-muted style=font-size:12px;margin-top:2px></div></div><button type=button class=tp-icon-btn><svg width=12 height=12 viewBox="0 0 12 12"fill=none aria-hidden=true><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"stroke=currentColor stroke-width=1.5 stroke-linecap=round></path></svg></button></div><div style="display:grid;grid-template-columns:auto 1fr;gap:3px 12px;margin-top:8px;align-items:baseline"><span class=tp-muted></span><span><a class=tp-link target=_blank rel="noopener noreferrer"> / 100<svg width=10 height=10 viewBox="0 0 10 10"fill=none aria-hidden=true><path d="M3 7.5L7.5 3M3.75 3H7.5v3.75"stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round></path></svg></a></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num>'),zt=e.template("<span class=tp-muted>"),It=e.template(`<div class=tp-root style=padding:12px;display:flex;flex-direction:column;gap:10px;font-size:13px><style>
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
</style><div style=display:flex;align-items:center;gap:6px;flex-wrap:wrap;row-gap:8px><strong style=font-size:14px;letter-spacing:-0.01em>TeamoRouter · Pareto frontier</strong><div style=margin-left:auto;display:flex;align-items:center;gap:6px;flex-wrap:wrap><button type=button class=tp-btn></button><button type=button class=tp-btn></button><div class=tp-seg role=group></div></div></div><div class=tp-num style=color:#8a8a95;font-size:12px;line-height:1.4></div><div style=display:flex;gap:6px;flex-wrap:wrap;align-items:center><select class=tp-field style="max-width:170px;flex:0 1 auto"><option value></option></select><input type=text class=tp-field style="flex:1 1 120px;min-width:110px"></div><div style="display:flex;gap:4px 14px;flex-wrap:wrap"><label class=tp-label><input type=checkbox class=tp-check></label><label class=tp-label><input type=checkbox class=tp-check></label><label class=tp-label><input type=checkbox class=tp-check></label></div><div style="display:flex;flex-wrap:wrap;gap:4px 12px;color:#8a8a95;font-size:12px"><span style=display:inline-flex;align-items:center;gap:4px><span style=color:#22d3ee>●</span></span><span style=display:inline-flex;align-items:center;gap:4px><span style=color:#a78bfa>● ×N</span></span><span style=display:inline-flex;align-items:center;gap:4px><span style=color:#4b5563>●</span></span></div><details style=margin-top:2px><summary class=tp-summary></summary><ol style=padding-left:20px;margin-top:6px;display:flex;flex-direction:column;gap:4px></ol></details><details style=margin-top:2px><summary class=tp-summary></summary><div style=margin-top:6px;display:flex;flex-direction:column;gap:4px;font-size:12px>`),Dt=e.template("<button type=button class=tp-lang-btn>"),Ft=e.template("<option>"),Et=e.template("<span style=color:#a78bfa> · "),Ot=e.template("<li><button type=button class=tp-text-btn> – <!> <!> · <!> "),jt=e.template('<div style=display:flex;gap:6px;flex-wrap:wrap;align-items:baseline><button type=button class=tp-text-btn style=font-weight:600></button><span class="tp-muted tp-num"> / <!> $/1M · '),Rt=e.template('<button type=button title="Pareto frontier – TeamoRouter price/quality"style="background:transparent;border:1px solid #3a3a45;border-radius:6px;color:#22d3ee;cursor:pointer;padding:2px 8px;font-size:12px">Pareto');const tt="teamo-pareto:lang";function Qt(){try{const t=localStorage.getItem(tt);if(t==="en"||t==="ru")return t}catch{}return"ru"}const[Ae,Nt]=u.createSignal(Qt());function Ut(t){Nt(t);try{localStorage.setItem(tt,t)}catch{}}const Vt={ru:{updateModels:"Обновить модели",updateModelsTitle:"Перечитать список моделей с teamorouter.com",refresh:"Обновить",refreshTitle:"Обновить цены",language:"Язык интерфейса",updateDone:(t,l)=>`Моделей: ${t}. Добавлено новых: ${l}${l?" (им присвоена базовая оценка качества)":""}.`,snapshotLine:(t,l,T,D)=>`Снапшот: ${t} · моделей: ${l} · на фронтьере: ${T} · с тарифами по контексту: ${D}`,allProviders:"Все провайдеры",searchPlaceholder:"Поиск модели…",free:"Free-модели (цена ~0)",textOnly:"Только текстовые (LLM)",textOnlyTitle:"Оставить модели с текстовым выводом: скрыть генерацию изображений/видео и структурированный вывод (Jev)",tieredOnly:"С надбавкой за длинный контекст",tieredOnlyTitle:"Модели, у которых цены входа/выхода свыше порога контекста умножаются (например ×2 свыше 272K токенов)",legendFrontier:"фронтьер",legendTier:"тариф по контексту (цены свыше порога умножаются)",legendFree:"free",error:"Ошибка: ",retry:"Повторить",noModels:"Нет моделей под текущие фильтры",aria:"Pareto frontier: качество по вертикали, цена по горизонтали",qualityAxis:"Качество",priceAxis:"Цена $ за 1M токенов (вход + выход, лог. шкала)",context:"контекст",qualityCol:"Качество:",priceCol:"цена:",valueCol:"Value:",discountCol:"скидка:",tierLine:"Тарифы по контексту: ",wholeContext:"весь контекст",per1M:"за 1M",freePrice:"бесплатно",clickHint:"нажмите для деталей",cQuality:"Качество",cInput:"Вход $/1M",cOutput:"Выход $/1M",cTotal:"Сумма $/1M",cValue:"Цена/качество",cDiscount:"Скидка",cContext:"Контекст",qualityLinkTitle:t=>`Оценка из локальной карты quality.json (seed: ${t}). Открыть бенчмарк`,qualityLinkAria:(t,l)=>`Качество ${t} из 100 – открыть бенчмарк ${l}`,closeCard:"Закрыть карточку",tierTitle:"Тарифы по длине контекста",tierDesc:"Базовые цены действуют до порога; свыше него применяются множители.",tierThreshold:"Порог:",tierExample:(t,l)=>`Пример: контекст 500K → in ${t} / out ${l} $/1M`,frontierTop:t=>`Топ на фронтьере (${t})`,pts:"очков",tierListTitle:t=>`Тарифы по длине контекста (${t})`,tierListEmpty:"Нет моделей с контекстными тарифами."},en:{updateModels:"Update models",updateModelsTitle:"Re-read the model list from teamorouter.com",refresh:"Refresh",refreshTitle:"Refresh prices",language:"Interface language",updateDone:(t,l)=>`Models: ${t}. Newly added: ${l}${l?" (base quality score assigned)":""}.`,snapshotLine:(t,l,T,D)=>`Snapshot: ${t} · models: ${l} · on frontier: ${T} · context-tiered: ${D}`,allProviders:"All providers",searchPlaceholder:"Search model…",free:"Free models (price ≈ 0)",textOnly:"Text-only (LLM)",textOnlyTitle:"Keep models with text output only: hide image/video generation and structured output (Jev)",tieredOnly:"Long-context surcharge",tieredOnlyTitle:"Models whose input/output prices are multiplied above a context threshold (e.g. ×2 above 272K tokens)",legendFrontier:"frontier",legendTier:"context tier (prices above the threshold are multiplied)",legendFree:"free",error:"Error: ",retry:"Retry",noModels:"No models match the current filters",aria:"Pareto frontier: quality vertical, price horizontal",qualityAxis:"Quality",priceAxis:"Price $ per 1M tokens (input + output, log scale)",context:"context",qualityCol:"Quality:",priceCol:"price:",valueCol:"Value:",discountCol:"discount:",tierLine:"Context tiers: ",wholeContext:"whole context",per1M:"per 1M",freePrice:"free",clickHint:"click for details",cQuality:"Quality",cInput:"Input $/1M",cOutput:"Output $/1M",cTotal:"Total $/1M",cValue:"Price/quality",cDiscount:"Discount",cContext:"Context",qualityLinkTitle:t=>`Score from the local quality.json map (seeded from ${t}). Open benchmark`,qualityLinkAria:(t,l)=>`Quality ${t} out of 100 – open ${l} benchmark`,closeCard:"Close details",tierTitle:"Context-tiered pricing",tierDesc:"Base prices apply below the threshold; above it, multipliers are applied.",tierThreshold:"Threshold:",tierExample:(t,l)=>`Example: 500K context → in ${t} / out ${l} $/1M`,frontierTop:t=>`Frontier top (${t})`,pts:"pts",tierListTitle:t=>`Context-tiered pricing (${t})`,tierListEmpty:"No context-tiered models."}},s=()=>Vt[Ae()],Kt={name:"Arena Agent Leaderboard",url:"https://arena.ai/leaderboard/agent"},et=/image|imagine|upscale|video|seedream|nano[\s_-]?banana|flux|imagen|dall-?e|midjourney|\bmj\b|^jev\b|sora|\bveo\b|kling|runway/i;function Ht(t){const l=[...t].filter(P=>P.blended!==null&&P.blended>0).sort((P,F)=>(P.blended??0)-(F.blended??0)||F.quality-P.quality),T=[];let D=-1/0;for(const P of l)P.quality>D&&(T.push(P),D=P.quality);return T}const O=t=>t===null?"—":t>=1?`$${t}`:`$${t.toFixed(t<.01?4:2)}`,nt=t=>t?t>=1e6?`${Number((t/1e6).toFixed(1))}M`:`${Math.round(t/1e3)}K`:"—",me=t=>`×${String(t).replace(/\.0+$/,"")}`,Te=t=>{const l=t.tiers?.[0];return l?`${l.thresholdTokens?`>${nt(l.thresholdTokens)}`:s().wholeContext}: in ${me(l.inputMultiplier)}, out ${me(l.outputMultiplier)}`:""},Bt=t=>{const l=t.tiers?.[0];return l&&(!l.thresholdTokens||5e5>l.thresholdTokens)?l.inputMultiplier:1},Jt=t=>{const l=t.tiers?.[0];return l&&(!l.thresholdTokens||5e5>l.thresholdTokens)?l.outputMultiplier:1},Gt=t=>{const l=t.input!==null?O(t.input*Bt(t)):"—",T=t.output!==null?O(t.output*Jt(t)):"—";return s().tierExample(l,T)},Yt=t=>{const l=s(),T=(t.blended??0)<=0?l.freePrice:`${O(t.blended)} ${l.per1M}`;return`${t.name} · ${t.provider}
${l.cQuality} ${t.quality}/100 · ${l.priceCol} ${T}
${l.valueCol} ${t.value?.toFixed(1)??"—"} · ${l.discountCol} ${t.discount??"—"}%
(${l.clickHint})`},G=640,N=460,m={l:64,r:16,t:24,b:44};function Wt(t){const[l,T]=u.createSignal(null),D=u.createMemo(()=>t.models.filter(f=>f.blended!==null&&f.blended>=0&&f.unit==="tokens"&&f.quality>0)),P=u.createMemo(()=>new Set(t.frontier.map(f=>f.modelID))),F=u.createMemo(()=>{const f=D();if(!f.length)return null;const _=f.map(b=>b.blended??0).filter(b=>b>0),v=100,i=Math.max(0,Math.floor(Math.min(...f.map(b=>b.quality))/10)*10-10),d=_.length?Math.min(..._):1,x=_.length?Math.max(..._):1,g=Math.log10(d),S=Math.log10(x),a=S-g||1;return{qMin:i,qMax:v,logMin:g,logMax:S,px:b=>b>0?m.l+(Math.log10(b)-g)/a*(G-m.l-m.r):m.l,py:b=>N-m.b-(b-i)/(v-i)*(N-m.t-m.b)}}),be=u.createMemo(()=>{const f=F();if(!f)return[];const _=new Map,v=D().map(d=>{const x=f.px(d.blended??0),g=f.py(d.quality);return{m:d,x0:x,y0:g,frontier:P().has(d.modelID)}});for(const d of v){const x=`${d.x0.toFixed(0)}:${d.y0.toFixed(0)}`,g=_.get(x)??[];g.push(d),_.set(x,g)}const i=[];for(const d of _.values()){const x=d.length;d.forEach((g,S)=>{const a=x>1?(S-(x-1)/2)*4:0,b=x>1?S%2===0?-3:3:0;i.push({m:g.m,x:g.x0+a,y:g.y0+b,frontier:g.frontier})})}return i}),Y=u.createMemo(()=>{const f=F();if(!f)return"";const _=t.frontier.filter(v=>v.blended!==null).sort((v,i)=>(v.blended??0)-(i.blended??0));return _.length?_.map((v,i)=>`${i===0?"M":"L"}${f.px(v.blended??0).toFixed(1)},${f.py(v.quality).toFixed(1)}`).join(" "):""}),W=u.createMemo(()=>{const f=F();if(!f)return[];const _=[];for(let v=Math.ceil(f.logMin);v<=Math.floor(f.logMax);v++){const i=Math.pow(10,v);if(f.px(i)>G-m.r+1)break;_.push(i)}return _}),te=u.createMemo(()=>D().some(f=>(f.blended??1)<=0)),xe=u.createMemo(()=>{const f=F();if(!f)return[];const _=[...t.frontier].filter(c=>c.blended!==null).sort((c,r)=>(c.blended??0)-(r.blended??0)||r.quality-c.quality),v=be(),i=[],d=[],x=m.l+2,g=G-2,S=2,a=N-m.b-2,b=c=>i.some(r=>c.x0<r.x1+2&&c.x1>r.x0-2&&c.y0<r.y1+1&&c.y1>r.y0-1)||v.some(r=>r.x>c.x0-4&&r.x<c.x1+4&&r.y>c.y0-5&&r.y<c.y1+5);for(const c of _){const r=f.px(c.blended??0),o=f.py(c.quality),y=c.name.length*5.8+2,C=11,k=[{x:r-7,y:o-7,anchor:"end"},{x:r+7,y:o-7,anchor:"start"},{x:r,y:o-10,anchor:"middle"},{x:r,y:o+14,anchor:"middle"},{x:r+7,y:o+13,anchor:"start"},{x:r-7,y:o+13,anchor:"end"}];for(const $ of k){const L=$.anchor==="start"?$.x:$.anchor==="end"?$.x-y:$.x-y/2,q={x0:L,y0:$.y-C,x1:L+y,y1:$.y+2};if(!(q.x0<x||q.x1>g||q.y0<S||q.y1>a)&&!b(q)){i.push(q),d.push({m:c,x:$.x,y:$.y,anchor:$.anchor});break}}}return d});return(()=>{var f=vt(),_=f.firstChild,v=_.firstChild;return e.insert(v,e.createComponent(u.Show,{get when(){return F()},children:i=>(()=>{var d=$t(),x=d.firstChild,g=x.nextSibling,S=g.nextSibling;return e.insert(d,()=>[0,25,50,75,100].map(a=>(()=>{var b=St(),c=b.firstChild,r=c.nextSibling;return e.insert(r,a),e.effect(o=>{var y=m.l,C=i().py(a),k=G-m.r,$=i().py(a),L=m.l-8,q=i().py(a)+4;return y!==o.e&&e.setAttribute(c,"x1",o.e=y),C!==o.t&&e.setAttribute(c,"y1",o.t=C),k!==o.a&&e.setAttribute(c,"x2",o.a=k),$!==o.o&&e.setAttribute(c,"y2",o.o=$),L!==o.i&&e.setAttribute(r,"x",o.i=L),q!==o.n&&e.setAttribute(r,"y",o.n=q),o},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),b})()),g),e.insert(g,()=>s().qualityAxis),e.insert(d,e.createComponent(u.For,{get each(){return W()},children:a=>(()=>{var b=_t(),c=b.firstChild,r=c.nextSibling;return e.insert(r,()=>O(a)),e.effect(o=>{var y=i().px(a),C=N-m.b,k=i().px(a),$=N-m.b+4,L=i().px(a),q=N-m.b+18;return y!==o.e&&e.setAttribute(c,"x1",o.e=y),C!==o.t&&e.setAttribute(c,"y1",o.t=C),k!==o.a&&e.setAttribute(c,"x2",o.a=k),$!==o.o&&e.setAttribute(c,"y2",o.o=$),L!==o.i&&e.setAttribute(r,"x",o.i=L),q!==o.n&&e.setAttribute(r,"y",o.n=q),o},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),b})()}),S),e.insert(d,e.createComponent(u.Show,{get when(){return te()},get children(){var a=yt();return e.effect(b=>{var c=m.l,r=N-m.b+18;return c!==b.e&&e.setAttribute(a,"x",b.e=c),r!==b.t&&e.setAttribute(a,"y",b.t=r),b},{e:void 0,t:void 0}),a}}),S),e.insert(S,()=>s().priceAxis),e.effect(a=>{var b=m.l,c=m.t,r=G-m.l-m.r,o=N-m.t-m.b,y=m.l-8,C=m.t-6,k=(m.l+G-m.r)/2;return b!==a.e&&e.setAttribute(x,"x",a.e=b),c!==a.t&&e.setAttribute(x,"y",a.t=c),r!==a.a&&e.setAttribute(x,"width",a.a=r),o!==a.o&&e.setAttribute(x,"height",a.o=o),y!==a.i&&e.setAttribute(g,"x",a.i=y),C!==a.n&&e.setAttribute(g,"y",a.n=C),k!==a.s&&e.setAttribute(S,"x",a.s=k),a},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),d})()}),null),e.insert(v,e.createComponent(u.Show,{get when(){return Y()},get children(){var i=ht();return e.effect(()=>e.setAttribute(i,"d",Y())),i}}),null),e.insert(v,e.createComponent(u.For,{get each(){return be()},children:i=>{const d=()=>t.selectedID===i.m.modelID,x=()=>d()?"#f59e0b":i.frontier?"#22d3ee":(i.m.blended??1)<=0?"#4b5563":i.m.tiered?"#a78bfa":"#71717a",g=()=>d()?7:i.frontier?5:4;return(()=>{var S=Ct(),a=S.firstChild,b=a.nextSibling,c=b.nextSibling;return e.use(r=>{r.addEventListener("click",()=>t.onSelect(i.m.modelID)),r.addEventListener("mouseenter",()=>T({m:i.m,x:i.x,y:i.y})),r.addEventListener("mouseleave",()=>T(null))},S),e.insert(a,()=>Yt(i.m)),e.insert(S,e.createComponent(u.Show,{get when(){return i.m.tiered},get children(){var r=wt();return e.insert(r,()=>`×${i.m.tiers?.[0]?.inputMultiplier??1}`),e.effect(o=>{var y=i.x,C=i.y-12,k=d()?"#f59e0b":"#a78bfa";return y!==o.e&&e.setAttribute(r,"x",o.e=y),C!==o.t&&e.setAttribute(r,"y",o.t=C),k!==o.a&&e.setAttribute(r,"fill",o.a=k),o},{e:void 0,t:void 0,a:void 0}),r}}),null),e.effect(r=>{var o=i.x,y=i.y,C=g()+7,k=i.x,$=i.y,L=g(),q=x(),U=i.frontier?"#0f172a":"none";return o!==r.e&&e.setAttribute(b,"cx",r.e=o),y!==r.t&&e.setAttribute(b,"cy",r.t=y),C!==r.a&&e.setAttribute(b,"r",r.a=C),k!==r.o&&e.setAttribute(c,"cx",r.o=k),$!==r.i&&e.setAttribute(c,"cy",r.i=$),L!==r.n&&e.setAttribute(c,"r",r.n=L),q!==r.s&&e.setAttribute(c,"fill",r.s=q),U!==r.h&&e.setAttribute(c,"stroke",r.h=U),r},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),S})()}}),null),e.insert(v,e.createComponent(u.For,{get each(){return xe()},children:i=>(()=>{var d=kt();return e.insert(d,()=>i.m.name),e.effect(x=>{var g=i.x,S=i.y,a=i.anchor,b=t.selectedID===i.m.modelID?"#f59e0b":"#22d3ee";return g!==x.e&&e.setAttribute(d,"x",x.e=g),S!==x.t&&e.setAttribute(d,"y",x.t=S),a!==x.a&&e.setAttribute(d,"text-anchor",x.a=a),b!==x.o&&e.setAttribute(d,"fill",x.o=b),x},{e:void 0,t:void 0,a:void 0,o:void 0}),d})()}),null),e.insert(_,e.createComponent(u.Show,{get when(){return!F()},get children(){var i=mt();return e.insert(i,()=>s().noModels),i}}),null),e.insert(_,e.createComponent(u.Show,{get when(){return l()},children:i=>{const d=i().m,x=!!d.tiers?.length,g=Math.min(58,Math.max(1,i().x/G*100+2)),S=Math.min(62,Math.max(2,i().y/N*100-18));return(()=>{var a=At(),b=a.firstChild,c=b.nextSibling,r=c.firstChild,o=r.nextSibling;o.nextSibling;var y=c.nextSibling,C=y.firstChild,k=C.nextSibling,$=k.nextSibling,L=$.nextSibling,q=L.nextSibling,U=q.nextSibling,V=y.nextSibling,X=V.firstChild,ne=X.nextSibling,M=ne.nextSibling,ie=M.nextSibling,re=ie.nextSibling,fe=re.nextSibling,ve=fe.firstChild;return e.setStyleProperty(a,"left",`${g}%`),e.setStyleProperty(a,"top",`${S}%`),e.setStyleProperty(a,"border",`1px solid ${x?"#a78bfa":"#22d3ee"}`),e.setStyleProperty(b,"color",x?"#a78bfa":"#22d3ee"),e.insert(b,()=>d.name),e.insert(c,()=>d.provider,r),e.insert(c,()=>s().context,o),e.insert(c,()=>d.context,null),e.insert(y,()=>s().qualityCol,C),e.insert(k,()=>d.quality),e.insert(y,()=>s().priceCol,L),e.insert(U,(()=>{var Q=e.memo(()=>(d.blended??0)<=0);return()=>Q()?s().freePrice:O(d.blended)})()),e.insert(y,()=>(d.blended??1)>0?"/1M":"",null),e.insert(V,()=>s().valueCol,X),e.insert(ne,()=>d.value?.toFixed(1)??"—"),e.insert(V,()=>s().discountCol,ie),e.insert(fe,()=>d.discount??"—",ve),e.insert(a,e.createComponent(u.Show,{when:x,get children(){var Q=Mt();return e.insert(Q,()=>s().tierLine,null),e.insert(Q,()=>Te(d),null),Q}}),null),a})()}}),null),e.effect(()=>e.setAttribute(v,"aria-label",s().aria)),f})()}function Xt(t){const[l,T]=u.createSignal([]),[D,P]=u.createSignal(null),[F,be]=u.createSignal(null),[Y,W]=u.createSignal(!0),[te,xe]=u.createSignal(!1),[f,_]=u.createSignal(null),[v,i]=u.createSignal(null),[d,x]=u.createSignal(null),[g,S]=u.createSignal(!1),[a,b]=u.createSignal(!0),[c,r]=u.createSignal(!1),[o,y]=u.createSignal(""),[C,k]=u.createSignal(""),$=()=>F()??Kt,L=p=>typeof p.llm=="boolean"?p.llm:p.unit&&p.unit!=="tokens"?!1:!et.test(p.modelID)&&!et.test(p.name),q=u.createMemo(()=>[...new Set(l().filter(p=>!a()||L(p)).map(p=>p.provider))].sort()),U=u.createMemo(()=>{let p=l();g()||(p=p.filter(j=>!((j.blended??1)<.01))),c()&&(p=p.filter(j=>j.tiered)),a()&&(p=p.filter(L)),o()&&(p=p.filter(j=>j.provider===o()));const K=C().trim().toLowerCase();return K&&(p=p.filter(j=>j.name.toLowerCase().includes(K))),p}),V=u.createMemo(()=>Ht(U())),X=u.createMemo(()=>l().filter(p=>p.tiered).length),ne=u.createMemo(()=>l().find(p=>p.modelID===d())??null),M=()=>ne(),ie=p=>{T(p.prices),P(p.at);const K=p.qualitySource;K&&K.url&&be(K)},re=async()=>{W(!0),i(null);try{ie(await t.client.rpc(Me).snapshot({}))}catch(p){i(String(p))}finally{W(!1)}},fe=async()=>{W(!0),i(null);try{ie(await t.client.rpc(Me).refresh({}))}catch(p){i(String(p))}finally{W(!1)}},ve=async()=>{xe(!0),i(null),_(null);try{const p=await t.client.rpc(Me).updateModels({});_({total:p.total,added:p.added}),await re()}catch(p){i(String(p))}finally{xe(!1)}};u.onMount(re);let Q;u.createEffect(()=>{d()&&Q?.scrollIntoView({block:"nearest",behavior:"smooth"})});const it=p=>p?new Date(p).toLocaleString(Ae()==="ru"?"ru-RU":"en-US"):"—";return(()=>{var p=It(),K=p.firstChild,j=K.nextSibling,rt=j.firstChild,lt=rt.nextSibling,le=lt.firstChild,oe=le.nextSibling,qe=oe.nextSibling,ye=j.nextSibling,Le=ye.nextSibling,Z=Le.firstChild,ot=Z.firstChild,$e=Z.nextSibling,Pe=Le.nextSibling,Se=Pe.firstChild,ze=Se.firstChild,ge=Se.nextSibling,Ie=ge.firstChild,_e=ge.nextSibling,De=_e.firstChild,Fe=Pe.nextSibling,we=Fe.firstChild;we.firstChild;var Ce=we.nextSibling;Ce.firstChild;var Ee=Ce.nextSibling;Ee.firstChild;var se=Fe.nextSibling,Oe=se.firstChild,st=Oe.nextSibling,at=se.nextSibling,je=at.firstChild,Re=je.nextSibling;return le.$$click=()=>{ve()},e.insert(le,(()=>{var n=e.memo(()=>!!te());return()=>n()?"…":s().updateModels})()),oe.$$click=()=>{fe()},e.insert(oe,(()=>{var n=e.memo(()=>!!Y());return()=>n()?"…":s().refresh})()),e.insert(qe,e.createComponent(u.For,{each:["en","ru"],children:n=>(()=>{var h=Dt();return h.$$click=()=>Ut(n),e.setAttribute(h,"title",n==="en"?"English":"Русский"),e.insert(h,()=>n.toUpperCase()),e.effect(()=>e.setAttribute(h,"aria-pressed",Ae()===n)),h})()})),e.insert(p,e.createComponent(u.Show,{get when(){return f()},get children(){var n=Tt();return e.insert(n,()=>s().updateDone(f().total,f().added)),n}}),ye),e.insert(ye,()=>s().snapshotLine(it(D()),U().length,V().length,X())),Z.addEventListener("change",n=>y(n.currentTarget.value)),e.insert(ot,()=>s().allProviders),e.insert(Z,e.createComponent(u.For,{get each(){return q()},children:n=>(()=>{var h=Ft();return h.value=n,e.insert(h,n),h})()}),null),$e.$$input=n=>k(n.currentTarget.value),ze.addEventListener("change",n=>S(n.currentTarget.checked)),e.insert(Se,()=>s().free,null),Ie.addEventListener("change",n=>b(n.currentTarget.checked)),e.insert(ge,()=>s().textOnly,null),De.addEventListener("change",n=>r(n.currentTarget.checked)),e.insert(_e,()=>s().tieredOnly,null),e.insert(we,()=>s().legendFrontier,null),e.insert(Ce,()=>s().legendTier,null),e.insert(Ee,()=>s().legendFree,null),e.insert(p,e.createComponent(u.Show,{get when(){return v()},get children(){var n=qt(),h=n.firstChild,w=h.nextSibling;return e.insert(h,()=>s().error,null),e.insert(h,v,null),w.$$click=()=>{re()},e.insert(w,()=>s().retry),n}}),se),e.insert(p,e.createComponent(Wt,{get models(){return U()},get frontier(){return V()},get selectedID(){return d()},onSelect:x}),se),e.insert(p,e.createComponent(u.Show,{get when(){return ne()},get children(){var n=Pt(),h=n.firstChild,w=h.firstChild,z=w.firstChild,R=z.nextSibling,E=w.nextSibling,H=h.nextSibling,J=H.firstChild,B=J.nextSibling,I=B.firstChild,dt=I.firstChild,Qe=B.nextSibling,Ne=Qe.nextSibling,Ue=Ne.nextSibling,Ve=Ue.nextSibling,Ke=Ve.nextSibling,He=Ke.nextSibling,Be=He.nextSibling,Je=Be.nextSibling,Ge=Je.nextSibling,Ye=Ge.nextSibling,We=Ye.nextSibling,ct=We.nextSibling,Xe=Q;return typeof Xe=="function"?e.use(Xe,n):Q=n,e.insert(z,()=>M().name),e.insert(R,()=>M().provider),E.$$click=()=>x(null),e.insert(J,()=>s().cQuality),e.insert(I,()=>M().quality,dt),e.insert(Qe,()=>s().cInput),e.insert(Ne,()=>O(M().input)),e.insert(Ue,()=>s().cOutput),e.insert(Ve,()=>O(M().output)),e.insert(Ke,()=>s().cTotal),e.insert(He,()=>O(M().blended)),e.insert(Be,()=>s().cValue),e.insert(Je,(()=>{var A=e.memo(()=>M().value!==null);return()=>A()?M().value.toFixed(1):"—"})()),e.insert(Ge,()=>s().cDiscount),e.insert(Ye,(()=>{var A=e.memo(()=>M().discount!==null);return()=>A()?`${M().discount}%`:"—"})()),e.insert(We,()=>s().cContext),e.insert(ct,()=>M().context),e.insert(n,e.createComponent(u.Show,{get when(){return M().tiered},get children(){var A=Lt(),ae=A.firstChild,de=ae.nextSibling,ee=de.nextSibling,ce=ee.firstChild,ue=ce.nextSibling,he=ue.nextSibling,Ze=he.nextSibling,ut=Ze.nextSibling,pt=ut.nextSibling,bt=ee.nextSibling;return e.insert(ae,()=>s().tierTitle),e.insert(de,()=>s().tierDesc),e.insert(ee,()=>s().tierThreshold,ce),e.insert(ue,(()=>{var xt=e.memo(()=>!!M().tiers?.[0]?.thresholdTokens);return()=>xt()?`>${nt(M().tiers[0].thresholdTokens)}`:"—"})()),e.insert(Ze,()=>me(M().tiers?.[0]?.inputMultiplier??1)),e.insert(pt,()=>me(M().tiers?.[0]?.outputMultiplier??1)),e.insert(bt,()=>Gt(M())),A}}),null),e.effect(A=>{var ae=M().tiered?"#a78bfa":"#22d3ee",de=s().closeCard,ee=s().closeCard,ce=$().url,ue=s().qualityLinkTitle($().name),he=s().qualityLinkAria(M().quality,$().name);return ae!==A.e&&e.setStyleProperty(n,"border-color",A.e=ae),de!==A.t&&e.setAttribute(E,"title",A.t=de),ee!==A.a&&e.setAttribute(E,"aria-label",A.a=ee),ce!==A.o&&e.setAttribute(I,"href",A.o=ce),ue!==A.i&&e.setAttribute(I,"title",A.i=ue),he!==A.n&&e.setAttribute(I,"aria-label",A.n=he),A},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),n}}),se),e.insert(Oe,()=>s().frontierTop(V().length)),e.insert(st,e.createComponent(u.For,{get each(){return[...V()].sort((n,h)=>(n.blended??0)-(h.blended??0))},children:n=>(()=>{var h=Ot(),w=h.firstChild,z=w.firstChild,R=z.nextSibling,E=R.nextSibling,H=E.nextSibling,J=H.nextSibling,B=J.nextSibling;return B.nextSibling,w.$$click=()=>x(n.modelID),e.insert(w,()=>n.name,z),e.insert(w,()=>n.quality,R),e.insert(w,()=>s().pts,H),e.insert(w,()=>O(n.blended),B),e.insert(w,()=>s().per1M,null),e.insert(w,e.createComponent(u.Show,{get when(){return n.tiered},get children(){var I=Et();return I.firstChild,e.insert(I,()=>Te(n),null),I}}),null),e.effect(I=>e.setStyleProperty(w,"color",d()===n.modelID?"#f59e0b":"#e4e4e7")),h})()})),e.insert(je,()=>s().tierListTitle(X())),e.insert(Re,e.createComponent(u.Show,{get when(){return X()===0},get children(){var n=zt();return e.insert(n,()=>s().tierListEmpty),n}}),null),e.insert(Re,e.createComponent(u.For,{get each(){return l().filter(n=>n.tiered).sort((n,h)=>(n.blended??1/0)-(h.blended??1/0))},children:n=>(()=>{var h=jt(),w=h.firstChild,z=w.nextSibling,R=z.firstChild,E=R.nextSibling;return E.nextSibling,w.$$click=()=>x(n.modelID),e.insert(w,()=>n.name),e.insert(z,()=>O(n.input),R),e.insert(z,()=>O(n.output),E),e.insert(z,()=>Te(n),null),e.effect(H=>e.setStyleProperty(w,"color",d()===n.modelID?"#f59e0b":"#e4e4e7")),h})()}),null),e.effect(n=>{var h=Y()||te(),w=s().updateModelsTitle,z=Y()||te(),R=s().refreshTitle,E=s().language,H=s().allProviders,J=s().searchPlaceholder,B=s().textOnlyTitle,I=s().tieredOnlyTitle;return h!==n.e&&(le.disabled=n.e=h),w!==n.t&&e.setAttribute(le,"title",n.t=w),z!==n.a&&(oe.disabled=n.a=z),R!==n.o&&e.setAttribute(oe,"title",n.o=R),E!==n.i&&e.setAttribute(qe,"aria-label",n.i=E),H!==n.n&&e.setAttribute(Z,"title",n.n=H),J!==n.s&&e.setAttribute($e,"placeholder",n.s=J),B!==n.h&&e.setAttribute(ge,"title",n.h=B),I!==n.r&&e.setAttribute(_e,"title",n.r=I),n},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0}),e.effect(()=>Z.value=o()),e.effect(()=>$e.value=C()),e.effect(()=>ze.checked=g()),e.effect(()=>Ie.checked=a()),e.effect(()=>De.checked=c()),p})()}const Zt={id:"pareto",get title(){return"Pareto frontier"},pinned:!0,closable:!1,fallback:!0},en=pe.Plugin.define({setup(t){t.add(pe.Panel,{id:"pareto",region:"side",mobile:{title:"Pareto frontier",order:40,kind:"menu",icon:"server"},list:()=>[Zt],render:()=>e.createComponent(Xt,{get client(){return t.client}})}),t.add(pe.MenuItem,()=>{const l=t.sessions.current();return{menu:"session.panel",id:"open",title:"Pareto frontier",icon:"server",order:40,description:"TeamoRouter price/quality",keybind:`${t.id}.open-pareto`,opened:!!l&&t.layout.state(`${t.id}:pareto`,l)!=="closed",run:()=>{l&&t.layout.open(`${t.id}:pareto`,l)}}}),t.add(pe.Command,()=>({id:"open-pareto",title:"Pareto frontier – TeamoRouter price/quality",keywords:"teamo teamorouter price quality pareto tiered context",section:"model",slash:{name:"pareto"},bind:"mod+shift+p",run:()=>{const l=t.sessions.current();l&&t.layout.open(`${t.id}:pareto`,l)}})),t.add(pe.Slot,{at:"session.header",order:50,render:l=>(()=>{var T=Rt();return T.$$click=()=>t.layout.open(`${t.id}:pareto`,l.session),T})()})}});e.delegateEvents(["click","input"]);exports.default=en;
