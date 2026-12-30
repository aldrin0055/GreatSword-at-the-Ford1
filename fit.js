"use strict";
/* No word may leave its button. Every button is measured when it appears, when its words change and when the screen turns; one whose words are too wide has them set smaller until they fit. */
(()=>{const LOW=9,seen=new WeakMap(),SEL="button,[role=tab]";let todo=new Set,raf=0;
const words=b=>{const w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT),L=new Set;let n;while(n=w.nextNode())if(n.data.trim()&&!n.parentElement.closest(".sr"))L.add(n.parentElement);return[...L]};
// how much smaller this piece of text must be: 1 when it already fits
const need=(b,e,B,pad)=>{const r=document.createRange();r.selectNodeContents(e);let L=1e9,R=-1e9;for(const q of r.getClientRects())if(q.width){L=Math.min(L,q.left);R=Math.max(R,q.right)}if(R<L)return 1;const w=R-L;let k=1;
  if(e!==b&&e.clientWidth&&e.scrollWidth>e.clientWidth+.5)k=e.clientWidth/e.scrollWidth;const out=Math.max(B.left+pad-L,R-(B.right-pad));if(out>.5)k=Math.min(k,Math.max(.4,1-(L<B.left+pad&&R>B.right-pad?(w-(B.width-2*pad)):out)/w));return k};
function fit(L){L=L.filter(b=>b.isConnected&&b.offsetWidth>1);const J=[];
  for(const b of L){const key=b.textContent+"|"+b.offsetWidth+"|"+innerWidth+"|"+innerHeight;if(seen.get(b)===key)continue;for(const e of words(b))if(e.dataset.fit){e.style.fontSize="";delete e.dataset.fit}J.push(b)}
  for(let n=0;n<3;n++){const W=[];for(const b of J){const B=b.getBoundingClientRect(),pad=Math.min(5,B.width*.05);for(const e of words(b)){const k=need(b,e,B,pad);if(k<.995)W.push([e,Math.max(LOW,parseFloat(getComputedStyle(e).fontSize)*k*.99)])}}if(!W.length)break;for(const[e,z]of W){e.style.fontSize=z.toFixed(2)+"px";e.dataset.fit=1}}
  for(const b of J)seen.set(b,b.textContent+"|"+b.offsetWidth+"|"+innerWidth+"|"+innerHeight)}
const run=()=>{raf=0;const L=[...todo];todo=new Set;fit(L)},ask=()=>{raf||=requestAnimationFrame(run)};
const add=n=>{if(n.nodeType!==1)n=n.parentElement;if(!n)return;const b=n.closest(SEL);if(b)todo.add(b);else for(const q of n.querySelectorAll(SEL))todo.add(q)};
const all=()=>{for(const b of document.querySelectorAll(SEL)){seen.delete(b);todo.add(b)}ask()};
new MutationObserver(M=>{for(const m of M)add(m.target);if(todo.size)ask()}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["open","hidden","data-step"]});
addEventListener("resize",all);document.fonts?.ready.then(all);document.fonts?.addEventListener?.("loadingdone",all);all();window.Fit_=all})();

/* A phone that has just been turned may still give its old size, or leave the page pushed a little to one side, and then a finger lands beside the button.
   So the page is put straight and measured again until it has settled. */
(()=>{let w=0,h=0;const straight=()=>{if(scrollX||scrollY)scrollTo(0,0);const e=document.scrollingElement;for(const q of[e,document.body,document.getElementById("stage"),document.getElementById("home")])if(q&&(q.scrollTop||q.scrollLeft))q.scrollTop=q.scrollLeft=0;if(innerWidth!==w||innerHeight!==h){w=innerWidth;h=innerHeight;dispatchEvent(new Event("resize"))}},soon=()=>{for(const t of[60,250,600,1200])setTimeout(straight,t)};
w=innerWidth;h=innerHeight;addEventListener("orientationchange",soon);screen.orientation?.addEventListener?.("change",soon);addEventListener("pageshow",soon);document.addEventListener("visibilitychange",()=>document.hidden||soon());addEventListener("focusout",soon)})();
