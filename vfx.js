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
const WANT={azure:"flame boom blast pillar comet",hell:"flame boom blast pillar",fire:"flame boom blast pillar breath comet",paper:"blast",crimson:"flame blast boom pillar",violet:"flame blast boom pillar comet",lamp:"flame blast boom pillar",ice:"nova frost vortex shatter snow",ward:"nova shatter",bolt:"strike",light:"pillar",gilt:"pillar",star:"pillar",leaf:"leaves vine",bark:"rock vine",quake:"slam rock",iron:"slam",rock:"slam rock",soil:"dirt",shade:"dark hands",gale:"twist",wind:"twist"},
 OWN={boom:"fire paper",blast:"fire paper",pillar:"fire",breath:"fire",ftwist:"fire",comet:"fire",nova:"ice",frost:"ice",vortex:"ice",shatter:"ice ward",strike:"bolt",dark:"shade",hands:"shade",twist:"gale quake soil",leaves:"leaf petal",cut:"steel force",claw:"fire paper",cleave:"fire paper",rock:"quake rock bark soil",slam:"quake iron rock soil",charge:"bolt",land:"quake rock soil iron",spark:"steel gilt light force paper iron fire",blunt:"steel force iron paper quake soil rock light",parry:"steel",poof:"paper steel force light",splash:"leaf",vine:"leaf bark",snow:"ice ward",dirt:"soil bark quake",reap:"shade",guard:"ward",flame:"fire",en_fire:"fire",en_ice:"ice ward",en_bolt:"bolt",en_leaf:"leaf",en_wind:"wind gale",en_star:"star light gilt",en_shade:"shade violet",beam:"violet",starfall:"",arc:"bolt",clap:"bolt",feathers:"light gale",icicle:"ice ward",spikes:"ice ward",fissure:"quake rock iron fire",snare:"leaf bark",bloomf:"petal bloom",firework:"",flurry:"steel silk",thrust:"gilt light",double:"crimson red",butter:"",bird:"",bat:"",wisp:"",frog:""};
let raw=null,ask=null;const store=new Map;
// a picture that was worked on by the processor stays in slow memory; a fresh copy is drawn by the graphics chip itself
const onchip=c=>{const o=document.createElement("canvas");o.width=c.width;o.height=c.height;o.getContext("2d").drawImage(c,0,0);c.width=c.height=0;return o};
const load=()=>ask??=fetch("img/pack/vfx.json").then(r=>{if(!r.ok)throw r.status;return r.json()}).then(j=>raw=j).catch(()=>{ask=null});
const dye=(c,el)=>{const P=PAL[el],g=c.getContext("2d",{willReadFrequently:true}),I=g.getImageData(0,0,c.width,c.height),d=I.data;for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const l=min(.999,(d[i]*.4+d[i+1]*.48+d[i+2]*.12)/236)*5,a=P[l|0],b=P[min(5,(l|0)+1)],f=l%1;for(let j=0;j<3;j++)d[i+j]=a[j]+(b[j]-a[j])*f}g.putImageData(I,0,0)};
// a strip in the colours of an element. Gives nothing while it is still on its way
const get=(n,el)=>{const own=!el||OWN[n].split(" ").includes(el)||!PAL[el],id=own?n:n+"_"+el;let s=store.get(id);if(s){s.t=performance.now();return s.c?s:null}if(!raw){load();return null}const q=raw[n];store.set(id,s={c:null,w:q[0],h:q[1],C:q[2],n:q[3],x:q[4],y:q[5],f:q[6],t:performance.now()});
 const im=new Image;im.onload=()=>{const c=document.createElement("canvas");c.width=im.width;c.height=im.height;c.getContext("2d",own?undefined:{willReadFrequently:true}).drawImage(im,0,0);if(!own)dye(c,el);s.c=own?c:onchip(c)};im.onerror=()=>store.delete(id);im.src="data:image/webp;base64,"+q[8];return null};
// i: which picture. x,y: the spot on the ground
const draw=(g,s,i,x,y,sx=1,sy=sx,a=0)=>{const S=g.imageSmoothingEnabled;i=max(0,min(s.n-1,i|0));g.save();g.translate(x,y);if(a)g.rotate(a);g.scale(sx,sy);g.imageSmoothingEnabled=false;g.drawImage(s.c,i%s.C*s.w,(i/s.C|0)*s.h,s.w,s.h,-s.x,-s.y,s.w,s.h);g.imageSmoothingEnabled=S;g.restore()};
const turn=(s,t)=>(t*s.f/1000|0)%s.n,span=(s,x,y,z)=>{const r=max(s.x,s.w-s.x)*abs(z);return[x-r,y-s.y*abs(z),x+r,y+(s.h-s.y)*abs(z)]};
B.extra.push(els=>{const t=performance.now();for(const[k,s]of store)if(t-s.t>6e4){if(s.c)s.c.width=0;store.delete(k)}load().then(()=>{if(!raw)return;let d=0;get("guard","ward");if(Props.cast?.some(m=>m.cls==="zeph"))["fire","ice","bolt","wind","star","shade"].forEach((e,i)=>setTimeout(()=>ench(e),200+90*i));const C_=Props.cast||[],own=new Set(C_.map(m=>window.ELOF(m))),late=new Set(C_.flatMap(m=>["special","special1","big"].map(k=>Vfx.hueOf(m,k))).filter(e=>e&&!own.has(e)));for(const e of new Set([...els,"fire"]))if(e==="fire"||!late.has(e))for(const n of(e==="fire"&&!els.includes(e)?"blast":(WANT[e]||"")+" cut charge spark blunt land").split(" "))if(n)setTimeout(()=>get(n,e),500+90*d++)});return[]});
/* the last blow of a great skill. The smaller ones keep their painted picture */
const LAST={azure:["boom",.74],hell:["boom",.74],fire:["boom",.74],paper:["blast",1],crimson:["boom",.74],violet:["boom",.74],lamp:["boom",.74],ice:["nova",1],ward:["nova",.86],bolt:["strike",.95],bark:["rock",.8],quake:["slam",.8],iron:["slam",.8],rock:["slam",.8],soil:["dirt",.82],shade:["dark",.78],gale:["twist",.8],wind:["twist",.8]};
const HOT=/^(hell|azure|fire|paper|crimson|violet|lamp)$/;
let cur_=null;const hit=B.hit,has=B.hasHit;B.hasHit=e=>!!(LAST[e]&&get(LAST[e][0],e))||has(e);
B.hit=(g,e,x,y,z,k,t,d=1)=>{const L=LAST[e],s=L&&(z>.9?get(L[0],e):HOT.test(e)&&get("blast",e));if(!s){if(e==="leaf"&&cur_?.[2]==="splash"&&get("splash","leaf"))return;if(has(e))hit(g,e,x,y,cur_&&/^(light|star|gilt)$/.test(e)&&cur_[2]!=="pillar"?z*.6:z,k,t,d);return}const A=g.globalAlpha,q=(z>.9?L[1]:1.15)*z;g.globalAlpha=A*min(1,(1-k)*5);draw(g,s,/leaves|twist/.test(L[0])?turn(s,t):k*s.n,x,y,q*d,q);g.globalAlpha=A};
const ball=B.fireball;B.fireball=(g,x,y,r,th,t,el="fire")=>{const s=get("comet",el);if(!s)return ball(g,x,y,r,th,t,el);const z=r/11;draw(g,s,turn(s,t),x,y,z,z*(cos(th)<0?-1:1),th)};
const dress=Relief.dress;let bolt_=0,land_=0;
/* every hero has pictures of their own, and so has each of the two classes they can become: what flashes when they strike quickly, what
   the last blow on one enemy looks like, and what goes along a whole line of them. [element, quick, last, line] */
const SIG={ren:["bolt","double","clap","arc"],ren_a0:["azure","double","ftwist","starfall"],ren_a1:["crimson","cut","boom","fissure"],
mira:["light","thrust","feathers","starfall"],mira_a0:["light","thrust","pillar","fissure"],mira_a1:["wax","thrust","pillar","feathers"],
guard:["light","blunt","slam","fissure"],guard_a0:["ward","blunt","nova","spikes"],guard_a1:["gilt","thrust","slam","starfall"],
doran:["quake","cleave","rock","fissure"],doran_a0:["ice","cleave","icicle","spikes"],doran_a1:["bark","cleave","snare","leaves"],
sylv:["leaf","thrust","snare","leaves"],sylv_a0:["steel","thrust","double","starfall"],sylv_a1:["ice","thrust","icicle","vortex"],
isla:["shade","flurry","dark","hands"],isla_a0:["ward","flurry","shatter","nova"],isla_a1:["petal","flurry","feathers","leaves"],
tao:["ink","blunt","land","fissure"],tao_a0:["bolt","blunt","clap","arc"],tao_a1:["steel","double","flurry","twist"],
corvin:["shade","reap","hands","feathers"],corvin_a0:["shade","reap","dark","hands"],corvin_a1:["lamp","reap","pillar","starfall"],
celeste:["light","flurry","starfall","feathers"],celeste_a0:["star","thrust","firework","starfall"],celeste_a1:["petal","double","bloomf","leaves"],
juno:["fire","spark","blast","fissure"],juno_a0:["gilt","thrust","boom","firework"],juno_a1:["star","double","blast","starfall"],
hilda:["light","blunt","pillar","feathers"],hilda_a0:["light","thrust","feathers","starfall"],hilda_a1:["iron","cleave","slam","fissure"],
hunter:["leaf","thrust","snare","leaves"],hunter_a0:["gilt","claw","feathers","starfall"],hunter_a1:["leaf","claw","vine","snare"],
mage:["star","spark","starfall","firework"],mage_a0:["fire","spark","boom","ftwist"],mage_a1:["ice","spark","icicle","vortex"],
casimir:["wax","thrust","pillar","feathers"],casimir_a0:["gilt","thrust","firework","fissure"],casimir_a1:["shade","reap","dark","feathers"],
cleric:["light","blunt","pillar","starfall"],cleric_a0:["star","blunt","starfall","firework"],cleric_a1:["light","blunt","feathers","pillar"],
rafe:["force","claw","double","fissure"],rafe_a0:["crimson","claw","dark","fissure"],rafe_a1:["steel","claw","double","spikes"],
ysra:["steel","double","flurry","twist"],ysra_a0:["steel","double","cleave","starfall"],ysra_a1:["steel","reap","flurry","twist"],
odalys:["gilt","spark","cleave","starfall"],odalys_a0:["gilt","flurry","cleave","firework"],odalys_a1:["iron","cleave","blast","fissure"],
brannic:["bash","blunt","slam","fissure"],brannic_a0:["bark","blunt","rock","snare"],brannic_a1:["fire","blunt","boom","pillar"],
sorrel:["petal","flurry","bloomf","leaves"],sorrel_a0:["bloom","flurry","bloomf","feathers"],sorrel_a1:["gale","flurry","feathers","twist"],
alden:["quake","thrust","land","fissure"],alden_a0:["bolt","thrust","clap","arc"],alden_a1:["ward","cleave","nova","spikes"],
runa:["ice","double","icicle","spikes"],runa_a0:["ice","claw","shatter","vortex"],runa_a1:["ice","thrust","icicle","spikes"],
kesh:["leaf","claw","vine","leaves"],kesh_a0:["light","claw","blast","ftwist"],kesh_a1:["shade","reap","dark","hands"],
vesna:["fire","thrust","blast","pillar"],vesna_a0:["fire","thrust","boom","ftwist"],vesna_a1:["bolt","flurry","clap","arc"],
elowen:["light","spark","feathers","starfall"],elowen_a0:["light","blunt","pillar","starfall"],elowen_a1:["gale","flurry","feathers","twist"],
garrick:["bolt","blunt","clap","arc"],garrick_a0:["bolt","cleave","clap","arc"],garrick_a1:["quake","cleave","rock","fissure"]};
/* and so has every skill of every monster, and the one great blow of each boss. kind:skill, or the name of the boss */
const MSIG={
"brigand:special":["soil","blunt","dirt","dirt"],"brigand:special1":["crimson","double","poof","fissure"],brigand:["crimson","cut","double","fissure"],
"soldier:special":["iron","thrust","slam","fissure"],soldier:["steel","thrust","double","fissure"],
"archer:special":["shade","thrust","feathers","feathers"],archer:["leaf","thrust","snare","leaves"],
"timberwolf:special":["leaf","claw","snare","leaves"],timberwolf:["leaf","claw","double","leaves"],
"wolf:special1":["steel","claw","double","twist"],wolf:["steel","claw","cleave","twist"],
"frostwolf:special":["ice","claw","vortex","spikes"],"frostwolf:special1":["ice","claw","icicle","spikes"],
"emberwolf:special":["fire","claw","ftwist","pillar"],"emberwolf:special1":["fire","claw","boom","fissure"],
"orc:special":["crimson","cleave","twist","twist"],"orcbrute:special":["quake","blunt","rock","fissure"],"orcbrute:special1":["iron","blunt","slam","fissure"],
"orchex:special":["shade","spark","dark","hands"],"orchex:special1":["leaf","reap","hands","hands"],
"shaman:special":["crimson","reap","dark","hands"],"shaman:special1":["violet","spark","pillar","hands"],
"slime:special":["leaf","blunt","splash","splash"],"armadillo:special":["steel","double","spark","twist"],"armadillo:special1":["soil","blunt","dirt","dirt"],
"skeleton:special":["paper","reap","land","dirt"],
"boss:special":["fire","cleave","boom","pillar"],"boss:special1":["crimson","reap","cleave","fissure"],boss:["shade","reap","dark","hands"],
"warden:special":["fire","blunt","rock","fissure"],"warden:special1":["quake","blunt","slam","fissure"],
"minotaur:special":["quake","cleave","slam","fissure"],"minotaur:special1":["crimson","blunt","cleave","fissure"],
"bellgolem:special":["gilt","blunt","slam","nova"],"bellgolem:special1":["light","blunt","nova","starfall"],
"lanternwraith:special":["lamp","spark","pillar","ftwist"],"lanternwraith:special1":["violet","spark","dark","hands"],
"mirespider:special":["leaf","spark","splash","splash"],"mirespider:special1":["silk","claw","flurry","spikes"],
"gloombat:special":["crimson","claw","double","reap"],"gloombat:special1":["shade","claw","dark","reap"],
"thornstalker:special":["petal","thrust","bloomf","leaves"],"thornstalker:special1":["leaf","thrust","vine","leaves"],
"greatlion:special":["gilt","claw","pillar","starfall"],"greatlion:special1":["light","claw","boom","starfall"],
"sabertooth:special":["ice","claw","shatter","spikes"],"sabertooth:special1":["ice","claw","nova","spikes"],
"mossgrave:special":["soil","blunt","dirt","dirt"],"mossgrave:special1":["bark","blunt","slam","leaves"],
"crocodile:special":["ice","claw","vortex","nova"],"crocodile:special1":["ice","blunt","twist","nova"],crocodile:["leaf","claw","splash","splash"],
"chimera:special":["fire","claw","blast","fissure"],"chimera:special1":["fire","spark","boom","ftwist"],
"owlhart:special":["star","thrust","feathers","feathers"],"owlhart:special1":["ward","blunt","starfall","starfall"],owlhart:["gale","claw","twist","feathers"],
"stingbear:special":["leaf","blunt","land","splash"],"stingbear:special1":["leaf","thrust","splash","splash"],
"ferryman:special":["iron","blunt","slam","nova"],"ferryman:special1":["ice","blunt","hands","hands"],
"glassmantis:special":["light","double","cleave","starfall"],"glassmantis:special1":["star","double","shatter","starfall"],
"frostram:special":["ice","blunt","rock","spikes"],"frostram:special1":["ward","blunt","shatter","spikes"],
"reedhydra:special":["gilt","thrust","double","leaves"],"reedhydra:special1":["leaf","blunt","splash","splash"],
"lampjaw:special":["lamp","claw","cleave","firework"],"lampjaw:special1":["leaf","spark","splash","splash"],
"furnaceman:special":["fire","spark","blast","pillar"],"furnaceman:special1":["fire","blunt","boom","fissure"],
"kilnback:special":["fire","claw","pillar","fissure"],"kilnback:special1":["paper","blunt","dirt","pillar"],
"dragon:special":["fire","claw","boom","ftwist"],"dragon:special1":["crimson","spark","pillar","pillar"],
Varg:["crimson","reap","dark","fissure"],Gorrak:["quake","cleave","slam","fissure"],Ysolde:["violet","reap","dark","hands"],Orrun:["fire","cleave","rock","fissure"],
Cindermaud:["fire","claw","boom","ftwist"],"Madam Sleet":["ice","claw","icicle","vortex"],"Old Noonday":["gilt","claw","pillar","starfall"],Bonepicker:["shade","reap","hands","hands"],
"Old Briar":["petal","thrust","bloomf","snare"],Rimejaw:["ice","claw","nova","spikes"],"Nana Spindle":["silk","claw","flurry","starfall"],"Mother Puddle":["petal","blunt","nova","nova"],
"Captain Rusk":["fire","cut","blast","firework"],"Grandfather Knell":["gilt","blunt","slam","nova"],Patchwork:["fire","spark","boom","ftwist"],"The Lamplighter":["violet","spark","pillar","hands"]};
/* how each strip is played. ms; size; where its middle lies, for those that hang in the air; loop: it turns as long as it lasts; wide: it is stretched over a whole line */
const HOW={double:{ms:420,z:.72,c:[46,44]},flurry:{ms:520,z:.78,c:[52,38]},thrust:{ms:360,z:.72,c:[98,19]},spark:{ms:330,z:1,c:[11,36]},claw:{ms:360,z:1},reap:{ms:520,z:.72,c:[54,34]},blunt:{ms:420,z:.85,c:[47,24]},cleave:{ms:640,z:.66},feathers:{ms:1500,z:.8,c:[68,76]},firework:{ms:1150,z:.62,c:[88,84]},
starfall:{ms:1350,z:1},arc:{ms:900,z:1,wide:1},clap:{ms:820,z:.9},icicle:{ms:900,z:1},spikes:{ms:1250,z:1,wide:1},fissure:{ms:1500,z:1,wide:1,back:1},snare:{ms:1250,z:1.05},bloomf:{ms:1500,z:.85},ftwist:{ms:950,z:.85,loop:1},twist:{ms:950,z:.9,loop:1},vortex:{ms:950,z:.9,loop:1},leaves:{ms:1100,z:.95,loop:1},
pillar:{ms:780,z:.9},boom:{ms:980,z:.62},blast:{ms:760,z:.95},slam:{ms:900,z:.72},rock:{ms:1100,z:.72},land:{ms:640,z:1},nova:{ms:1000,z:.72},shatter:{ms:700,z:.9},splash:{ms:1150,z:1.05,back:1},dirt:{ms:1300,z:.62},poof:{ms:640,z:1},cut:{ms:340,z:.8},dark:{ms:1100,z:.66},hands:{ms:1250,z:.8},vine:{ms:1000,z:.95}};
const MILD=m=>!SIG[m.cls];
const sigOf=(m,sk)=>m&&MILD(m)?(sk==="big"&&MSIG[m.name])||MSIG[m.cls+":"+sk]||(KING[m.name]&&MSIG[m.name])||MSIG[m.cls]||MSIG[m.cls+":special"]||MSIG[m.cls+":special1"]||null:m&&!m.foe_&&m.art!=="lycan"?SIG[m.adv!=null?m.cls+"_a"+m.adv:m.cls]||SIG[m.cls]:m?.art==="lycan"?SIG[m.adv!=null?"rafe_a"+m.adv:"rafe"]:null;
// play one of them. o: z size, d which way it looks, ms, at a delay, a how far it leans, span the width it should cover
const strip=(K,n,el,x,y,o={})=>{const s=get(n,el),h=HOW[n]||{};if(!s)return false;const d=o.d??-K.s,z=(o.z||1)*(h.z||1)*(h.wide&&o.span?max(.7,min(1.45,o.span/s.w)):1),zy=h.wide?min(z,1.1):z,[mx,my]=h.c||[s.x,s.y],ms=o.ms||h.ms||800,a=(o.a||0)*d;
 K.fx(ms,(k,g,t)=>{g.globalAlpha=min(1,k*12,(1-k)*5);const u=h.loop?min(1,k*5):1,i=h.loop?turn(s,t):k*s.n,X=-(mx-s.x)*z*d,Y=-(my-s.y)*zy;if(a){g.save();g.translate(x,y);g.rotate(a);draw(g,s,i,X,Y,z*d,zy);g.restore()}else draw(g,s,i,x+X*u,y+Y*u,z*d*(.6+.4*u),zy*u)},[x-max(s.x,s.w-s.x)*z-12,y-s.h*zy-12,x+max(s.x,s.w-s.x)*z+12,y+s.h*zy*.6+12],o.at||0,false,!!h.back);return true};
B.extra.push(()=>{const L=new Set;for(const m of Props.cast||[]){if(MILD(m))continue;const q=sigOf(m);if(q)for(const n of q.slice(1))L.add(n+" "+q[0])}load().then(()=>{let i=0;if(raw)for(const k of L)setTimeout(()=>get(...k.split(" ")),900+80*i++)});return[]});
/* the pictures of a monster are fetched when its skill begins, while it is still drawing breath. Over the limit, those nobody has asked for lately are let go */
const MORE={gloombat:["bat shade","bat crimson"],reedhydra:["frost leaf"],lampjaw:["frost leaf"],mirespider:["frost leaf"]},LIMIT=105e6;
const fetch_=(m,sk)=>{const q=sigOf(m,sk),own=new Set;if(!q)return;const ask=(n,e)=>{get(n,e);const id=!e||OWN[n].split(" ").includes(e)||!PAL[e]?n:n+"_"+e,s=store.get(id);own.add(id);if(s&&MILD(m))s.guest=1};for(const n of q.slice(1))ask(n,q[0]);for(const n of MORE[m.cls]||[])ask(...n.split(" "));const h=MILD(m)&&Vfx.hueOf(m,sk);if(h){ask("charge",h);if(LAST[h])ask(LAST[h][0],h)}
 let n=0;const L=[];for(const[k,s]of store)if(s.c){n+=s.c.width*s.c.height*4;if(s.guest&&!own.has(k)&&performance.now()-s.t>7000)L.push([s.t,k,s])}L.sort((a,b)=>a[0]-b[0]);for(const[,k,s]of L){if(n<LIMIT)break;n-=s.c.width*s.c.height*4;s.c.width=0;s.c=null;store.delete(k)}};
Relief.dress=(K,el_)=>{dress(K,el_);if(K.v&&MILD(K.v.m))fetch_(K.v.m,K.sk);const E=()=>PAL[el_()]?el_():"force",old={...K};
 const sg=sigOf(K.v?.m,K.sk);cur_=sg;K.strip=(n,el,x,y,o)=>strip(K,n,el||E(),x,y,o);
 // their own pictures. Small answers and quick blows get the quick one, and never two on top of each other
 if(sg&&K.hit&&K.finish&&K.T){const{hit,finish}=K,[el,quick,last,line]=sg,T=K.T;let at=-1e9,n=0,lined=0,ends=0;K.hit=(t,i,m,...a)=>{const w=performance.now();if(w-at>95&&t.t?.hit!==false){at=w;strip(K,quick,el,t.x,t.y-(t.h||0)-(HOW[quick]?.c?24:-2),{a:[0,.5,-.45,.2][n%4],d:n++%2?K.s:-K.s,z:T.length>3?.85:1})}return hit(t,i,m,...a)};
  K.finish=(t,...a)=>{if(t.t?.hit!==false){const many=T.length>2;if(many&&!lined){lined=1;const X=T.map(q=>q.x),lo=min(...X),hi=max(...X),cy=T.reduce((q,p)=>q+p.y,0)/T.length,w=hi-lo+110;if(HOW[line]?.wide||T.length<4)strip(K,line,el,(lo+hi)/2,cy-(HOW[line]?.c?36:-4),{span:w,z:HOW[line]?.wide?1:1.15});else for(const[i,q]of[.24,.76].entries())strip(K,line,el,lo+(hi-lo)*q,cy-(HOW[line]?.c?36:-4),{at:i*110})}else if(!many&&ends++<2)strip(K,last,el,t.x,t.y-(HOW[last]?.c?30+(t.h||0):-3),{at:ends*40})}return finish(t,...a)}}
 K.pillar=(x,y,W,ms)=>{const e=E(),s=get("pillar",e);if(!s)return old.pillar(x,y,W,ms);const z=max(.5,W/15);K.fx(ms,(k,g,t)=>{g.globalAlpha=min(1,(1-k)*6);draw(g,s,k<.24?k/.24*8:8+(t*s.f/1000|0)%(s.n-8),x,y+2,z*(k>.7?max(.12,1-(k-.7)/.3):1),1.1)},span(s,x,y,max(z,1.15)))};
 K.trail=old.trail;K.beam=(x0,y0,x1,y1,W,ms)=>{const e=E(),L=hypot(x1-x0,y1-y0),s=W>=11&&L>90&&get("beam",e);if(!s)return old.beam(x0,y0,x1,y1,W,ms);const a=atan2(y1-y0,x1-x0),z=min(1.5,W/15);K.fx(ms+120,(k,g,t)=>{g.globalAlpha=min(1,(1-k)*5);const u=min(1,k*7);draw(g,s,turn(s,t),x0,y0,L/(s.w-s.x-14)*u,z*(k>.7?max(.1,1-(k-.7)/.3):1),a)},[min(x0,x1)-30,min(y0,y1)-60,max(x0,x1)+30,max(y0,y1)+60])};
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
  M.spew=(K,f,t,ms,c,w=1)=>{const h=[1,3,5].map(i=>parseInt((c[1]||c[0]).slice(i,i+2),16)),s=h[2]>h[0]*1.15&&h[1]>=h[0]&&h[2]>=h[1]&&get("frost","ice")||h[1]>h[2]*1.5&&h[1]>=h[0]*.95&&get("frost","leaf");if(!s)return o.spew(K,f,t,ms,c,w);K.S("gale",{rate:1.2,vol:.6});jet(K,s,f,t,ms,w*1.5)};
  M.meteor=(K,t,r,ms=520)=>{const s=get("comet","fire");if(!s)return o.meteor(K,t,r,ms);K.S("fire",{rate:.5});K.shadow(t.x,t.y,ms);const d=K.s,a=atan2(260,-d*150),z=r/8.5;K.fx(ms,(k,g,T)=>{const e=k*k;draw(g,s,turn(s,T),t.x+d*150*(1-e),t.y-8-260*(1-e),z,z,a)},[t.x-r*3-160,t.y-380,t.x+r*3+160,t.y+20])};
  M.bats=(K,x0,y0,L,ms,n=30)=>{const s=get("bat","shade"),q=get("bat","crimson");if(!s||!q)return o.bats(K,x0,y0,L,ms,n);n=min(n,26);const D=Array.from({length:n},(_,i)=>[random(),random(),L[i%L.length]]);K.S("wings",{rate:1.6});K.fx(ms,(k,g,T)=>{for(const[i,[a,b,t]]of D.entries()){const u=cl(k*1.6-a*.55);if(u<=0||u>=1)continue;const X=x0+(t.x-K.s*90-x0)*u,Y=y0+(t.y-26-y0)*sin(cl(u*1.5)*1.57)+sin(u*14+a*9)*14-max(0,u-.7)*120,z=.5+b*.34;g.globalAlpha=min(1,u*12,(1-u)*6);draw(g,i%5?s:q,turn(s,T*1.5+a*900),X,Y,z*K.s,z)}},null)};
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
/* the flame every fire in the game is built from: twelve pictures, cut so that the foot of the fire lies where the older drawing had it */
const FL_=new Map,flame=(el,n)=>{const s=get("flame",el);if(!s)return null;const k=el+(n=((n|0)%12+12)%12),o=FL_.get(k);if(o&&o.s===s)return o;const c=document.createElement("canvas");c.width=s.w+4;c.height=130;c.getContext("2d").drawImage(s.c,n%s.C*s.w,(n/s.C|0)*s.h,s.w,s.h,c.width/2-s.x,100-s.y,s.w,s.h);c.q=2.5;c.hard=1;c.s=s;FL_.set(k,c);return c};
/* what burns, freezes or crackles along a blade. It lies along x, 68 dots from the guard to the tip */
const KIN={gale:"wind",light:"star",gilt:"star",violet:"shade",ink:"star",ward:"ice",crimson:"fire",paper:"fire",lamp:"fire",petal:"leaf",bark:"leaf"},ench=el=>{if(el==="ink")return null;const k=/^(fire|ice|bolt|leaf|wind|star|shade)$/.test(el)?el:KIN[el]||"star",s=get("en_"+k,/^(crimson|lamp|ink|petal)$/.test(el)?el:k);return s};
/* a shield. block: a blow lands on it, it flares and throws sparks. raise: it puts itself together out of pieces, a sheen runs over it, and it goes again.
   d: which way it faces. Only the newest one on somebody is drawn, so quick blows do not pile up */
const block=(add,G,v,d,hard=1)=>{const s=get("guard","ward");if(!s)return false;const b=v.big||1,z=1.24*b*(hard>1?1.1:1),me=v.dome_={};add(hard>1?900:720,k=>{if(v.dome_!==me)return;const g=G(),p=k<.1?1+.16*(1-k/.1):1;g.globalAlpha=min(1,(1-k)*4);draw(g,s,2+k*(s.n-4),v.x+d*2*b,v.y-(v.lift||0)+4,d*z*p,z*p)});return true};
const raise=(add,G,v,d,ms=900)=>{const s=get("guard","ward");if(!s)return false;const b=v.big||1,z=1.24*b,me=v.dome_={},T=max(ms,820);add(T,(k,t=k*T)=>{if(v.dome_!==me)return;const g=G(),o=T-t,i=t<190?22-t/190*12:o<300?24-o/300*14:3+((t-190)/60%12),p=t<190?.86+.18*t/190:t<270?1.04-.04*(t-190)/80:1,W=31,S=g.imageSmoothingEnabled,n=i|0;
 g.save();g.globalAlpha=min(1,t/70,o/130)*.95;g.translate(v.x+d*2*b,v.y-(v.lift||0)+4);g.scale(d*z*p,z*p);g.imageSmoothingEnabled=false;g.drawImage(s.c,n%s.C*s.w,(n/s.C|0)*s.h,W,s.h,-s.x,-s.y,W,s.h);g.imageSmoothingEnabled=S;g.restore()});return true};
/* small lives on the battlefield, behind everybody: what flies, hops and glows there, and what happens to it when the ground shakes.
   [strip, colour, how many, size, how it lives] */
const LIFE={Plain:[["butter","",2,.46,"flit"],["butter","gilt",1,.4,"flit"],["bird","",2,.61,"pass"]],Hill:[["butter","gilt",3,.43,"flit"],["bird","paper",2,.61,"pass"]],Forest:[["wisp","",3,.58,"roam"],["butter","",2,.43,"flit"],["frog","",1,.54,"sit"]],Bridge:[["bird","",3,.61,"pass"],["frog","",1,.51,"sit"]],Fort:[["bat","shade",3,.45,"wing"],["bird","paper",1,.58,"pass"]],ember:[["bat","crimson",3,.45,"wing"]],
 Spire0:[["bat","",3,.48,"wing"]],Spire1:[["butter","leaf",2,.43,"flit"],["butter","gilt",1,.4,"flit"],["frog","",1,.54,"sit"]],Spire2:[["wisp","ice",3,.58,"roam"]],Spire3:[["frog","",2,.54,"sit"],["wisp","",2,.51,"roam"]],Spire4:[["bat","crimson",3,.45,"wing"],["wisp","fire",2,.51,"roam"]]};
let scare=-1e5,key_="",was=0,born=0,seen_=0;
const soft=(g,s,i,x,y,z,d=1)=>{const S=g.imageSmoothingEnabled,Q=g.imageSmoothingQuality;g.imageSmoothingEnabled=true;g.imageSmoothingQuality="medium";i=(i|0)%s.n;g.drawImage(s.c,i%s.C*s.w,(i/s.C|0)*s.h,s.w,s.h,...(d<0?(g.save(),g.translate(x,y),g.scale(-1,1),[-s.x*z,-s.y*z]):[x-s.x*z,y-s.y*z]),s.w*z,s.h*z);if(d<0)g.restore();g.imageSmoothingEnabled=S;g.imageSmoothingQuality=Q};
const R=(i,j)=>{const v=sin(i*127.1+j*311.7)*43758.5;return v-Math.floor(v)};
// C, H: the middle of the field and its horizon. x0, x1: what the camera sees
const wilds=(g,key,now,C,H,x0,x1,shaking)=>{const hall=/^Spire/.test(key),L=LIFE[hall?key.slice(0,6):/ember/.test(key)&&/^(Plain|Hill|Forest)/.test(key)?"ember":key.replace(/ember.*/,"")];if(!L)return;if(key!==key_||now-seen_>500){key_=key;scare=-1e5;born=now}seen_=now;
 if(shaking&&!was&&now-scare>6500&&now-born>4500)scare=now;was=shaking;const t=now/1000,q=(now-scare)/1000,away=q<1?ease(q):q<4?1:max(0,1-(q-4)/1.6),A=g.globalAlpha;let n=0;
 for(const[k,el,N,z,how]of L){const s=get(k,el);if(!s){n+=N;continue}for(let j=0;j<N;j++){const i=n++,a=R(i,1),b=R(i,2),f=t*s.f+i*11;let x,y,d=1,o=1;const side=i%2?1:-1;
  if(how==="flit"){x=C+side*(60+a*120)+sin(t*.31+i*2)*34;y=H-2+b*22+sin(t*.9+i)*7;d=cos(t*.31+i*2)<0?-1:1;y-=away*120;x+=side*away*60;o=1-away}
  else if(how==="roam"){x=C+side*(40+a*130)+sin(t*.23+i*2.3)*46;y=H-6+b*14+sin(t*.7+i*1.7)*6;o=(.55+.3*sin(t*1.3+i))*(1-away*.9)}
  else if(how==="wing"){const u=t*(.34+a*.2)+i*2.1;x=C+sin(u)*(150+a*60);y=H-58-b*34+sin(u*2.3)*13-away*40;d=cos(u)<0?-1:1}
  else if(how==="sit"){x=C+side*(128+a*40);y=H+5+b*3;if(q<1.4){const e=q/1.4;x+=side*e*70;y-=sin(min(1,e*2.2)*PI)*16;o=1-e}else o=q<9?cl(q-8):1;d=-side}
  else{const P=13+a*9,u=(t/P+b)%1,w=x1-x0+80,r=i%2?1:-1;x=r>0?x0-40+u*w:x1+40-u*w;y=H-64-b*40+sin(t*1.1+i)*6;d=r}
  if(x<x0-30||x>x1+30||o<.02)continue;g.globalAlpha=A*o;soft(g,s,f,x,y+(k==="wisp"?10:0),z,d)}}
 // a heavy blow: birds break out of the grass; indoors, grit comes down from the vault
 if(q<1.9){if(hall){for(let i=0;i<22;i++){const u=(q-R(i,5)*.5)/1.1;if(u<0||u>1)continue;const x=x0+R(i,6)*(x1-x0),y=H-150+u*u*(160+R(i,7)*40),w=.8+R(i,8)*1.5;g.globalAlpha=A*(1-u*u*.7);g.fillStyle=i%3?"#8c7c78":"#d4c4b4";g.fillRect(x+sin(u*5+i)*1.5,y,w,w*(1+u))}}
  else{const s=get("bird",/^Fort|ember/.test(key)?"shade":/Hill/.test(key)?"paper":"");if(s)for(let i=0;i<7;i++){const u=(q-R(i,9)*.35)/1.35;if(u<0||u>1)continue;const r=i%2?1:-1;g.globalAlpha=A*min(1,u*9,(1-u)*4);soft(g,s,t*26+i*5,C+r*(56+R(i,10)*90+u*(110+R(i,11)*90)),H+8+R(i,12)*10-u*(70+R(i,13)*90)-sin(u*PI)*12,.56,r)}}}
 g.globalAlpha=A};
const ease=k=>1-(1-k)**2;
/* team attacks and clashes: the same pictures, outside of a skill. K: {fx,s}. how: 0 a quick blow, 1 somebody's last blow, 2 the last blow of all, 3 setting off, 4 drawing power */
const team=(K,m,el,x,y,h,how,n=0)=>{const g=sigOf(m),[e,quick,last,line]=g||[el,"claw",LAST[el]?.[0]||"land",LAST[el]?.[0]||"fissure"],up=q=>HOW[q]?.c?24+h:-3;
 if(how===0)return strip(K,quick,e,x,y-h-(HOW[quick]?.c?24:-2),{a:[0,.5,-.45,.2][n%4],d:n%2?K.s:-K.s,z:.95});
 if(how===1){strip(K,quick,e,x,y-h-(HOW[quick]?.c?24:-2),{a:[.3,-.4,.1][n%3],d:n%2?K.s:-K.s,z:1.15});return strip(K,last,e,x,y-up(last),{z:.8,at:30})}
 if(how===2){strip(K,line,e,x,y-up(line),{z:1.1,span:230,at:120});return strip(K,last,e,x,y-up(last),{z:1.25})}
 if(how===3)return strip(K,"land",e,x,y+1,{z:.62});
 return strip(K,"charge",e,x,y,{z:.8,ms:n||520})};
return{fetch:fetch_,hueOf:(m,sk)=>{const e=MILD(m)&&sigOf(m,sk)?.[0];return e&&({soil:"quake",iron:"quake",bark:"quake",paper:"quake",ward:"ice",silk:"force"}[e]||e)||null},team,flame,ench,strip,sig:sigOf,get,draw,load,blade,clang,block,raise,wilds,get on(){return!!raw},get bytes(){let n=0;for(const s of store.values())if(s.c)n+=s.c.width*s.c.height*4;return n},get names(){return[...store.keys()]}}})();
