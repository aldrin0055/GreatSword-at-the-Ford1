"use strict";
/* First-time tips: a small card beside the thing it talks about, shown once, and only when it is of use. The game goes on underneath. */
window.Guide_=(()=>{const KEY="ford-tips";let seen=new Set,off=false,cur=null,since=0;
try{const l=JSON.parse(localStorage.getItem(KEY));if(l){seen=new Set(l.seen);off=!!l.off}}catch{}
const keep=()=>{const o={seen:[...seen],off};try{localStorage.setItem(KEY,JSON.stringify(o))}catch{}window.Saves_?.prefs({tips:o})};
const free=()=>game.phase==="own"&&!game.fight&&!game.over&&!game.walking&&S.ready,first=()=>(S.ch||0)===0;
const TIPS=[
  ["move","Move a squad","Blue tiles are where the chosen squad can go. Tap one. Each squad moves once and attacks once per turn.","",()=>free()&&first()&&!S.begun],
  ["attack","Attack","Red tiles are enemies in reach, with your chance to win above them. Tap an enemy to attack.","",()=>free()&&first()&&S.begun&&!!game.area?.hits.size],
  ["fight","Before the fight","Press Best to set up your squad, or drag people yourself. Then press Fight.",'#acts [data-c="best"]',()=>game.fight&&!game.fight.busy&&!!Stage.prep],
  ["array","Formations","Three or more people standing in a shape get a bonus and one great attack a battle. With six people you can hold two shapes. Tap here to choose.",'#acts .arrb',()=>game.fight&&!game.fight.busy&&!!Stage.prep&&game.fight.h.m.filter(m=>m.hp>0).length>2],
  ["aura","Aura","The thin bar under a health bar is aura. It fills as people trade blows. When it is full it lights up and keeps burning, round after round, until the fight is over. Everyone has their own gift: some heal, some get an action back, some hit harder. Look on their page to see it.","",()=>game.fight&&!game.fight.busy&&!!Stage.prep&&S.clashes>0],
  ["guard","Guard","The pale bar above a health bar is guard. Hits wear it down, twice as fast with a weapon that beats theirs. Break it and they take more damage, and your squad may pounce with a team combo.","",()=>game.fight&&!game.fight.busy&&!!Stage.prep&&S.clashes>1],
  ["end","End your turn","Once your squads have acted, end the turn. The small number shows how many still can.","#play",()=>free()&&first()&&S.begun&&(S.clashes>0||game.ready().length<3)],
  ["tip","Not sure what to do?","The light bulb suggests a move for the chosen squad. Press it again to do it.","#tipb",()=>free()&&S.turn>=2],
  ["valor","Valor skills","These help a squad right away and cost valor. Press one to read what it does, and again to use it.",'#acts [data-v="0"]',()=>free()&&S.turn>=3&&S.valor>=2]];
const el=document.createElement("aside");el.id="coach";el.hidden=true;el.setAttribute("role","status");$("stage").append(el);
const lit=on=>{document.querySelectorAll(".lit").forEach(e=>e.classList.remove("lit"));if(on)document.querySelector(on)?.classList.add("lit")};
function hide(done){if(!cur)return;if(done||performance.now()-since>2500){seen.add(cur[0]);keep()}cur=null;el.hidden=true;lit()}
function put(){if(!cur[3]){const g=$("log").getBoundingClientRect();el.style.left=Math.round((innerWidth-el.offsetWidth)/2)+"px";el.style.top=(innerHeight<480?g.top:g.bottom+10)+"px";el.dataset.up="no";return}const t=document.querySelector(cur[3]);if(!t)return hide();if(!t.classList.contains("lit"))lit(cur[3]);const r=t.getBoundingClientRect(),w=el.offsetWidth,h=el.offsetHeight,x=Math.max(8,Math.min(innerWidth-w-8,r.x+r.width/2-w/2)),up=r.y>innerHeight/2,y=up?r.y-h-14:r.bottom+14;el.style.left=x+"px";el.style.top=Math.max(8,y)+"px";el.style.setProperty("--tip",Math.max(18,Math.min(w-18,r.x+r.width/2-x))+"px");el.dataset.up=up?1:""}
function look_(){if(!window.game?.S||window.Home_?.on)return hide();const busy=off||game.auto||document.querySelector("dialog[open]");if(busy)return hide();
  if(cur){if(!cur[4]())return hide();return put()}
  const n=TIPS.find(t=>!seen.has(t[0])&&t[4]()&&(!t[3]||document.querySelector(t[3])));if(!n)return;cur=n;since=performance.now();el.innerHTML=`<h3>${n[1]}</h3><p>${n[2]}</p><div><button data-g="off">No tips</button><button data-g="ok" class="go">Got it</button></div>`;el.hidden=false;put()}
el.onclick=e=>{const g=e.target.closest("button")?.dataset.g;if(!g)return;if(g==="off"){off=true;hide(true);keep();show();game.log("Tips are off. You can turn them on again in the menu.")}else hide(true)};
const show=()=>$("tipsb").setAttribute("aria-pressed",!off);
$("tipsb").onclick=()=>{off=!off;if(!off)seen.clear();keep();show()};show();setInterval(look_,250);
// an account that has seen the tips on another device does not see them again
return{load(o){if(!o)return;for(const k of o.seen||[])seen.add(k);if(o.off)off=true;show()},get cur(){return cur?.[0]}}})();
