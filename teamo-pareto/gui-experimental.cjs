"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),d=require("solid-js"),xe=require("@opencode/plugin/gui"),ht=require("@opencode/plugin/rpc"),mt={type:"object",properties:{name:{type:"string"},url:{type:"string"}},required:["name","url"],additionalProperties:!1},Me={type:"object",properties:{at:{type:"number"},prices:{type:"array"},qualitySource:mt},required:["at","prices"],additionalProperties:!1},Ae=ht.Rpc.define({id:"teamo-monitor",methods:{snapshot:{input:{type:"object",additionalProperties:!1},output:Me},refresh:{input:{type:"object",additionalProperties:!1},output:Me},updateModels:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{added:{type:"number"},total:{type:"number"},at:{type:"number"}},required:["added","total","at"],additionalProperties:!1}},tieredPricing:{input:{type:"object",additionalProperties:!1},output:Me}},events:{}});var vt=e.template("<svg><path fill=none stroke=#22d3ee stroke-width=2 stroke-linejoin=round opacity=0.9></svg>",!1,!0,!1),yt=e.template("<div style=position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#8a8a95;font-size:12px;pointer-events:none>"),$t=e.template('<div class=tp-chart><div style=position:relative;width:100%><svg width=100% viewBox="0 0 640 460"role=img>'),St=e.template("<svg><text text-anchor=middle fill=#6b7280 font-size=10>Free</svg>",!1,!0,!1),_t=e.template('<svg><g><rect rx=6 fill=#0f0f16 stroke="rgba(255, 255, 255, 0.08)"stroke-width=1></rect><text text-anchor=end fill=#8a8a95 font-size=11></text><text y=456 text-anchor=middle fill=#8a8a95 font-size=11></svg>',!1,!0,!1),wt=e.template("<svg><g><line stroke=#30303c stroke-width=0.5></line><text text-anchor=end fill=#8a8a95 font-size=11></svg>",!1,!0,!1),Ct=e.template("<svg><g><line stroke=#3a3a45></line><text text-anchor=middle fill=#8a8a95 font-size=10></svg>",!1,!0,!1),kt=e.template("<svg><text text-anchor=middle font-size=8 style=pointer-events:none></svg>",!1,!0,!1),Mt=e.template("<svg><g style=cursor:pointer><title></title><circle fill=transparent style=pointer-events:all></circle><circle stroke-width=1 style=pointer-events:none></svg>",!1,!0,!1),At=e.template("<svg><text font-size=10 style=pointer-events:none></svg>",!1,!0,!1),Tt=e.template("<div style=color:#a78bfa;margin-top:2px>"),qt=e.template('<div style="position:absolute;max-width:240px;min-width:150px;padding:8px 10px;background:#1e1e28;border-radius:8px;color:#e4e4e7;font-size:12px;line-height:1.45;font-variant-numeric:tabular-nums;pointer-events:none;box-shadow:0 4px 16px rgba(0,0,0,0.5);z-index:10"><div style=font-weight:600;white-space:normal;word-break:break-word></div><div style=color:#a1a1aa> · <!> </div><div> <b></b>/100 · <!> <b></b></div><div> <b></b> · <!> <b>%'),Lt=e.template('<div class="tp-banner tp-banner-ok"role=status>'),Pt=e.template('<div class="tp-banner tp-banner-err"role=alert><span style="flex:1 1 auto;min-width:0;overflow-wrap:anywhere"></span><button type=button class=tp-btn>'),zt=e.template("<div class=tp-tier-box><div style=color:#a78bfa;font-weight:600;margin-bottom:3px></div><div></div><div style=margin-top:2px> <b></b> · in <b></b> · out <b></b></div><div style=margin-top:2px;color:#a1a1aa>"),It=e.template('<section class=tp-card><div style=display:flex;align-items:flex-start;gap:8px><div style="flex:1 1 auto;min-width:0"><div style=font-weight:600;font-size:14px;overflow-wrap:anywhere></div><div class=tp-muted style=font-size:12px;margin-top:2px></div></div><button type=button class=tp-icon-btn><svg width=12 height=12 viewBox="0 0 12 12"fill=none aria-hidden=true><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"stroke=currentColor stroke-width=1.5 stroke-linecap=round></path></svg></button></div><div style="display:grid;grid-template-columns:auto 1fr;gap:3px 12px;margin-top:8px;align-items:baseline"><span class=tp-muted></span><span><a class=tp-link target=_blank rel="noopener noreferrer"> / 100<svg width=10 height=10 viewBox="0 0 10 10"fill=none aria-hidden=true><path d="M3 7.5L7.5 3M3.75 3H7.5v3.75"stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round></path></svg></a></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num>'),Dt=e.template("<span class=tp-muted>"),Ft=e.template(`<div class=tp-root style=padding:12px;display:flex;flex-direction:column;gap:10px;font-size:13px><style>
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
</style><div style=display:flex;align-items:center;gap:6px;flex-wrap:wrap;row-gap:8px><strong style=font-size:14px;letter-spacing:-0.01em>TeamoRouter · Pareto frontier</strong><div style=margin-left:auto;display:flex;align-items:center;gap:6px;flex-wrap:wrap><button type=button class=tp-btn></button><button type=button class=tp-btn></button><div class=tp-seg role=group></div></div></div><div class=tp-num style=color:#8a8a95;font-size:12px;line-height:1.4></div><div style=display:flex;gap:6px;flex-wrap:wrap;align-items:center><select class=tp-field style="max-width:170px;flex:0 1 auto"><option value></option></select><input type=text class=tp-field style="flex:1 1 120px;min-width:110px"></div><div style="display:flex;gap:4px 14px;flex-wrap:wrap"><label class=tp-label><input type=checkbox class=tp-check></label><label class=tp-label><input type=checkbox class=tp-check></label><label class=tp-label><input type=checkbox class=tp-check></label></div><div style="display:flex;flex-wrap:wrap;gap:4px 12px;color:#8a8a95;font-size:12px"><span style=display:inline-flex;align-items:center;gap:4px><span style=color:#22d3ee>●</span></span><span style=display:inline-flex;align-items:center;gap:4px><span style=color:#a78bfa>● ×N</span></span><span style=display:inline-flex;align-items:center;gap:4px><span style=color:#4b5563>●</span></span></div><details style=margin-top:2px><summary class=tp-summary></summary><ol style=padding-left:20px;margin-top:6px;display:flex;flex-direction:column;gap:4px></ol></details><details style=margin-top:2px><summary class=tp-summary></summary><div style=margin-top:6px;display:flex;flex-direction:column;gap:4px;font-size:12px>`),Et=e.template("<button type=button class=tp-lang-btn>"),Ot=e.template("<option>"),jt=e.template("<span style=color:#a78bfa> · "),Rt=e.template("<li><button type=button class=tp-text-btn> – <!> <!> · <!> "),Qt=e.template('<div style=display:flex;gap:6px;flex-wrap:wrap;align-items:baseline><button type=button class=tp-text-btn style=font-weight:600></button><span class="tp-muted tp-num"> / <!> $/1M · '),Nt=e.template('<button type=button title="Pareto frontier – TeamoRouter price/quality"style="background:transparent;border:1px solid #3a3a45;border-radius:6px;color:#22d3ee;cursor:pointer;padding:2px 8px;font-size:12px">Pareto');const nt="teamo-pareto:lang";function Ut(){try{const t=localStorage.getItem(nt);if(t==="en"||t==="ru")return t}catch{}return"ru"}const[Te,Kt]=d.createSignal(Ut());function Vt(t){Kt(t);try{localStorage.setItem(nt,t)}catch{}}const Ht={ru:{updateModels:"Обновить модели",updateModelsTitle:"Перечитать список моделей с teamorouter.com",refresh:"Обновить",refreshTitle:"Обновить цены",language:"Язык интерфейса",updateDone:(t,l)=>`Моделей: ${t}. Добавлено новых: ${l}${l?" (им присвоена базовая оценка качества)":""}.`,snapshotLine:(t,l,q,D)=>`Снапшот: ${t} · моделей: ${l} · на фронтьере: ${q} · с тарифами по контексту: ${D}`,allProviders:"Все провайдеры",searchPlaceholder:"Поиск модели…",free:"Free-модели (цена ~0)",textOnly:"Только текстовые (LLM)",textOnlyTitle:"Оставить модели с текстовым выводом: скрыть генерацию изображений/видео и структурированный вывод (Jev)",tieredOnly:"С надбавкой за длинный контекст",tieredOnlyTitle:"Модели, у которых цены входа/выхода свыше порога контекста умножаются (например ×2 свыше 272K токенов)",legendFrontier:"фронтьер",legendTier:"тариф по контексту (цены свыше порога умножаются)",legendFree:"free",error:"Ошибка: ",retry:"Повторить",noModels:"Нет моделей под текущие фильтры",aria:"Pareto frontier: качество по вертикали, цена по горизонтали",qualityAxis:"Качество",priceAxis:"Цена $ за 1M токенов (вход + выход, лог. шкала)",context:"контекст",qualityCol:"Качество:",priceCol:"цена:",valueCol:"Value:",discountCol:"скидка:",tierLine:"Тарифы по контексту: ",wholeContext:"весь контекст",per1M:"за 1M",freePrice:"бесплатно",clickHint:"нажмите для деталей",cQuality:"Качество",cInput:"Вход $/1M",cOutput:"Выход $/1M",cTotal:"Сумма $/1M",cValue:"Цена/качество",cDiscount:"Скидка",cContext:"Контекст",qualityLinkTitle:t=>`Оценка из локальной карты quality.json (seed: ${t}). Открыть бенчмарк`,qualityLinkAria:(t,l)=>`Качество ${t} из 100 – открыть бенчмарк ${l}`,closeCard:"Закрыть карточку",tierTitle:"Тарифы по длине контекста",tierDesc:"Базовые цены действуют до порога; свыше него применяются множители.",tierThreshold:"Порог:",tierExample:(t,l)=>`Пример: контекст 500K → in ${t} / out ${l} $/1M`,frontierTop:t=>`Топ на фронтьере (${t})`,pts:"очков",tierListTitle:t=>`Тарифы по длине контекста (${t})`,tierListEmpty:"Нет моделей с контекстными тарифами."},en:{updateModels:"Update models",updateModelsTitle:"Re-read the model list from teamorouter.com",refresh:"Refresh",refreshTitle:"Refresh prices",language:"Interface language",updateDone:(t,l)=>`Models: ${t}. Newly added: ${l}${l?" (base quality score assigned)":""}.`,snapshotLine:(t,l,q,D)=>`Snapshot: ${t} · models: ${l} · on frontier: ${q} · context-tiered: ${D}`,allProviders:"All providers",searchPlaceholder:"Search model…",free:"Free models (price ≈ 0)",textOnly:"Text-only (LLM)",textOnlyTitle:"Keep models with text output only: hide image/video generation and structured output (Jev)",tieredOnly:"Long-context surcharge",tieredOnlyTitle:"Models whose input/output prices are multiplied above a context threshold (e.g. ×2 above 272K tokens)",legendFrontier:"frontier",legendTier:"context tier (prices above the threshold are multiplied)",legendFree:"free",error:"Error: ",retry:"Retry",noModels:"No models match the current filters",aria:"Pareto frontier: quality vertical, price horizontal",qualityAxis:"Quality",priceAxis:"Price $ per 1M tokens (input + output, log scale)",context:"context",qualityCol:"Quality:",priceCol:"price:",valueCol:"Value:",discountCol:"discount:",tierLine:"Context tiers: ",wholeContext:"whole context",per1M:"per 1M",freePrice:"free",clickHint:"click for details",cQuality:"Quality",cInput:"Input $/1M",cOutput:"Output $/1M",cTotal:"Total $/1M",cValue:"Price/quality",cDiscount:"Discount",cContext:"Context",qualityLinkTitle:t=>`Score from the local quality.json map (seeded from ${t}). Open benchmark`,qualityLinkAria:(t,l)=>`Quality ${t} out of 100 – open ${l} benchmark`,closeCard:"Close details",tierTitle:"Context-tiered pricing",tierDesc:"Base prices apply below the threshold; above it, multipliers are applied.",tierThreshold:"Threshold:",tierExample:(t,l)=>`Example: 500K context → in ${t} / out ${l} $/1M`,frontierTop:t=>`Frontier top (${t})`,pts:"pts",tierListTitle:t=>`Context-tiered pricing (${t})`,tierListEmpty:"No context-tiered models."}},a=()=>Ht[Te()],Bt={name:"Arena Agent Leaderboard",url:"https://arena.ai/leaderboard/agent"},tt=/image|imagine|upscale|video|seedream|nano[\s_-]?banana|flux|imagen|dall-?e|midjourney|\bmj\b|^jev\b|sora|\bveo\b|kling|runway/i;function Jt(t){const l=[...t].filter(P=>P.blended!==null&&P.blended>0).sort((P,E)=>(P.blended??0)-(E.blended??0)||E.quality-P.quality),q=[];let D=-1/0;for(const P of l)P.quality>D&&(q.push(P),D=P.quality);return q}const j=t=>t===null?"—":t>=1?`$${t}`:`$${t.toFixed(t<.01?4:2)}`,it=t=>t?t>=1e6?`${Number((t/1e6).toFixed(1))}M`:`${Math.round(t/1e3)}K`:"—",ve=t=>`×${String(t).replace(/\.0+$/,"")}`,qe=t=>{const l=t.tiers?.[0];return l?`${l.thresholdTokens?`>${it(l.thresholdTokens)}`:a().wholeContext}: in ${ve(l.inputMultiplier)}, out ${ve(l.outputMultiplier)}`:""},Gt=t=>{const l=t.tiers?.[0];return l&&(!l.thresholdTokens||5e5>l.thresholdTokens)?l.inputMultiplier:1},Yt=t=>{const l=t.tiers?.[0];return l&&(!l.thresholdTokens||5e5>l.thresholdTokens)?l.outputMultiplier:1},Wt=t=>{const l=t.input!==null?j(t.input*Gt(t)):"—",q=t.output!==null?j(t.output*Yt(t)):"—";return a().tierExample(l,q)},Xt=t=>{const l=a(),q=(t.blended??0)<=0?l.freePrice:`${j(t.blended)} ${l.per1M}`;return`${t.name} · ${t.provider}
${l.cQuality} ${t.quality}/100 · ${l.priceCol} ${q}
${l.valueCol} ${t.value?.toFixed(1)??"—"} · ${l.discountCol} ${t.discount??"—"}%
(${l.clickHint})`},J=640,Q=460,m={l:64,r:16,t:24,b:44};function Zt(t){const[l,q]=d.createSignal(null),D=d.createMemo(()=>t.models.filter(f=>f.blended!==null&&f.blended>=0&&f.unit==="tokens"&&f.quality>0)),P=d.createMemo(()=>new Set(t.frontier.map(f=>f.modelID))),E=d.createMemo(()=>{const f=D();if(!f.length)return null;const _=f.map(b=>b.blended??0).filter(b=>b>0),y=100,i=Math.max(0,Math.floor(Math.min(...f.map(b=>b.quality))/10)*10-10),c=_.length?Math.min(..._):1,x=_.length?Math.max(..._):1,g=Math.log10(c),S=Math.log10(x),u=S-g||1;return{qMin:i,qMax:y,logMin:g,logMax:S,px:b=>b>0?m.l+(Math.log10(b)-g)/u*(J-m.l-m.r):m.l,py:b=>Q-m.b-(b-i)/(y-i)*(Q-m.t-m.b)}}),fe=d.createMemo(()=>{const f=E();if(!f)return[];const _=new Map,y=D().map(c=>{const x=f.px(c.blended??0),g=f.py(c.quality);return{m:c,x0:x,y0:g,frontier:P().has(c.modelID)}});for(const c of y){const x=`${c.x0.toFixed(0)}:${c.y0.toFixed(0)}`,g=_.get(x)??[];g.push(c),_.set(x,g)}const i=[];for(const c of _.values()){const x=c.length;c.forEach((g,S)=>{const u=x>1?(S-(x-1)/2)*4:0,b=x>1?S%2===0?-3:3:0;i.push({m:g.m,x:g.x0+u,y:g.y0+b,frontier:g.frontier})})}return i}),G=d.createMemo(()=>{const f=E();if(!f)return"";const _=t.frontier.filter(y=>y.blended!==null).sort((y,i)=>(y.blended??0)-(i.blended??0));return _.length?_.map((y,i)=>`${i===0?"M":"L"}${f.px(y.blended??0).toFixed(1)},${f.py(y.quality).toFixed(1)}`).join(" "):""}),Y=d.createMemo(()=>{const f=E();if(!f)return[];const _=[];for(let y=Math.ceil(f.logMin);y<=Math.floor(f.logMax);y++){const i=Math.pow(10,y);if(f.px(i)>J-m.r+1)break;_.push(i)}return _}),ne=d.createMemo(()=>D().some(f=>(f.blended??1)<=0)),ge=d.createMemo(()=>{const f=E();if(!f)return[];const _=[...t.frontier].filter(p=>p.blended!==null).sort((p,r)=>(p.blended??0)-(r.blended??0)||r.quality-p.quality),y=fe(),i=[],c=[],x=m.l+2,g=J-2,S=2,u=Q-m.b-2,b=p=>i.some(r=>p.x0<r.x1+2&&p.x1>r.x0-2&&p.y0<r.y1+1&&p.y1>r.y0-1)||y.some(r=>r.x>p.x0-4&&r.x<p.x1+4&&r.y>p.y0-5&&r.y<p.y1+5);for(const p of _){const r=f.px(p.blended??0),s=f.py(p.quality),v=p.name.length*5.8+2,C=11,k=[{x:r-7,y:s-7,anchor:"end"},{x:r+7,y:s-7,anchor:"start"},{x:r,y:s-10,anchor:"middle"},{x:r,y:s+14,anchor:"middle"},{x:r+7,y:s+13,anchor:"start"},{x:r-7,y:s+13,anchor:"end"}];for(const $ of k){const L=$.anchor==="start"?$.x:$.anchor==="end"?$.x-v:$.x-v/2,A={x0:L,y0:$.y-C,x1:L+v,y1:$.y+2};if(!(A.x0<x||A.x1>g||A.y0<S||A.y1>u)&&!b(A)){i.push(A),c.push({m:p,x:$.x,y:$.y,anchor:$.anchor});break}}}return c});return(()=>{var f=$t(),_=f.firstChild,y=_.firstChild;return e.insert(y,e.createComponent(d.Show,{get when(){return E()},children:i=>(()=>{var c=_t(),x=c.firstChild,g=x.nextSibling,S=g.nextSibling;return e.insert(c,()=>[0,25,50,75,100].map(u=>(()=>{var b=wt(),p=b.firstChild,r=p.nextSibling;return e.insert(r,u),e.effect(s=>{var v=m.l,C=i().py(u),k=J-m.r,$=i().py(u),L=m.l-8,A=i().py(u)+4;return v!==s.e&&e.setAttribute(p,"x1",s.e=v),C!==s.t&&e.setAttribute(p,"y1",s.t=C),k!==s.a&&e.setAttribute(p,"x2",s.a=k),$!==s.o&&e.setAttribute(p,"y2",s.o=$),L!==s.i&&e.setAttribute(r,"x",s.i=L),A!==s.n&&e.setAttribute(r,"y",s.n=A),s},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),b})()),g),e.insert(g,()=>a().qualityAxis),e.insert(c,e.createComponent(d.For,{get each(){return Y()},children:u=>(()=>{var b=Ct(),p=b.firstChild,r=p.nextSibling;return e.insert(r,()=>j(u)),e.effect(s=>{var v=i().px(u),C=Q-m.b,k=i().px(u),$=Q-m.b+4,L=i().px(u),A=Q-m.b+18;return v!==s.e&&e.setAttribute(p,"x1",s.e=v),C!==s.t&&e.setAttribute(p,"y1",s.t=C),k!==s.a&&e.setAttribute(p,"x2",s.a=k),$!==s.o&&e.setAttribute(p,"y2",s.o=$),L!==s.i&&e.setAttribute(r,"x",s.i=L),A!==s.n&&e.setAttribute(r,"y",s.n=A),s},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),b})()}),S),e.insert(c,e.createComponent(d.Show,{get when(){return ne()},get children(){var u=St();return e.effect(b=>{var p=m.l,r=Q-m.b+18;return p!==b.e&&e.setAttribute(u,"x",b.e=p),r!==b.t&&e.setAttribute(u,"y",b.t=r),b},{e:void 0,t:void 0}),u}}),S),e.insert(S,()=>a().priceAxis),e.effect(u=>{var b=m.l,p=m.t,r=J-m.l-m.r,s=Q-m.t-m.b,v=m.l-8,C=m.t-6,k=(m.l+J-m.r)/2;return b!==u.e&&e.setAttribute(x,"x",u.e=b),p!==u.t&&e.setAttribute(x,"y",u.t=p),r!==u.a&&e.setAttribute(x,"width",u.a=r),s!==u.o&&e.setAttribute(x,"height",u.o=s),v!==u.i&&e.setAttribute(g,"x",u.i=v),C!==u.n&&e.setAttribute(g,"y",u.n=C),k!==u.s&&e.setAttribute(S,"x",u.s=k),u},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),c})()}),null),e.insert(y,e.createComponent(d.Show,{get when(){return G()},get children(){var i=vt();return e.effect(()=>e.setAttribute(i,"d",G())),i}}),null),e.insert(y,e.createComponent(d.For,{get each(){return fe()},children:i=>{const c=()=>t.selectedID===i.m.modelID,x=()=>c()?"#f59e0b":i.frontier?"#22d3ee":(i.m.blended??1)<=0?"#4b5563":i.m.tiered?"#a78bfa":"#71717a",g=()=>c()?7:i.frontier?5:4;return(()=>{var S=Mt(),u=S.firstChild,b=u.nextSibling,p=b.nextSibling;return e.use(r=>{r.addEventListener("click",()=>t.onSelect(i.m.modelID)),r.addEventListener("mouseenter",()=>q({m:i.m,x:i.x,y:i.y})),r.addEventListener("mouseleave",()=>q(null))},S),e.insert(u,()=>Xt(i.m)),e.insert(S,e.createComponent(d.Show,{get when(){return i.m.tiered},get children(){var r=kt();return e.insert(r,()=>`×${i.m.tiers?.[0]?.inputMultiplier??1}`),e.effect(s=>{var v=i.x,C=i.y-12,k=c()?"#f59e0b":"#a78bfa";return v!==s.e&&e.setAttribute(r,"x",s.e=v),C!==s.t&&e.setAttribute(r,"y",s.t=C),k!==s.a&&e.setAttribute(r,"fill",s.a=k),s},{e:void 0,t:void 0,a:void 0}),r}}),null),e.effect(r=>{var s=i.x,v=i.y,C=g()+7,k=i.x,$=i.y,L=g(),A=x(),K=i.frontier?"#0f172a":"none";return s!==r.e&&e.setAttribute(b,"cx",r.e=s),v!==r.t&&e.setAttribute(b,"cy",r.t=v),C!==r.a&&e.setAttribute(b,"r",r.a=C),k!==r.o&&e.setAttribute(p,"cx",r.o=k),$!==r.i&&e.setAttribute(p,"cy",r.i=$),L!==r.n&&e.setAttribute(p,"r",r.n=L),A!==r.s&&e.setAttribute(p,"fill",r.s=A),K!==r.h&&e.setAttribute(p,"stroke",r.h=K),r},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),S})()}}),null),e.insert(y,e.createComponent(d.For,{get each(){return ge()},children:i=>(()=>{var c=At();return e.insert(c,()=>i.m.name),e.effect(x=>{var g=i.x,S=i.y,u=i.anchor,b=t.selectedID===i.m.modelID?"#f59e0b":"#22d3ee";return g!==x.e&&e.setAttribute(c,"x",x.e=g),S!==x.t&&e.setAttribute(c,"y",x.t=S),u!==x.a&&e.setAttribute(c,"text-anchor",x.a=u),b!==x.o&&e.setAttribute(c,"fill",x.o=b),x},{e:void 0,t:void 0,a:void 0,o:void 0}),c})()}),null),e.insert(_,e.createComponent(d.Show,{get when(){return!E()},get children(){var i=yt();return e.insert(i,()=>a().noModels),i}}),null),e.insert(_,e.createComponent(d.Show,{get when(){return l()},children:i=>{const c=i().m,x=!!c.tiers?.length,g=Math.min(58,Math.max(1,i().x/J*100+2)),S=Math.min(62,Math.max(2,i().y/Q*100-18));return(()=>{var u=qt(),b=u.firstChild,p=b.nextSibling,r=p.firstChild,s=r.nextSibling;s.nextSibling;var v=p.nextSibling,C=v.firstChild,k=C.nextSibling,$=k.nextSibling,L=$.nextSibling,A=L.nextSibling,K=A.nextSibling,W=v.nextSibling,X=W.firstChild,V=X.nextSibling,ie=V.nextSibling,re=ie.nextSibling,M=re.nextSibling,le=M.nextSibling,oe=le.firstChild;return e.setStyleProperty(u,"left",`${g}%`),e.setStyleProperty(u,"top",`${S}%`),e.setStyleProperty(u,"border",`1px solid ${x?"#a78bfa":"#22d3ee"}`),e.setStyleProperty(b,"color",x?"#a78bfa":"#22d3ee"),e.insert(b,()=>c.name),e.insert(p,()=>c.provider,r),e.insert(p,()=>a().context,s),e.insert(p,()=>c.context,null),e.insert(v,()=>a().qualityCol,C),e.insert(k,()=>c.quality),e.insert(v,()=>a().priceCol,L),e.insert(K,(()=>{var H=e.memo(()=>(c.blended??0)<=0);return()=>H()?a().freePrice:j(c.blended)})()),e.insert(v,()=>(c.blended??1)>0?"/1M":"",null),e.insert(W,()=>a().valueCol,X),e.insert(V,()=>c.value?.toFixed(1)??"—"),e.insert(W,()=>a().discountCol,re),e.insert(le,()=>c.discount??"—",oe),e.insert(u,e.createComponent(d.Show,{when:x,get children(){var H=Tt();return e.insert(H,()=>a().tierLine,null),e.insert(H,()=>qe(c),null),H}}),null),u})()}}),null),e.effect(()=>e.setAttribute(y,"aria-label",a().aria)),f})()}function en(t){const[l,q]=d.createSignal([]),[D,P]=d.createSignal(null),[E,fe]=d.createSignal(null),[G,Y]=d.createSignal(!0),[ne,ge]=d.createSignal(!1),[f,_]=d.createSignal(null),[y,i]=d.createSignal(null),[c,x]=d.createSignal(null),[g,S]=d.createSignal(!1),[u,b]=d.createSignal(!0),[p,r]=d.createSignal(!1),[s,v]=d.createSignal(""),[C,k]=d.createSignal(""),$=()=>E()??Bt,L=o=>typeof o.llm=="boolean"?o.llm:o.unit&&o.unit!=="tokens"?!1:!tt.test(o.modelID)&&!tt.test(o.name),A=o=>(o??"").trim().toLowerCase()||"-",K=d.createMemo(()=>{let o=l();return g()||(o=o.filter(F=>!((F.blended??1)<.01))),p()&&(o=o.filter(F=>F.tiered)),u()&&(o=o.filter(L)),o}),W=d.createMemo(()=>[...new Set(K().filter(o=>o.unit==="tokens"&&o.blended!==null&&o.quality>0).map(o=>A(o.provider)))].sort());d.createEffect(()=>{const o=s();o&&!W().includes(o)&&v("")});const X=d.createMemo(()=>{let o=K();s()&&(o=o.filter(Z=>A(Z.provider)===s()));const F=C().trim().toLowerCase();return F&&(o=o.filter(Z=>Z.name.toLowerCase().includes(F))),o}),V=d.createMemo(()=>Jt(X())),ie=d.createMemo(()=>l().filter(o=>o.tiered).length),re=d.createMemo(()=>l().find(o=>o.modelID===c())??null),M=()=>re(),le=o=>{q(o.prices),P(o.at);const F=o.qualitySource;F&&F.url&&fe(F)},oe=async()=>{Y(!0),i(null);try{le(await t.client.rpc(Ae).snapshot({}))}catch(o){i(String(o))}finally{Y(!1)}},H=async()=>{Y(!0),i(null);try{le(await t.client.rpc(Ae).refresh({}))}catch(o){i(String(o))}finally{Y(!1)}},rt=async()=>{ge(!0),i(null),_(null);try{const o=await t.client.rpc(Ae).updateModels({});_({total:o.total,added:o.added}),await oe()}catch(o){i(String(o))}finally{ge(!1)}};d.onMount(oe);let ye;d.createEffect(()=>{c()&&ye?.scrollIntoView({block:"nearest",behavior:"smooth"})});const lt=o=>o?new Date(o).toLocaleString(Te()==="ru"?"ru-RU":"en-US"):"—";return(()=>{var o=Ft(),F=o.firstChild,Z=F.nextSibling,ot=Z.firstChild,st=ot.nextSibling,se=st.firstChild,ae=se.nextSibling,Le=ae.nextSibling,$e=Z.nextSibling,Pe=$e.nextSibling,ee=Pe.firstChild,at=ee.firstChild,Se=ee.nextSibling,ze=Pe.nextSibling,_e=ze.firstChild,Ie=_e.firstChild,he=_e.nextSibling,De=he.firstChild,we=he.nextSibling,Fe=we.firstChild,Ee=ze.nextSibling,Ce=Ee.firstChild;Ce.firstChild;var ke=Ce.nextSibling;ke.firstChild;var Oe=ke.nextSibling;Oe.firstChild;var de=Ee.nextSibling,je=de.firstChild,dt=je.nextSibling,ct=de.nextSibling,Re=ct.firstChild,Qe=Re.nextSibling;return se.$$click=()=>{rt()},e.insert(se,(()=>{var n=e.memo(()=>!!ne());return()=>n()?"…":a().updateModels})()),ae.$$click=()=>{H()},e.insert(ae,(()=>{var n=e.memo(()=>!!G());return()=>n()?"…":a().refresh})()),e.insert(Le,e.createComponent(d.For,{each:["en","ru"],children:n=>(()=>{var h=Et();return h.$$click=()=>Vt(n),e.setAttribute(h,"title",n==="en"?"English":"Русский"),e.insert(h,()=>n.toUpperCase()),e.effect(()=>e.setAttribute(h,"aria-pressed",Te()===n)),h})()})),e.insert(o,e.createComponent(d.Show,{get when(){return f()},get children(){var n=Lt();return e.insert(n,()=>a().updateDone(f().total,f().added)),n}}),$e),e.insert($e,()=>a().snapshotLine(lt(D()),X().length,V().length,ie())),ee.addEventListener("change",n=>v(n.currentTarget.value)),e.insert(at,()=>a().allProviders),e.insert(ee,e.createComponent(d.For,{get each(){return W()},children:n=>(()=>{var h=Ot();return h.value=n,e.insert(h,n),h})()}),null),Se.$$input=n=>k(n.currentTarget.value),Ie.addEventListener("change",n=>S(n.currentTarget.checked)),e.insert(_e,()=>a().free,null),De.addEventListener("change",n=>b(n.currentTarget.checked)),e.insert(he,()=>a().textOnly,null),Fe.addEventListener("change",n=>r(n.currentTarget.checked)),e.insert(we,()=>a().tieredOnly,null),e.insert(Ce,()=>a().legendFrontier,null),e.insert(ke,()=>a().legendTier,null),e.insert(Oe,()=>a().legendFree,null),e.insert(o,e.createComponent(d.Show,{get when(){return y()},get children(){var n=Pt(),h=n.firstChild,w=h.nextSibling;return e.insert(h,()=>a().error,null),e.insert(h,y,null),w.$$click=()=>{oe()},e.insert(w,()=>a().retry),n}}),de),e.insert(o,e.createComponent(Zt,{get models(){return X()},get frontier(){return V()},get selectedID(){return c()},onSelect:x}),de),e.insert(o,e.createComponent(d.Show,{get when(){return re()},get children(){var n=It(),h=n.firstChild,w=h.firstChild,z=w.firstChild,R=z.nextSibling,O=w.nextSibling,N=h.nextSibling,B=N.firstChild,U=B.nextSibling,I=U.firstChild,ut=I.firstChild,Ne=U.nextSibling,Ue=Ne.nextSibling,Ke=Ue.nextSibling,Ve=Ke.nextSibling,He=Ve.nextSibling,Be=He.nextSibling,Je=Be.nextSibling,Ge=Je.nextSibling,Ye=Ge.nextSibling,We=Ye.nextSibling,Xe=We.nextSibling,pt=Xe.nextSibling,Ze=ye;return typeof Ze=="function"?e.use(Ze,n):ye=n,e.insert(z,()=>M().name),e.insert(R,()=>M().provider),O.$$click=()=>x(null),e.insert(B,()=>a().cQuality),e.insert(I,()=>M().quality,ut),e.insert(Ne,()=>a().cInput),e.insert(Ue,()=>j(M().input)),e.insert(Ke,()=>a().cOutput),e.insert(Ve,()=>j(M().output)),e.insert(He,()=>a().cTotal),e.insert(Be,()=>j(M().blended)),e.insert(Je,()=>a().cValue),e.insert(Ge,(()=>{var T=e.memo(()=>M().value!==null);return()=>T()?M().value.toFixed(1):"—"})()),e.insert(Ye,()=>a().cDiscount),e.insert(We,(()=>{var T=e.memo(()=>M().discount!==null);return()=>T()?`${M().discount}%`:"—"})()),e.insert(Xe,()=>a().cContext),e.insert(pt,()=>M().context),e.insert(n,e.createComponent(d.Show,{get when(){return M().tiered},get children(){var T=zt(),ce=T.firstChild,ue=ce.nextSibling,te=ue.nextSibling,pe=te.firstChild,be=pe.nextSibling,me=be.nextSibling,et=me.nextSibling,bt=et.nextSibling,xt=bt.nextSibling,ft=te.nextSibling;return e.insert(ce,()=>a().tierTitle),e.insert(ue,()=>a().tierDesc),e.insert(te,()=>a().tierThreshold,pe),e.insert(be,(()=>{var gt=e.memo(()=>!!M().tiers?.[0]?.thresholdTokens);return()=>gt()?`>${it(M().tiers[0].thresholdTokens)}`:"—"})()),e.insert(et,()=>ve(M().tiers?.[0]?.inputMultiplier??1)),e.insert(xt,()=>ve(M().tiers?.[0]?.outputMultiplier??1)),e.insert(ft,()=>Wt(M())),T}}),null),e.effect(T=>{var ce=M().tiered?"#a78bfa":"#22d3ee",ue=a().closeCard,te=a().closeCard,pe=$().url,be=a().qualityLinkTitle($().name),me=a().qualityLinkAria(M().quality,$().name);return ce!==T.e&&e.setStyleProperty(n,"border-color",T.e=ce),ue!==T.t&&e.setAttribute(O,"title",T.t=ue),te!==T.a&&e.setAttribute(O,"aria-label",T.a=te),pe!==T.o&&e.setAttribute(I,"href",T.o=pe),be!==T.i&&e.setAttribute(I,"title",T.i=be),me!==T.n&&e.setAttribute(I,"aria-label",T.n=me),T},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),n}}),de),e.insert(je,()=>a().frontierTop(V().length)),e.insert(dt,e.createComponent(d.For,{get each(){return[...V()].sort((n,h)=>(n.blended??0)-(h.blended??0))},children:n=>(()=>{var h=Rt(),w=h.firstChild,z=w.firstChild,R=z.nextSibling,O=R.nextSibling,N=O.nextSibling,B=N.nextSibling,U=B.nextSibling;return U.nextSibling,w.$$click=()=>x(n.modelID),e.insert(w,()=>n.name,z),e.insert(w,()=>n.quality,R),e.insert(w,()=>a().pts,N),e.insert(w,()=>j(n.blended),U),e.insert(w,()=>a().per1M,null),e.insert(w,e.createComponent(d.Show,{get when(){return n.tiered},get children(){var I=jt();return I.firstChild,e.insert(I,()=>qe(n),null),I}}),null),e.effect(I=>e.setStyleProperty(w,"color",c()===n.modelID?"#f59e0b":"#e4e4e7")),h})()})),e.insert(Re,()=>a().tierListTitle(ie())),e.insert(Qe,e.createComponent(d.Show,{get when(){return ie()===0},get children(){var n=Dt();return e.insert(n,()=>a().tierListEmpty),n}}),null),e.insert(Qe,e.createComponent(d.For,{get each(){return l().filter(n=>n.tiered).sort((n,h)=>(n.blended??1/0)-(h.blended??1/0))},children:n=>(()=>{var h=Qt(),w=h.firstChild,z=w.nextSibling,R=z.firstChild,O=R.nextSibling;return O.nextSibling,w.$$click=()=>x(n.modelID),e.insert(w,()=>n.name),e.insert(z,()=>j(n.input),R),e.insert(z,()=>j(n.output),O),e.insert(z,()=>qe(n),null),e.effect(N=>e.setStyleProperty(w,"color",c()===n.modelID?"#f59e0b":"#e4e4e7")),h})()}),null),e.effect(n=>{var h=G()||ne(),w=a().updateModelsTitle,z=G()||ne(),R=a().refreshTitle,O=a().language,N=a().allProviders,B=a().searchPlaceholder,U=a().textOnlyTitle,I=a().tieredOnlyTitle;return h!==n.e&&(se.disabled=n.e=h),w!==n.t&&e.setAttribute(se,"title",n.t=w),z!==n.a&&(ae.disabled=n.a=z),R!==n.o&&e.setAttribute(ae,"title",n.o=R),O!==n.i&&e.setAttribute(Le,"aria-label",n.i=O),N!==n.n&&e.setAttribute(ee,"title",n.n=N),B!==n.s&&e.setAttribute(Se,"placeholder",n.s=B),U!==n.h&&e.setAttribute(he,"title",n.h=U),I!==n.r&&e.setAttribute(we,"title",n.r=I),n},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0}),e.effect(()=>ee.value=s()),e.effect(()=>Se.value=C()),e.effect(()=>Ie.checked=g()),e.effect(()=>De.checked=u()),e.effect(()=>Fe.checked=p()),o})()}const tn={id:"pareto",get title(){return"Pareto frontier"},pinned:!0,closable:!1,fallback:!0},nn=xe.Plugin.define({setup(t){t.add(xe.Panel,{id:"pareto",region:"side",mobile:{title:"Pareto frontier",order:40,kind:"menu",icon:"server"},list:()=>[tn],render:()=>e.createComponent(en,{get client(){return t.client}})}),t.add(xe.MenuItem,()=>{const l=t.sessions.current();return{menu:"session.panel",id:"open",title:"Pareto frontier",icon:"server",order:40,description:"TeamoRouter price/quality",keybind:`${t.id}.open-pareto`,opened:!!l&&t.layout.state(`${t.id}:pareto`,l)!=="closed",run:()=>{l&&t.layout.open(`${t.id}:pareto`,l)}}}),t.add(xe.Command,()=>({id:"open-pareto",title:"Pareto frontier – TeamoRouter price/quality",keywords:"teamo teamorouter price quality pareto tiered context",section:"model",slash:{name:"pareto"},bind:"mod+shift+p",run:()=>{const l=t.sessions.current();l&&t.layout.open(`${t.id}:pareto`,l)}})),t.add(xe.Slot,{at:"session.header",order:50,render:l=>(()=>{var q=Nt();return q.$$click=()=>t.layout.open(`${t.id}:pareto`,l.session),q})()})}});e.delegateEvents(["click","input"]);exports.default=nn;
