"use strict";
/* Ready-made pixel animations: fire, blasts, ice, lightning, shadow, wind and stone, played from one pack of picture strips (img/pack/vfx.json).
   Drawn with pixelfx, https://github.com/patch-gg/pixelfx, changed for this game (sprites/vfx/bake.mjs). MIT License.
   Copyright (c) 2026 Patch. Copyright (c) 2026 Hugo Duprez.
   Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal
   in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
   of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright notice and this
   permission notice shall be included in all copies or substantial portions of the Software.
   THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
   FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
   IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
   Until a strip has arrived the older drawing is used. */
const Vfx=window.Vfx=(()=>{const B=Brush,{PAL}=B,{min,max,abs,sin,cos,PI,atan2,hypot,random}=Math,cl=k=>k<0?0:k>1?1:k;
// which strips an element may ask for, and the colour each strip was painted in
const WANT={fire:"boom blast pillar breath comet",paper:"blast",crimson:"boom pillar",violet:"boom pillar comet",lamp:"boom pillar",ice:"nova frost vortex shatter snow",ward:"nova shatter",bolt:"strike",light:"pillar",gilt:"pillar",star:"pillar",leaf:"leaves vine",bark:"rock vine",quake:"slam rock",iron:"slam",rock:"slam rock",soil:"dirt",shade:"dark hands",gale:"twist"},
 OWN={boom:"fire paper",blast:"fire paper",pillar:"fire",breath:"fire",ftwist:"fire",comet:"fire",nova:"ice",frost:"ice",vortex:"ice",shatter:"ice ward",strike:"bolt",dark:"shade",hands:"shade",twist:"gale quake soil",leaves:"leaf petal",cut:"steel force",claw:"fire paper",cleave:"fire paper",rock:"quake rock bark soil",slam:"quake iron rock soil",charge:"bolt",land:"quake rock soil iron",spark:"steel gilt light force paper iron fire",blunt:"steel force iron paper quake soil rock light",parry:"steel",poof:"paper steel force light",splash:"",vine:"leaf bark",snow:"ice ward",dirt:"soil bark quake",reap:"shade"};
let raw=null,ask=null;const store=new Map;
const load=()=>ask??=fetch("img/pack/vfx.json").then(r=>{if(!r.ok)throw r.status;return r.json()}).then(j=>raw=j).catch(()=>{ask=null});
const dye=(c,el)=>{const P=PAL[el],g=c.getContext("2d",{willReadFrequently:true}),I=g.getImageData(0,0,c.width,c.height),d=I.data;for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const l=min(.999,(d[i]*.4+d[i+1]*.48+d[i+2]*.12)/236)*5,a=P[l|0],b=P[min(5,(l|0)+1)],f=l%1;for(let j=0;j<3;j++)d[i+j]=a[j]+(b[j]-a[j])*f}g.putImageData(I,0,0)};
// a strip in the colours of an element. Gives nothing while it is still on its way
const get=(n,el)=>{const own=!el||OWN[n].split(" ").includes(el)||!PAL[el],id=own?n:n+"_"+el;let s=store.get(id);if(s){s.t=performance.now();return s.c?s:null}if(!raw){load();return null}const q=raw[n];store.set(id,s={c:null,w:q[0],h:q[1],C:q[2],n:q[3],x:q[4],y:q[5],f:q[6],t:performance.now()});
 const im=new Image;im.onload=()=>{const c=document.createElement("canvas");c.width=im.width;c.height=im.height;c.getContext("2d",{willReadFrequently:!own}).drawImage(im,0,0);if(!own)dye(c,el);s.c=c};im.onerror=()=>store.delete(id);im.src="data:image/webp;base64,"+q[8];return null};
// i: which picture. x,y: the spot on the ground
const draw=(g,s,i,x,y,sx=1,sy=sx,a=0)=>{const S=g.imageSmoothingEnabled;i=max(0,min(s.n-1,i|0));g.save();g.translate(x,y);if(a)g.rotate(a);g.scale(sx,sy);g.imageSmoothingEnabled=false;g.drawImage(s.c,i%s.C*s.w,(i/s.C|0)*s.h,s.w,s.h,-s.x,-s.y,s.w,s.h);g.imageSmoothingEnabled=S;g.restore()};
const turn=(s,t)=>(t*s.f/1000|0)%s.n,span=(s,x,y,z)=>{const r=max(s.x,s.w-s.x)*abs(z);return[x-r,y-s.y*abs(z),x+r,y+(s.h-s.y)*abs(z)]};
B.extra.push(els=>{const t=performance.now();for(const[k,s]of store)if(t-s.t>6e4){if(s.c)s.c.width=0;store.delete(k)}load().then(()=>{if(!raw)return;let d=0;for(const e of new Set([...els,"fire"]))for(const n of(e==="fire"&&!els.includes(e)?"blast":(WANT[e]||"")+" cut charge spark blunt land").split(" "))if(n)setTimeout(()=>get(n,e),500+90*d++)});return[]});
/* the last blow of a great skill. The smaller ones keep their painted picture */
const LAST={fire:["boom",.74],paper:["blast",1],crimson:["boom",.74],violet:["boom",.74],lamp:["boom",.74],ice:["nova",1],ward:["nova",.86],bolt:["strike",.95],bark:["rock",.8],quake:["slam",.8],iron:["slam",.8],rock:["slam",.8],soil:["dirt",.82],shade:["dark",.78],gale:["twist",.8]};
const hit=B.hit,has=B.hasHit;B.hasHit=e=>!!(LAST[e]&&get(LAST[e][0],e))||has(e);
B.hit=(g,e,x,y,z,k,t,d=1)=>{const L=LAST[e],s=z>.9&&L&&get(L[0],e);if(!s){if(has(e))hit(g,e,x,y,z,k,t,d);return}const A=g.globalAlpha,q=L[1]*z;g.globalAlpha=A*min(1,(1-k)*5);draw(g,s,/leaves|twist/.test(L[0])?turn(s,t):k*s.n,x,y,q*d,q);g.globalAlpha=A};
const ball=B.fireball;B.fireball=(g,x,y,r,th,t,el="fire")=>{const s=get("comet",el);if(!s)return ball(g,x,y,r,th,t,el);const z=r/11;draw(g,s,turn(s,t),x,y,z,z*(cos(th)<0?-1:1),th)};
const HOT=/^(fire|paper|crimson|violet|lamp)$/,dress=Relief.dress;let bolt_=0,land_=0;
Relief.dress=(K,el_)=>{dress(K,el_);const E=()=>PAL[el_()]?el_():"force",old={...K};
 K.pillar=(x,y,W,ms)=>{const e=E(),s=get("pillar",e);if(!s)return old.pillar(x,y,W,ms);const z=max(.5,W/15);K.fx(ms,(k,g,t)=>{g.globalAlpha=min(1,(1-k)*6);draw(g,s,k<.24?k/.24*8:8+(t*s.f/1000|0)%(s.n-8),x,y+2,z*(k>.7?max(.12,1-(k-.7)/.3):1),1.1)},span(s,x,y,max(z,1.15)))};
 K.twister=(x,y,h,ms)=>{const e=E(),n=HOT.test(e)?"ftwist":/^(ice|ward)$/.test(e)?"vortex":/^(leaf|petal|bloom)$/.test(e)?"leaves":"twist",s=get(n,e);if(!s)return old.twister(x,y,h,ms);K.S("gale",{rate:.7});if(n==="ftwist")K.S("flame",{rate:.7,vol:.7});const z=h/s.y*1.06;K.fx(ms,(k,g,t)=>{const u=min(1,k*5);g.globalAlpha=min(1,k*8,(1-k)*5);draw(g,s,turn(s,t),x+sin(t*.005)*4,y+3,z*(.6+.4*u),z*u)},span(s,x,y,z*1.1))};
 K.blizzard=(x,y,ms)=>{const s=get("vortex","ice");old.blizzard?.(x,y,ms);if(s)K.fx(ms+200,(k,g,t)=>{g.globalAlpha=min(1,k*6,(1-k)*5);draw(g,s,turn(s,t),x,y+6,1.5,1.25*min(1,k*5))},span(s,x,y,1.6),0,false,true)};
 K.shatter=(x,y)=>{old.shatter(x,y);const s=/^(ice|ward)$/.test(E())&&get("shatter","ice");if(s)K.fx(680,(k,g)=>{g.globalAlpha=min(1,(1-k)*4);draw(g,s,k*s.n,x,y+24,K.s>0?-.95:.95,.95)},span(s,x,y+24,1))};
 K.breath=(f,t,ms,w=1)=>{const s=get("breath","fire");if(!s)return old.breath(f,t,ms,w);K.S("flame",{rate:.7});K.S("roar",{rate:1.5,vol:.4});jet(K,s,f,t,ms,w)};
 K.bolt=(x0,y0,x1,y1,ms=260,W=2.6)=>{const s=y1-y0>105&&abs(x1-x0)<70&&performance.now()-bolt_>150&&get("strike","bolt");if(!s)return old.bolt(x0,y0,x1,y1,ms,W);bolt_=performance.now();const z=(y1-y0)/(s.y-14),d=random()<.5?-1:1;K.fx(max(520,ms*1.6),(k,g)=>{g.globalAlpha=min(1,(1-k)*4);draw(g,s,k*s.n,x1,y1+3,d*min(1.1,max(.75,z)),z)},span(s,x1,y1,1.1))};
 /* gathering strength: streaks are drawn in to a light that grows behind whoever it is */
 K.gather=ms=>{const e=E(),s=get("charge",e),v=K.v;if(!s||ms<90)return old.gather(ms);const b=v.big||1,z=.92*min(1.5,b),d=random()<.5?-1:1;K.fx(ms,(k,g)=>{g.globalAlpha=min(1,k*6,(1-k)*7);draw(g,s,(.18+.82*k)*s.n,v.x-(67-s.x)*z*d,v.y-(v.lift||0)-27*b-(69-s.y)*z,z*d,z)},[v.x-90*b,v.y-150*b,v.x+90*b,v.y+45],0,false,true)};
 /* the ground gives way: dust and stones jump out of every larger crack, but not out of ten at once */
 K.crack=(x,y,R=30)=>{old.crack(x,y,R);const n=performance.now(),s=R>=28&&n-land_>90&&get("land","quake");if(!s)return;land_=n;const z=min(1.5,R/40),d=random()<.5?-1:1;K.fx(640,(k,g)=>{g.globalAlpha=min(1,(1-k)*4);draw(g,s,k*s.n,x,y+5,z*d,z)},span(s,x,y+5,z))};
 K.smoke=(x,y,e=E(),...a)=>{const s=!a.length&&get("poof",e);if(!s)return old.smoke(x,y,e,...a);const d=random()<.5?-1:1;K.fx(640,(k,g)=>{g.globalAlpha=min(1,(1-k)*3);draw(g,s,3+k*(s.n-3),x,y+4,.98*d,.98)},span(s,x,y+4,1))};
 K.spark=(x,y,r)=>{const e=E(),s=r>=7&&get("spark",e);if(!s)return old.spark(x,y,r);const d=-K.s,z=max(.6,min(1.15,r/13));K.fx(330,(k,g)=>draw(g,s,k*s.n,x-d*(11-s.x)*z,y-(36-s.y)*z,d*z,z),[x-100,y-60,x+100,y+40])};
 K.motes=(x,y,e,n)=>{old.motes(x,y,e,n);const s=n>=10&&/^(ice|ward)$/.test(e)&&get("snow","ice");if(s)K.fx(820,(k,g)=>{g.globalAlpha=min(1,(1-k)*3);draw(g,s,2+k*(s.n-2),x-(42-s.x)*.8,y-(44-s.y)*.8,.8,.8)},[x-60,y-60,x+60,y+60])};
 const M=window.WILD_;if(M&&!M.vfx){M.vfx=1;const o={...M};let last=[0,0,0];
  M.boom=(K,x,y,r)=>{const n=r>=34?"boom":"blast",s=get(n,"fire");if(!s)return o.boom(K,x,y,r);K.S("fire",{rate:.7});const z=n==="boom"?r/50:r/30,d=random()<.5?-1:1;K.fx(n==="boom"?980:760,(k,g)=>{g.globalAlpha=min(1,(1-k)*4);draw(g,s,k*s.n,x,y+(n==="boom"?6:-2),z*d,z)},span(s,x,y,z))};
  M.spew=(K,f,t,ms,c,w=1)=>{const h=[1,3,5].map(i=>parseInt((c[1]||c[0]).slice(i,i+2),16)),s=h[2]>h[0]*1.15&&h[1]>=h[0]&&h[2]>=h[1]&&get("frost","ice");if(!s)return o.spew(K,f,t,ms,c,w);K.S("gale",{rate:1.2,vol:.6});jet(K,s,f,t,ms,w*1.5)};
  M.meteor=(K,t,r,ms=520)=>{const s=get("comet","fire");if(!s)return o.meteor(K,t,r,ms);K.S("fire",{rate:.5});K.shadow(t.x,t.y,ms);const d=K.s,a=atan2(260,-d*150),z=r/8.5;K.fx(ms,(k,g,T)=>{const e=k*k;draw(g,s,turn(s,T),t.x+d*150*(1-e),t.y-8-260*(1-e),z,z,a)},[t.x-r*3-160,t.y-380,t.x+r*3+160,t.y+20])};
  M.jelly=(K,x,y,r,ms,C)=>{const s=get("splash",C&&C[1][1]>"6"?"petal":"");o.jelly(K,x,y,r,ms,C);if(s){const z=r/46;K.fx(ms+240,(k,g)=>{g.globalAlpha=min(1,(1-k)*4);draw(g,s,k*s.n,x,y+6,z,z*1.15)},span(s,x,y,z*1.2),70)}};
  /* a thorned vine: it stands up, draws back and lashes */
  M.root=(K,x,y,z=1,d=1,ms=1000,at=0)=>{const s=get("vine","leaf");if(!s)return o.root(K,x,y,z,d,ms,at);const q=z*.98;K.fx(ms,(k,g)=>{g.globalAlpha=min(1,(1-k)*7);draw(g,s,k*s.n,x,y+3,d*q,q)},span(s,x,y,q*1.1),at,true)};
  // four hands come up together, so the second call for the same person is already answered
  M.hand=(K,x,y,z,ms,w=0,c)=>{const s=!c&&get("hands","shade"),n=performance.now();if(!s)return o.hand(K,x,y,z,ms,w,c);if(n-last[2]<260&&hypot(x-last[0],y-last[1])<34)return;last=[x,y,n];K.fx(max(ms,800),(k,g)=>{g.globalAlpha=min(1,k*8,(1-k)*6);draw(g,s,k*s.n,x,y+3,z*1.05,z*1.05)},span(s,x,y,z*1.1),w,false)}}};
// a stream from a mouth to somebody, as long as the way between them
const jet=(K,s,f,t,ms,w)=>K.fx(ms,(k,g,T)=>{const[x,y]=f(),X=t.x,Y=t.y-14,a=atan2(Y-y,X-x),L=hypot(X-x,Y-y)+26,u=min(1,k*6);g.globalAlpha=min(1,k*9,(1-k)*5);const q=L/(s.w-s.x)*u,h=max(.55,min(1.5,q*.9))*w;draw(g,s,turn(s,T),x,y,q,cos(a)<0?-h:h,a)},()=>[t.x-260,t.y-170,t.x+260,t.y+50]);
/* what a weapon leaves on the one it strikes, by kind of weapon */
const MID={spark:[11,36],blunt:[47,24],reap:[54,34]},BLADE={claw:["claw",1.15,330],axe:["cleave",.72,620],hammer:["cleave",.72,620],scythe:["reap",.8,520],lance:["spark",1.15,330],staff:["blunt",.9,420],tome:["blunt",.9,420],fist:["blunt",1,420]},blade=(w,el,big)=>{if(w==="fan")return null;const L=w==="hammer"&&!big?BLADE.fist:BLADE[w]&&(BLADE[w][0]!=="cleave"||big)?BLADE[w]:["cut",.72,360],s=get(L[0],el);return s&&{ms:L[2]*(big?1.15:1),draw(g,k,x,y,gy,d,z,a){const q=L[1]*z,c=L[0]==="cleave";g.globalAlpha=min(1,(1-k)*5);const m=MID[L[0]];if(L[0]==="blunt")k=.1+k*.9;if(c)draw(g,s,k*s.n,x-d*(s.w*.5-s.x)*q,gy+2,d*q,q);else if(m)draw(g,s,k*s.n,x-d*(m[0]-s.x)*q,y-(m[1]-s.y)*q,d*q,q);else{g.save();g.translate(x,y);g.rotate(a*.55*d);draw(g,s,k*s.n,-d*(s.w*.5-s.x)*q,(s.y-s.h*.5)*q,d*q,q);g.restore()}g.globalAlpha=1}}};
const clang=(g,x,y,k,z)=>{const s=get("parry","steel");if(s)draw(g,s,k*s.n,x-(81-s.x)*z,y-(42-s.y)*z,z,z);return!!s};
return{get,draw,load,blade,clang,get on(){return!!raw},get bytes(){let n=0;for(const s of store.values())if(s.c)n+=s.c.width*s.c.height*4;return n},get names(){return[...store.keys()]}}})();
