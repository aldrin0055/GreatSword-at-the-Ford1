"use strict";
/* The battle log: one line for everything that happens in a fight. The first half of a line appears when somebody moves, the rest when it lands.
   Lines stay until a new enemy comes, so all rounds against the same people can be read back. */
const Chron=(()=>{
const box=document.getElementById("fbar");let ol=document.getElementById("blog"),round=0,with_="";const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const who=(m,foe)=>`<b class="${foe?"foe":"me"}">${E(m.name)}</b>`,list=L=>L.length<2?L.join(""):L.slice(0,-1).join(", ")+" and "+L.at(-1);let sides=new Map;const N=m=>who(m,sides.get(m.id));
const add=(html,cls="")=>{if(!ol)return null;const li=document.createElement("li");li.className=cls;li.innerHTML=html;ol.append(li);while(ol.children.length>60)ol.firstChild.remove();if(!box.classList.contains("open")||ol.scrollHeight-ol.scrollTop-ol.clientHeight<90)ol.scrollTop=1e6;return li};
const uniq=L=>[...new Set(L)],flat=e=>(e.tg||[]).flat().filter(t=>t?.y);
// what became of everyone who was struck, blows on the same person added up
const landed=L=>{const M=new Map;for(const t of L){if(t.hit===undefined&&!t.dmg)continue;const o=M.get(t.y)||{dmg:0,crit:false,hit:false,n:0};o.dmg+=t.dmg||0;o.crit||=t.crit;o.hit||=t.hit;o.left=t.left;o.cov=t.cov;o.wl||=t.wl;o.gb||=t.gb;o.n++;M.set(t.y,o)}
  return[...M].map(([y,o])=>!o.hit?`${N(y)} dodges`:`${N(y)} ${o.cov?`takes it for ${N(o.cov)}, `:""}<em>−${o.dmg}</em>${o.crit?" critical":""}${o.wl?", shield halves it":""}${o.gb&&o.left>0?", guard broken":""}${o.left<=0?`, <strong>${E(y.name)} falls</strong>`:""}`)};
const healed=L=>L.filter(t=>t.heal).map(t=>`${N(t.y)} <i>+${t.heal}</i>`),also=L=>uniq((L||[]).filter(o=>!o.heal&&o.say).map(o=>`${N(o.y)}: ${E(o.say.toLowerCase())}`)),
  whys=e=>uniq(flat(e).flatMap(t=>(t.why||[]).map(w=>`${E(w.n)} (${E(w.m.name)})`)));
const HEAD={riposte:"strikes back",crit:"attacks"};
/* the first half: who does what, to whom */
function start(e){const x=e.x&&N(e.x),aim=()=>{const L=uniq(flat(e).map(t=>t.cov||t.y));return L.length>3?`${L.length} enemies`:list(L.map(N))},n=e.n?`<u>${E(e.n)}</u>`:"";let s;
  if(e.k==="act")s=e.riposte?`${x} strikes back at ${aim()}`:e.cue?`${x}: ${n} on ${aim()} <small>${E(e.cue.toLowerCase())}</small>`:e.follow?`${x} goes on with ${n} on ${aim()}`:n?`${x} uses ${n} on ${aim()}`:`${x} attacks ${aim()}`;
  else if(e.k==="heal"||e.k==="buff")s=`${x}: ${n}${e.cue?` <small>${E(e.cue.toLowerCase())}</small>`:""}`;
  else if(e.k==="link")s=`${e.form?"Formation attack":"Team combo"} ${n}: ${list(e.team.map(N))}`;
  else if(e.k==="form")s=e.lost?`${E(e.q.name)}: the <u>${E(e.n)}</u> is broken`:`${E(e.q.name)} ${e.was?"changes to":"stands in"} the <u>${E(e.n)}</u> <small>${E(ftell(e.fk).toLowerCase())}</small>`;
  else if(e.k==="clash")s=`${x} and ${N(e.y)} lock weapons`;
  else if(e.k==="tclash")s=`<u>Team clash</u>: ${list(e.A.map(N))} against ${list(e.B.map(N))}`;
  else if(e.k==="aura")s=e.kept?`${x} still burns with ${n}`:`${x} lights the aura ${n}`;
  else if(e.k==="phase")s=`${x} ${e.turn?`${e.again?"is still in":"changes"}${e.again?"":" to"} <u>${E(e.turn)}</u>${e.tell?` <small>${E(e.tell)}</small>`:""}. Next comes`:"gathers strength for"} ${n}. ${e.marks?.length?`Marked: ${list(uniq(e.marks.map(t=>t.y||t)).filter(m=>m?.name).map(N))}`:""}${e.back?.length?`. ${list(e.back.map(b=>N(b.y)))} ${e.back.length>1?"get":"gets"} back up`:""}`;
  else if(e.k==="break")s=`${e.by?.name?N(e.by):"Your squad"} breaks ${x}: the big attack is stopped`;
  else if(e.k==="shift")s=`${x} transforms: ${n}`;
  else if(e.k==="team")s=`${E(e.q.name)}: <u>${E(e.n)}</u> for the whole squad`;
  else if(e.k==="volley")s=`Archers of ${E(e.q.name)} shoot from afar`;
  else s=n||"";
  const side=e.x?sides.get(e.x.id):e.q?.foe;return add(s,`${side?"foe":"me"} now ${/^(link|form|clash|tclash|phase|break|shift|aura)$/.test(e.k)?"big":""}`)}
/* the second half, once it has happened */
function end(e,li){if(!li)return;li.classList.remove("now");let L=[...landed(flat(e)),...healed(flat(e)),...healed(e.out||[])];if(e.k==="link")for(const p of e.steps||[])if(p.heal&&(p.y||p.to))L.push(`${N(p.y||p.to)} <i>+${p.heal}</i>`);if(e.mend)L.push(...healed(e.mend));if(e.shield)L.push("the next two blows on them are halved");if(e.k==="clash")L.unshift(`${N(e.win)} wins`);if(e.k==="tclash")L.unshift(`${list(e.win.map(N))} ${e.win.length>1?"break":"breaks"} through`);
  if(e.k==="buff"&&!L.length&&e.say)L=[e.say.toLowerCase()+(flat(e).length>1?" for everyone":flat(e)[0]&&flat(e)[0].y!==e.x?` for ${N(flat(e)[0].y)}`:"")];else if(e.k==="buff"&&!L.length)L=["attack up for everyone"];
  if(e.k==="buff"&&e.foes&&e.say)L=[e.say.toLowerCase()+" for all enemies"];if(e.mv?.length)L.push(e.mvn==="back"||e.mvn==="shove"?`${N(e.mv[0].y)} is thrown to the back`:e.mvn==="front"?`${N(e.mv[0].y)} is dragged to the front`:e.mvn?"their formation is scattered":e.form?`${N(e.mv[0].y)} is shoved to the back`:"the squad changes places");L.push(...also(e.out));const w=whys(e);li.innerHTML+=(L.length?`<span>${uniq(L).join("; ")}</span>`:"")+(w.length?`<small class="why">${w.join(", ")}</small>`:"");if(!box.classList.contains("open")||ol.scrollHeight-ol.scrollTop-ol.clientHeight<140)ol.scrollTop=1e6}
return{begin(a,d){if(!ol)return;sides=new Map([...a.m,...d.m].map(m=>[m.id,!!(a.m.includes(m)?a:d).foe]));const foe=a.foe?a:d,key=foe.id+foe.name;if(key!==with_){with_=key;round=0;ol.replaceChildren()}round++;add(round>1?`Round ${round}`:`${E((a.foe?d:a).name)} against ${E(foe.name)}`,"head")},
  start,end,
  finish(mine,theirs){add(`${mine>theirs?"Your squad did better":mine<theirs?"The enemy did better":"An even round"}: ${mine} damage dealt, ${theirs} taken`,"head")}}})();
{const b=document.getElementById("fbar"),t=document.getElementById("blogt");if(t)t.onclick=()=>{const o=b.classList.toggle("open");t.setAttribute("aria-expanded",o);const l=document.getElementById("blog");l.scrollTop=1e6}}
