"use strict";
/* Wings that beat, painted here pixel by pixel: the demon's own pair, and wings of light, fire or shadow that open on a hero for the length of one skill.
   Twelve pictures each, made the first time somebody needs them. Everything is drawn behind the body. */
const Wings=(()=>{const{sin,cos,PI,min,max,abs,hypot}=Math,N=12,Q=1.5,W=92,H=112,OX=8,OY=70,sets={},hash=(a,b)=>{const q=sin(a*127.1+b*311.7)*43758.5453;return q-Math.floor(q)},rad=a=>a*PI/180;
const hex=c=>typeof c==="string"?c:`rgb(${c.map(v=>v|0).join()})`;
/* kind: [leather or feathers, colours from the edge to the heart] */
const KIND={demon:["bat",["#050308","#160e16","#2a1620","#48202a","#6c6670","#b8b0b4","#ff5a30","#c01c20"]],red:["bat",["#180406","#3a080c","#6c1014","#a81c1c","#7c5c58","#f0d0b8","#ffb060","#ff4028"]],white:["feather",["#3c4a68","#7c8cb0","#b4c0dc","#dce4f4","#f4f6ff","#ffffff"]]};
const pal=k=>KIND[k]?.[1]||(Brush.PAL[k]||Brush.PAL.light).map(hex),HOT=/^(fire|violet|azure|crimson|bolt|star)$/;
// the bones of one wing, shoulder at 0,0, opening to the right. f: how high it is, g: the same a moment later, for the tip
const bones=(f,g,bat)=>{const a1=rad(-58-17*f),a2=rad(-34-27*f),E=[cos(a1)*23,sin(a1)*23],w=[E[0]+cos(a2)*25,E[1]+sin(a2)*25],b=rad(-8-25*g),T=(bat?[[-16,38],[20,42],[55,40],[92,33]]:[]).map(([d,l])=>[w[0]+cos(b+rad(d))*l,w[1]+sin(b+rad(d))*l]);return{E,w,T,b}};
const make=(k,i)=>{const[t]=KIND[k]||["feather"],C=pal(k),c=document.createElement("canvas");c.width=W*Q;c.height=H*Q;const g=c.getContext("2d",{willReadFrequently:true}),p=i/N*2*PI,f=sin(p),{E,w,T,b}=bones(f,sin(p-.95),t==="bat");g.scale(Q,Q);g.translate(OX,OY);g.lineCap=g.lineJoin="round";
 const line=(L,z,s)=>{g.strokeStyle=s;g.lineWidth=z;g.beginPath();g.moveTo(...L[0]);for(const q of L.slice(1))g.lineTo(...q);g.stroke()};
 if(t==="bat"){const root=[2,21],P=[...T,root],cut=(a,b,n)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],q=n===3?E:w;return[m[0]+(q[0]-m[0])*.44,m[1]+(q[1]-m[1])*.44]};
  const skin=()=>{g.beginPath();g.moveTo(0,0);g.lineTo(...E);g.lineTo(...w);g.lineTo(...P[0]);for(let n=0;n<4;n++)g.quadraticCurveTo(...cut(P[n],P[n+1],n),...P[n+1]);g.closePath()};
  skin();g.fillStyle=C[1];g.fill();g.save();skin();g.clip();
  // each sheet of skin is darkest against its bone and catches light in the middle
  for(let n=0;n<4;n++){const a=P[n],z=P[n+1],o=n===3?E:w,m=[(a[0]+z[0])/2,(a[1]+z[1])/2];for(const[q,s]of[[.66,C[2]],[.34,C[3]]]){g.fillStyle=s;g.beginPath();g.moveTo(o[0]+(m[0]-o[0])*.12,o[1]+(m[1]-o[1])*.12);g.lineTo(m[0]+(a[0]-m[0])*q,m[1]+(a[1]-m[1])*q);g.lineTo(m[0]+(z[0]-m[0])*q*.7,m[1]+(z[1]-m[1])*q*.7);g.fill()}
   for(const u of[.3,.62])line([[o[0]+(a[0]-o[0])*.35,o[1]+(a[1]-o[1])*.35],[o[0]+(a[0]+(z[0]-a[0])*u-o[0])*.8,o[1]+(a[1]+(z[1]-a[1])*u-o[1])*.8]],.7,C[1])}
  // the torn edge still burns
  g.globalCompositeOperation="source-atop";for(let n=0;n<4;n++){const q=cut(P[n],P[n+1],n);for(let j=1;j<14;j++){const u=j/14,x=(1-u)**2*P[n][0]+2*u*(1-u)*q[0]+u*u*P[n+1][0],y=(1-u)**2*P[n][1]+2*u*(1-u)*q[1]+u*u*P[n+1][1],h=hash(n*14+j,i);if(h>.25){g.fillStyle=h>.72?C[6]:C[7];g.fillRect(x-1.1,y-1.1,2.2,2.2)}}}g.restore();
  for(const q of T)line([w,q],2.6,C[0]);line([[0,0],E,w],6.4,C[0]);line([[0,0],E,w],4.2,C[2]);line([[0,-.8],[E[0]-.6,E[1]-.9],[w[0],w[1]-.9]],1.5,C[4]);for(const q of T)line([w,[w[0]+(q[0]-w[0])*.93,w[1]+(q[1]-w[1])*.93]],1.1,C[4]);
  line([w,[w[0]+1,w[1]-8]],3.4,C[0]);line([w,[w[0]+1,w[1]-7.4]],1.6,C[5]);for(const q of T){g.fillStyle=C[5];g.fillRect(q[0]-.9,q[1]-.9,1.8,1.8)}}
 else{const hot=HOT.test(k),feather=(x,y,a,l,z,s,n)=>{const j=hot?sin(p*2+n*1.7)*.10+(hash(n,i)-.5)*.12:sin(p-n*.25)*.03;if(hot)l*=.9+.22*hash(n*3,i);g.save();g.translate(x,y);g.rotate(a+j);for(const[q,c_]of[[1.5,C[s?1:0]],[0,C[s]],[-1.25,C[s+1]]]){const r=z+q;if(r<.5)continue;g.fillStyle=c_;g.beginPath();g.moveTo(-1,-r*.55);g.quadraticCurveTo(l*.5,-r*1.15,l+q*.8,hot?r*.5:0);g.quadraticCurveTo(l*.62,r*1.15,-1,r*.7);g.fill()}if(!hot)line([[2,0],[l*.8,0]],.6,C[min(5,s+2)]);g.restore()},on=(u)=>u<.5?[E[0]*u*2,E[1]*u*2]:[E[0]+(w[0]-E[0])*(u*2-1),E[1]+(w[1]-E[1])*(u*2-1)];
  // long ones first, from the body out to the tip, then the two shorter rows over them
  for(let n=0;n<7;n++){const u=.1+n/7*.8;feather(...on(u),rad(98-n*7)-.35*sin(p-.5)*u,25+n*2.1,3.5,2,n)}
  for(let n=0;n<8;n++)feather(...on(.9+n*.014),b+rad(62-n*12),33+n*1.1-(n===7?5:0),3.3,2,n+9);
  for(let n=0;n<9;n++){const u=.06+n/9*.9;feather(...on(u),rad(92-n*9)-.35*sin(p-.5)*u,14+n*.7,3.1,3,n+20)}
  for(let n=0;n<10;n++){const u=.04+n/10*.96;feather(...on(u),rad(84-n*8)-.3*sin(p-.5)*u,7.5,2.7,4,n+40)}
  line([[0,0],E,w],3.6,C[3]);line([[0,-.6],[E[0],E[1]-.6],[w[0],w[1]-.6]],1.9,C[5])}
 const I=g.getImageData(0,0,c.width,c.height),d=I.data;for(let q=3;q<d.length;q+=4)d[q]=d[q]>118?255:0;g.putImageData(I,0,0);const o=document.createElement("canvas");o.width=c.width;o.height=c.height;o.getContext("2d").drawImage(c,0,0);c.width=c.height=0;return o};
const get=(k,i)=>{const L=sets[k]??=[];return L[i]??=make(k,i)},warm=k=>{for(let i=0;i<N;i++)setTimeout(()=>get(k,i),60+i*45)};
// both wings at once. d: 1 when the body looks left; o: 0 closed, 1 open; beat: where in the stroke
const pair=(g,k,x,y,d,z,o,beat)=>{if(o<=.02)return;const i=((beat*N|0)%N+N)%N,c=get(k,i),S=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;for(const[s,sx,sy,dx]of[[-1,.78,.94,-5],[1,1,1,3]]){g.save();g.translate(x+d*dx*z,y);g.scale(d*s*sx*z*(.35+.65*o),sy*z*(.55+.45*o));g.rotate((1-o)*1.05);g.drawImage(c,-OX,-OY,W,H);g.restore()}g.imageSmoothingEnabled=S};
/* ---- who wears them ---- */
// where the back is in each of the demon's pictures, in parts of the picture: across, down
const BACK=[[.66,.27],[.6,.2],[.61,.2],[.61,.2],[.58,.2],[.6,.33],[.59,.24],[.6,.24],[.5,.28],[.55,.22],[.63,.28],0,[.55,.22],[.55,.2],[.6,.25],[.52,.19],[.55,.19],[.59,.2],[.54,.24],[.57,.25],[.34,.28],[.56,.24],[.64,.24],[.54,.26],[.66,.27],[.56,.22],[.57,.21],[.55,.21],[.58,.32],[.58,.23],[.58,.25],[.64,.26],[.54,.28],[.55,.25],[.57,.26],[.5,.28]];
const demon=m=>m?.art==="vargdemon",up=m=>Puppet.has("vargdemon",coat_(m),DYE[coat_(m)]);
const nowAt=(v,i)=>{const R=Puppet.R[up(v.m)];if(!R?.sheet)return null;const an=v.an,q=R.sq.vargdemon,n=an[0]==="@"?parseInt(an[1],36):parseInt((q[an]||q.idle)[min(i,(q[an]||q.idle).length-1)],36),b=R.sheet[n],P=BACK[n];if(!P)return[n];const e=evenly("vargdemon");return[n,(P[0]*b[2]-b[4])/R.k*e,(P[1]*b[3]-b[5])/R.k*e]};
// which skills open a pair, and of what. For now only Mira and Celeste
const SKILL={"mira:special":"white","mira_a0:own":"light","mira_a1:own":"white","celeste:special":"petal","celeste_a0:own":"star","celeste_a1:own":"white"};
const kindOf_=(m,sk)=>demon(m)||riding(m)?null:SKILL[m.cls+(rankOf(m)?"_a"+m.adv:FOOT[m.cls]?"_f":"")+":"+sk]||null;
const open=(v,k,now)=>{v.wing={k,t:now,end:0}},shut=(v,now)=>{if(v.wing&&!v.wing.end)v.wing.end=now};
// called for every body, before it is drawn
const wear=(g,v,i,X,Y,now,calm)=>{const d=v.flip?-1:1;if(demon(v.m)){const P=nowAt(v,i);if(!P)return;const w=v.wgs??={o:0,b:0,t:now,x:P[1]||0,y:P[2]||-30},dt=min(60,max(0,now-w.t));w.t=now;const busy=/^(attack|combo|special|crit|counter|air|run|dash|back|jump|@)/.test(v.an),want=P.length<2||v.to<=0?0:v.fold?.01:busy||v.huge?1:.84;w.o+=(want-w.o)*min(1,dt/(want?150:220));w.b+=calm?0:dt/(busy?620:1500);w.h=(w.h||0)+((v.huge?1:0)-(w.h||0))*min(1,dt/180);if(P.length>1){const q=min(1,dt/55);w.x+=(P[1]-w.x)*q;w.y+=(P[2]-w.y)*q}pair(g,"demon",X+d*w.x*v.big,Y+w.y*v.big,d,.76*v.big*(1+.03*sin(w.b*2*PI))*(1+.08*w.h),w.o,w.b);return}
 const w=v.wing;if(!w)return;const a=min(1,(now-w.t)/260),e=w.end?1-min(1,(now-w.end)/300):1;if(!e||now-w.t>9000){v.wing=null;return}const o=(1-(1-a)**3*(1+1.2*a))*e,A=g.globalAlpha;g.globalAlpha=A*min(1,a*3)*min(1,e*2);pair(g,w.k,X+d*3*v.big,Y-33*v.big,d,.66*v.big*evenly(sheet(v.m)),o,calm?.25:(now-w.t)/640);g.globalAlpha=A};
Brush.extra.push(()=>{const C=Props.cast||[];if(C.some(m=>m.cls==="boss"&&m.name==="Varg")){warm("demon");for(const n of["flame","blast","pillar","boom"])setTimeout(()=>Vfx.get(n,"hell"),1500)}for(const m of C)for(const k in SKILL){const c=m.cls+(rankOf(m)?"_a"+m.adv:FOOT[m.cls]?"_f":"");if(k.startsWith(c+":"))setTimeout(()=>warm(SKILL[k]),1200)}return[]});
return{pair,wear,open,shut,demon,up,kindOf:kindOf_,KIND,SKILL,get}})();
window.Wings=Wings;
/* ==== what he does once he has changed ==== */
const DEMON=(()=>{const{min,max,sin,cos,PI,random}=Math,rnd=(a,b)=>a+(b-a)*random(),mid=T=>[T.reduce((a,t)=>a+t.x,0)/T.length,T.reduce((a,t)=>a+t.y,0)/T.length];
const claws=(K,x,y,a,z=1)=>{for(const i of[-1,0,1])K.cut(x+i*10*z,y+i*3,a,58*z,380);K.strip("claw","hell",x,y+18,{z:1.35*z,d:-K.s})};
// a row of black fire along the ground, spreading from the first point to the second
const burn=(K,x0,y0,x1,y1,ms,z=1)=>{const n=max(3,Math.round(Math.abs(x1-x0)/17));K.S("flame",{rate:.5,vol:.7});K.fx(ms,(k,g,t)=>{const q=Vfx.get("flame","hell");if(!q)return;for(let i=0;i<=n;i++){const u=min(1,max(0,k*5-i/n*1.6)),h=u*min(1,(1-k)*4)*z*(.42+.16*sin(i*2.7+1));if(h<.05)continue;Vfx.draw(g,q,(t/62|0)+i*5,x0+(x1-x0)*i/n,y0+(i%2?2:-2),(i%2?-1:1)*(.3+h*.5),h)}})};
return{
 // he comes down the whole line on his wings, one hand in the ground, and the furrows catch fire behind him
 async furrows(K){const{T,s,v}=K,[cx,cy]=mid(T),X=T.map(t=>t.x),lo=min(...X),hi=max(...X),a=s>0?hi+80:lo-80,b=s>0?lo-64:hi+64;K.el("hell");K.look([v,...T]);K.dim(.45);K.P(12);K.S("charge",{rate:.55});await K.w(300);K.P(16);K.S("wings",{rate:.55,every:0});K.dust();const u=K.rise(74,300);await K.to(a,cy+1,300);await u;K.P(8);K.S("roar",{rate:.8});await K.w(330);K.P(13);K.S("wings",{rate:.8,every:0});
  await K.fall(150);K.S("heavy",{rate:.6});K.quake(140);const L=T.slice().sort((p,q)=>(q.x-p.x)*s);let n=0;K.P(17);burn(K,a,cy+5,b,cy+5,1700,1.35);const go=K.to(b,cy+1,520,1);for(const t of L){while(K.ok()&&(v.x-t.x)*s>6)await K.tick();claws(K,t.x,t.y-26,n%2?-.5:.5,.9);K.S("claw",{rate:.7+n*.05,every:0});Shards.fly("quake",t.x,t.y,6,K.now_(),1);K.hit(t,0,3);n++}await go;
  K.face(cx);K.P(18);K.dust();await K.w(230);K.P(8);K.S("flame",{rate:.45});await K.w(200);for(const t of T){K.strip("pillar","hell",t.x,t.y+3,{z:1.05});K.hit(t,1,3);K.toss(t,26,340)}K.quake(170);await K.w(170);for(const t of T)K.finish(t);await K.w(480)},
 // he takes one of them up with him, and only he means to land
 async lands(K){const t=K.T[0],{s,v}=K;K.el("hell");K.look([v,t]);K.dim(.5);K.P(15);K.S("growl"in(window.NOISE||{})?"growl":"roar",{rate:.7,vol:.6});await K.w(300);K.P(13);K.S("wings",{rate:.9,every:0});await K.to(t.x+s*22,t.y+1,170,1);K.P(22);K.S("claw",{rate:.7});claws(K,t.x,t.y-26,.3,.8);K.hit(t,0,5);await K.w(150);
  K.P(5);K.S("wings",{rate:.5,every:0});const h=K.roof(v,92);K.toss(t,h*.96,1180);burn(K,t.x-20,t.y+4,t.x+20,t.y+4,1100,1.2);await K.rise(h,430);for(let i=0;i<2;i++){K.P(i?6:19);claws(K,t.x,t.y-h*.9-20,i?-.6:.6,.8);K.S("claw",{rate:.9+i*.1,every:0});K.hit(t,i+1,5);await K.w(120)}K.P(8);await K.w(100);
  K.P(17);K.S("wings",{rate:1,every:0});K.at(t.x+s*6,t.y+2);await K.fall(210);K.P(18);K.S("great",{rate:.5});K.S("heavy",{rate:.5,every:0});K.strip("boom","hell",t.x,t.y+4,{z:1.25});K.crack(t.x,t.y,58);Shards.fly("quake",t.x,t.y,16,K.now_(),1.3);K.quake(280);K.freeze(70);K.hit(t,3,5);for(const d of[-1,1])burn(K,t.x+d*14,t.y+4,t.x+d*96,t.y+4,1000,1.2);await K.w(260);K.P(7);claws(K,t.x,t.y-22,-.4,1.1);K.finish(t);await K.w(500)},
 // both fists go into the ground here, and come up over there
 async hands(K){const{T,s,v}=K,[cx,cy]=mid(T),X=T.map(t=>t.x),hi=s>0?max(...X):min(...X);K.el("hell");K.look([v,...T]);K.dim(.5);K.P(16);K.S("wings",{rate:.8,every:0});K.dust();const u=K.rise(46,230);await K.to(hi+s*66,cy+1,260);await u;K.P(10);K.S("roar",{rate:.75});await K.w(160);await K.fall(100);K.P(18);K.S("heavy",{rate:.5});K.quake(200);K.crack(v.x-s*10,v.y+3,44);Shards.fly("quake",v.x-s*14,v.y,12,K.now_(),1.1);burn(K,v.x-s*16,cy+5,(s>0?min(...X):max(...X))-s*30,cy+5,2100,1);await K.w(300);
  const L=T.slice().sort((p,q)=>(q.x-p.x)*s);for(const[i,t]of L.entries()){K.strip("hands","hell",t.x,t.y+5,{z:1.15});K.S("claw",{rate:.5+i*.06,every:0});K.crack(t.x,t.y+2,26);K.hit(t,0,4);await K.w(90)}await K.w(260);for(const t of T)K.hit(t,1,4);K.S("curse");await K.w(240);
  // and he pulls
  K.P(8);K.S("roar",{rate:.7,every:0});K.S("wings",{rate:.6,every:0});for(const t of T){K.strip("hands","hell",t.x,t.y+5,{z:1.45});K.toss(t,60,620);K.hit(t,2,4)}await K.w(330);K.P(17);await K.w(90);K.P(18);K.S("great",{rate:.5});K.quake(260);K.freeze(50);for(const t of T){K.strip("boom","hell",t.x,t.y+4,{z:1});K.hit(t,3,4);K.finish(t);await K.w(50)}await K.w(460)},
 // he holds on, and the fire goes the wrong way: out of them, and into him
 async hungry(K){const t=K.T[0],{s,v}=K;K.el("hell");K.look([v,t]);K.dim(.58);K.P(15);K.S("growl"in(window.NOISE||{})?"growl":"roar",{rate:.8,vol:.6});await K.w(240);K.P(13);K.S("wings",{rate:1,every:0});await K.to(t.x+s*46,t.y+2,150,1);K.P(20);K.S("claw",{rate:.6});claws(K,t.x,t.y-24,.2,.7);K.hit(t,0,5);K.quake(90);await K.w(170);K.P(22);K.toss(t,24,1500);K.S("charge",{rate:.45});
  const E=Array.from({length:22},(_,i)=>({at:i/22*.74,r:rnd(-1,1),h:rnd(10,38)}));K.fx(1250,(k,g,q)=>{const F=Vfx.get("flame","hell");if(!F)return;for(const[i,o]of E.entries()){const u=(k-o.at)/.24;if(u<=0||u>=1)continue;const e=u*u*(3-2*u),x=t.x+(v.x-t.x)*e,y=t.y-o.h-16-(1-e)*12-sin(u*PI)*26*o.r;Vfx.draw(g,F,(q/50|0)+i*3,x,y+8,s*.42*(1.15-u*.5),.42*(1.15-u*.5))}});
  for(let i=1;i<4;i++){await K.w(340);K.hit(t,i,5);K.S("flame",{rate:.5+i*.1,every:0});K.gather(260)}v.huge=K.now_();await K.w(150);K.P(35);K.S("roar",{rate:.65,every:0});K.strip("pillar","hell",v.x,v.y+4,{z:1.1});K.quake(150);await K.w(360);
  v.huge=0;K.P(6);await K.w(110);K.P(7);K.S("swingbig",{rate:.5});K.S("great",{rate:.5});claws(K,t.x,t.y-22,-.5,1.2);K.strip("boom","hell",t.x,t.y+4,{z:1.2});K.crack(t.x,t.y,46);K.quake(230);K.freeze(60);K.hit(t,4,5);K.push(t,46,300);burn(K,t.x,t.y+4,t.x-s*70,t.y+4,900,1);K.finish(t);await K.w(520)},
 // the whole sky is his wings. Black fire falls out of it, and then he does
 async big(K){const{T,s,v}=K,[cx,cy]=mid(T);K.el("hell");K.look([v,...T]);K.dim(.55);K.P(34);K.S("horn",{rate:.4});await K.w(420);K.P(16);K.S("wings",{rate:.5,every:0});K.dust();const u=K.rise(80,420);await K.to(cx+s*12,cy-4,420);await u;K.P(35);K.S("roar",{rate:.7});v.huge=K.now_();await K.w(560);
  const L=Array.from({length:14},(_,i)=>{const t=T[i%T.length];return[t.x+rnd(-30,30)*(i<T.length?.1:1),t.y+rnd(-5,7),i*72]});for(const[x,y,at]of L)K.fx(330,(k,g,q)=>{const Y=y-230*(1-k*k);Brush.fireball(g,x+s*40*(1-k*k),Y,9,PI/2+s*.18,q,"hell")},null,at);K.S("flame",{rate:.5});
  for(let i=0;i<3;i++){await K.w(i?300:340);K.S("fire",{rate:.6+i*.06,every:0});for(const t of T)K.hit(t,i,5);for(const t of T.filter((_,j)=>j%3===i%3))K.strip("blast","hell",t.x,t.y+3,{z:1.1})}
  K.P(5);await K.w(260);K.P(17);K.S("wings",{rate:.9,every:0});v.huge=0;await K.fall(190);K.P(18);K.S("great",{rate:.42});K.S("heavy",{rate:.42,every:0});K.crack(cx,cy,74);K.quake(360);K.freeze(80);K.strip("boom","hell",cx,cy+5,{z:1.5});Shards.fly("quake",cx,cy,22,K.now_(),1.5);for(const t of T){K.hit(t,3,5);K.toss(t,34,420)}await K.w(140);for(const t of T){K.strip("pillar","hell",t.x,t.y+3);K.finish(t)}await K.w(560)}}})();
/* his skills have other names when he is not himself */
const DEMON_N={"Every Sword He Took":"Black Weather","Warpath":"Bare Hands","Paid in Full":"Torn in Half"};
