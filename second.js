"use strict";
/* A second screen (made for the AYN Thor). A small page, deck/, opened on the lower screen of the same device shows the game's buttons.
   This side sends it what can be pressed right now and carries out its taps. With no such page open, nothing here changes the game. */
window.Second_=(()=>{if(!window.FordLink&&typeof BroadcastChannel==="undefined")return null;const gone=()=>!window.FordLink&&document.hidden;
const el=i=>document.getElementById(i),C=(()=>{const L=window.FordLink;if(!L)return new BroadcastChannel("ford-second");const c={onmessage:null,postMessage:m=>L.send(JSON.stringify(m))};window.fordGot=s=>c.onmessage?.({data:JSON.parse(s)});return c})(),SEL="button,summary";let heard=-1e9,on=false,sent="",ver=0,late=0;const kept=new Map;
const shown=e=>{if(e.closest("[hidden]"))return false;const r=e.getBoundingClientRect();return r.width>2&&r.height>2&&getComputedStyle(e).visibility!=="hidden"};
let stack=[];const top_=()=>{const L=[...document.querySelectorAll("dialog[open]")];stack=stack.filter(d=>L.includes(d));for(const d of L)if(!stack.includes(d))stack.push(d);return stack.at(-1)||null};
// in the tower the buttons are pressed in the order they have on the lower screen; the team above counts as higher up
let spots=null;function rect(e){if(!on||!spots||!e.closest("#spire")||!/deck(cards|lobby)/.test(document.body.className))return null;const i=(kept.get(spots.v)||[]).indexOf(e),r=i<0?null:spots.r[i];if(r)return new DOMRect(...r);const t=e.getBoundingClientRect();return t.width>2&&!e.closest("#spopts,#spmore>.go,.sphearth,.vhead")?new DOMRect(t.x*.56,t.y-1000,t.width*.56,t.height):null}
// a copy of one piece of the page, with its buttons numbered and its small pictures as files
function copy(e,out){const c=e.cloneNode(true),a=[e,...e.querySelectorAll("*")],b=[c,...c.querySelectorAll("*")];a.forEach((x,i)=>{const y=b[i];if(x.matches(SEL)){y.dataset.dk=out.live.length;out.live.push(x)}if(x.tagName==="CANVAS"){y.dataset.pic=out.cv.length;out.cv.push(x)}y.removeAttribute("autofocus")});return c.outerHTML}
// the page is only restyled when the kind of screen really changes
let mode_="";const dress_=m=>{if(m===mode_)return;if(mode_)document.body.classList.remove(mode_);if(m)document.body.classList.add(m);mode_=m};
function look(){const d=top_();dress_(d?.id==="spire"?/^(lobby|over)$/.test(d.dataset.step)?"decklobby":"deckcards":"");const out={live:[],cv:[],parts:{},title:"",kind:"play",cls:el("stage").className};
  if(d||!el("over").hidden){const r=d||el("over");out.kind=d?d.id:"over";out.title=[...(r.querySelector("h1:not(.sr),h2")||r).childNodes].slice(0,3).map(n=>n.textContent.trim()).filter(Boolean).join(" ").slice(0,60);
    // the tower sends every choice down here and keeps the hall, the news and your people above
    if(r.id==="spire"){const st=r.dataset.step,cards=[...el("spopts").querySelectorAll("button")],h=el("spsay").querySelector("h3"),put=L=>L.map(b=>copy(b,out)).join("");
      out.kind="cards";out.cls+=" st-"+st+(cards.length>3?" many":"");out.title=h?.textContent||out.title;
      out.parts.list=(st==="over"?`<div class="twr end">${put([...el("spmore").querySelectorAll("[data-go]")])}</div>`:st==="lobby"?`<div class="twr">${put(cards)}</div><div class="hearth">${put([...r.querySelectorAll(".sphearth button")])}</div>`:`<div class="cards">${put(cards)}</div>`)+
        `<div class="foot">${put([...[...el("spmore").querySelectorAll("button")].filter(b=>!b.closest(".charms,.sphearth")&&st!=="over"),...["spmapb","spgear","spout"].map(el).filter(b=>b&&!b.hidden)])}</div>`;
      return out}
    // the altar: both paths side by side, with the oath under them
    if(r.id==="altar"){const S_=[...r.querySelectorAll("[data-side]")];if(S_.length){out.parts.list=`<div class="paths">${S_.map(b=>copy(b,out)).join("")}</div><div class="foot">${["algo","alx"].map(i=>copy(el(i),out)).join("")}</div>`;return out}}
    // formations: those that can be chosen now come down; the full list with what is missing stays above
    if(r.id==="arrays"){const F_=[...r.querySelectorAll(".arrs [data-f]:not([aria-disabled])")].slice(0,10),x=r.querySelector("#arrx");if(F_.length){out.parts.list=`<div class="arrl">${F_.map(b=>copy(b,out)).join("")}</div><div class="foot">${x?copy(x,out).replace(/<\/button>$/,"<span>Done</span></button>"):""}</div>`;return out}}
    const all=[...r.querySelectorAll("button")].filter(b=>shown(b)&&!b.closest(".slot")),text=b=>b.textContent.trim(),brief=all.filter(b=>text(b).length<=18&&!b.querySelector("canvas"));
    // a page with a lot on it stays on the upper screen; only its main buttons come down here
    const few=all.length<=9&&brief.length===all.length,way=b=>b.matches(".go")||/^(close|back|skip|leave|done)\b/i.test(text(b)||b.getAttribute("aria-label")||b.title)||/close/.test(b.id+(b.dataset.ic||"")),
      L=few?all:[...new Set([...brief.filter(way).slice(0,3),...brief.filter(b=>b.closest('.bfoot,[role="tablist"]'))])].slice(0,6).sort((a,b)=>all.indexOf(a)-all.indexOf(b));
    out.rest=!few;out.parts.list=L.map(b=>copy(b,out)).join("")}
  else{for(const k of/busy/.test(out.cls)?["fbar"]:["clock","acts","team","fbar"]){const e=el(k);if(e&&!e.hidden&&getComputedStyle(e).display!=="none"&&e.innerHTML.trim())out.parts[k]=copy(e,out)}
    const g=el("coach");if(g&&!g.hidden)out.parts.coach=copy(g,out);out.title=/busy/.test(out.cls)?"":el("log")?.textContent||""}
  return out}
// nothing on the page changed: nothing to look at. Once a second it looks anyway
let stale=true,seen_t=0;new MutationObserver(()=>{stale=true}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["class","hidden","open","disabled","aria-pressed","aria-checked","aria-disabled","style","data-step"]});
function send(force){const n_=performance.now();if(!force&&!stale&&!(late&&n_>late)&&n_-seen_t<1000)return;seen_t=n_;const o=look();stale=false;const s=JSON.stringify([o.parts,o.title,o.kind,o.cls]);if(s!==sent||force){sent=s;kept.set(++ver,o.live);kept.delete(ver-4);late=performance.now()+700;return post(o)}if(late&&performance.now()>late){late=0;post(o,true)}}
let drawn_="";function post(o,again){const pics=o.cv.map(c=>{try{return c.width*c.height>9e4?"":c.toDataURL("image/webp",.85)}catch{return""}}),all_=pics.join();if(again&&all_===drawn_)return;drawn_=all_;C.postMessage({t:"view",v:ver,parts:o.parts,title:o.title,kind:o.kind,cls:o.cls,rest:!!o.rest,note:o.note||"",pics})}
function set(v){if(on===v)return;on=v;document.body.classList.toggle("decked",v);if(!v)dress_("");clearInterval(tick);if(v){sent="";stale=true;tick=setInterval(()=>{if(performance.now()-heard>3500)return set(false);if(!gone()&&!(typeof fight!=="undefined"&&fight?.busy&&performance.now()-seen_t<450))send()},120)}}
let tick=0;
C.onmessage=({data:m})=>{if(gone()&&m.t!=="bye")return;
  if(m.t==="hi"){heard=performance.now();if(!on){set(true);send(true)}else if(m.v!==ver)send(true);C.postMessage({t:"yo"})}
  else if(m.t==="bye")set(false);
  else if(m.t==="at")spots=m;
  else if(m.t==="tap"){heard=performance.now();const b=kept.get(m.v)?.[m.i];if(b?.isConnected&&!b.disabled&&(!b.closest("dialog")||b.closest("dialog").open)){Pulse.wake();b.click()}setTimeout(()=>on&&send(true),30)}
  else if(m.t==="pad"){heard=performance.now();window.Pad_?.far(m.p)}};
// how to set it up, in the menu; only where the lower page can be opened
const M=el("menu");if(M&&!window.claude&&!window.FordLink&&/^http/.test(location.protocol)){const D=document.createElement("details");D.id="sechelp";const u=new URL("deck/",location.href).href;
  D.innerHTML=`<summary>Second screen (AYN Thor)</summary><p>Puts the buttons on the lower screen and leaves the upper one for the game.</p><ol><li>On the lower screen, open Chrome and go to <b class="addr">${u.replace(/^https?:\/\//,"")}</b></li><li>Open this game on the upper screen. The buttons move down by themselves.</li><li>Press <b>Full screen</b> on the lower page.</li></ol><button id="seccopy">Copy the address</button>`;
  D.querySelector("#seccopy").onclick=async e=>{try{await navigator.clipboard.writeText(u);e.target.textContent="Copied"}catch{e.target.textContent="Could not copy"}};
  const v=el("padhelp");v?v.after(D):M.append(D)}
return{get on(){return on},look,rect}})();
