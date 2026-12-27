"use strict";
/* Main menu over a living painting. Every layer is a picture of a 1920 x 1080 scene; between them drift clouds, birds, flags, grass and petals.
   On narrow screens each layer slides by itself, so the castle and Ren both stay in view. */
const Home=(()=>{
const box=$("home"),cv=$("hview"),scr=cv.getContext("2d",{alpha:false}),I={},N=["sky","c1","c2","c3","c4","land","left","right","leafA","tree","ren","leafB"],calm=matchMedia("(prefers-reduced-motion: reduce)");
let g=scr,tick=0,W=1,H=1,K=1,q=1,on=false,last=0,t=0,px=0,tx=0,raf=0;
const rnd=(s=>()=>(s=s*16807%2147483647)/2147483647)(77),R=(a,b)=>a+(b-a)*rnd();
const clouds=[["c4",700,190,3.2],["c3",250,255,3.8],["c1",-330,50,6.5],["c2",1130,40,5.5],["c1",1280,225,6],["c3",1750,330,3.4]].map(([n,x,y,v])=>({n,x,y,v}));
const birds=Array.from({length:7},(_,i)=>({x:-i*46-R(0,30),y:R(-34,34)+Math.abs(i-3)*12,p:R(0,6),s:R(.8,1.25)}));
const petals=Array.from({length:26},()=>({x:R(0,1920),y:R(300,1080),v:R(26,70),d:R(5,16),p:R(0,6),s:R(2.4,5),c:["#c9d85a","#7fae3c","#ffe39a","#fffaf0"][R(0,4)|0]}));
const flags=[[692,252,34,"#d8443e"],[736,376,24,"#e8b040"],[654,486,18,"#d8443e"],[758,470,18,"#e8b040"]];
/* the day passes: noon, sunset, night with stars and lit windows, dawn. mul darkens and colours the whole painting, warm is the evening sky, dark is how much night there is */
const DAY=260,KEYS=[[0,255,255,255,0,0],[.40,255,255,255,0,0],[.50,255,206,158,.75,0],[.57,232,150,140,1,.12],[.64,122,110,176,.6,.6],[.70,78,96,164,.15,1],[.84,78,96,164,.12,1],[.90,176,140,176,.55,.35],[.95,255,212,190,.4,0],[1,255,255,255,0,0]];
const hour=()=>{const c=(t/DAY+.12)%1,i=KEYS.findIndex(k=>k[0]>c),a=KEYS[i-1],b=KEYS[i],f=(c-a[0])/(b[0]-a[0]);return a.map((v,j)=>v+(b[j]-v)*f)};
const stars=Array.from({length:90},()=>({x:R(0,1920),y:R(0,520),s:R(.9,2.4),p:R(0,6)})),flies=Array.from({length:22},()=>({x:R(60,1880),y:R(820,1050),p:R(0,60),r:R(14,46)}));
const lamps=[[691,379],[691,402],[735,481],[735,511],[653,467],[653,501],[773,484],[773,508],[676,549],[676,577],[756,538],[756,568],[622,604],[804,606],[653,574],[686,574],[719,574],[751,574],[720,650]];
const glow=(()=>{const c=document.createElement("canvas");c.width=c.height=64;const x=c.getContext("2d"),m=x.createRadialGradient(32,32,0,32,32,32);m.addColorStop(0,"rgba(255,232,150,1)");m.addColorStop(.25,"rgba(255,190,90,.5)");m.addColorStop(1,"rgba(255,150,60,0)");x.fillStyle=m;x.fillRect(0,0,64,64);return c})();
// tufts of grass and flowers, drawn once and then only leaned by the wind
const tuft=k=>{const c=document.createElement("canvas");c.width=110;c.height=120;const x=c.getContext("2d"),G=[["#2f7a3c","#7fae3c","#d6d868"],["#1f6248","#4f963e","#b6cc50"],["#3c8440","#a3bf48","#f0e48c"]][k%3];
  for(let i=0;i<17;i++){const a=R(-.5,.55),l=R(48,108),b=55+R(-20,20),w=R(2,3.6);const m=x.createLinearGradient(0,120,0,120-l);m.addColorStop(0,G[0]);m.addColorStop(.55,G[1]);m.addColorStop(1,G[2]);x.fillStyle=m;x.beginPath();x.moveTo(b-w,120);x.quadraticCurveTo(b+a*l*.2-w,120-l*.6,b+a*l*.6,120-l);x.quadraticCurveTo(b+a*l*.2+w,120-l*.5,b+w,120);x.fill()}
  if(k>2)for(let i=0;i<3;i++){const X=R(30,82),Y=R(14,52),s=R(5,7.5),C=["#fffaf0","#ffb84a","#f7a8c8","#b9d4ff"][(k+i)%4];x.strokeStyle="#4f963e";x.lineWidth=2;x.beginPath();x.moveTo(55,120);x.quadraticCurveTo(X,80,X,Y);x.stroke();x.fillStyle=C;for(let j=0;j<5;j++){x.beginPath();x.ellipse(X+Math.cos(j*1.257)*s*.8,Y+Math.sin(j*1.257)*s*.7,s*.68,s*.58,0,0,7);x.fill()}x.fillStyle="#eaa83a";x.beginPath();x.arc(X,Y,s*.36,0,7);x.fill()}return c};
let T=null,grass=[];
function plant(){T=Array.from({length:7},(_,i)=>tuft(i));for(let i=0;i<54;i++)grass.push({x:R(-20,1940),y:R(1070,1118),k:R(0,7)|0,s:R(.75,1.35),l:1});for(let i=0;i<26;i++){const x=R(20,900);grass.push({x,y:830+.00023*x*x+R(40,190),k:R(0,7)|0,s:R(.45,.7),l:1})}for(let i=0;i<12;i++)grass.push({x:i<8?R(1290,1420):R(1800,1910),y:R(985,1060),k:R(0,7)|0,s:R(.5,.8),l:2});grass=grass.sort((a,b)=>a.y-b.y)}
/* every painting is resized once to the pixels of this screen and then only slid along, whole pixels at a time.
   lay: a wide layer, cut to the part this screen can ever see. fit_: one piece at screen size, without its empty edges */
let B={};
const lay=(n,x,k,s,top,y0,f)=>{const X=Math.round(-x*s),Y=Math.round(-top*s),L=B[n]??=(()=>{const m=Math.ceil(13*k*s),y=Math.max(0,Math.floor(Y+y0*s)),c=document.createElement("canvas");c.width=cv.width+2*m;c.height=Math.max(1,Math.min(cv.height,Math.ceil(Y+1080*s))-y);const q=c.getContext("2d");q.imageSmoothingQuality="high";q.setTransform(s,0,0,s,X+m,Y-y);f(q);return{c,m,y}})();
  g.setTransform(1,0,0,1,0,0);g.drawImage(L.c,Math.round((-x-sw_*k)*s)-X-L.m,L.y)};let sw_=0;
const fit_=(n,im,s,x,y,w,h)=>B[n]??=(()=>{const c=document.createElement("canvas");c.width=Math.ceil(w*s);c.height=Math.ceil(h*s);const q=c.getContext("2d");q.imageSmoothingQuality="high";q.setTransform(s,0,0,s,0,0);q.drawImage(im,x,y,w,h,0,0,w,h);return c})();
// slow: a full-screen sheet for things that drift slowly, painted again only when its turn comes; m is room at the sides
const slow=(n,turn,m,opaque,f,high=cv.height)=>{let L=B[n];if(!L){const c=document.createElement("canvas");c.width=cv.width+2*m;c.height=Math.max(1,Math.min(cv.height,high));L=B[n]=c.getContext("2d",{alpha:!opaque});turn=true}if(turn||calm.matches){const o=g;g=L;g.setTransform(1,0,0,1,0,0);if(!opaque)g.clearRect(0,0,L.canvas.width,L.canvas.height);f();g=o}return L.canvas};
const EDGE={c1:[32,28,1010,407],c2:[10,76,789,245],c3:[164,5,509,189],c4:[20,21,903,251]};
function size(){const w=innerWidth,h=innerHeight;W=w;H=h;K=Math.max(w/1920,h/1080)*1.03;const d=Math.min(devicePixelRatio||1,Math.sqrt(1.9e6/(w*h)))*q;cv.width=Math.round(w*d);cv.height=Math.round(h*d);B={}}
// the wallpaper is only kept in memory while the menu is open
const fetch_=()=>Promise.all(N.map(n=>new Promise(r=>{const i=new Image;i.onload=()=>{const f=()=>{if(on||!shown)I[n]=i;r()};i.decode().then(f,f)};i.onerror=r;i.src=`img/home/${n}.webp`})));let shown=false,load_=fetch_();
// the crown leans in the wind around the top of the trunk, in slices so that the outer branches move most
function leaves(name,p,k,s,near,vw){const im=I[name];if(!im)return;const M=g.getTransform(),n=11,w=im.width/n,from=Math.max(0,Math.min(im.width-20,near-790)),to=Math.max(from+20,Math.min(im.width,near+vw-730)),c=fit_(name,im,s,from,0,to-from,580),o=Math.round(from*s);
  for(let i=0;i<n;i++){const far=1-i/n,a=Math.round(i*w*s),b=Math.round((i+1)*w*s),A=Math.max(a,o),Z=Math.min(b+1,o+c.width);if(Z<=A)continue;const y=(Math.sin(t*1.1+p-i*.42)*5+Math.sin(t*2.3+p-i*.9)*1.8)*k*(.35+far),y2=(Math.sin(t*1.1+p-(i+1)*.42)*5+Math.sin(t*2.3+p-(i+1)*.9)*1.8)*k*(.35+1-(i+1)/n),m=(y2-y)*s/(b-a);
  g.setTransform(1,m,0,1,M.e+760*s+A,M.f+y*s+m*(A-a));g.drawImage(c,A-o,0,Z-A,c.height,0,0,Z-A,c.height)}g.setTransform(M)}
function draw(){const d=cv.width/W,s=K*d,vw=W/K,vh=H/K,top=Math.max(0,(1080-vh)*(vw>1500?.72:.5)),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sway=sw_=Math.sin(t*.16)*5+px,
  far=cl(712-.36*vw,0,1920-vw)*(vw<1500)+(vw>=1500?(1920-vw)/2:0),near=vw<1500?cl(1560-.6*vw,0,1920-vw):(1920-vw)/2;
  tick++;const M0=Math.ceil(20*s),leaf=(n,p,k,turn)=>{if(!I[n])return;const c=slow(n+"_",turn,M0,false,()=>{g.setTransform(s,0,0,s,Math.round(-near*s)+M0,Math.round(-top*s));leaves(n,p,k,s,near,vw)},Math.ceil((604-top)*s));g.setTransform(1,0,0,1,0,0);g.drawImage(c,Math.round((-near-sway*1.5)*s)-Math.round(-near*s)-M0,0);at(near,1.5)};
  const at=(x,k)=>g.setTransform(s,0,0,s,Math.round((-x-sway*k)*s),Math.round(-top*s));
  const[,mr,mg,mb,warm,dark]=calm.matches?KEYS[0]:hour();
  const back=slow("back",tick%2===0,0,true,()=>{
  if(I.sky)lay("sky",far*.4,.1,s,top,0,q=>q.drawImage(I.sky,0,0,1920,1080));at(far*.4,.1);if(!I.sky){g.fillStyle="#3f9ade";g.fillRect(-50,-50,2100,1200)}
  if(warm>.01){const m=g.createLinearGradient(0,0,0,700);m.addColorStop(0,`rgba(96,84,168,${warm*.55})`);m.addColorStop(.55,`rgba(255,150,120,${warm*.75})`);m.addColorStop(1,`rgba(255,214,140,${warm*.95})`);g.fillStyle=m;g.fillRect(-50,-50,2100,1000)}
  g.globalAlpha=1-dark*.6;at(far*.6,.3);for(const c of clouds){const i=I[c.n];if(!i)continue;const L=2300+i.width,x=((c.x+t*c.v+i.width+60)%L+L)%L-i.width-60;const[a,b,w,h]=EDGE[c.n];if((x+a+w-far*.6)*s<-40||(x+a-far*.6)*s>cv.width+40)continue;const o=fit_(c.n,i,s,a,b,w,h);g.drawImage(o,x+a,c.y+b+Math.sin(t*.12+c.x)*3,o.width/s,o.height/s)}g.globalAlpha=1;
  // birds cross the sky every so often
  const bx=(t*46)%3000-300;g.strokeStyle="#fff";g.lineCap="round";for(const b of birds){const x=bx+b.x,y=215+b.y+Math.sin(t*.5)*26,f=Math.sin(t*8+b.p),z=8.5*b.s;g.lineWidth=2.6*b.s;g.beginPath();g.moveTo(x-z*1.5,y-f*z*.75);g.quadraticCurveTo(x-z*.6,y-z*.45-f*2,x,y);g.quadraticCurveTo(x+z*.6,y-z*.45-f*2,x+z*1.5,y-f*z*.75);g.stroke()}
  at(far,.6);if(I.land){for(const[x,y,l,c]of flags){g.fillStyle=c;g.beginPath();g.moveTo(x,y);const w=j=>Math.sin(t*5-j*3.4+x)*l*.11*j;for(let j=0;j<=6;j++)g.lineTo(x+l*j/6,y+w(j/6)+j/6*l*.12);for(let j=6;j>=0;j--)g.lineTo(x+l*j/6,y+l*.42-j/6*l*.12+w(j/6));g.fill()}
    lay("land",far,.6,s,top,249,q=>q.drawImage(I.land,0,0));at(far,.6);
    g.save();g.beginPath();g.rect(0,705,1920,400);g.clip();for(let i=0;i<3;i++){const x=((t*(13+i*3)+i*820)%2700)-400,y=770+i*75,m=g.createRadialGradient(0,0,0,0,0,1);m.addColorStop(0,"rgba(14,50,96,.30)");m.addColorStop(.6,"rgba(14,50,96,.2)");m.addColorStop(1,"rgba(14,50,96,0)");g.save();g.translate(x,y);g.scale(330,46+i*16);g.fillStyle=m;g.fillRect(-1,-1,2,2);g.restore()}g.restore()}});
  g.setTransform(1,0,0,1,0,0);g.drawImage(back,0,0);at(far,.6);const FM=g.getTransform();
  at(near,1.5);if(I.left&&I.right)lay("near",near,1.5,s,top,502,q=>{q.drawImage(I.left,0,0);q.drawImage(I.right,960,0)});at(near,1.5);leaf("leafA",0,.8,tick%4===1);if(I.tree)lay("tree",near,1.5,s,top,0,q=>q.drawImage(I.tree,860,0));
  at(near,1.5);if(I.ren){const f=(t*10|0)%16;if(B.ren_!==f){B.ren_=f;const c=B.ren??=Object.assign(document.createElement("canvas"),{width:Math.ceil(440*s),height:Math.ceil(400*s)}),q=c.getContext("2d");q.imageSmoothingQuality="high";q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,c.width,c.height);q.drawImage(I.ren,f*440,0,440,400,0,0,440*s,400*s)}const M=g.getTransform();g.setTransform(1,0,0,1,Math.round(M.e+1320*s),Math.round(M.f+463*s));g.drawImage(B.ren,0,0);g.setTransform(M)}leaf("leafB",1.7,1.2,tick%4===3);
  const M=g.getTransform();for(const b of grass){if(b.x<near-90||b.x>near+vw+90)continue;const gust=Math.sin(t*1.5-b.x*.0052)*.5+Math.sin(t*2.7-b.x*.013+b.y)*.24+.16;g.setTransform(M.a*b.s,0,-gust*.32*M.a*b.s,M.a*b.s,M.e+b.x*M.a,M.f+b.y*M.a);g.drawImage(T[b.k],-55,-120)}g.setTransform(M);
  for(const p of petals){const x=(p.x+t*p.v)%2040-60,y=300+((p.y-300+t*p.d+Math.sin(t*.9+p.p)*26)%800+800)%800;g.save();g.translate(x,y);g.rotate(t*1.3+p.p);g.scale(1,.45+.4*Math.sin(t*2.2+p.p));g.fillStyle=p.c;g.beginPath();g.ellipse(0,0,p.s,p.s*.62,0,0,7);g.fill();g.restore()}
  // light: sun through the branches by day, windows and fireflies by night
  const sun=(1-dark)*(1-warm*.35);if(sun>.05){const L=B.sun??=Object.assign(document.createElement("canvas"),{width:Math.ceil(720*s/3),height:Math.ceil(780*s/3)});if(tick%8===2||!L.on||calm.matches){L.on=1;const q=L.getContext("2d"),z=s/3;q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation="source-over";q.clearRect(0,0,L.width,L.height);q.setTransform(z,0,0,z,-1160*z,-120*z);q.globalCompositeOperation="lighter";
    for(let i=0;i<4;i++){const a=sun*(.075+.045*Math.sin(t*.35+i*1.9)),x=1180+i*118+Math.sin(t*.13+i)*14,m=q.createLinearGradient(x,120,x+230,900);m.addColorStop(0,"rgba(255,236,170,0)");m.addColorStop(.35,`rgba(255,236,170,${a})`);m.addColorStop(1,"rgba(255,236,170,0)");q.fillStyle=m;q.beginPath();q.moveTo(x,120);q.lineTo(x+46,120);q.lineTo(x+320,900);q.lineTo(x+205,900);q.fill()}}
    g.globalCompositeOperation="lighter";g.drawImage(L,1160,120,L.width*3/s,L.height*3/s);g.globalCompositeOperation="source-over"}
  if(mr+mg+mb<764){g.globalCompositeOperation="multiply";g.setTransform(1,0,0,1,0,0);g.fillStyle=`rgb(${mr|0},${mg|0},${mb|0})`;g.fillRect(0,0,cv.width,cv.height);g.globalCompositeOperation="source-over"}
  if(dark>.05){g.setTransform(M);g.fillStyle="#fff";for(const a of stars){if(a.x>near*.9+1010||a.y>330)continue;g.globalAlpha=dark*(.5+.4*Math.sin(t*1.7+a.p));g.fillRect(a.x,a.y,a.s,a.s)}
    const X=vw<900?near+vw*.16:near+vw*.30,Y=vw<900?250:120;g.globalAlpha=dark*.5;g.drawImage(glow,X-120,Y-120,240,240);g.globalAlpha=dark;g.fillStyle="#fffbe8";g.beginPath();g.arc(X,Y,34,0,7);g.fill();g.fillStyle="#e6e0d2";for(const[a,b,r]of[[-10,-8,8],[12,6,6],[-4,14,5]]){g.beginPath();g.arc(X+a,Y+b,r,0,7);g.fill()}
    g.globalCompositeOperation="lighter";g.setTransform(FM);lamps.forEach(([x,y],i)=>{const a=Math.max(0,Math.min(1,dark*1.9-(i*7%19)/19*.8))*(.85+.15*Math.sin(t*7+i*2));if(!a)return;g.globalAlpha=a*.55;g.drawImage(glow,x-15,y-15,30,30);g.globalAlpha=a;g.fillStyle="#ffd98a";g.fillRect(x-1.6,y-5,3.2,10)});
    g.setTransform(M);for(const f of flies){const u=t*.35+f.p,a=dark*Math.max(0,Math.sin(t*1.6+f.p*3));if(a<.03)continue;g.globalAlpha=a;const x=f.x+Math.sin(u)*f.r*2,y=f.y+Math.cos(u*1.4)*f.r;g.drawImage(glow,x-13,y-13,26,26)}g.globalAlpha=1;g.globalCompositeOperation="source-over"}}
/* quiet outdoor sound while Sound is on: wind, a few birds or crickets, under the title music */
let air=null;
function hush(){if(!air)return;const a=air;air=null;clearTimeout(a.t);a.out.gain.setTargetAtTime(0,ac.currentTime,.25);setTimeout(()=>{a.wind.stop();a.out.disconnect()},1400)}
function listen(){if(!on||!sound||document.hidden)return hush();if(air)return;try{Sound_.wake();const out=ac.createGain();out.gain.value=0;out.gain.setTargetAtTime(1,ac.currentTime,1);out.connect(Sound_.air||ac.destination);
  const b=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate),d=b.getChannelData(0);let v=0;for(let i=0;i<d.length;i++){v=v*.985+(Math.random()*2-1)*.05;d[i]=v*Math.min(1,i/4000,(d.length-i)/4000)}const wind=ac.createBufferSource(),f=ac.createBiquadFilter(),q=ac.createGain();wind.buffer=b;wind.loop=true;f.type="lowpass";f.frequency.value=620;q.gain.value=.16;wind.connect(f).connect(q).connect(out);wind.start();air={out,wind,q,t:0};
  const note=(fr,at_,len,vol,type,to)=>{const o=ac.createOscillator(),e=ac.createGain();o.type=type;o.frequency.setValueAtTime(fr,at_);if(to)o.frequency.exponentialRampToValueAtTime(to,at_+len*.8);e.gain.setValueAtTime(0,at_);e.gain.linearRampToValueAtTime(vol,at_+.015);e.gain.exponentialRampToValueAtTime(.0004,at_+len);o.connect(e).connect(out);o.start(at_);o.stop(at_+len+.05)};
  const beat=()=>{if(!air)return;const T0=ac.currentTime+.05,dark=hour()[5];air.q.gain.setTargetAtTime(.10+Math.random()*.12,T0,1.2);
    if(Math.random()<.3)for(let i=0,k=2+Math.random()*3|0;i<k;i++)dark>.5?note(4100,T0+i*.09,.05,.006,"sine"):note(2300+Math.random()*900,T0+.3+i*.16,.12,.012,"sine",3300+Math.random()*700);air.t=setTimeout(beat,620+(Math.random()*3|0)*310)};beat()}catch{air=null}}
document.addEventListener("visibilitychange",listen);
const pace_=pacer(v=>{q=v;size()});
function loop(now){if(!on)return;raf=requestAnimationFrame(loop);if(document.hidden||$("chars").open||$("cuts")?.open){last=now;return}const dt=now-last;last=now;if(calm.matches&&t>0&&!box.dataset.dirty)return;delete box.dataset.dirty;t+=Math.min(.05,dt/1000)||.001;px+=(tx-px)*.05;pace_(dt);draw()}
/* the buttons. Story mode is closed for now: set STORY to true to open it again (or add ?story to the address to test it). Saved campaigns are kept. */
const STORY=/[?&]story\b/.test(location.search);
if(!STORY)for(const i of["hgo","hnew","hchap","hload"])$(i).remove();else $("hstory").remove();
function paint(){if(!STORY){$("hspire").classList.add("go");return}const s=S&&S.ready&&!over?S:null,b=$("hgo");b.hidden=!s;if(s)$("hinfo").textContent=`Chapter ${(s.ch||0)+1}, ${s.camp?"at camp":s.begun?`turn ${s.turn}`:"ready"}`;$("hnew").classList.toggle("go",!s)}
function open(){if(on)return;on=true;if(shown&&!I.sky)fetch_().then(()=>{box.dataset.dirty=1});shown=true;if(!T)plant();size();paint();box.showModal();box.classList.remove("in");void box.offsetWidth;box.classList.add("in");listen();last=performance.now();box.dataset.dirty=1;loop(last);(!STORY?$("hspire"):$("hgo").hidden?$("hnew"):$("hgo")).focus({preventScroll:true})}
function close(){on=false;for(const n of N)delete I[n];B={};cancelAnimationFrame(raf);hush();if(box.open)box.close();cam&&fit();if(!calm.matches)$("stage").animate([{opacity:0},{opacity:1}],{duration:450,easing:"ease-out"})}
box.addEventListener("pointerdown",()=>listen());box.addEventListener("cancel",e=>e.preventDefault());box.addEventListener("pointermove",e=>{if(e.pointerType==="mouse")tx=(e.clientX/W-.5)*-14});
addEventListener("resize",()=>{if(on){size();draw();box.dataset.dirty=1}});load_.then(()=>{box.dataset.dirty=1});
if(!STORY)$("hstory").onclick=()=>{const b=$("hstory"),t=b.querySelector("small");blip(180,.12,"triangle",130);t.textContent="Not open yet";clearTimeout(b.t);b.t=setTimeout(()=>t.textContent="Coming soon",2200);if(!calm.matches)b.animate([{translate:"0"},{translate:"-5px"},{translate:"5px"},{translate:"-3px"},{translate:"0"}],{duration:260})};
else{$("hgo").onclick=()=>{blip(520,.2,"triangle",1040);close();if(S.camp)return Campaign.open();if(!S.ready)return builder();say("Your turn");$("map").focus({preventScroll:true})};
$("hnew").onclick=()=>{blip(520);close();reset()};$("hchap").onclick=()=>{blip(520);$("chapl").innerHTML=Campaign.NAMES.map((n,i)=>`<button data-ch="${i}"><b>${i+1}</b><span>${n}<small>${Campaign.BOSS[i]}</small></span></button>`).join("");$("chaps").showModal()};$("chapx").onclick=()=>$("chaps").close();$("chapl").onclick=e=>{const b=e.target.closest("[data-ch]");if(!b)return;blip(520);$("chaps").close();const i=+b.dataset.ch;close();if(!i)return reset();const s=Campaign.from(i);window.Saves_?.shelve();reset(s)};$("hload").onclick=()=>{blip(520);Saves.open()}}$("hpeople").onclick=()=>{blip(520);Chars.open()};
$("hsound").onclick=()=>{$("sound").click();$("hsound").setAttribute("aria-pressed",sound);listen()};
$("homeb").onclick=()=>{$("menu").close();if(fight||walking||phase!=="own"||running&&auto){if(auto)setAuto(false);log("The main menu opens once this move is over.");const go=()=>{if(over||!fight&&!walking&&phase==="own"){save();open()}else setTimeout(go,300)};return go()}save();open()};
return{open,close,paint(){if(on){paint();$("hsound").setAttribute("aria-pressed",sound)}},get on(){return on},get t(){return t},set t(v){t=v},draw}})();
window.Home_=Home;
