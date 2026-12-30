"use strict";
/* Clash finishers: what the winner of a clash does with the opening. K is the same kit the skill scenes use, aimed at where the
   loser is standing; K.finish(t) is the blow that sends them flying to the edge of the picture. Keep each near one second. */
const FINISH=(()=>{const PI=Math.PI,H=22;
const back=async(K,d,ms=170)=>{K.P(14);K.dust();await K.to(K.v.x+K.s*d,K.v.y,ms,.7)};
const step=async(K,t,d,ms,n=13)=>{K.P(n);K.S("dodge",{rate:.9});K.dash(t.x+K.s*d,K.v.y,ms,n);await K.to(t.x+K.s*d,K.v.y,ms,.7)};
// Tempest blade: both swords through them, and a wall of violet fire closes behind him
const violet=async K=>{const t=K.T[0],s=K.s,v=K.v;await back(K,16,120);K.P(21);K.dim(.6);K.kindle(v.x-26,v.y+3,v.x+26,v.y+3,900,1.4);K.S("flame",{rate:1.1});await K.w(330);const x0=v.x;K.P(22);K.dash(t.x-s*44,v.y,95,22);await K.to(t.x-s*44,v.y,95);for(const d of[-1,1])K.cut(t.x,t.y-H,d*.6,60,420);K.kindle(x0,v.y+2,t.x-s*30,v.y+2,900,1.3);K.S("fire",{rate:.7});K.pyre(t.x,t.y+3,128,900);K.quake(180);K.finish(t);K.P(7);await K.w(420)};
// Iron marshal: one step, one heavy blow from above, and the ground burns as far as they fly
const ember=async K=>{const t=K.T[0],s=K.s,v=K.v;await back(K,20,130);K.P(8);K.dim(.55);K.kindle(v.x-24,v.y+3,v.x+24,v.y+3,900,1.3);K.S("flame",{rate:.8});K.gather(300);await K.w(330);await step(K,t,34,95);K.P(22);K.S("great",{rate:.75});K.cut(t.x,t.y-H,1.15,72,420);K.crack(t.x,t.y,44);K.kindle(t.x-s*8,t.y+3,t.x-s*130,t.y+3,950,1.2);K.S("fire",{rate:.6});K.pyre(t.x,t.y+3,120,900);K.quake(170);K.finish(t);K.P(7);await K.w(420)};
// Iron mantis: he folds, they swing at nothing, and he is standing behind them with both arms open
const mantis=async K=>{const t=K.T[0],s=K.s,v=K.v;K.el("steel");K.P(9);K.S("block",{rate:1.5});K.dim(.55);await K.w(230);for(let i=0;i<4;i++){K.P([6,29,8,6][i]);K.cut(t.x,t.y-H,[.5,-.5,1.1,-.1][i],44,260);K.S("sword",{rate:1.1+i*.1,every:0});await K.w(28);K.hit(t,i,5);await K.w(48)}
  K.P(13);K.dash(t.x-s*42,v.y,90,13);await K.to(t.x-s*42,v.y,90,.8);K.P(18);await K.w(240);K.P(22);K.S("great",{rate:1});for(const d of[-1,1])K.cut(t.x,t.y-H,d*.75,64,420);K.star(t.x,t.y-H,30);K.quake(200);K.finish(t);await K.w(400)};
return{
// the storm runs down his blade three times, then he lets go of all of it at once
ren:["Storm Breaker",async K=>{if(K.v.m.adv===0)return violet(K);if(K.v.m.adv===1)return ember(K);const t=K.T[0];await back(K,16,120);K.P(21);K.dim(.6);K.S("charge",{rate:1.4});for(let i=0;i<3;i++){const[x,y]=K.tip();K.bolt(x+(i-1)*36,y-170,x,y,230,2.4+i*.6);K.S("thunder",{rate:1.5,vol:.35,every:0});await K.w(105)}
  await step(K,t,30,80);K.P(22);K.moon(t.x+K.s*6,t.y-H,50,-K.s,380);K.bolt(t.x+K.s*46,t.y-H,t.x-K.s*90,t.y-H-10,300,4);K.crack(t.x,t.y,30);K.quake(180);K.finish(t);await K.w(400)}],
// a long step back, one breath, and a red line
mira:["Red Line",async K=>{const t=K.T[0],y=K.v.y;await back(K,58,190);K.P(12);K.dim(.55);await K.w(170);const x=K.v.x;K.P(13);K.comet(x,y-H,t.x+K.s*20,y-H,120);await K.to(t.x+K.s*36,y,115,.6);K.P(22);K.beam(t.x+K.s*34,y-H,t.x-K.s*120,y-H,13,360);K.ring(t.x-K.s*12,y-H,34,0,1);K.ring(t.x-K.s*44,y-H,24,60,1);K.quake(160);K.finish(t);await K.w(400)}],
// up with a rain of stones, down with the hillside
doran:["Hillside",async K=>{const t=K.T[0];K.P(21);K.stones(620,7);await K.w(150);K.P(16);K.S("swingbig",{rate:.8});await K.rise(74,190);K.P(17);await K.fall(115);K.P(22);K.quake(300);K.crack(t.x,t.y,44);for(let i=0;i<5;i++)K.rock(t.x-K.s*(i*22-8),t.y+(i%2?4:-3),.8+i*.16);K.ring(t.x,t.y,54);K.finish(t);await K.w(430)}],
// the shield, the shield again, and then the whole door
guard:["Slam the Gate",async K=>{const t=K.T[0];for(let i=0;i<2;i++){K.P(9);K.v.kb=null;K.punch(t.x+K.s*16,t.y-H,.9);K.spark(t.x+K.s*8,t.y-H,12);K.S("block",{rate:.95-i*.12,every:0});K.hit(t,i,3);await K.w(105)}
  K.P(12);K.pane(420);await K.w(130);await step(K,t,26,80,9);K.S("heavy");K.punch(t.x+K.s*6,t.y-H,2);K.ring(t.x,t.y-H,44,0,1);K.quake(200);K.finish(t);await K.w(380)}],
// she is not where the blade was; petals show where she has been
isla:["Nine Petals",async K=>{const t=K.T[0],y=K.v.y,x=K.v.x;K.v.al=0;K.smoke(x,y);K.S("dodge",{rate:1.3});for(let i=0;i<4;i++){const d=i%2?1:-1;K.ghost(i%2?20:6,t.x+d*26,y,{flip:d<0,at:i*62,ms:240,a:.8});}
  for(let i=0;i<3;i++){await K.w(75);K.cut(t.x,t.y-H,[.5,-.6,1.2][i],38,330);K.hit(t,i,4)}K.at(t.x+K.s*30,y);K.v.al=1;K.P(20);K.cut(t.x,t.y-H,.05,60,420);K.petals(t.x,t.y-H,"#ff9ac0",20);K.finish(t);await K.w(420)}],
// the open hand, as big as a door
tao:["Last Echo",async K=>{if(K.v.m.adv===1)return mantis(K);const t=K.T[0],s=K.s;K.el("ink");for(let i=0;i<3;i++){K.P([6,29,20][i]);K.knock(t.x+s*3,t.y-15-i*9,[0,-.6,.7][i],.6+i*.08);K.S("fist",{rate:.95+i*.12,every:0});await K.w(34);K.hit(t,i,4);await K.w(62)}
  K.P(21);K.dim(.55);K.gather(230);await K.w(230);K.P(22);K.answer(t.x,t.y,1,22);K.S("bell",{rate:1.2,vol:.4});await K.w(170);K.S("force",{rate:.7});K.quake(200);K.answer(t.x,t.y,4,22);K.finish(t);await K.w(480)}],
// he comes apart into feathers, the moon turns red, and he is already falling out of it
corvin:["Midnight Reaping",async K=>{const t=K.T[0],y=K.v.y,x=K.v.x,X=t.x+K.s*34;K.el("shade");K.dim(.7);K.redmoon(t.x+K.s*30,t.y-104,27,1150);K.pool(t.x,t.y+1,40,1000);K.S("bell",{rate:.6,vol:.5});K.P(12);K.feathers(x,y,12,34);await K.w(130);
  K.smoke(x,y);K.S("wings",{rate:.9});K.v.al=0;await K.w(150);K.at(t.x+K.s*46,y);await K.rise(78,10);K.v.al=1;K.P(16);await K.w(150);
  K.P(17);K.S("swingbig",{rate:.75});for(let i=1;i<5;i++)K.ghost(17,t.x+K.s*(46-i*3),y,{lift:78-i*18,at:i*20,a:.38});const go=K.to(X,y,115);await K.fall(115);await go;K.P(22);
  K.moon(t.x+K.s*4,t.y-H-4,70,-K.s,460);K.cut(t.x-K.s*14,t.y-H,-.12*K.s,92,480);for(let i=0;i<4;i++)K.spike(t.x-K.s*(14+i*21),t.y+(i%2?3:-2),.95-i*.14,-K.s*.4);K.quake(200);K.finish(t);await K.w(110);K.feathers(t.x,t.y,16,60);await K.w(330)}],
// a drawing in light round them, and the last thread pulled
celeste:["Last Stitch",async K=>{const t=K.T[0],P=[];for(let i=0;i<7;i++)P.push([t.x+(i%3-1)*7,t.y-H+(i%2?6:-6),i*.9+.3,40+i%3*8]);K.P(6);K.web(P,620,330);K.S("sword",{rate:1.7});for(let i=0;i<3;i++){K.P([6,20,7][i]);await K.w(85)}K.P(18);K.dim(.5);await K.w(120);K.P(22);K.S("swing",{rate:1.6,every:0});K.beam(K.v.x-K.s*10,t.y-H,t.x-K.s*100,t.y-H,6,320);K.star(t.x,t.y-H,22);K.finish(t);await K.w(400)}],
// the hammer goes up, and the sun comes down with it
hilda:["Noon Bell",async K=>{const t=K.T[0];K.el("light");K.P(8);K.dim(.5);K.disc(t.x,t.y-112,17,620);K.S("holy",{rate:.9});await K.w(250);K.P(16);await K.rise(50,150);K.P(17);await K.fall(100);K.P(22);K.S("heavy",{rate:.8});K.pillar(t.x,t.y,17,440);K.ring(t.x,t.y,60);K.ring(t.x,t.y,40,90);K.quake(260);K.finish(t);await K.w(420)}],
// one cut for each season, no two the same colour
zeph:["Four Winds",async K=>{const t=K.T[0],E=["leaf","fire","ice","bolt"];for(let i=0;i<3;i++){K.imbue(E[i]);K.P([6,20,7][i]);K.cut(t.x,t.y-H,[.6,-.6,.1][i],40,360);K.motes(t.x,t.y-H,E[i],9);K.hit(t,i,4);await K.w(115)}K.imbue("bolt");K.P(5);await K.w(150);K.P(22);K.moon(t.x,t.y-H,54,-K.s,400);K.bolt(t.x,t.y-190,t.x,t.y,280,3.6);K.finish(t);await K.w(420)}],
// room to run, then no room at all
alden:["Full Tilt",async K=>{const t=K.T[0],y=K.v.y;await back(K,70,230);K.P(12);K.dust();K.S("gallop",{rate:1.3});await K.w(150);K.comet(K.v.x,y-H-6,t.x+K.s*30,y-H-6,150);await step(K,t,44,150);K.P(22);K.lances(t.x-K.s*16,t.y,5,.9);K.ring(t.x,t.y-H,46,0,1);K.quake(260);K.finish(t);await K.w(440)}],
// frozen where they stand, and then bitten
runa:["Midwinter Bite",async K=>{const t=K.T[0];K.el("ice");K.P(8);K.S("howl",{rate:1.1,vol:.7});K.freezeIn(t,520);await K.w(210);K.jaws(t.x,t.y-26,44,640);K.P(12);await K.w(280);K.P(22);K.S("claw",{rate:.8});K.shatter(t.x,t.y-H);K.quake(220);K.finish(t);await K.w(420)}],
// two eyes, then stripes
kesh:["Stripes",async K=>{const t=K.T[0];K.dim(.68);K.P(12);K.eyes(t.x-K.s*4,t.y-74,520);K.S("growl",{rate:.8});await K.w(300);K.P(6);K.rake(t.x,t.y-H,.6*K.s,.8);K.hit(t,0,2);await K.w(130);K.P(22);K.rake(t.x,t.y-H,-.5*K.s,1.15);K.quake(200);K.finish(t);await K.w(420)}],
// close enough to feel the wyvern breathe in
vesna:["Furnace Kiss",async K=>{const t=K.T[0];K.el("fire");K.P(21);K.dim(.5);await K.w(210);K.P(22);K.breath(()=>[K.v.x-K.s*26,K.v.y-38],t,560);await K.w(110);K.hit(t,0,3);await K.w(110);K.hit(t,1,3);await K.w(120);K.fireline(t.x,t.y,t.x-K.s*110,t.y,760);K.quake(200);K.finish(t);await K.w(440)}],
// wings open, and one feather longer than a lance
// he hands the letter over, politely. Only the seal is heavy
casimir:["Delivered",async K=>{const t=K.T[0],s=K.s,v=K.v;await K.to(t.x+s*36,t.y+1,190);K.P(33);await K.w(170);K.P(7);K.S("tap",{rate:.7});K.dim(.55);K.seal({x:t.x,y:t.y-H,z:1.6},1000,520);await K.w(180);K.P(14);K.S("wings",{rate:1.4,vol:.5});await K.to(t.x+s*84,t.y+1,200);K.P(24);await K.w(150);await K.w(30);K.S("swingbig",{rate:.8});K.S("heavy",{rate:.95});for(const d of[-1,1])K.cut(t.x,t.y-H,d*.7,66,400);K.petals(t.x,t.y-H,"#fff6e6",24);K.quake(140);K.finish(t);await K.w(400);K.P(23);await K.w(240)}],
// he lets them hit the door. The door does not mind. Then it opens, very fast, outwards
brannic:["Lights Out",async K=>{const t=K.T[0],s=K.s,v=K.v;await K.to(t.x+s*34,t.y+1,170);K.P(9);K.S("block",{rate:.8});K.spark(v.x-s*16,v.y-28,14);K.dim(.5);await K.w(230);K.P(21);K.S("tap",{rate:.7});await K.w(220);K.P(17);K.S("swingbig",{rate:.8});await K.w(110);K.P(18);for(const d of[-1,1])K.thump(t.x+d*7,t.y-30,d*.9,1.1,380);K.S("heavy",{rate:.75});K.crack(t.x,t.y,50);K.quake(180);for(const d of[-1,1])K.rock(t.x+d*17,t.y+3,1.2);K.finish(t);await K.w(400);K.P(34);await K.w(280)}],
// she throws the baton over her shoulder. What comes down again is not a baton
odalys:["Handle With Care",async K=>{const t=K.T[0],s=K.s,v=K.v;K.P(33);await K.w(210);K.P(24);K.S("equip",{rate:1.2});const b={k:"b",x:v.x-s*12,y:v.y-52,z:1,a:0,sp:1};b.f=q=>{b.r=q*.03};K.arm(b,420);K.ease(k=>{b.x=v.x-s*12+(t.x-v.x+s*12)*k;b.y=v.y-52-150*Math.sin(k*1.57)},380);await K.w(200);await K.w(190);const h={k:"h",x:t.x,y:t.y-230,a:Math.PI/2,z:2.1,sp:1};K.arm(h,1300);K.S("gale",{rate:.7,vol:.7});await K.ease(k=>{h.y=t.y-230+214*k*k;h.r=-s*6*(1-k);h.sp=1-k},270);h.sp=h.r=0;K.S("heavy",{rate:.7});K.crack(t.x,t.y,60);K.quake(190);K.ring(t.x,t.y,60);K.finish(t);K.P(34);await K.w(230);await K.w(200);K.ease(k=>{h.y=t.y-16-210*k*k;h.r=s*7*k*k;h.sp=k},300);await K.w(230);K.P(0);await K.w(210)}],
// they walk past each other. For a while it looks as if nothing happened
ysra:["The Space Between",async K=>{const t=K.T[0],s=K.s;K.P(12);K.S("equip",{rate:1.5});await K.w(170);const X=K.v.x,x1=t.x-s*76;K.P(13);K.S("gale",{rate:1.8,vol:.6});for(let i=1;i<5;i++)K.ghost(13,X+(x1-X)*i/5,t.y+1,{at:i*14,a:.45});await K.to(x1,t.y+1,90,.6);K.face(x1-s*40);K.P(18);K.dim(.7);K.leaves(t.x,t.y,130,6,900);await K.w(200);await K.w(190);K.line(t.x,t.y-H-2,s*.2,92,40,520);K.S("sword",{rate:.7});K.S("swingbig",{rate:1.5});await K.w(45);K.P(15);K.finish(t);await K.w(400)}],
// they were looking at the fan. That is what a fan is for
sorrel:["Behind the Curtain",async K=>{const t=K.T[0],s=K.s,o={x:t.x+s*26,y:t.y-22,z:.2,a:0,open:.1};K.P(33);K.S("wings",{rate:.9});K.fan(o,900);await K.ease(k=>{o.z=.2+1.5*k;o.open=k},210);K.petals(t.x+s*20,t.y-20,"#ffb4c0",18);await K.w(210);K.v.al=0;K.at(t.x-s*40,t.y+1);K.face(t.x);await K.ease(k=>o.al=1-k,110);o.z=0;K.v.al=1;K.P(20);K.S("swingbig",{rate:1.3});K.cut(t.x,t.y-H,.15,70,360);await K.w(130);K.at(t.x+s*44,t.y+1);K.face(t.x);K.P(22);K.gust(t.x+s*30,t.x-s*150,t.y+4,56,560);K.petals(t.x,t.y-16,"#e8607c",24);K.finish(t);await K.w(380)}],
elowen:["One Feather",async K=>{const t=K.T[0];K.el("light");K.P(16);K.S("wings");K.ribbon(700);const up=K.rise(62,240);K.lightwings(K.v.x,K.v.y-70,58,640);await up;await K.w(90);const X=t.x+K.s*70,Y=t.y-150,a=Math.atan2(t.y-H-Y,t.x-X),o={x:X,y:Y,a,z:1.7,tail:4};K.P(17);K.plume(o,260);await K.ease(k=>{o.x=X+(t.x-X)*k;o.y=Y+(t.y-H-Y)*k},130,2);K.star(t.x,t.y-H,24);K.crack(t.x,t.y,30);K.finish(t);K.feathers(t.x,t.y,9);await K.fall(190);K.P(7);await K.w(250)}],
// the weather picks them up, and he knocks them out of it
garrick:["Thrown to the Wind",async K=>{const t=K.T[0];K.P(21);K.S("gale");K.twister(t.x,t.y,96,560);K.toss(t,44,620);await K.w(300);K.P(16);await K.rise(26,110);K.P(17);K.bolt(t.x+20,t.y-190,t.x,t.y-50,260,3);await K.fall(90);K.P(22);K.moon(t.x,t.y-H-10,52,-K.s,360);K.quake(200);K.finish(t);await K.w(420)}],
// the moon comes up behind him and he stops being careful
rafe:["Moonrise",async K=>{const t=K.T[0];K.dim(.64);K.disc(K.v.x+K.s*8,K.v.y-92,24,900);K.P(8);K.S("howl",{rate:.95});await K.w(260);for(let i=0;i<3;i++){K.P(i%2?20:6);K.claws(t.x,t.y-H,i%2?-.7:.6,1);K.hit(t,i,4);await K.w(74)}K.P(5);await K.w(90);K.P(22);K.claws(t.x,t.y-H,.05,2);K.quake(180);K.finish(t);await K.w(400)}],
// Varg: no hurry at all
boss:["Winter's Verdict",async K=>{const t=K.T[0];K.dim(.7);K.P(8);K.S("roar",{rate:.8});K.glowUp(420);await K.w(340);K.P(5);await K.w(150);K.P(22);K.S("swingbig",{rate:.6});K.moon(t.x+K.s*8,t.y-H-4,72,-K.s,440);for(let i=0;i<4;i++)K.spike(t.x-K.s*i*24,t.y,1-i*.12,-K.s*.3);K.crack(t.x,t.y,46);K.quake(320);K.finish(t);await K.w(460)}],
// everyone else, by what they hold
sword:["Cruel Cut",async K=>{const t=K.T[0];K.P(6);K.cut(t.x,t.y-H,.6,36);K.hit(t,0,2);await K.w(130);K.P(5);await K.w(120);K.P(22);K.moon(t.x,t.y-H,48,-K.s,360);K.finish(t);await K.w(380)}],
lance:["Run Through",async K=>{const t=K.T[0];await back(K,34,150);K.P(12);await K.w(110);await step(K,t,34,100);K.P(22);K.beam(t.x+K.s*30,t.y-H,t.x-K.s*80,t.y-H,9,320);K.ring(t.x,t.y-H,32,0,1);K.finish(t);await K.w(380)}],
axe:["Skull Crack",async K=>{const t=K.T[0];K.P(21);K.S("roar",{rate:1.2,vol:.6});await K.w(220);K.P(16);await K.rise(40,130);K.P(17);await K.fall(90);K.P(22);K.crack(t.x,t.y,40);K.ring(t.x,t.y,50);for(const d of[-18,18])K.rock(t.x+d,t.y+2,.9);K.quake(240);K.finish(t);await K.w(400)}],
fist:["Haymaker",async K=>{const t=K.T[0];K.P(5);K.S("roar",{rate:1.1,vol:.5});await K.w(260);K.P(22);K.punch(t.x+K.s*6,t.y-H,2.2);K.ring(t.x,t.y-H,44,0,1);K.quake(230);K.finish(t);await K.w(390)}],
claw:["Savage Rend",async K=>{const t=K.T[0];K.P(6);K.claws(t.x,t.y-H,.7,1.2);K.hit(t,0,3);await K.w(95);K.P(20);K.claws(t.x,t.y-H,-.7,1.3);K.hit(t,1,3);await K.w(120);K.P(5);await K.w(90);K.P(22);K.claws(t.x,t.y-H,.1,2.1);K.quake(170);K.finish(t);await K.w(390)}],
of(m){return(FOOT[m.cls]&&!riding(m)?null:this[m.cls])||this[cls(m).w]||this.sword}}})();
