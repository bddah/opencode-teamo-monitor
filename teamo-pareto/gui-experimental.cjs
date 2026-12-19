"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),c=require("solid-js"),ce=require("@opencode/plugin/gui"),bt=require("@opencode/plugin/rpc"),xt={type:"object",properties:{name:{type:"string"},url:{type:"string"}},required:["name","url"],additionalProperties:!1},Ce={type:"object",properties:{at:{type:"number"},prices:{type:"array"},qualitySource:xt},required:["at","prices"],additionalProperties:!1},ke=bt.Rpc.define({id:"teamo-monitor",methods:{snapshot:{input:{type:"object",additionalProperties:!1},output:Ce},refresh:{input:{type:"object",additionalProperties:!1},output:Ce},updateModels:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{added:{type:"number"},total:{type:"number"},at:{type:"number"}},required:["added","total","at"],additionalProperties:!1}},tieredPricing:{input:{type:"object",additionalProperties:!1},output:Ce}},events:{}});var ft=e.template("<svg><path fill=none stroke=#22d3ee stroke-width=2 stroke-linejoin=round opacity=0.9></svg>",!1,!0,!1),gt=e.template("<div style=position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#8a8a95;font-size:12px;pointer-events:none>"),ht=e.template('<div style=position:relative;width:100%><svg width=100% viewBox="0 0 640 460"role=img>'),mt=e.template("<svg><text text-anchor=middle fill=#6b7280 font-size=10>Free</svg>",!1,!0,!1),vt=e.template("<svg><g><text text-anchor=end fill=#8a8a95 font-size=11></text><text y=456 text-anchor=middle fill=#8a8a95 font-size=11></svg>",!1,!0,!1),yt=e.template("<svg><g><line stroke=#3a3a45 stroke-width=0.5></line><text text-anchor=end fill=#8a8a95 font-size=11></svg>",!1,!0,!1),$t=e.template("<svg><g><line stroke=#3a3a45></line><text text-anchor=middle fill=#8a8a95 font-size=10></svg>",!1,!0,!1),St=e.template("<svg><text text-anchor=middle font-size=8 style=pointer-events:none></svg>",!1,!0,!1),_t=e.template("<svg><g style=cursor:pointer><title></title><circle fill=transparent style=pointer-events:all></circle><circle stroke-width=1 style=pointer-events:none></svg>",!1,!0,!1),wt=e.template("<svg><text font-size=10 style=pointer-events:none></svg>",!1,!0,!1),Ct=e.template("<div style=color:#a78bfa;margin-top:2px>"),kt=e.template('<div style="position:absolute;max-width:240px;min-width:150px;padding:8px 10px;background:#1e1e28;border-radius:8px;color:#e4e4e7;font-size:12px;line-height:1.45;font-variant-numeric:tabular-nums;pointer-events:none;box-shadow:0 4px 16px rgba(0,0,0,0.5);z-index:10"><div style=font-weight:600;white-space:normal;word-break:break-word></div><div style=color:#a1a1aa> · <!> </div><div> <b></b>/100 · <!> <b></b></div><div> <b></b> · <!> <b>%'),Mt=e.template('<div class="tp-banner tp-banner-ok"role=status>'),Tt=e.template('<div class="tp-banner tp-banner-err"role=alert><span style="flex:1 1 auto;min-width:0;overflow-wrap:anywhere"></span><button type=button class=tp-btn>'),At=e.template("<div class=tp-tier-box><div style=color:#a78bfa;font-weight:600;margin-bottom:3px></div><div></div><div style=margin-top:2px> <b></b> · in <b></b> · out <b></b></div><div style=margin-top:2px;color:#a1a1aa>"),qt=e.template('<section class=tp-card><div style=display:flex;align-items:flex-start;gap:8px><div style="flex:1 1 auto;min-width:0"><div style=font-weight:600;font-size:14px;overflow-wrap:anywhere></div><div class=tp-muted style=font-size:12px;margin-top:2px></div></div><button type=button class=tp-icon-btn><svg width=12 height=12 viewBox="0 0 12 12"fill=none aria-hidden=true><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"stroke=currentColor stroke-width=1.5 stroke-linecap=round></path></svg></button></div><div style="display:grid;grid-template-columns:auto 1fr;gap:3px 12px;margin-top:8px;align-items:baseline"><span class=tp-muted></span><span><a class=tp-link target=_blank rel="noopener noreferrer"> / 100<svg width=10 height=10 viewBox="0 0 10 10"fill=none aria-hidden=true><path d="M3 7.5L7.5 3M3.75 3H7.5v3.75"stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round></path></svg></a></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num></span><span class=tp-muted></span><span class=tp-num>'),Lt=e.template("<span class=tp-muted>"),Pt=e.template(`<div style=padding:12px;display:flex;flex-direction:column;gap:10px;font-size:13px><style>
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
</style><div style=display:flex;align-items:center;gap:6px;flex-wrap:wrap;row-gap:8px><strong style=font-size:14px;letter-spacing:-0.01em>TeamoRouter · Pareto frontier</strong><div style=margin-left:auto;display:flex;align-items:center;gap:6px;flex-wrap:wrap><button type=button class=tp-btn></button><button type=button class=tp-btn></button><div class=tp-seg role=group></div></div></div><div class=tp-num style=color:#8a8a95;font-size:12px;line-height:1.4></div><div style=display:flex;gap:6px;flex-wrap:wrap;align-items:center><select class=tp-field style="max-width:170px;flex:0 1 auto"><option value></option></select><input type=text class=tp-field style="flex:1 1 120px;min-width:110px"></div><div style="display:flex;gap:4px 14px;flex-wrap:wrap"><label class=tp-label><input type=checkbox class=tp-check></label><label class=tp-label><input type=checkbox class=tp-check></label><label class=tp-label><input type=checkbox class=tp-check></label></div><div style="display:flex;flex-wrap:wrap;gap:4px 12px;color:#8a8a95;font-size:12px"><span style=display:inline-flex;align-items:center;gap:4px><span style=color:#22d3ee>●</span></span><span style=display:inline-flex;align-items:center;gap:4px><span style=color:#a78bfa>● ×N</span></span><span style=display:inline-flex;align-items:center;gap:4px><span style=color:#4b5563>●</span></span></div><details style=margin-top:2px><summary class=tp-summary></summary><ol style=padding-left:20px;margin-top:6px;display:flex;flex-direction:column;gap:4px></ol></details><details style=margin-top:2px><summary class=tp-summary></summary><div style=margin-top:6px;display:flex;flex-direction:column;gap:4px;font-size:12px>`),zt=e.template("<button type=button class=tp-lang-btn>"),It=e.template("<option>"),Dt=e.template("<span style=color:#a78bfa> · "),Ft=e.template("<li><button type=button class=tp-text-btn> – <!> <!> · <!> "),Et=e.template('<div style=display:flex;gap:6px;flex-wrap:wrap;align-items:baseline><button type=button class=tp-text-btn style=font-weight:600></button><span class="tp-muted tp-num"> / <!> $/1M · '),Ot=e.template('<button type=button title="Pareto frontier – TeamoRouter price/quality"style="background:transparent;border:1px solid #3a3a45;border-radius:6px;color:#22d3ee;cursor:pointer;padding:2px 8px;font-size:12px">Pareto');const Ze="teamo-pareto:lang";function jt(){try{const t=localStorage.getItem(Ze);if(t==="en"||t==="ru")return t}catch{}return"ru"}const[Me,Rt]=c.createSignal(jt());function Qt(t){Rt(t);try{localStorage.setItem(Ze,t)}catch{}}const Nt={ru:{updateModels:"Обновить модели",updateModelsTitle:"Перечитать список моделей с teamorouter.com",refresh:"Обновить",refreshTitle:"Обновить цены",language:"Язык интерфейса",updateDone:(t,r)=>`Моделей: ${t}. Добавлено новых: ${r}${r?" (им присвоена базовая оценка качества)":""}.`,snapshotLine:(t,r,M,I)=>`Снапшот: ${t} · моделей: ${r} · на фронтьере: ${M} · с тарифами по контексту: ${I}`,allProviders:"Все провайдеры",searchPlaceholder:"Поиск модели…",free:"Free-модели (цена ~0)",textOnly:"Только текстовые (LLM)",textOnlyTitle:"Оставить модели с текстовым выводом: скрыть генерацию изображений/видео и структурированный вывод (Jev)",tieredOnly:"С надбавкой за длинный контекст",tieredOnlyTitle:"Модели, у которых цены входа/выхода свыше порога контекста умножаются (например ×2 свыше 272K токенов)",legendFrontier:"фронтьер",legendTier:"тариф по контексту (цены свыше порога умножаются)",legendFree:"free",error:"Ошибка: ",retry:"Повторить",noModels:"Нет моделей под текущие фильтры",aria:"Pareto frontier: качество по вертикали, цена по горизонтали",qualityAxis:"Качество",priceAxis:"Цена $ за 1M токенов (вход + выход, лог. шкала)",context:"контекст",qualityCol:"Качество:",priceCol:"цена:",valueCol:"Value:",discountCol:"скидка:",tierLine:"Тарифы по контексту: ",wholeContext:"весь контекст",per1M:"за 1M",freePrice:"бесплатно",clickHint:"нажмите для деталей",cQuality:"Качество",cInput:"Вход $/1M",cOutput:"Выход $/1M",cTotal:"Сумма $/1M",cValue:"Цена/качество",cDiscount:"Скидка",cContext:"Контекст",qualityLinkTitle:t=>`Оценка из локальной карты quality.json (seed: ${t}). Открыть бенчмарк`,qualityLinkAria:(t,r)=>`Качество ${t} из 100 – открыть бенчмарк ${r}`,closeCard:"Закрыть карточку",tierTitle:"Тарифы по длине контекста",tierDesc:"Базовые цены действуют до порога; свыше него применяются множители.",tierThreshold:"Порог:",tierExample:(t,r)=>`Пример: контекст 500K → in ${t} / out ${r} $/1M`,frontierTop:t=>`Топ на фронтьере (${t})`,pts:"очков",tierListTitle:t=>`Тарифы по длине контекста (${t})`,tierListEmpty:"Нет моделей с контекстными тарифами."},en:{updateModels:"Update models",updateModelsTitle:"Re-read the model list from teamorouter.com",refresh:"Refresh",refreshTitle:"Refresh prices",language:"Interface language",updateDone:(t,r)=>`Models: ${t}. Newly added: ${r}${r?" (base quality score assigned)":""}.`,snapshotLine:(t,r,M,I)=>`Snapshot: ${t} · models: ${r} · on frontier: ${M} · context-tiered: ${I}`,allProviders:"All providers",searchPlaceholder:"Search model…",free:"Free models (price ≈ 0)",textOnly:"Text-only (LLM)",textOnlyTitle:"Keep models with text output only: hide image/video generation and structured output (Jev)",tieredOnly:"Long-context surcharge",tieredOnlyTitle:"Models whose input/output prices are multiplied above a context threshold (e.g. ×2 above 272K tokens)",legendFrontier:"frontier",legendTier:"context tier (prices above the threshold are multiplied)",legendFree:"free",error:"Error: ",retry:"Retry",noModels:"No models match the current filters",aria:"Pareto frontier: quality vertical, price horizontal",qualityAxis:"Quality",priceAxis:"Price $ per 1M tokens (input + output, log scale)",context:"context",qualityCol:"Quality:",priceCol:"price:",valueCol:"Value:",discountCol:"discount:",tierLine:"Context tiers: ",wholeContext:"whole context",per1M:"per 1M",freePrice:"free",clickHint:"click for details",cQuality:"Quality",cInput:"Input $/1M",cOutput:"Output $/1M",cTotal:"Total $/1M",cValue:"Price/quality",cDiscount:"Discount",cContext:"Context",qualityLinkTitle:t=>`Score from the local quality.json map (seeded from ${t}). Open benchmark`,qualityLinkAria:(t,r)=>`Quality ${t} out of 100 – open ${r} benchmark`,closeCard:"Close details",tierTitle:"Context-tiered pricing",tierDesc:"Base prices apply below the threshold; above it, multipliers are applied.",tierThreshold:"Threshold:",tierExample:(t,r)=>`Example: 500K context → in ${t} / out ${r} $/1M`,frontierTop:t=>`Frontier top (${t})`,pts:"pts",tierListTitle:t=>`Context-tiered pricing (${t})`,tierListEmpty:"No context-tiered models."}},o=()=>Nt[Me()],Ut={name:"Arena Agent Leaderboard",url:"https://arena.ai/leaderboard/agent"},Xe=/image|imagine|upscale|video|seedream|nano[\s_-]?banana|flux|imagen|dall-?e|midjourney|\bmj\b|^jev\b|sora|\bveo\b|kling|runway/i;function Kt(t){const r=[...t].filter(q=>q.blended!==null&&q.blended>0).sort((q,D)=>(q.blended??0)-(D.blended??0)||D.quality-q.quality),M=[];let I=-1/0;for(const q of r)q.quality>I&&(M.push(q),I=q.quality);return M}const E=t=>t===null?"—":t>=1?`$${t}`:`$${t.toFixed(t<.01?4:2)}`,et=t=>t?t>=1e6?`${Number((t/1e6).toFixed(1))}M`:`${Math.round(t/1e3)}K`:"—",he=t=>`×${String(t).replace(/\.0+$/,"")}`,Te=t=>{const r=t.tiers?.[0];return r?`${r.thresholdTokens?`>${et(r.thresholdTokens)}`:o().wholeContext}: in ${he(r.inputMultiplier)}, out ${he(r.outputMultiplier)}`:""},Vt=t=>{const r=t.tiers?.[0];return r&&(!r.thresholdTokens||5e5>r.thresholdTokens)?r.inputMultiplier:1},Ht=t=>{const r=t.tiers?.[0];return r&&(!r.thresholdTokens||5e5>r.thresholdTokens)?r.outputMultiplier:1},Bt=t=>{const r=t.input!==null?E(t.input*Vt(t)):"—",M=t.output!==null?E(t.output*Ht(t)):"—";return o().tierExample(r,M)},Jt=t=>{const r=o(),M=(t.blended??0)<=0?r.freePrice:`${E(t.blended)} ${r.per1M}`;return`${t.name} · ${t.provider}
${r.cQuality} ${t.quality}/100 · ${r.priceCol} ${M}
${r.valueCol} ${t.value?.toFixed(1)??"—"} · ${r.discountCol} ${t.discount??"—"}%
(${r.clickHint})`},te=640,K=460,w={l:64,r:16,t:24,b:44};function Gt(t){const[r,M]=c.createSignal(null),I=c.createMemo(()=>t.models.filter(f=>f.blended!==null&&f.blended>=0&&f.unit==="tokens"&&f.quality>0)),q=c.createMemo(()=>new Set(t.frontier.map(f=>f.modelID))),D=c.createMemo(()=>{const f=I();if(!f.length)return null;const $=f.map(p=>p.blended??0).filter(p=>p>0),l=100,a=Math.max(0,Math.floor(Math.min(...f.map(p=>p.quality))/10)*10-10),u=$.length?Math.min(...$):1,h=$.length?Math.max(...$):1,s=Math.log10(u),g=Math.log10(h),x=g-s||1;return{qMin:a,qMax:l,logMin:s,logMax:g,px:p=>p>0?w.l+(Math.log10(p)-s)/x*(te-w.l-w.r):w.l,py:p=>K-w.b-(p-a)/(l-a)*(K-w.t-w.b)}}),ue=c.createMemo(()=>{const f=D();if(!f)return[];const $=new Map,l=I().map(u=>{const h=f.px(u.blended??0),s=f.py(u.quality);return{m:u,x0:h,y0:s,frontier:q().has(u.modelID)}});for(const u of l){const h=`${u.x0.toFixed(0)}:${u.y0.toFixed(0)}`,s=$.get(h)??[];s.push(u),$.set(h,s)}const a=[];for(const u of $.values()){const h=u.length;u.forEach((s,g)=>{const x=h>1?(g-(h-1)/2)*4:0,p=h>1?g%2===0?-3:3:0;a.push({m:s.m,x:s.x0+x,y:s.y0+p,frontier:s.frontier})})}return a}),G=c.createMemo(()=>{const f=D();if(!f)return"";const $=t.frontier.filter(l=>l.blended!==null).sort((l,a)=>(l.blended??0)-(a.blended??0));return $.length?$.map((l,a)=>`${a===0?"M":"L"}${f.px(l.blended??0).toFixed(1)},${f.py(l.quality).toFixed(1)}`).join(" "):""}),Y=c.createMemo(()=>{const f=D();if(!f)return[];const $=[];for(let l=Math.ceil(f.logMin);l<=Math.floor(f.logMax);l++){const a=Math.pow(10,l);if(f.px(a)>te-w.r+1)break;$.push(a)}return $}),ne=c.createMemo(()=>I().some(f=>(f.blended??1)<=0)),pe=c.createMemo(()=>{const f=D();if(!f)return[];const $=[...t.frontier].filter(n=>n.blended!==null).sort((n,b)=>(n.blended??0)-(b.blended??0)||b.quality-n.quality),l=ue(),a=[],u=[],h=w.l+2,s=te-2,g=2,x=K-w.b-2,p=n=>a.some(b=>n.x0<b.x1+2&&n.x1>b.x0-2&&n.y0<b.y1+1&&n.y1>b.y0-1)||l.some(b=>b.x>n.x0-4&&b.x<n.x1+4&&b.y>n.y0-5&&b.y<n.y1+5);for(const n of $){const b=f.px(n.blended??0),v=f.py(n.quality),C=n.name.length*5.8+2,T=11,A=[{x:b-7,y:v-7,anchor:"end"},{x:b+7,y:v-7,anchor:"start"},{x:b,y:v-10,anchor:"middle"},{x:b,y:v+14,anchor:"middle"},{x:b+7,y:v+13,anchor:"start"},{x:b-7,y:v+13,anchor:"end"}];for(const y of A){const O=y.anchor==="start"?y.x:y.anchor==="end"?y.x-C:y.x-C/2,L={x0:O,y0:y.y-T,x1:O+C,y1:y.y+2};if(!(L.x0<h||L.x1>s||L.y0<g||L.y1>x)&&!p(L)){a.push(L),u.push({m:n,x:y.x,y:y.y,anchor:y.anchor});break}}}return u});return(()=>{var f=ht(),$=f.firstChild;return e.insert($,e.createComponent(c.Show,{get when(){return D()},children:l=>(()=>{var a=vt(),u=a.firstChild,h=u.nextSibling;return e.insert(a,()=>[0,25,50,75,100].map(s=>(()=>{var g=yt(),x=g.firstChild,p=x.nextSibling;return e.insert(p,s),e.effect(n=>{var b=w.l,v=l().py(s),C=te-w.r,T=l().py(s),A=w.l-8,y=l().py(s)+4;return b!==n.e&&e.setAttribute(x,"x1",n.e=b),v!==n.t&&e.setAttribute(x,"y1",n.t=v),C!==n.a&&e.setAttribute(x,"x2",n.a=C),T!==n.o&&e.setAttribute(x,"y2",n.o=T),A!==n.i&&e.setAttribute(p,"x",n.i=A),y!==n.n&&e.setAttribute(p,"y",n.n=y),n},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),g})()),u),e.insert(u,()=>o().qualityAxis),e.insert(a,e.createComponent(c.For,{get each(){return Y()},children:s=>(()=>{var g=$t(),x=g.firstChild,p=x.nextSibling;return e.insert(p,()=>E(s)),e.effect(n=>{var b=l().px(s),v=K-w.b,C=l().px(s),T=K-w.b+4,A=l().px(s),y=K-w.b+18;return b!==n.e&&e.setAttribute(x,"x1",n.e=b),v!==n.t&&e.setAttribute(x,"y1",n.t=v),C!==n.a&&e.setAttribute(x,"x2",n.a=C),T!==n.o&&e.setAttribute(x,"y2",n.o=T),A!==n.i&&e.setAttribute(p,"x",n.i=A),y!==n.n&&e.setAttribute(p,"y",n.n=y),n},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),g})()}),h),e.insert(a,e.createComponent(c.Show,{get when(){return ne()},get children(){var s=mt();return e.effect(g=>{var x=w.l,p=K-w.b+18;return x!==g.e&&e.setAttribute(s,"x",g.e=x),p!==g.t&&e.setAttribute(s,"y",g.t=p),g},{e:void 0,t:void 0}),s}}),h),e.insert(h,()=>o().priceAxis),e.effect(s=>{var g=w.l-8,x=w.t-6,p=(w.l+te-w.r)/2;return g!==s.e&&e.setAttribute(u,"x",s.e=g),x!==s.t&&e.setAttribute(u,"y",s.t=x),p!==s.a&&e.setAttribute(h,"x",s.a=p),s},{e:void 0,t:void 0,a:void 0}),a})()}),null),e.insert($,e.createComponent(c.Show,{get when(){return G()},get children(){var l=ft();return e.effect(()=>e.setAttribute(l,"d",G())),l}}),null),e.insert($,e.createComponent(c.For,{get each(){return ue()},children:l=>{const a=()=>t.selectedID===l.m.modelID,u=()=>a()?"#f59e0b":l.frontier?"#22d3ee":(l.m.blended??1)<=0?"#4b5563":l.m.tiered?"#a78bfa":"#71717a",h=()=>a()?7:l.frontier?5:4;return(()=>{var s=_t(),g=s.firstChild,x=g.nextSibling,p=x.nextSibling;return e.use(n=>{n.addEventListener("click",()=>t.onSelect(l.m.modelID)),n.addEventListener("mouseenter",()=>M({m:l.m,x:l.x,y:l.y})),n.addEventListener("mouseleave",()=>M(null))},s),e.insert(g,()=>Jt(l.m)),e.insert(s,e.createComponent(c.Show,{get when(){return l.m.tiered},get children(){var n=St();return e.insert(n,()=>`×${l.m.tiers?.[0]?.inputMultiplier??1}`),e.effect(b=>{var v=l.x,C=l.y-12,T=a()?"#f59e0b":"#a78bfa";return v!==b.e&&e.setAttribute(n,"x",b.e=v),C!==b.t&&e.setAttribute(n,"y",b.t=C),T!==b.a&&e.setAttribute(n,"fill",b.a=T),b},{e:void 0,t:void 0,a:void 0}),n}}),null),e.effect(n=>{var b=l.x,v=l.y,C=h()+7,T=l.x,A=l.y,y=h(),O=u(),L=l.frontier?"#0f172a":"none";return b!==n.e&&e.setAttribute(x,"cx",n.e=b),v!==n.t&&e.setAttribute(x,"cy",n.t=v),C!==n.a&&e.setAttribute(x,"r",n.a=C),T!==n.o&&e.setAttribute(p,"cx",n.o=T),A!==n.i&&e.setAttribute(p,"cy",n.i=A),y!==n.n&&e.setAttribute(p,"r",n.n=y),O!==n.s&&e.setAttribute(p,"fill",n.s=O),L!==n.h&&e.setAttribute(p,"stroke",n.h=L),n},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),s})()}}),null),e.insert($,e.createComponent(c.For,{get each(){return pe()},children:l=>(()=>{var a=wt();return e.insert(a,()=>l.m.name),e.effect(u=>{var h=l.x,s=l.y,g=l.anchor,x=t.selectedID===l.m.modelID?"#f59e0b":"#22d3ee";return h!==u.e&&e.setAttribute(a,"x",u.e=h),s!==u.t&&e.setAttribute(a,"y",u.t=s),g!==u.a&&e.setAttribute(a,"text-anchor",u.a=g),x!==u.o&&e.setAttribute(a,"fill",u.o=x),u},{e:void 0,t:void 0,a:void 0,o:void 0}),a})()}),null),e.insert(f,e.createComponent(c.Show,{get when(){return!D()},get children(){var l=gt();return e.insert(l,()=>o().noModels),l}}),null),e.insert(f,e.createComponent(c.Show,{get when(){return r()},children:l=>{const a=l().m,u=!!a.tiers?.length,h=Math.min(58,Math.max(1,l().x/te*100+2)),s=Math.min(62,Math.max(2,l().y/K*100-18));return(()=>{var g=kt(),x=g.firstChild,p=x.nextSibling,n=p.firstChild,b=n.nextSibling;b.nextSibling;var v=p.nextSibling,C=v.firstChild,T=C.nextSibling,A=T.nextSibling,y=A.nextSibling,O=y.nextSibling,L=O.nextSibling,V=v.nextSibling,H=V.firstChild,W=H.nextSibling,be=W.nextSibling,_=be.nextSibling,xe=_.nextSibling,X=xe.nextSibling,me=X.firstChild;return e.setStyleProperty(g,"left",`${h}%`),e.setStyleProperty(g,"top",`${s}%`),e.setStyleProperty(g,"border",`1px solid ${u?"#a78bfa":"#22d3ee"}`),e.setStyleProperty(x,"color",u?"#a78bfa":"#22d3ee"),e.insert(x,()=>a.name),e.insert(p,()=>a.provider,n),e.insert(p,()=>o().context,b),e.insert(p,()=>a.context,null),e.insert(v,()=>o().qualityCol,C),e.insert(T,()=>a.quality),e.insert(v,()=>o().priceCol,y),e.insert(L,(()=>{var B=e.memo(()=>(a.blended??0)<=0);return()=>B()?o().freePrice:E(a.blended)})()),e.insert(v,()=>(a.blended??1)>0?"/1M":"",null),e.insert(V,()=>o().valueCol,H),e.insert(W,()=>a.value?.toFixed(1)??"—"),e.insert(V,()=>o().discountCol,_),e.insert(X,()=>a.discount??"—",me),e.insert(g,e.createComponent(c.Show,{when:u,get children(){var B=Ct();return e.insert(B,()=>o().tierLine,null),e.insert(B,()=>Te(a),null),B}}),null),g})()}}),null),e.effect(()=>e.setAttribute($,"aria-label",o().aria)),f})()}function Yt(t){const[r,M]=c.createSignal([]),[I,q]=c.createSignal(null),[D,ue]=c.createSignal(null),[G,Y]=c.createSignal(!0),[ne,pe]=c.createSignal(!1),[f,$]=c.createSignal(null),[l,a]=c.createSignal(null),[u,h]=c.createSignal(null),[s,g]=c.createSignal(!1),[x,p]=c.createSignal(!0),[n,b]=c.createSignal(!1),[v,C]=c.createSignal(""),[T,A]=c.createSignal(""),y=()=>D()??Ut,O=d=>typeof d.llm=="boolean"?d.llm:d.unit&&d.unit!=="tokens"?!1:!Xe.test(d.modelID)&&!Xe.test(d.name),L=c.createMemo(()=>[...new Set(r().filter(d=>!x()||O(d)).map(d=>d.provider))].sort()),V=c.createMemo(()=>{let d=r();s()||(d=d.filter(j=>!((j.blended??1)<.01))),n()&&(d=d.filter(j=>j.tiered)),x()&&(d=d.filter(O)),v()&&(d=d.filter(j=>j.provider===v()));const Q=T().trim().toLowerCase();return Q&&(d=d.filter(j=>j.name.toLowerCase().includes(Q))),d}),H=c.createMemo(()=>Kt(V())),W=c.createMemo(()=>r().filter(d=>d.tiered).length),be=c.createMemo(()=>r().find(d=>d.modelID===u())??null),_=()=>be(),xe=d=>{M(d.prices),q(d.at);const Q=d.qualitySource;Q&&Q.url&&ue(Q)},X=async()=>{Y(!0),a(null);try{xe(await t.client.rpc(ke).snapshot({}))}catch(d){a(String(d))}finally{Y(!1)}},me=async()=>{Y(!0),a(null);try{xe(await t.client.rpc(ke).refresh({}))}catch(d){a(String(d))}finally{Y(!1)}},B=async()=>{pe(!0),a(null),$(null);try{const d=await t.client.rpc(ke).updateModels({});$({total:d.total,added:d.added}),await X()}catch(d){a(String(d))}finally{pe(!1)}};c.onMount(X);const tt=d=>d?new Date(d).toLocaleString(Me()==="ru"?"ru-RU":"en-US"):"—";return(()=>{var d=Pt(),Q=d.firstChild,j=Q.nextSibling,nt=j.firstChild,it=nt.nextSibling,ie=it.firstChild,re=ie.nextSibling,Ae=re.nextSibling,ve=j.nextSibling,qe=ve.nextSibling,Z=qe.firstChild,rt=Z.firstChild,ye=Z.nextSibling,Le=qe.nextSibling,$e=Le.firstChild,Pe=$e.firstChild,fe=$e.nextSibling,ze=fe.firstChild,Se=fe.nextSibling,Ie=Se.firstChild,De=Le.nextSibling,_e=De.firstChild;_e.firstChild;var we=_e.nextSibling;we.firstChild;var Fe=we.nextSibling;Fe.firstChild;var le=De.nextSibling,Ee=le.firstChild,lt=Ee.nextSibling,ot=le.nextSibling,Oe=ot.firstChild,je=Oe.nextSibling;return ie.$$click=()=>{B()},e.insert(ie,(()=>{var i=e.memo(()=>!!ne());return()=>i()?"…":o().updateModels})()),re.$$click=()=>{me()},e.insert(re,(()=>{var i=e.memo(()=>!!G());return()=>i()?"…":o().refresh})()),e.insert(Ae,e.createComponent(c.For,{each:["en","ru"],children:i=>(()=>{var m=zt();return m.$$click=()=>Qt(i),e.setAttribute(m,"title",i==="en"?"English":"Русский"),e.insert(m,()=>i.toUpperCase()),e.effect(()=>e.setAttribute(m,"aria-pressed",Me()===i)),m})()})),e.insert(d,e.createComponent(c.Show,{get when(){return f()},get children(){var i=Mt();return e.insert(i,()=>o().updateDone(f().total,f().added)),i}}),ve),e.insert(ve,()=>o().snapshotLine(tt(I()),V().length,H().length,W())),Z.addEventListener("change",i=>C(i.currentTarget.value)),e.insert(rt,()=>o().allProviders),e.insert(Z,e.createComponent(c.For,{get each(){return L()},children:i=>(()=>{var m=It();return m.value=i,e.insert(m,i),m})()}),null),ye.$$input=i=>A(i.currentTarget.value),Pe.addEventListener("change",i=>g(i.currentTarget.checked)),e.insert($e,()=>o().free,null),ze.addEventListener("change",i=>p(i.currentTarget.checked)),e.insert(fe,()=>o().textOnly,null),Ie.addEventListener("change",i=>b(i.currentTarget.checked)),e.insert(Se,()=>o().tieredOnly,null),e.insert(_e,()=>o().legendFrontier,null),e.insert(we,()=>o().legendTier,null),e.insert(Fe,()=>o().legendFree,null),e.insert(d,e.createComponent(c.Show,{get when(){return l()},get children(){var i=Tt(),m=i.firstChild,S=m.nextSibling;return e.insert(m,()=>o().error,null),e.insert(m,l,null),S.$$click=()=>{X()},e.insert(S,()=>o().retry),i}}),le),e.insert(d,e.createComponent(Gt,{get models(){return V()},get frontier(){return H()},get selectedID(){return u()},onSelect:h}),le),e.insert(d,e.createComponent(c.Show,{get when(){return be()},get children(){var i=qt(),m=i.firstChild,S=m.firstChild,P=S.firstChild,R=P.nextSibling,F=S.nextSibling,N=m.nextSibling,J=N.firstChild,U=J.nextSibling,z=U.firstChild,at=z.firstChild,Re=U.nextSibling,Qe=Re.nextSibling,Ne=Qe.nextSibling,Ue=Ne.nextSibling,Ke=Ue.nextSibling,Ve=Ke.nextSibling,He=Ve.nextSibling,Be=He.nextSibling,Je=Be.nextSibling,Ge=Je.nextSibling,Ye=Ge.nextSibling,st=Ye.nextSibling;return e.insert(P,()=>_().name),e.insert(R,()=>_().provider),F.$$click=()=>h(null),e.insert(J,()=>o().cQuality),e.insert(z,()=>_().quality,at),e.insert(Re,()=>o().cInput),e.insert(Qe,()=>E(_().input)),e.insert(Ne,()=>o().cOutput),e.insert(Ue,()=>E(_().output)),e.insert(Ke,()=>o().cTotal),e.insert(Ve,()=>E(_().blended)),e.insert(He,()=>o().cValue),e.insert(Be,(()=>{var k=e.memo(()=>_().value!==null);return()=>k()?_().value.toFixed(1):"—"})()),e.insert(Je,()=>o().cDiscount),e.insert(Ge,(()=>{var k=e.memo(()=>_().discount!==null);return()=>k()?`${_().discount}%`:"—"})()),e.insert(Ye,()=>o().cContext),e.insert(st,()=>_().context),e.insert(i,e.createComponent(c.Show,{get when(){return _().tiered},get children(){var k=At(),oe=k.firstChild,ae=oe.nextSibling,ee=ae.nextSibling,se=ee.firstChild,de=se.nextSibling,ge=de.nextSibling,We=ge.nextSibling,dt=We.nextSibling,ct=dt.nextSibling,ut=ee.nextSibling;return e.insert(oe,()=>o().tierTitle),e.insert(ae,()=>o().tierDesc),e.insert(ee,()=>o().tierThreshold,se),e.insert(de,(()=>{var pt=e.memo(()=>!!_().tiers?.[0]?.thresholdTokens);return()=>pt()?`>${et(_().tiers[0].thresholdTokens)}`:"—"})()),e.insert(We,()=>he(_().tiers?.[0]?.inputMultiplier??1)),e.insert(ct,()=>he(_().tiers?.[0]?.outputMultiplier??1)),e.insert(ut,()=>Bt(_())),k}}),null),e.effect(k=>{var oe=_().tiered?"#a78bfa":"#22d3ee",ae=o().closeCard,ee=o().closeCard,se=y().url,de=o().qualityLinkTitle(y().name),ge=o().qualityLinkAria(_().quality,y().name);return oe!==k.e&&e.setStyleProperty(i,"border-color",k.e=oe),ae!==k.t&&e.setAttribute(F,"title",k.t=ae),ee!==k.a&&e.setAttribute(F,"aria-label",k.a=ee),se!==k.o&&e.setAttribute(z,"href",k.o=se),de!==k.i&&e.setAttribute(z,"title",k.i=de),ge!==k.n&&e.setAttribute(z,"aria-label",k.n=ge),k},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),i}}),le),e.insert(Ee,()=>o().frontierTop(H().length)),e.insert(lt,e.createComponent(c.For,{get each(){return[...H()].sort((i,m)=>(i.blended??0)-(m.blended??0))},children:i=>(()=>{var m=Ft(),S=m.firstChild,P=S.firstChild,R=P.nextSibling,F=R.nextSibling,N=F.nextSibling,J=N.nextSibling,U=J.nextSibling;return U.nextSibling,S.$$click=()=>h(i.modelID),e.insert(S,()=>i.name,P),e.insert(S,()=>i.quality,R),e.insert(S,()=>o().pts,N),e.insert(S,()=>E(i.blended),U),e.insert(S,()=>o().per1M,null),e.insert(S,e.createComponent(c.Show,{get when(){return i.tiered},get children(){var z=Dt();return z.firstChild,e.insert(z,()=>Te(i),null),z}}),null),e.effect(z=>e.setStyleProperty(S,"color",u()===i.modelID?"#f59e0b":"#e4e4e7")),m})()})),e.insert(Oe,()=>o().tierListTitle(W())),e.insert(je,e.createComponent(c.Show,{get when(){return W()===0},get children(){var i=Lt();return e.insert(i,()=>o().tierListEmpty),i}}),null),e.insert(je,e.createComponent(c.For,{get each(){return r().filter(i=>i.tiered).sort((i,m)=>(i.blended??1/0)-(m.blended??1/0))},children:i=>(()=>{var m=Et(),S=m.firstChild,P=S.nextSibling,R=P.firstChild,F=R.nextSibling;return F.nextSibling,S.$$click=()=>h(i.modelID),e.insert(S,()=>i.name),e.insert(P,()=>E(i.input),R),e.insert(P,()=>E(i.output),F),e.insert(P,()=>Te(i),null),e.effect(N=>e.setStyleProperty(S,"color",u()===i.modelID?"#f59e0b":"#e4e4e7")),m})()}),null),e.effect(i=>{var m=G()||ne(),S=o().updateModelsTitle,P=G()||ne(),R=o().refreshTitle,F=o().language,N=o().allProviders,J=o().searchPlaceholder,U=o().textOnlyTitle,z=o().tieredOnlyTitle;return m!==i.e&&(ie.disabled=i.e=m),S!==i.t&&e.setAttribute(ie,"title",i.t=S),P!==i.a&&(re.disabled=i.a=P),R!==i.o&&e.setAttribute(re,"title",i.o=R),F!==i.i&&e.setAttribute(Ae,"aria-label",i.i=F),N!==i.n&&e.setAttribute(Z,"title",i.n=N),J!==i.s&&e.setAttribute(ye,"placeholder",i.s=J),U!==i.h&&e.setAttribute(fe,"title",i.h=U),z!==i.r&&e.setAttribute(Se,"title",i.r=z),i},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0}),e.effect(()=>Z.value=v()),e.effect(()=>ye.value=T()),e.effect(()=>Pe.checked=s()),e.effect(()=>ze.checked=x()),e.effect(()=>Ie.checked=n()),d})()}const Wt={id:"pareto",get title(){return"Pareto frontier"},pinned:!0,closable:!1,fallback:!0},Xt=ce.Plugin.define({setup(t){t.add(ce.Panel,{id:"pareto",region:"side",mobile:{title:"Pareto frontier",order:40,kind:"menu",icon:"server"},list:()=>[Wt],render:()=>e.createComponent(Yt,{get client(){return t.client}})}),t.add(ce.MenuItem,()=>{const r=t.sessions.current();return{menu:"session.panel",id:"open",title:"Pareto frontier",icon:"server",order:40,description:"TeamoRouter price/quality",keybind:`${t.id}.open-pareto`,opened:!!r&&t.layout.state(`${t.id}:pareto`,r)!=="closed",run:()=>{r&&t.layout.open(`${t.id}:pareto`,r)}}}),t.add(ce.Command,()=>({id:"open-pareto",title:"Pareto frontier – TeamoRouter price/quality",keywords:"teamo teamorouter price quality pareto tiered context",section:"model",slash:{name:"pareto"},bind:"mod+shift+p",run:()=>{const r=t.sessions.current();r&&t.layout.open(`${t.id}:pareto`,r)}})),t.add(ce.Slot,{at:"session.header",order:50,render:r=>(()=>{var M=Ot();return M.$$click=()=>t.layout.open(`${t.id}:pareto`,r.session),M})()})}});e.delegateEvents(["click","input"]);exports.default=Xt;
