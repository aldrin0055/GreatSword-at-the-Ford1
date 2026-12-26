"use strict";
/* The loading screen. Asks which files the newest version has, downloads the ones that changed, and swaps them in only when every one has arrived whole;
   then puts the game on the page and starts it. Without internet, or if anything goes wrong, the saved version starts. */
(()=>{const KEEP="greatsword-2",HOME=new URL("./",location.href.split(/[?#]/)[0]).href,$=i=>document.getElementById(i),wait=n=>new Promise(r=>setTimeout(r,n)),t0=performance.now();
const mb=n=>(n/1e6).toFixed(1),say=(a,b="")=>{$("ltxt").textContent=a;$("lsub").textContent=b},bar=k=>{$("lfill").setAttribute("width",Math.max(0,Math.min(1,k))*270);$("lbar").setAttribute("aria-valuenow",Math.round(k*100))};
// what must be there before the game can start; everything else is fetched when it is first seen
const core=p=>/^[^/]+\.(js|css|html)$/.test(p)||/^img\/(home|ui|map|cast)\//.test(p)||/^img\/scene\/plain/.test(p);
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("").slice(0,16),sum=async b=>hex(await crypto.subtle.digest("SHA-256",b));
const TYPE={js:"text/javascript",css:"text/css",html:"text/html",json:"application/json",webp:"image/webp",png:"image/png",mp3:"audio/mpeg"},pack=(p,b,h)=>new Response(b,{headers:{"content-type":TYPE[p.split(".").pop()]||"application/octet-stream","x-h":h}});
let C=null,list=null,stop=null;
const newest=async ms=>{const a=new AbortController,t=setTimeout(()=>a.abort(),ms);try{const r=await fetch(`files.json?${Date.now()}`,{cache:"no-store",signal:a.signal});if(!r.ok||r.headers.get("x-h"))return null;return await r.json()}catch{return null}finally{clearTimeout(t)}};
async function held(){const m=new Map;await Promise.all((await C.keys()).filter(r=>r.url.startsWith(HOME)).map(async r=>{const a=await C.match(r);m.set(r.url.slice(HOME.length),a?.headers.get("x-h"))}));return m}
// one file, checked against the list, so a half-sent or older one is never kept
async function get(p,h,signal){for(let n=0;n<3;n++){try{const r=await fetch(HOME+p+`?v=${h}${n||""}`,{cache:"no-store",signal});if(r.ok){const b=await r.arrayBuffer();if(await sum(b)===h)return b}}catch(x){if(signal?.aborted)throw x}await wait(400*(n+1))}throw Error(p)}
async function fetchAll(P,F,step,signal,done){let got=0;const Q=[...P],all=P.reduce((s,p)=>s+F[p][1],0);step(0,all);await Promise.all(Array.from({length:5},async()=>{while(Q.length){const p=Q.shift(),b=await get(p,F[p][0],signal);await done(p,b);got+=F[p][1];step(got,all)}}))}
async function begin(){say("Starting the game");bar(1);let t=C&&await(await C.match(HOME+"game.html"))?.text();if(!t)t=await(await fetch("game.html")).text();const D=new DOMParser().parseFromString(t,"text/html"),J=[...D.querySelectorAll("script[src]")].map(s=>s.getAttribute("src"));D.querySelectorAll("script").forEach(s=>s.remove());
  await new Promise(r=>{const l=document.createElement("link");l.rel="stylesheet";l.href="style.css";l.onload=l.onerror=r;document.head.append(l)});
  document.body.append(...[...D.body.childNodes].map(n=>document.adoptNode(n)));
  await Promise.all(J.map(u=>new Promise(r=>{const s=document.createElement("script");s.src=u;s.async=false;s.onload=s.onerror=r;document.body.append(s)})));
  for(let n=0;n<100&&!document.querySelector("dialog[open]");n++)await wait(80);$("loading").classList.add("off");setTimeout(()=>$("loading").remove(),500)}
async function main(){
  say("Checking for updates");bar(0);let ready=null;
  if("serviceWorker"in navigator)ready=navigator.serviceWorker.register("sw.js").then(()=>navigator.serviceWorker.controller||Promise.race([new Promise(r=>navigator.serviceWorker.addEventListener("controllerchange",r,{once:true})),wait(4000)])).catch(()=>0);
  if(!window.caches||!crypto.subtle)return begin();C=await caches.open(KEEP);
  let have=await held();const was=localStorage.getItem("ford-version"),old=was&&have.has("game.html")&&have.has("game.js");
  list=navigator.onLine===false&&old?null:await newest(old?6000:15000);
  if(!list){if(old){say("No internet",`Playing version ${was}`);await wait(700);await ready;return begin()}return lost()}
  const F=list.f;
  // files kept by the first web version are good if they are the same
  if(await caches.has("greatsword-1")){const O=await caches.open("greatsword-1"),K=(await O.keys()).map(r=>r.url.split(/[?#]/)[0].slice(HOME.length)).filter(p=>F[p]&&!have.has(p));for(const p of K)try{const b=await(await O.match(HOME+p,{ignoreSearch:true})).arrayBuffer(),h=await sum(b);if(h===F[p][0]){await C.put(HOME+p,pack(p,b,h));have.set(p,h)}}catch{}await caches.delete("greatsword-1")}
  const need=Object.keys(F).filter(p=>have.get(p)!==F[p][0]&&(core(p)||have.has(p)));
  if(need.length){const n=list.n,first=!old;$("lnews").hidden=first||!n;if(!first&&n){$("lnews").querySelector("h2").textContent=n.t;$("lnews").querySelector("ul").replaceChildren(...n.l.map(x=>{const l=document.createElement("li");l.textContent=x;return l}))}
    stop=new AbortController;const late=!first&&setTimeout(()=>$("lskip").hidden=false,5000);
    try{const T=new Map;await fetchAll(need,F,(a,b)=>{bar(b?a/b:0);say(first?"Getting the game ready":`Downloading update ${list.v}`,`${mb(a)} of ${mb(b)} MB`)},stop.signal,(p,b)=>{T.set(p,b)});
      clearTimeout(late);$("lskip").hidden=true;say(first?"Almost ready":"Installing the update");for(const[p,b]of T)await C.put(HOME+p,pack(p,b,F[p][0]));for(const p of have.keys())if(!F[p]&&/\.(js|css|html|json|webp|mp3)$/.test(p)&&!/^(index\.html|load\.js|files\.json|deck\/)/.test(p))await C.delete(HOME+p);
      localStorage.setItem("ford-version",list.v);if(!first){say(`Updated to version ${list.v}`);await wait(1400)}}
    catch{clearTimeout(late);$("lskip").hidden=true;if(first)return lost();say(stop.signal.aborted?"Update skipped":"The update could not finish",`Playing version ${was}. It will try again next time.`);await wait(1200)}}
  else{localStorage.setItem("ford-version",list.v);say("The game is up to date",`Version ${list.v}`);await wait(Math.max(0,700-(performance.now()-t0)))}
  await ready;return begin()}
function lost(){say("No connection","The first start needs the internet.");$("lagain").hidden=false}
$("lagain").onclick=()=>location.reload();$("lskip").onclick=()=>stop?.abort();
// for the What's new page inside the game
const missing=async()=>{if(!C)return[];list??=await newest(6000);if(!list)return[];const have=await held();return Object.keys(list.f).filter(p=>!have.has(p))};
window.Loader_={get v(){return localStorage.getItem("ford-version")},async check(){const l=await newest(8000);return!l?"offline":l.v!==localStorage.getItem("ford-version")?"new":"same"},
  async left(){return(await missing()).reduce((s,p)=>s+list.f[p][1],0)},async all(step){const P=await missing();if(!P.length)return!!list;try{await fetchAll(P,list.f,step,null,(p,b)=>C.put(HOME+p,pack(p,b,list.f[p][0])));return true}catch{return false}}};
main().catch(()=>begin()).catch(()=>lost())})();
