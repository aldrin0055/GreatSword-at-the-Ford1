"use strict";
/* How often the game draws. Every loop asks the browser for its next picture through requestAnimationFrame; this file answers those
   requests at the pace the moment needs, so a phone can rest. Fights, walking and a finger on the screen: 60 a second.
   Menus, the map and squads standing ready: 30 a second, 20 after ten quiet seconds, 12 after forty. Cool phone: 30 at most, everywhere.
   With the buttons on a second screen the upper one is never touched, so its menus stay at 60 until it has been quiet for a while. */
const Pulse=(()=>{
const raf=window.requestAnimationFrame.bind(window),KEY="ford-cool";let Q=new Map,ids=0,going=false,last=0,until_=0,touched=performance.now(),rate=60,cool=false,was=null;
try{cool=localStorage.getItem(KEY)==="1"}catch{}
const busy=()=>{try{if(typeof Stage!=="undefined"&&Stage.on)return!!fight?.busy;if(typeof walking!=="undefined"&&walking)return true;return!!window.Cuts_?.on||!!window.Tower_?.moving}catch{return false}};
/* the speed meter: pictures a second, how long the game works on one, and how sharp it is */
let meter=null,N=0,W=0,worst=0,from=0,prev=0,D_=[];const gauge=(now,ms,drew)=>{if(prev)D_.push(now-prev);prev=now;if(drew){N++;W+=ms;worst=Math.max(worst,ms)}if(now-from<1000)return;if(document.querySelector("dialog[open]"))try{meter.hidePopover();meter.showPopover()}catch{}const s=(now-from)/1000,c=document.getElementById("fight"),hz=D_.length?1000/D_.sort((a,b)=>a-b)[D_.length>>1]:0;
  meter.textContent=`${Math.round(N/s)} fps of ${rate>=60?Math.round(hz):rate} · work ${(W/Math.max(1,N)).toFixed(1)} ms, worst ${worst.toFixed(0)} · ${c?.hidden===false?`${c.width}×${c.height}`:`${innerWidth}×${innerHeight}`} · ${window.FordLink?"app":/; wv\)/.test(navigator.userAgent)?"viewer":"browser"}`;N=W=worst=0;from=now;D_=[]};
const show=v=>{if(v&&!meter){meter=document.createElement("output");meter.id="meter";meter.popover="manual";meter.style.cssText="position:fixed;inset:auto auto 2px 50%;margin:0;border:0;translate:-50% 0;z-index:99999;background:#000c;color:#8affc0;font:700 13px/1.4 monospace;padding:2px 9px;border-radius:6px;pointer-events:none;white-space:nowrap";document.body.append(meter);meter.showPopover?.();from=performance.now();prev=0}else if(!v&&meter){meter.remove();meter=null}};
/* a screen of 90 or 120 pictures a second leaves a fight half the time for each one. An even 60 looks better than a rushed 90, and keeps the device cool:
   every second picture is left out, always the same way, so the steps stay equal */
let gaps=[],seen=0,skip=1,turn=0;const fast=now=>{const d=now-seen;seen=now;if(d>2&&d<40){gaps.push(d);if(gaps.length>=40){const m=gaps.sort((a,b)=>a-b)[10];gaps=[];skip=Math.max(1,Math.floor(16.7/m+.15))}}return skip>1&&++turn%skip!==0};
const tick=now=>{going=false;if(fast(now)){if(meter){if(prev)D_.push(now-prev);prev=now}return go()}const t0=meter?performance.now():0;let drew=false;let on_=false;try{on_=Stage.on&&!!Stage.prep}catch{}if(on_!==was){was=on_;if(on_)until_=now+1600}
  const act=busy();if(act)touched=now;rate=act||now<until_?60:window.FordLink||window.Second_?.on?now-touched>40000?20:now-touched>15000?30:60:now-touched>40000?12:now-touched>10000?20:30;if(cool)rate=Math.min(rate,30);
  if(rate>=60||now-last>=1000/rate-5){drew=true;last=now;const L=Q;Q=new Map;for(const f of L.values())try{f(now)}catch(e){setTimeout(()=>{throw e})}}
  if(meter)gauge(now,performance.now()-t0,drew);if(Q.size)go()};
const go=()=>{if(!going){going=true;raf(tick)}};
window.requestAnimationFrame=f=>{Q.set(++ids,f);go();return ids};window.cancelAnimationFrame=id=>{Q.delete(id)};
const wake=()=>{const n=touched=performance.now();until_=Math.max(until_,n+600)};for(const k of["pointerdown","pointermove","wheel","keydown"])addEventListener(k,wake,{passive:true,capture:true});
return{wake,meter:show,get metered(){return!!meter},get rate(){return rate},/* how much of the wait between two pictures was on purpose */get extra(){return rate>=60?0:1000/rate-1000/60},get cool(){return cool},set cool(v){cool=!!v;try{localStorage.setItem(KEY,cool?"1":"0")}catch{}}}})();
