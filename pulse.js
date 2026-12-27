"use strict";
/* How often the game draws. Every loop asks the browser for its next picture through requestAnimationFrame; this file answers those
   requests at the pace the moment needs, so a phone can rest. Fights, walking and a finger on the screen: every frame.
   Menus, the map and squads standing ready: 30 a second, 20 after ten quiet seconds, 12 after forty. Cool phone: 30 at most, everywhere.
   With the buttons on a second screen the upper one is never touched, so its menus stay at 60 until it has been quiet for a while. */
const Pulse=(()=>{
const raf=window.requestAnimationFrame.bind(window),KEY="ford-cool";let Q=new Map,ids=0,going=false,last=0,until_=0,touched=performance.now(),rate=60,cool=false,was=null;
try{cool=localStorage.getItem(KEY)==="1"}catch{}
const busy=()=>{try{if(typeof Stage!=="undefined"&&Stage.on)return!!fight?.busy;if(typeof walking!=="undefined"&&walking)return true;return!!window.Cuts_?.on||!!window.Tower_?.moving}catch{return false}};
const tick=now=>{going=false;let on_=false;try{on_=Stage.on&&!!Stage.prep}catch{}if(on_!==was){was=on_;if(on_)until_=now+1600}
  const act=busy();if(act)touched=now;rate=act||now<until_?60:window.FordLink||window.Second_?.on?now-touched>40000?20:now-touched>15000?30:60:now-touched>40000?12:now-touched>10000?20:30;if(cool)rate=Math.min(rate,30);
  if(rate>=60||now-last>=1000/rate-5){last=now;const L=Q;Q=new Map;for(const f of L.values())try{f(now)}catch(e){setTimeout(()=>{throw e})}}
  if(Q.size)go()};
const go=()=>{if(!going){going=true;raf(tick)}};
window.requestAnimationFrame=f=>{Q.set(++ids,f);go();return ids};window.cancelAnimationFrame=id=>{Q.delete(id)};
const wake=()=>{const n=touched=performance.now();until_=Math.max(until_,n+600)};for(const k of["pointerdown","pointermove","wheel","keydown"])addEventListener(k,wake,{passive:true,capture:true});
return{wake,get rate(){return rate},/* how much of the wait between two pictures was on purpose */get extra(){return rate>=60?0:1000/rate-1000/60},get cool(){return cool},set cool(v){cool=!!v;try{localStorage.setItem(KEY,cool?"1":"0")}catch{}}}})();
