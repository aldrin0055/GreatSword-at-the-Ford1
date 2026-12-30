"use strict";
/* The practice yard: any attack or skill of anybody, played in the real battle with its real scene and its real numbers, against four soldiers who have
   agreed to stand still. The battle stage is lifted over whatever is open, and put back exactly as it was afterwards. */
const Rehearse=(()=>{const $=i=>document.getElementById(i),D=document.createElement("dialog");D.id="yard";D.setAttribute("aria-labelledby","yardn");document.body.append(D);
/* what a skill does, in as few words as it takes */
const AIM={row:["row","Column"],one:["one","One enemy"],all:["all","All enemies"],lane:["lane","Lane"],pals:["pals","Whole squad"],foes:["all","All enemies"]},
  FX={ward:n=>`Shields ${n>1?n+" blows":"1 blow"}`,chill:n=>`Enemy attack −${n}`,burn:n=>`Enemy defence −${n}`,stun:()=>"Staggers",leech:n=>`Drains ${n} HP`,breath:n=>`Heals squad ${n}`,haste:()=>"A friend acts again",last:n=>`+${Math.round((n-1)*100)}% on the hurt`,again:()=>"Acts again on a kill",push:()=>"Throws back",pull:()=>"Drags forward",scatter:()=>"Shuffles them",regroup:()=>"Regroups squad",up:n=>`Attack +${n}`,firm:n=>`Defence +${n}`,weak:n=>`Enemy attack −${n}`,soft:n=>`Enemy defence −${n}`,once:()=>"Once a battle"};
// nine little squares that show who is hit
const grid_=k=>{const on={one:[4],row:[1,4,7],lane:[3,4,5],all:[0,1,2,3,4,5,6,7,8],pals:[0,1,2,3,4,5,6,7,8]}[k]||[];return`<svg class="aim ${k==="pals"?"own":""}" viewBox="0 0 17 17" aria-hidden="true">${Array.from({length:9},(_,i)=>`<rect x="${i%3*6}" y="${(i/3|0)*6}" width="5" height="5" rx="1" class="${on.includes(i)?"on":""}"/>`).join("")}</svg>`},
  chips=s=>`<span class="chips"><i>${grid_(AIM[s.area]?.[0]||"one")}${AIM[s.area]?.[1]||"One enemy"}</i>${s.pw?`<i class="pw">${Math.round(s.pw*100)}%</i>`:""}<i title="Actions it costs">${'<b class="gem"></b>'.repeat(s.ap||1)}</i>${Object.keys(s.f||{}).filter(k=>s.f[k]&&FX[k]).map(k=>`<i class="fx">${FX[k](s.f[k])}</i>`).join("")}${(s.then||[]).map(t=>`<i class="fx">Then ${Math.round(t.pw*100)}% more</i>`).join("")}</span>`;
/* everything somebody can do, in the order they would tell you about it */
const mine=(m,e)=>e.x?.id===m.id,sk_=(s,g,mod,i="special")=>({n:s.n,g,ic:i,s,mod,plan:[{do:"s:"+s.n}],is:(e,a)=>mine(a,e)&&e.n===s.n&&!e.follow});
function moves(m){const c=cls(m),L=[],t=TRG[m.cls],K=KING[m.name],add=o=>L.push(o);
  if(K)add({n:K.big,g:"Great blow",ic:"warn",grim:1,d:"Marked first, then struck.",is:e=>e.big});
  if(c.w!=="staff"){add({n:"Attack",g:"Attacks",ic:"fight",s:{area:"one",pw:1,ap:1},plan:[{do:"hit"}],is:(e,a)=>mine(a,e)&&e.an==="attack"&&!e.riposte&&!e.follow&&!e.tg[0][0].crit});
    add({n:"Critical hit",g:"Attacks",ic:"press",d:"A lucky blow that hits much harder.",plan:[{do:"hit"}],is:(e,a)=>mine(a,e)&&e.k==="act"&&e.area==="one"&&!e.riposte&&!e.follow&&e.tg[0][0].crit});
    if(c.cs)add({n:c.cs[0],g:"Attacks",ic:"combo",s:{area:"one",pw:1.15,ap:1},d:"Their last action.",plan:[{do:"hit"}],is:(e,a)=>mine(a,e)&&e.n===c.cs[0]})}
  for(const s of c.sk||[])add(sk_(honed(m,s),"Skills"));
  if(c.w==="staff")add({n:"Mending Light",g:"Skills",ic:"mend",d:"Heals the friend who needs it most.",hurt:1,is:(e,a)=>mine(a,e)&&e.k==="heal"&&e.n==="Mending Light"}),add({n:"Blessing",g:"Skills",ic:"hymn",d:"Strengthens the whole squad.",plan:[{do:"bless"}],is:(e,a)=>mine(a,e)&&e.n==="Blessing"});
  if(c.w==="fan")add({n:"Soft Wind",g:"Skills",ic:"mend",d:"Heals everyone who is hurt.",hurt:1,plan:[{do:"breeze"}],is:(e,a)=>mine(a,e)&&e.n==="Soft Wind"});
  for(const q of picks(m))if(q.sk)add(sk_(honed(m,q.sk),"Skills",null,q.rank?"rank":"special"));
  if(c.pas==="riposte")add({n:"Riposte",g:"Special moments",ic:"counter",d:"Strikes back when hit up close.",is:(e,a)=>mine(a,e)&&e.riposte});
  if(c.pas==="cover")add({n:"Cover",g:"Special moments",ic:"wall",d:"Steps in front of a friend.",near:1,is:(e,a)=>e.k==="act"&&e.tg.flat().some(t=>t.cov&&t.y.id===a.id)});
  if(t)add({n:t.n,g:"Special moments",ic:"trigger",d:`${WHEN[t.on]}: ${t.d}.`,grim:1,is:(e,a)=>mine(a,e)&&e.n===t.n});
  if(!TYPE[c.w].far&&!K)add({n:FINISH.of(m)[0],g:"Special moments",ic:"cross",d:"Wins a clash, and ends it.",plan:[{do:"clash"}],is:(e,a)=>e.k==="clash"&&e.win?.id===a.id});
  if(!K)add({n:auraOf(m).n,g:"Special moments",ic:"cry",d:"Aura: "+auraOf(m).d,au:1,is:(e,a)=>mine(a,e)&&e.k==="aura"});
  // what is still ahead of them
  if(MILE[m.cls])AT.forEach((l,k)=>{const d=duo(m,k);if(d&&(m.ms?.[k]??null)===null)d.forEach((q,i)=>{if(q.sk)add(sk_(q.sk,`Learned at level ${l}`,a=>{(a.ms??=[])[k]=i}))})});
  if(ADV[m.cls]&&!rankOf(m))ADV[m.cls].forEach((w,i)=>{const mod=a=>promote(a,i);for(const s of[...(w.kit?.sk||[]),...(w.sk?[w.sk]:[])])add({...sk_(s,`As ${/^[AEIOU]/.test(w.c)?"an":"a"} ${w.c}`,mod,"rank"),way:i})});
  return L.map((o,i)=>({...o,i}))}
/* two squads for the yard */
let no=0;const copy=(m,slot,o={})=>({...m,id:"y"+ ++no,slot,hp:m.max,au:0,plan:[],ms:(m.ms||[]).slice(),hone:(m.hone||[]).slice(),fx:{...m.fx},gear:{...m.gear},art:undefined,...o}),
  extra=(c,n,slot,b)=>{const q=man(c,n,slot,b);q.id="y"+ ++no;q.slot=slot;q.lv=5;q.ms=[];return q};
const squads=(m,v)=>{const a=copy(m,(ROWS>>1)-1),pal=(v.near?["doran","isla"]:["mira","guard","doran"]).filter(c=>c!==m.cls).slice(0,2),at={x:S.units?.[0]?.x||0,y:S.units?.[0]?.y||0},h=(ROWS>>1)-1;v.mod?.(a);a.hp=a.max;if(v.au)a.au=92;if(v.plan)a.plan=v.plan;
  const A={id:"yA",name:m.name,m:[a,...pal.map((c,i)=>extra(c,{mira:"Mira",guard:"Cade",doran:"Doran",isla:"Isla"}[c],v.near||v.grim?(i?h+1:h-1):ROWS+(i?h+3:h-3),[v.near?20:30,v.grim===2?1:4,4,2,v.near?1:6]))],tac:"press",pot:0,...at},
    F={id:"yD",foe:true,name:"Soldiers",m:[h,h-2,h+2,ROWS+h].map(s=>extra("soldier","Soldier",s,[90,6,6,Math.max(1,a.spd-2),4])),tac:"press",pot:0,...at};for(const q of F.m)q.foe=true;
  if(v.hurt)for(const q of A.m)q.hp=Math.ceil(q.max*.45);if(v.grim){for(const q of A.m.slice(1)){q.hp=v.grim===3?Math.ceil(q.max*.55):3;q.def=0}a.hp=Math.ceil(a.max*(v.grim===3?1:.5));if(v.grim===2)for(const q of F.m){q.hp=4;q.str=12}}return[A,F,a]};
// the first fight in which it happens cleanly
const seek=(m,o)=>{const T0=performance.now();let best=null;for(const v of[{},{grim:1},{grim:2},{grim:3}]){if(v.grim&&!o.grim)break;for(let i=1;i<70&&performance.now()-T0<260;i++){const[A,F,a]=squads(m,{...o,grim:0,...v}),r=sim(A,F,false,i*17),k=r.ev.findIndex(e=>o.is(e,a));if(k<0)continue;const ev=[r.ev[k]];for(let j=k+1;r.ev[j]?.follow&&r.ev[j].x===a;j++)ev.push(r.ev[j]);const all=(r.ev[k].tg||[]).flat(),got={A,F,a,ev};if(all.every(t=>t.hit!==false&&!(t.cov&&o.n!=="Cover")&&!(t.left<=0)))return got;best??=got}if(best)return best}return best};
let L=[],who=null,at=0,on=false,was=null,kept=null,squad_=null,slow=false,auto=false,turn=0;
const wide=k=>{const z=$("stage");if(k){z.classList.add("yard");z.setAttribute("popover","manual");z.showPopover?.()}else{z.classList.remove("yard");z.removeAttribute("popover")}};
const can=()=>!(typeof fight!=="undefined"&&fight?.busy);
const panel_=()=>{const o=L[at];$("yardn").textContent=o.n;$("yardg").textContent=o.g;$("yardd").innerHTML=(o.s?chips(o.s):"")+(o.d?`<span>${esc(o.d)}</span>`:"");$("yarda").setAttribute("aria-pressed",auto);$("yards").setAttribute("aria-pressed",slow)};
async function run(){const my=++turn,o=L[at];panel_();const g=seek(who,o);if(my!==turn||!on)return;if(!g){$("yardd").innerHTML=`<span>This one only happens in a real battle.</span>`;if(auto)setTimeout(()=>my===turn&&on&&step(1),1200);return}
  squad_=g;Stage.speed=slow?.45:1;const done=await Stage.show(g.A,g.F,g.ev,()=>my===turn&&on);if(done&&my===turn&&on&&auto)setTimeout(()=>my===turn&&on&&step(1),500)}
const step=d=>{at=(at+d+L.length)%L.length;run()};
function open(m,n){if(!can())return false;L=moves(m);at=Math.max(0,typeof n==="number"?n:L.findIndex(o=>o.n===n));who=m;on=true;auto=false;slow=false;was=typeof fight!=="undefined"?fight:null;kept={sp:Stage.speed,bar:$("fbar").hidden,prep:$("stage").classList.contains("prep"),hall:window.HALL_};if(!window.HALL_&&!(S.spire&&window.Tower_))window.HALL_="Plain";
  D.innerHTML=`<div class="ytop"><button id="yardx">${il("close","Back")}</button></div><div class="ybar"><div class="ytxt"><small id="yardg"></small><h2 id="yardn"></h2><p id="yardd" role="status"></p></div><div class="ybtn"><button data-y="-1" aria-label="Previous move">${ic("play")}</button><button data-y="0" class="go">${il("again","Again")}</button><button data-y="1" aria-label="Next move">${ic("play")}</button><button id="yards" aria-pressed="false">Slow</button><button id="yarda" aria-pressed="false" title="Play every move, one after another">Auto</button></div></div>`;
  $("fbar").hidden=false;$("stage").classList.remove("prep");wide(true);D.showModal();D.querySelector(".go").focus({preventScroll:true});run();return true}
function shut(){if(!on)return;on=false;turn++;Stage.speed=kept.sp;$("fight").hidden=true;Stage.close();$("fbar").hidden=kept.bar;$("stage").classList.toggle("prep",kept.prep);window.HALL_=kept.hall;wide(false);D.close();squad_=null;
  // somebody was in the middle of arranging a squad
  if(was&&fight===was){Stage.open(was.a,was.d,(a,b)=>rearrange(was.h,a,b));judge()}was=null}
D.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.id==="yardx"){blip(420);return shut()}if(b.id==="yards"){slow=!slow;blip(520);return run()}if(b.id==="yarda"){auto=!auto;blip(560);panel_();if(auto)run();return}if(b.dataset.y){blip(500);step(+b.dataset.y)}};
D.addEventListener("cancel",e=>{e.preventDefault();shut()});D.addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();step(d)}});
return{moves,open,close:shut,chips,seek,can,get on(){return on}}})();
