"use strict";
/* Gear screen: what each fighter carries, the company's bag, the camp market and the chest a beaten boss leaves behind. Items and their effects live in rules.js. */
const Gear=(()=>{
const box=$("gear"),chest=$("chest");let who=null,slot="w",shop=false;
const SHAPE={sword:'<path d="M20 3l-1 5L9 18l-3-3L16 5zM4 14l6 6M6 18l-3 3"/>',lance:'<path d="M3 21L15 9M21 3l-3 9-6-6z"/>',axe:'<path d="M5 21L15 7M11 5c4-4 9-2 10 3-3-1-5 0-7 4z"/>',bow:'<path d="M6 3c9 2 14 7 15 15M6 3l15 15M3 21L15 9M15 9h-4M15 9v4"/>',fist:'<path d="M6 11V7h3v3V5h3v5V5h3v5V7h3v7c0 4-2 6-6 6s-6-3-6-6zM6 14h7"/>',gun:'<path d="M3 8h17v4h-9l-2 7H5l2-7H3zM11 12v3h3"/>',tome:'<path d="M4 4h7l1 1 1-1h7v15h-7l-1 1-1-1H4zM12 5v15M7 9h2M15 9h2"/>',staff:'<path d="M5 21L14 10"/><circle cx="17" cy="7" r="4"/>',a:'<path d="M7 3l5 3 5-3 4 5-3 3v10H6V11L3 8z"/>',c:'<path d="M5 3c0 8 14 8 14 0"/><path d="M12 9l5 6-5 6-5-6z"/>',coin:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 9h4a2 2 0 0 1 0 4H9"/>'};
const icon=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${SHAPE[k]}</svg>`,badge=id=>{const t=ITEMS[id];return`<i class="gi t${t.t}">${icon(t.k==="w"?t.w:t.k)}</i>`};
const SLOT={w:"Weapon",a:"Armour",c:"Charm"},coins=n=>`${icon("coin")}${n}`;
const crew=()=>[...own_().flatMap(q=>q.m),...S.bench],own_=()=>S.units.filter(u=>!u.foe),free=()=>phase==="own"&&!fight&&!walking&&!auto;
const count=id=>S.bag.filter(k=>k===id).length;
/* how good an item is for somebody, for "Best fit" and Auto */
const worth=(id,m)=>{const t=ITEMS[id],far=TYPE[cls(m).w].far,b=t.b||{},f=t.f||{};return(b.str||0)*3+(b.skl||0)*1.2+(b.spd||0)*1.3+(b.def||0)*(far?1.6:2.6)+(b.max||0)*(far?.45:.7)+(f.crit||0)*.22+(f.hit||0)*.12+(f.dodge||0)*.2+(f.pierce||0)*2+(f.drain?4:0)+(f.regrow||0)*.6+(f.mend||0)*(cls(m).w==="staff"?1.6:0)};
function best(L=own_().filter(u=>hpOf(u)>0).flatMap(alive)){let n=0;for(const k of["w","a","c"])for(let turn=0,go=true;go&&turn<40;turn++){go=false;let pick=null;for(const m of L)for(const id of new Set(S.bag)){if(!fits(id,m)||ITEMS[id].k!==k)continue;const d=worth(id,m)-(m.gear?.[k]?worth(m.gear[k],m):0);if(d>.01&&(!pick||d>pick.d))pick={m,id,d}}if(pick){wear(S,pick.m,pick.id);n++;go=true}}return n}
function paint(focus){const all=crew(),m=who,g=m.gear||{};$("gcoins").innerHTML=`${coins(S.coins)}<span class="sr"> coins</span>`;$("gshop").hidden=!window.Town_?.can;
  $("gwho").innerHTML=all.map(p=>{const n=["w","a","c"].filter(k=>p.gear?.[k]).length;return`<button data-m="${p.id}" aria-pressed="${p===m}" aria-label="${esc(p.name)}, ${n} of 3 items"><canvas width="96" height="96"></canvas><span>${esc(p.name)}</span><small>${"●".repeat(n)}${"○".repeat(3-n)}</small></button>`}).join("");$("gwho").querySelectorAll("canvas").forEach((c,i)=>face(c,all[i]));
  const L=[...new Set(shop?S.shop:S.bag)].filter(id=>fits(id,m)&&ITEMS[id].k===slot).sort((a,b)=>worth(b,m)-worth(a,m));
  $("gone").innerHTML=`<div class="who"><canvas width="144" height="144"></canvas><div><h3>${esc(m.name)}</h3><p>${job(m)}</p></div></div><p class="gst">${[["max","Health"],["str","Strength"],["skl","Skill"],["spd","Speed"],["def","Defence"]].map(([k,n])=>`<span>${n} <b>${m[k]}</b></span>`).join("")}</p>
  <div class="gslots" role="group" aria-label="Slots">${Object.keys(SLOT).map(k=>`<button data-slot="${k}" aria-pressed="${k===slot}">${g[k]?badge(g[k]):`<i class="gi">${icon(k==="w"?(SHAPE[cls(m).w]?cls(m).w:"sword"):k)}</i>`}<span><small>${SLOT[k]}</small><b>${g[k]?ITEMS[g[k]].n:"Empty"}</b></span></button>`).join("")}</div>
  ${!shop&&g[slot]?`<div class="git on">${badge(g[slot])}<div><b>${ITEMS[g[slot]].n}</b><p>${tells(g[slot])}</p></div><button data-off="${slot}" ${free()?"":"disabled"}>Take off</button></div>`:""}
  <div class="glist">${L.map(id=>{const d=worth(id,m)-(g[slot]?worth(g[slot],m):0),n=count(id),pr=price(id);return`<div class="git">${badge(id)}<div><b>${ITEMS[id].n}${!shop&&n>1?` ×${n}`:""}${d>.01?` <em>Better</em>`:""}</b><p>${tells(id)}</p></div>${shop?`<button data-buy="${id}" class="${S.coins>=pr?"go":""}" ${S.coins>=pr?"":"disabled"} aria-label="Buy ${ITEMS[id].n} for ${pr} coins">${coins(pr)}</button>`:`<span class="gb">${S.camp?`<button data-sell="${id}" aria-label="Sell ${ITEMS[id].n} for ${pr>>1} coins">Sell ${pr>>1}</button>`:""}<button data-on="${id}" class="go" ${free()?"":"disabled"}>Equip</button></span>`}</div>`}).join("")||`<p class="note">${shop?"The market has nothing like this for them today.":`Nothing in the bag for this slot. ${S.camp?"Try the shop.":"Beaten squads drop gear."}`}</p>`}</div>`;
  face($("gone").querySelector("canvas"),m);if(focus)(box.querySelector(focus+":not(:disabled)")||$("gclose")).focus({preventScroll:true})}
function open(m){who=m&&crew().includes(m)?m:crew()[0];shop=false;slot="w";$("gmsg").textContent="";paint();if(!box.open)box.showModal()}
const kept=()=>{save();if(!S.camp){refresh();panel()}};
box.onclick=e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset,m=who;if(d.m){who=crew().find(p=>p.id===d.m);blip(520);return paint(`[data-m="${d.m}"]`)}if(d.slot){slot=d.slot;blip(480);return paint(`[data-slot=${slot}]`)}
  if(d.on&&free()){wear(S,m,d.on);snd("equip");$("gmsg").textContent=`${m.name} equips the ${ITEMS[d.on].n}.`;kept();return paint(`[data-slot=${slot}]`)}
  if(d.off&&free()){doff(S,m,d.off);blip(380,.12,"triangle",300);$("gmsg").textContent="Back in the bag.";kept();return paint(`[data-slot=${slot}]`)}
  if(d.buy&&S.camp&&S.coins>=price(d.buy)&&S.shop.includes(d.buy)){S.coins-=price(d.buy);S.shop.splice(S.shop.indexOf(d.buy),1);S.bag.push(d.buy);snd("coins");$("gmsg").textContent=`Bought the ${ITEMS[d.buy].n}. It is in the bag.`;save();return paint("#gshop")}
  if(d.sell&&S.camp&&count(d.sell)){S.bag.splice(S.bag.indexOf(d.sell),1);S.coins+=price(d.sell)>>1;snd("coins");$("gmsg").textContent=`Sold the ${ITEMS[d.sell].n}.`;save();return paint("[data-sell]")}};
$("gshop").onclick=e=>{e.stopPropagation();blip(560);box.close();Town_.show("shop")};$("gbest").onclick=e=>{e.stopPropagation();if(!free())return;const n=best(crew().filter(m=>m.hp>0));$("gmsg").textContent=n?`${n} item${n===1?"":"s"} handed out.`:"Everyone already has the best fit.";blip(600,.3,"triangle",1200);kept();paint("#gbest")};
$("gclose").onclick=e=>{e.stopPropagation();box.close()};box.addEventListener("close",()=>{if($("camp").open)Campaign.repaint();if($("build").open)build()});
for(const k of["gearb","bgear","cgear"])$(k).onclick=()=>{$("menu").close();open(k==="cgear"?Campaign.picked:sel&&!sel.foe?alive(sel)[0]:null)};

/* spoils: coins and gear from a beaten squad, shown for a moment over the map */
let hide=0;
function show(id,c){if(quick)return;const b=$("loot");b.innerHTML=`${id?`${badge(id)}<span><small>Found</small><b>${ITEMS[id].n}</b><small>${tells(id)}</small></span>`:""}<strong>${coins("+"+c)}</strong>`;b.hidden=false;b.classList.remove("in");void b.offsetWidth;b.classList.add("in");clearTimeout(hide);hide=setTimeout(()=>{b.hidden=true},4200);blip(780,.25,"triangle",1240)}
function spoils(e){const r=loot(S,e);S.coins+=r.c;S.won.c+=r.c;setTimeout(()=>snd(r.id?"chest":"coins"),350);if(r.id){S.bag.push(r.id);S.won.n++}show(r.id,r.c);if(auto)best();return` Found ${r.c} coins${r.id?` and the ${ITEMS[r.id].n}`:""}.`}
function town(k){if(S.paid.includes(k))return"";S.paid.push(k);S.coins+=25;S.won.c+=25;show(null,25);return" +25 coins."}
/* the boss's chest: one of three, chosen at camp */
function open3(then){if(!S.chest){then?.();return}$("cpicks").innerHTML=S.chest.map(id=>{const L=crew().filter(m=>fits(id,m)).map(m=>m.name);return`<button data-id="${id}">${badge(id)}<b>${ITEMS[id].n}</b><span>${tells(id)}</span><small>${ITEMS[id].k==="w"?`For ${L.slice(0,3).join(", ")}${L.length>3?" and others":""}`:"For anyone"}</small></button>`}).join("");$("cpicks").onclick=e=>{const id=e.target.closest("button")?.dataset.id;if(!id||!S.chest)return;S.bag.push(id);S.chest=null;save();snd("equip");chest.close();then?.()};chest.showModal();snd("chest")}
chest.addEventListener("cancel",e=>e.preventDefault());
return{badge,coins,worth,open,best,spoils,town,open3,get open_(){return box.open||chest.open}}})();
window.Gear_=Gear;
