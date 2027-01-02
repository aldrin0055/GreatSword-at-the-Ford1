"use strict";
/* The lower screen: draws the buttons the game sends, sends back taps, and passes on the handheld's own buttons, which go to whichever screen was touched last. */
const gone=()=>!window.FordLink&&document.hidden,C=(()=>{const L=window.FordLink;if(!L)return new BroadcastChannel("ford-second");const c={onmessage:null,postMessage:m=>L.send(JSON.stringify(m))};window.fordGot=s=>c.onmessage?.({data:JSON.parse(s)});return c})(),stage=document.getElementById("stage"),lost=document.getElementById("lost"),full=document.getElementById("full");let v=0,heard=-1e9,kind="";
document.documentElement.style.setProperty("--planks",`url("${new URL("../img/ui/planks.webp",location.href).href}")`);
/* one layout for every density: everything is laid out 520 wide and at least 440 high, then enlarged to fill the screen */
const fit_=()=>{const z=Math.min(innerWidth/520,innerHeight/440);document.body.style.zoom=z;document.documentElement.style.setProperty("--H",innerHeight/z+"px")};fit_();addEventListener("resize",fit_);
const hi=()=>{if(!gone())C.postMessage({t:"hi",v});lost.hidden=performance.now()-heard<3200;full.hidden=/[?&]app/.test(location.search)||!!document.fullscreenElement||matchMedia("(display-mode:fullscreen)").matches};
C.onmessage=({data:m})=>{if(m.t==="yo"){heard=performance.now();lost.hidden=true;return}if(m.t==="view")draw(m)};let page=0,shown_=null;
function draw(m){shown_=m;heard=performance.now();lost.hidden=true;v=m.v;
  const at=m.kind===kind?stage.scrollTop:0,said=document.createElement("div");said.id="say";if(m.kind==="play")said.textContent=m.title;else{const h=document.createElement("h2");h.textContent=m.title;said.append(h);if(m.note&&m.note.length<70){const n=document.createElement("p");n.textContent=m.note;said.append(n)}}kind=m.kind;
  stage.className=m.cls;stage.innerHTML=m.parts.list!==undefined?`<div id="list" data-kind="${m.kind}">${m.parts.list}</div>`:["clock","coach","acts","team","fbar"].map(k=>m.parts[k]||"").join("");stage.prepend(said);stage.scrollTop=at;
  if(m.rest){const p=document.createElement("p");p.id="rest";p.textContent="The rest is on the upper screen.";stage.append(p)}
  // at most eight squad commands at a time; the others are one press away
  const A=stage.querySelector("#acts"),B=A&&!A.querySelector(".board")?[...A.querySelectorAll("button")]:[];if(B.length){const g=document.createElement("div");g.className="seg";const n=Math.ceil(B.length/7),many=B.length>8;if(!many||page>=n)page=0;const now=many?B.slice(page*7,page*7+7):B;g.append(...now);if(many){const x=document.createElement("button");x.className="pickb";x.id="more";x.innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="4"/></svg><span>More</span>';g.append(x)}A.replaceChildren(g)}
  
  for(const c of stage.querySelectorAll("canvas[data-pic]")){const u=m.pics[c.dataset.pic];if(!u){c.remove();continue}const i=new Image;i.onload=()=>c.getContext("2d").drawImage(i,0,0,c.width,c.height);i.src=u}const lg=stage.querySelector("#blog");if(lg){lg.scrollTop=reading?readAt:1e6;lg.onscroll=()=>{reading=lg.scrollHeight-lg.scrollTop-lg.clientHeight>40;readAt=lg.scrollTop}}tell()}
/* the log follows the fight, unless somebody has scrolled up to read */let reading=false,readAt=0;
const tell=()=>{if(shown_?.kind!=="cards")return;const r={};for(const b of stage.querySelectorAll("[data-dk]")){const q=b.getBoundingClientRect();r[b.dataset.dk]=[q.x,q.y,q.width,q.height]}C.postMessage({t:"at",v,r})};
// opened by the app: the first press also hides the address bar
if(/[?&]auto/.test(location.search))addEventListener("click",()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen?.().catch(()=>{})},true);
stage.addEventListener("click",e=>{if(e.target.closest("#more")){page++;draw(shown_);return}const b=e.target.closest("[data-dk]");if(!b)return;e.preventDefault();navigator.vibrate?.(12);C.postMessage({t:"tap",v,i:+b.dataset.dk})});
full.onclick=()=>document.documentElement.requestFullscreen?.().catch(()=>{});
document.addEventListener("visibilitychange",()=>gone()?C.postMessage({t:"bye"}):hi());addEventListener("pagehide",()=>C.postMessage({t:"bye"}));setInterval(hi,900);hi();
let was="",beat=0;setInterval(()=>{let p=null;try{p=[...navigator.getGamepads()].find(p=>p&&p.connected)}catch{}if(!p||gone())return;const o={connected:true,mapping:p.mapping,axes:p.axes.map(a=>Math.abs(a)<.2?0:Math.round(a*20)/20),buttons:p.buttons.map(b=>({pressed:b.pressed,value:b.pressed?1:Math.round(b.value*10)/10}))},s=JSON.stringify(o),n=performance.now();if(s!==was||n-beat>200){was=s;beat=n;C.postMessage({t:"pad",p:o})}},window.FordLink?33:16);
// keeps the screen from falling asleep while playing with the buttons above
let lock=null;const awake=async()=>{try{if(!gone()&&(!lock||lock.released))lock=await navigator.wakeLock?.request("screen")}catch{}};addEventListener("pointerdown",awake);document.addEventListener("visibilitychange",awake);awake();
if("serviceWorker"in navigator)navigator.serviceWorker.register("../sw.js").catch(()=>{});
