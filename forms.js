"use strict";
/* Skills that change who stands where, and skills for a whole squad. The rules are in sim(); squad skills are played by centred() in stage.js */
(()=>{
const mv=(k,n,pw,area,f={})=>({n,an:"special",ap:2,pw,area:area||"one",f:{[k]:1,...f},show:k}),word=(n,area,f)=>({n,an:"special",ap:2,pw:0,area,f:{...f,once:1}});
for(const[c,s]of[
  ["casimir",mv("pull","Signed For",1.1)],["hunter",mv("pull","Come Here, You",.95)],["crocodile",mv("pull","Undertow",1.1)],["mirespider",mv("pull","Reel In",.95)],
  ["brannic",mv("push","Out by the Back",1.2)],["minotaur",mv("push","Door Breaker",1.2)],
  ["garrick",mv("scatter","Loose Feathers",.45,"all")],["owlhart",mv("scatter","Down Draft",.45,"all")],
  ["guard",word("Change of Guard","pals",{regroup:1,ward:1})],["alden",word("Form on Me","pals",{up:2,regroup:1})],["hilda",word("A Bell for Everyone","pals",{firm:2,ward:1})],
  ["boss",word("Black Muster","pals",{up:2,firm:1})],["shaman",word("Thin Blood","foes",{soft:2})],["orchex",word("Rattle and Moan","foes",{weak:2})]])CLS[c].sk.push(s);
/* a line thrown over the whole field: rope, chain, silk or marsh water. It bites, goes tight, and somebody comes flying */
const LINE={casimir:["#3a2a18","#ffd98a","chain"],hunter:["#3a2412","#e0b878","rope"],crocodile:["#123c38","#7ae0c0","water"],mirespider:["#585870","#ffffff","silk"]};
const pull=async K=>{const t=K.T[0],s=K.s,v=K.v,[c0,c1,kind]=LINE[v.m.cls]||LINE.hunter,[mx]=K.mid(),X=mx+s*46,o={u:0,x:0,y:0,sag:1};K.look([...K.T],1.03);K.P(33);await K.to(X,(v.y+t.y)/2,300);K.P(5);K.dim(.34);K.gather(260);K.S("swing",{rate:.75});await K.w(230);K.P(6);K.S({chain:"chain",rope:"rope",water:"lash",silk:"silk"}[kind]);
  const hand=()=>[v.x-s*17*v.big,v.y-27*v.big];o.on=1;K.fx(3000,(k,g)=>{if(!o.on)return;const[x0,y0]=hand(),x1=x0+(o.x-x0)*o.u,y1=y0+(o.y-y0)*o.u,N=kind==="chain"?26:30,P=i=>{const q=i/N;return[x0+(x1-x0)*q,y0+(y1-y0)*q-Math.sin(q*3.1416)*34*o.sag+Math.sin(q*9-k*70)*4*o.sag]};
    if(kind==="chain"){for(let i=0;i<=N;i++){const[x,y]=P(i);g.fillStyle=c0;g.fillRect(x-3.4,y-2.6,6.8,5.2);g.fillStyle=c1;i%2?g.fillRect(x-2.4,y-1.4,4.8,2.8):g.fillRect(x-1.2,y-2,2.4,4)}}
    else for(const[w,c,d]of kind==="silk"?[[3.4,c0,0],[1.5,c1,0],[1.1,c1,5],[1.1,c1,-5]]:kind==="water"?[[11,c0,0],[7,"#2a8c80",0],[2.6,c1,-2]]:[[4.6,c0,0],[2.4,c1,0]]){g.strokeStyle=c;g.lineWidth=w;g.lineCap="round";g.beginPath();for(let i=0;i<=N;i++){const[x,y]=P(i),q=y+d*Math.sin(i/N*3.1416);i?g.lineTo(x,q):g.moveTo(x,q)}g.stroke()}
    g.fillStyle=c1;g.beginPath();g.moveTo(x1-s*7,y1);g.lineTo(x1+s*4,y1-6);g.lineTo(x1+s*1,y1);g.lineTo(x1+s*4,y1+6);g.fill()},[-400,-400,2400,1600]);
  const aim=()=>{o.x=t.view.x+s*6;o.y=t.view.y-(t.view.air?t.view.air():0)-24*t.view.big};aim();await K.ease(k=>{o.u=k},230);if(!t.t.hit){K.finish(t);await K.w(140);await K.ease(k=>o.u=1-k,220);o.on=0;return K.w(160)}
  K.touch(t);K.spark(o.x,o.y,11);K.S("taut",{rate:kind==="chain"?1:1.25});K.P(9);await K.ease(k=>o.sag=1-k,170);await K.w(120);K.P(16);K.S("swingbig",{rate:.8});let done=false;if(K.moved){const go=K.shift().then(()=>done=true);await K.ease(aim,430);await go}else await K.w(120);aim();
  await K.ease(k=>o.u=1-k,110);o.on=0;K.P(5);await K.to(t.x+s*42*Math.max(1,t.view.big*.9),t.y+1,170);K.P(6);K.cut(t.x,t.y-24,-.4,60,300);K.finish(t);await K.w(360);K.P(7);await K.w(120)};
/* one long step in, one blow from the ground up, and the front line has a hole in it */
const push=async K=>{const t=K.T[0],s=K.s,v=K.v,H=24;K.look(K.T,1.05);K.dim(.34);K.P(33);await K.run(t,44*Math.max(1,v.big*.85));K.P(5);K.gather(280);K.S("swing",{rate:.7});await K.w(300);K.P(13);K.dash(t.x+s*24,t.y+1,90,13);await K.to(t.x+s*24*Math.max(1,v.big*.9),t.y+1,90);K.S("heavy",{rate:.8});K.S("swingbig",{rate:.9});K.quake(120);K.freeze(70);K.punch(t.x-s*4,t.y-H,1.7);K.spark(t.x,t.y-H,16);K.crack(t.x,t.y+2,34);K.finish(t);
  if(K.moved){const X=t.view.x,Y=t.view.y;await K.shift();K.crack(t.x,t.y+2,26);K.dust()}else await K.w(260);K.P(18);await K.w(200)};
/* great wings, from above: the whole line loses its footing at once */
const scatter=async K=>{const{T,s,v}=K,[mx,my]=K.mid(),cx=T.reduce((a,t)=>a+t.x,0)/T.length,cy=T.reduce((a,t)=>a+t.y,0)/T.length;K.look([...T],1.02);K.P(16);K.S("wings",{rate:.75});await K.rise(56,260);K.P(12);await K.to(mx+s*26,my+1,330);K.dim(.4);K.face(cx);
  for(let i=0;i<3;i++){K.P(1);await K.w(120);K.P(3);K.S("gale",{rate:.8+i*.14,every:0});K.fx(620,(k,g)=>{for(let j=0;j<20;j++){const u=(k*1.25+(j*.137)%.5)-.12;if(u<0||u>1)continue;const r=(j*53%100)/100,x=v.x-s*(20+u*(Math.abs(cx-v.x)+150)),y=cy-70+r*110+Math.sin(u*7+j)*7;g.globalAlpha=Math.sin(u*3.1416)*.8;g.fillStyle=j%3?"#fff6e0":"#d8b888";g.fillRect(x,y,16+j%4*9,1.8)}},[-400,-400,2400,1600]);K.petals(cx,cy-24,i%2?"#f4e6c8":"#b89468",13);if(i<2)for(const t of T)K.hit(t,i,3);else{for(const t of T)K.finish(t)}await K.w(i<2?150:40)}
  if(K.moved)await K.shift();else await K.w(260);K.P(16);await K.w(120)};
for(const[c,k,f]of[["casimir","pull",pull],["hunter","pull",pull],["crocodile","pull",pull],["mirespider","pull",pull],["brannic","push",push],["minotaur","push",push],["garrick","scatter",scatter],["owlhart","scatter",scatter]])SHOWS[c]={...SHOWS[c],[k]:f};
})();
