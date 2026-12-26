"use strict";
/* Buttons and sticks: built-in handheld controls and any Bluetooth or USB controller the browser knows.
   Three layouts, picked by what is on screen: a menu (move between buttons), the map (move the pointer), a battle (move over the tiles). */
window.Pad_=(()=>{
const KEY="ford-pad";let swap=false,on=false,timer=0,was=[],hold={},mode="",hud=false,cell=null,last=null,mark=null,scan=0,said=false;
try{swap=localStorage.getItem(KEY)==="swap"}catch{}
const $q=(s,r=document)=>r.querySelector(s),el=i=>document.getElementById(i),shown=e=>{if(e.disabled||e.closest("[hidden],[inert]"))return false;if(window.Second_?.rect(e))return true;const r=e.getBoundingClientRect();return r.width>2&&r.height>2&&getComputedStyle(e).visibility!=="hidden"};
const PICK='button,select,input,textarea,summary,a[href],[tabindex="0"]:not(canvas)';
let far=null,farT=-1e9;const pads=()=>{let L=[];try{L=[...navigator.getGamepads()].filter(p=>p&&p.connected)}catch{}if(far&&performance.now()-farT<600)L.push(far);return L};
// the dialog on top of the others: the last one opened
let stack=[];const dialog=()=>{const L=[...document.querySelectorAll("dialog[open]")];stack=stack.filter(d=>L.includes(d));for(const d of L)if(!stack.includes(d))stack.push(d);return stack.at(-1)||null};
const G=()=>window.game,fighting=()=>G()?.fight;
const where=()=>{const d=dialog();if(d)return d.id==="story"||d.id==="cine"?"scene":"menu";if(!el("over").hidden)return"menu";const f=fighting();if(f?.busy)return"watch";return hud?"menu":f&&Stage.prep?"tiles":"map"};
const root=()=>dialog()||(!el("over").hidden?el("over"):el("stage"));
const key=(k,t=document.body)=>t.dispatchEvent(new KeyboardEvent("keydown",{key:k,bubbles:true,cancelable:true}));

/* menus */
const list=()=>[...root().querySelectorAll(PICK)].filter(shown);
const box=e=>{const r=window.Second_?.rect(e)||e.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2,l:r.x,r:r.right,t:r.y,b:r.bottom}};
const came=new WeakMap;function put(e){if(mark&&mark!==e)mark.classList.remove("padon");mark=e;if(!e)return;e.classList.add("padon");e.focus({preventScroll:true});e.scrollIntoView({block:"nearest",inline:"nearest"});last={b:box(e),d:root(),s:root().dataset?.step};came.set(last.d,e)}
// where the highlight is; a page that redrew itself gets it back on the nearest button
function here(){const L=list();if(root().id==="spire"&&last&&root().dataset.step!==last.s){const f=L.find(e=>e.matches(".spcard"));if(f){put(f);return f}}if(mark&&L.includes(mark))return mark;const a=document.activeElement,fresh=last?.d!==root(),old=fresh&&(root().id==="chars"?$q('#cwho [aria-pressed="true"],#cwho [aria-selected="true"]'):came.get(root()));if(old&&L.includes(old)){put(old);return old}if(fresh&&!L.some(e=>e.matches(".go"))&&a&&L.includes(a)){put(a);return a}
  if(last?.d===root()&&L.length){const b=last.b,n=L.map(e=>{const c=box(e);return[Math.hypot(c.x-b.x,c.y-b.y),e]}).sort((p,q)=>p[0]-q[0])[0][1];put(n);return n}
  const n=L.findLast(e=>e.matches(".go"))||L.find(e=>e.matches(".spcard"))||L.find(e=>e.matches('[aria-pressed="true"]'))||L[0];if(n)put(n);return n}
function step(dx,dy){const c=here();if(!c)return;
  if(dx&&c.matches('input[type="range"]')){c.value=+c.value+dx*(+c.step||1);for(const t of["input","change"])c.dispatchEvent(new Event(t,{bubbles:true}));return}
  if(dx&&c.matches("select")){const i=c.selectedIndex+dx;if(i>=0&&i<c.options.length){c.selectedIndex=i;for(const t of["input","change"])c.dispatchEvent(new Event(t,{bubbles:true}))}return}
  const a=box(c);let best=null,bd=1e9;for(const e of list()){if(e===c||c.contains(e))continue;const b=box(e);
    const along=dx?dx>0?b.l-a.r:a.l-b.r:dy>0?b.t-a.b:a.t-b.b,mid=dx?(b.x-a.x)*dx:(b.y-a.y)*dy;if(mid<3||along<-Math.min(14,dx?(a.r-a.l)*.6:(a.b-a.t)*.6))continue;
    const off=dx?Math.max(0,b.t-a.b,a.t-b.b):Math.max(0,b.l-a.r,a.l-b.r),side=dx?Math.abs(b.y-a.y):Math.abs(b.x-a.x),d=Math.max(0,along)+off*3+side*.35;if(d<bd){bd=d;best=e}}
  if(best)put(best);else scroll(dx,dy,90)}
function scroll(dx,dy,n){const r=root();let e=mark&&r.contains(mark)?mark:r;const can=e=>dy?e.scrollHeight>e.clientHeight+2&&/auto|scroll/.test(getComputedStyle(e).overflowY):e.scrollWidth>e.clientWidth+2&&/auto|scroll/.test(getComputedStyle(e).overflowX);
  while(e&&e!==r&&!can(e))e=e.parentElement;if(!e||!can(e))e=[r,...r.querySelectorAll("div,section")].find(can);e?.scrollBy(dx*n,dy*n)}
function press(){const e=here();if(!e)return;if(e.matches("input:not([type=range]),textarea")){e.focus();return}e.click()}
function back(){const d=dialog();if(!d){if(hud){hud=false;put(null)}return}
  if(d.id==="build"){put(el("bgo"));return}// closing this one starts the battle: that takes a press on Start
  if(d.dispatchEvent(new Event("cancel",{cancelable:true})))d.close()}
// L1 and R1: through the tabs, or through a row of people
function flip_(n){const d=dialog();if(d?.id==="chars"){const B=[...el("cwho").querySelectorAll("button")].filter(shown),i=B.findIndex(b=>b.getAttribute("aria-pressed")==="true"||b.getAttribute("aria-selected")==="true");B[(i+n+B.length)%B.length]?.click();last=null;mark?.classList.remove("padon");mark=null;here();return}
  const t=d&&$q('[role="tablist"]',d);if(t){const B=[...t.children].filter(shown),i=B.findIndex(b=>b.getAttribute("aria-selected")==="true"||b.getAttribute("aria-pressed")==="true");B[(i+n+B.length)%B.length]?.click();return}scroll(0,n,260)}

/* map */
const free=()=>{document.activeElement?.blur?.()},tap=i=>{const b=el(i);if(b&&!b.disabled&&shown(b))b.click()};
let nth=-1;function squad(n){const A=[...el("team").querySelectorAll("button")];if(!A.length)return;const i=A.findIndex(b=>b.getAttribute("aria-pressed")==="true");nth=i<0?nth:i;for(let k=0;k<A.length;k++){nth=(nth+n+A.length)%A.length;if(!A[nth].disabled){A[nth].click();break}}free();if(sel)hov=at(sel)}

/* tiles before a battle */
function tiles(dx,dy){const n=ROWS*3,P=[];for(let s=0;s<n;s++)P.push(Stage.at(false,s));if(cell===null||cell>=n){const m=fighting()?.h?.m.find(m=>m.hp>0);cell=m?m.slot:0}else if(dx||dy){const[x,y]=P[cell];let b=null,bd=1e9;P.forEach(([X,Y],s)=>{const u=X-x,v=Y-y,al=dx?u*dx:v*dy,si=Math.abs(dx?v:u);if(s===cell||al<4||si>al*1.6+3)return;const d=al+si*2;if(d<bd){bd=d;b=s}});if(b!==null)cell=b}
  Stage.point(...P[cell],"move")}
const commands=()=>{hud=true;mark?.classList.remove("padon");mark=null;last=null;const g=$q("#acts .go")||$q("#acts button:not(:disabled)")||el("play");if(g&&shown(g))put(g);else here()};

/* what each button does, by place. Numbers follow the standard layout: 0 bottom, 1 right, 2 left, 3 top, 4 5 shoulders, 6 7 triggers, 8 9 middle, 12-15 cross */
const coach=()=>{const g=el("coach");return g&&!g.hidden?$q('[data-g="ok"]',g):null};
function hit(b){const w=where();if(!said)hello();
  if((b===0||b===1)&&w!=="menu"&&w!=="scene"&&coach())return coach().click();
  if(w==="scene"){if(b===9)return back();if(b===0||b===2||b===3||b===5||b===15)key("ArrowRight",dialog());return}
  if(w==="menu"){if(b===0)return press();if(b===1)return back();if(b===4||b===5)return flip_(b===4?-1:1);if(b===3&&hud)return back();if(b===9){const d=dialog();if(!d||d.id==="menu"){hud=false;return d?d.close():tap("menub")}const g=[...d.querySelectorAll("button.go")].find(shown);if(g)put(g)}return}
  if(w==="watch"){if(b===0||b===2)tap("fast");if(b===9||b===3)tap("skip");return}
  if(w==="tiles"){if(b===0){if(cell===null)tiles(0,0);const p=Stage.at(false,cell);Stage.point(...p,"down");Stage.point(...p,"up");return}if(b===1){if(Stage.held!==null)Stage.hold(null);return}if(b===2)return $q('#acts [data-c="best"]')?.click();if(b===3)return commands();if(b===9)return $q('#acts [data-c="fight"]')?.click();return}
  free();if(b===0)key("Enter");else if(b===1)key("Escape");else if(b===2)key("u");else if(b===3)commands();else if(b===4||b===5)squad(b===4?-1:1);else if(b===6)tap("pace");else if(b===7)tap("tipb");else if(b===8)tap("play");else if(b===9)tap("menub");else if(b===11)tap("auto")}
function move(dx,dy){const w=where();if(w==="menu")step(dx,dy);else if(w==="scene"){if(dx>0)key("ArrowRight",dialog())}else if(w==="tiles")tiles(dx,dy);else if(w==="map"){free();key(dx>0?"ArrowRight":dx<0?"ArrowLeft":dy>0?"ArrowDown":"ArrowUp")}}

function hello(){said=true;document.body.classList.add("pad");if(G()?.log&&!dialog())G().log("Controller ready. The full list of buttons is in Menu, Controller.")}
const DIR={12:[0,-1],13:[0,1],14:[-1,0],15:[1,0]};
function poll(){const P=pads();if(!P.length){if(on){on=false;pace();was=[];hold={}}return}if(!on){on=true;pace()}
  if(document.hidden)return;const now=performance.now(),D=[];let sx=0,sy=0,rx=0,ry=0;
  for(const p of P){p.buttons.forEach((b,i)=>{if(b.pressed||b.value>.5)D[i]=true});const a=p.axes,f=v=>Math.abs(v||0)>.3?v:0;sx=sx||f(a[0]);sy=sy||f(a[1]);if(p.mapping==="standard"){rx=rx||f(a[2]);ry=ry||f(a[3])}else{rx=rx||f(a[2]);ry=ry||f(a[5]??a[3]);const h=a.length>7?[a[6],a[7]]:[];if(h[0]<-.5)D[14]=true;if(h[0]>.5)D[15]=true;if(h[1]<-.5)D[12]=true;if(h[1]>.5)D[13]=true}}
  if(swap){const t=D[0];D[0]=D[1];D[1]=t}
  // the left stick works like the cross
  if(Math.hypot(sx,sy)>.55){if(Math.abs(sx)>Math.abs(sy))D[sx>0?15:14]=true;else D[sy>0?13:12]=true}
  let any=rx||ry;for(let i=0;i<17;i++){if(D[i]&&!was[i]){any=true;Pulse.wake();document.body.classList.add("pad");const m=where();mode=m;
      if(DIR[i]){hold[i]=now+330;move(...DIR[i])}else hit(i)}
    else if(D[i]&&DIR[i]&&now>hold[i]){hold[i]=now+(where()==="map"?105:125);any=true;Pulse.wake();move(...DIR[i])}}
  was=D;if(any)Pulse.wake();
  if(rx||ry){const w=where();if(w==="map"){cam.tx+=rx*9;cam.ty+=ry*9;clampCam()}else if(w==="menu"&&(rx||ry))scroll(Math.abs(rx)>Math.abs(ry)?Math.sign(rx):0,Math.abs(ry)>=Math.abs(rx)?Math.sign(ry):0,11*Math.max(Math.abs(rx),Math.abs(ry)))}
  // a new page opened: put the highlight on it
  if(document.body.classList.contains("pad")){const d=dialog();if(d!==scan){scan=d;if(d){hud=false;requestAnimationFrame(()=>{if(dialog()===d&&where()==="menu")here()})}else if(!hud)put(null)}if(hud&&(d||fighting()?.busy))hud=false;if(cell===null){if(where()==="tiles")tiles(0,0)}else if(!fighting()||fighting().busy)cell=null}}
// listening costs next to nothing, and only runs fast while a controller is there
function pace(){clearInterval(timer);timer=setInterval(poll,on?16:700)}
addEventListener("gamepadconnected",()=>poll());pace();
// a finger takes over again: the highlight goes away
addEventListener("pointerdown",e=>{if(e.isTrusted){document.body.classList.remove("pad");mark?.classList.remove("padon");mark=null;hud=false}},true);

/* the list of buttons, in the menu */
const m=el("menu");if(m){const row=(k,t)=>`<tr><th scope="row">${k.split(" ").map(b=>`<kbd>${b.replace("Right-","Right ")}</kbd>`).join("")}</th><td>${t}</td></tr>`,D=document.createElement("details");D.id="padhelp";
  const draw=()=>{D.innerHTML=`<summary>Controller</summary><p>Built-in and Bluetooth controllers work by themselves. Press any button to start.</p><button id="padswap" aria-pressed="${swap}">Swap A and B</button>
<div class="pads"><table><caption>Map</caption>${row("D-pad","Move the pointer. The left stick does the same")}${row("A","Choose, move or attack")}${row("B","Let go")}${row("X","Undo a move")}${row("Y","Squad commands")}${row("L1 R1","Next squad")}${row("L2","Enemy reach")}${row("R2","Suggest a move")}${row("Right-stick","Look around")}${row("Select","End turn")}${row("Start","Menu")}</table>
<table><caption>Before a battle</caption>${row("D-pad","Move over the tiles")}${row("A","Pick up, put down")}${row("B","Let go")}${row("X","Best formation")}${row("Y","Tactics and orders")}${row("Start","Fight")}</table>
<table><caption>During a battle</caption>${row("A","Speed")}${row("Start","Skip")}</table>
<table><caption>Menus and story</caption>${row("A","Press, or next line")}${row("B","Back")}${row("L1 R1","Next page or person")}${row("Start","Skip a story scene")}</table></div>`};
  draw();D.addEventListener("click",e=>{if(!e.target.closest("#padswap"))return;swap=!swap;try{localStorage.setItem(KEY,swap?"swap":"")}catch{}el("padswap").setAttribute("aria-pressed",swap)});const v=$q(".vcred",m);v?v.before(D):m.append(D)}
return{far(p){far=p;farT=performance.now();poll()},get on(){return on},get mode(){return where()},get cell(){return cell},get mark(){return mark}}})();
