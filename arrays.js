"use strict";
/* The sheet where a formation is chosen: a picture of each shape, what it gives, its attack, and one tap to stand in it */
const Arrays=(()=>{
const d=document.createElement("dialog");d.id="arrays";d.setAttribute("aria-labelledby","arrt");document.body.append(d);
// the shape as a small picture. Your front is on the right, the enemy's on the left
const pic=(k,foe)=>{const F=FORMS[k],P=F.at.map(([c,r])=>[foe?14+c*20:54-c*20,27+r*6.4]),n=P.length,mx=P.reduce((s,p)=>s+p[0],0)/n,my=P.reduce((s,p)=>s+p[1],0)/n,far=Math.max(...P.map(p=>Math.hypot(p[0]-mx,p[1]-my))),core=n>3&&P.find(p=>Math.hypot(p[0]-mx,p[1]-my)<far*.45),R=P.filter(p=>p!==core).sort((a,b)=>Math.atan2(a[1]-my,a[0]-mx)-Math.atan2(b[1]-my,b[0]-mx));
  return`<svg class="arrp${foe?" foe":""}" viewBox="0 0 68 54" aria-hidden="true">${[0,1,2].map(c=>`<path class="col" d="M${14+c*20} 4V50"/>`).join("")}<path class="ln" d="M${R.map(p=>p.join(" ")).join("L")}Z${core?R.map(p=>`M${core.join(" ")}L${p.join(" ")}`).join(""):""}"/>${P.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${i?4.6:6}"${i?"":' class="tip"'}/>`).join("")}</svg>`};
const why=(q,k)=>{const M=q.m.filter(m=>m.hp>0&&!wide(m)),F=FORMS[k];return M.length<F.at.length?`Needs ${F.at.length} people`:"Needs 2 with a bow, gun or magic"};
const free=()=>{const f=game.fight;return f&&!f.busy?f:null};
// what your chance would be in every shape you have the people for
function rate(f){const q=f.h,keep=q.m.map(m=>m.slot),was=q.form,out={};for(const k in FORMS)if(canForm(q,k)){q.form=k;if(drill(q,k))out[k]=odds(f.a,f.d).win;q.m.forEach((m,i)=>m.slot=keep[i])}q.form=was;return out}
function paint(){const f=free();if(!f)return d.close();const q=f.h,me=formOf(q)?.k,it=formOf(f.e),W=rate(f),L=Object.keys(FORMS).sort((a,b)=>(b in W)-(a in W)||(W[b]||0)-(W[a]||0));
  d.innerHTML=`<div class="vhead"><h2 id="arrt">Formations</h2><button id="arrx" data-ic="close!" aria-label="Close" title="Close">${ic("close")}</button></div>
  <p class="note">Stand in a shape and everyone in it gets its bonus, plus one great attack each battle. It breaks when somebody in it falls or is thrown out of place.</p>
  ${it?`<div class="arre">${pic(it.k,true)}<p><b>The enemy: ${FORMS[it.k].n}</b><span>They ${ftell(it.k).replace(/^./,c=>c.toLowerCase())}. ${FORMS[it.k].a}: ${FORMS[it.k].ad}.</span><em>Break it: beat or throw ${it.by.map(m=>esc(m.name)).filter((n,i,a)=>a.indexOf(n)===i).slice(0,3).join(", ")}${it.by.length>3?" or another of them":""}.</em></p></div>`:""}
  <div class="arrs">${L.map(k=>{const F=FORMS[k],ok=k in W;return`<button data-f="${k}" aria-pressed="${me===k}" ${ok?"":'aria-disabled="true"'}>${pic(k)}<span class="arrn"><b>${F.n}</b>${ok?`<i>${me===k?"Now":`Win ${W[k]}%`}</i>`:`<i class="no">${why(q,k)}</i>`}</span><span class="arrd">${ftell(k)}.</span><span class="arra">${ic("fight")}<span><b>${F.a}</b> ${F.ad}.</span></span></button>`}).join("")}</div>`}
d.onclick=e=>{if(e.target===d||e.target.closest("#arrx"))return d.close();const b=e.target.closest("[data-f]");if(!b)return;const f=free(),k=b.dataset.f;if(!f)return d.close();if(b.getAttribute("aria-disabled")){snd("tap",{rate:.7});return}take(k);d.close()};
function take(k){const f=free();if(!f||!canForm(f.h,k))return false;const q=f.h;q.form=k;if(formOf(q)?.k!==k&&!drill(q,k))return false;snd("block",{rate:1.2});Stage.reform();game.judge();game.log(`${FORMS[k].n}: ${ftell(k).replace(/^./,c=>c.toLowerCase())}.`);game.kept();return true}
return{open(){if(!free())return;paint();d.showModal();d.scrollTop=0},pic,take,
  // the strip above the tactics: your shape and theirs
  bar(f){const a=formOf(f.h),b=formOf(f.e);return`<button class="arrb" data-c="array" title="${a?`${FORMS[a.k].n}: ${ftell(a.k)}`:"Choose a formation"}">${a?pic(a.k):pic(Object.keys(FORMS).find(k=>canForm(f.h,k))||"wedge").replace('arrp"','arrp off"')}<span><small>Formation</small><b>${a?FORMS[a.k].n:alive(f.h).length<3?"Needs 3 people":"Choose one"}</b></span></button><button class="arrb foe" data-c="array" title="${b?`Enemy: ${FORMS[b.k].n}`:"The enemy stands in no formation"}"><span><small>Enemy</small><b>${b?FORMS[b.k].n:"No formation"}</b></span>${b?pic(b.k,true):""}</button>`}}})();
