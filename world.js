"use strict";
/* The campaign map: one 768x480 pixel-art world seen from above at an angle, with everything on it moving.
   Also answers the rules' questions about it: what terrain is here, and how do I walk there. */
/* the three lands of the campaign: where the shore and the river run, what stands where, and the colours of the season */
const hills_=(a,b)=>({HILLG:a,MAPG:b});
const LANDS=[
{sea:true,coast:x=>46+16*Math.sin(x/70)+9*Math.sin(x/23+1)+(x>455&&x<650?-26*Math.sin((x-455)/195*3.14)+44*Math.sin((x-455)/195*3.14)**3:0),rx:y=>392+34*Math.sin(y/62)+10*Math.sin(y/21),br:[186,372],
 pl:{camp:{n:"Your camp",x:64,y:272,own:0,kind:"camp"},abbey:{n:"Rhian Abbey",x:206,y:150,own:-1,kind:"village"},mill:{n:"Windmill farm",x:232,y:398,own:-1,kind:"mill"},port:{n:"Port Lune",x:566,y:128,own:1,kind:"port"},tower:{n:"Watchtower",x:548,y:374,own:1,kind:"tower"},fort:{n:"Varg's fort",x:700,y:236,own:1,kind:"fort"}},
 roads:B=>[[[64,272],[118,232],[160,176],[206,168],[290,190],[B[0][0]-30,186],[B[0][0]+30,186],[480,170],[566,150],[640,176],[700,248]],[[64,272],[104,330],[160,390],[232,412],[310,392],[B[1][0]-30,372],[B[1][0]+30,372],[470,390],[548,392],[620,340],[700,248]],[[206,168],[222,250],[214,330],[232,412]],[[566,150],[548,230],[560,310],[548,392]]],
 woods:[[318,96,64,34],[120,430,66,34],[470,268,44,40],[652,414,74,40],[40,170,44,34],[330,300,34,44]],hills:[[300,246,50,26],[640,292,44,26],[470,100,30,20],[146,310,34,20]]},
{coast:()=>-90,rx:y=>420+26*Math.sin(y/54+1)+8*Math.sin(y/19),br:[120,264,408],season:"autumn",
 pl:{camp:{n:"Your camp",x:62,y:236,own:0,kind:"camp"},abbey:{n:"Alderholt",x:222,y:110,own:-1,kind:"village"},mill:{n:"Millbrook",x:206,y:398,own:-1,kind:"mill"},port:{n:"Charcoal market",x:566,y:100,own:1,kind:"village"},tower:{n:"Raven tower",x:556,y:394,own:1,kind:"tower"},fort:{n:"Gorrak's hold",x:700,y:236,own:1,kind:"fort"}},
 roads:B=>[[[62,248],[130,200],[170,140],[222,126],[320,124],[B[0][0]-30,120],[B[0][0]+30,120],[500,118],[566,116],[640,170],[700,250]],[[62,248],[180,262],[300,270],[B[1][0]-30,264],[B[1][0]+30,264],[560,256],[700,250]],[[62,248],[110,340],[206,412],[310,410],[B[2][0]-30,408],[B[2][0]+30,408],[556,410],[640,350],[700,250]]],
 woods:[[310,196,70,38],[120,140,44,34],[300,336,72,36],[90,430,60,34],[520,190,60,36],[600,318,62,34],[690,410,60,44],[690,80,60,44],[470,336,34,40],[330,50,70,30]],hills:[[210,320,38,22],[510,330,30,20],[640,150,36,22],[130,60,50,26]]},
{sea:true,coast:x=>40+14*Math.sin(x/60+2)+8*Math.sin(x/19)+(x>420&&x<590?-20*Math.sin((x-420)/170*3.14)+36*Math.sin((x-420)/170*3.14)**3:0),rx:y=>334+26*Math.sin(y/58+2.4)+8*Math.sin(y/22),br:[168,360],season:"snow",
 pl:{camp:{n:"Your camp",x:62,y:330,own:0,kind:"camp"},abbey:{n:"Shepherd's rest",x:180,y:150,own:-1,kind:"village"},mill:{n:"Hillside mill",x:214,y:412,own:-1,kind:"mill"},port:{n:"Icewater harbour",x:506,y:120,own:1,kind:"port"},tower:{n:"Beacon tower",x:486,y:352,own:1,kind:"tower"},fort:{n:"Frostgate",x:700,y:236,own:1,kind:"fort"}},
 roads:B=>[[[62,342],[100,250],[180,166],[250,170],[B[0][0]-30,168],[B[0][0]+30,168],[440,160],[506,142],[600,190],[700,250]],[[62,342],[140,400],[214,428],[270,380],[B[1][0]-30,360],[B[1][0]+30,360],[486,370],[600,320],[700,250]],[[506,142],[520,240],[486,370]]],
 woods:[[90,190,50,34],[270,270,44,40],[420,250,40,44],[590,410,80,36],[610,110,54,26],[120,454,60,24]],hills:[[190,270,60,34],[560,270,46,30],[660,340,50,26],[410,430,46,26],[680,150,40,20]]},
{coast:()=>-90,rx:y=>362+38*Math.sin(y/50+3.4)+12*Math.sin(y/17+1),br:[72,264,408],season:"marsh",
 pl:{camp:{n:"Your camp",x:62,y:234,own:0,kind:"camp"},abbey:{n:"Reedholm",x:198,y:102,own:-1,kind:"village"},mill:{n:"Old water mill",x:182,y:394,own:-1,kind:"mill"},port:{n:"Lantern market",x:520,y:100,own:1,kind:"village"},tower:{n:"Heron tower",x:548,y:392,own:1,kind:"tower"},fort:{n:"The bellfoundry",x:700,y:236,own:1,kind:"fort"}},
 roads:B=>[[[62,248],[110,170],[198,118],[260,80],[B[0][0]-30,72],[B[0][0]+30,72],[450,90],[520,116],[620,150],[700,250]],[[62,248],[180,262],[B[1][0]-30,264],[B[1][0]+30,264],[540,256],[700,250]],[[62,248],[100,330],[182,410],[260,416],[B[2][0]-30,408],[B[2][0]+30,408],[548,410],[640,340],[700,250]]],
 woods:[[290,180,46,40],[110,430,64,34],[270,336,42,36],[470,184,54,36],[470,336,52,34],[620,440,80,28],[630,70,70,34],[60,90,50,44]],hills:[[180,190,40,20],[600,310,40,24]]},
{coast:()=>-90,rx:y=>416+30*Math.sin(y/46+.6)+10*Math.sin(y/16+2),br:[120,312],season:"ember",
 pl:{camp:{n:"Your camp",x:62,y:234,own:0,kind:"camp"},abbey:{n:"Sootwick",x:206,y:102,own:-1,kind:"village"},mill:{n:"Ashfield mill",x:190,y:390,own:-1,kind:"mill"},port:{n:"Miners' rest",x:560,y:100,own:1,kind:"village"},tower:{n:"Smoke tower",x:556,y:392,own:1,kind:"tower"},fort:{n:"The mountain gate",x:700,y:236,own:1,kind:"fort"}},
 roads:B=>[[[62,248],[120,170],[206,118],[320,122],[B[0][0]-30,120],[B[0][0]+30,120],[500,116],[560,116],[640,170],[700,250]],[[62,248],[180,270],[300,310],[B[1][0]-30,312],[B[1][0]+30,312],[560,300],[640,270],[700,250]],[[62,248],[100,330],[190,408],[270,370],[300,310]],[[556,410],[560,300]]],
 woods:[[300,220,56,34],[90,430,56,32],[500,210,48,36],[636,424,64,34],[330,420,50,34],[60,120,44,40]],hills:[[210,200,52,28],[640,340,50,24],[490,390,36,30],[640,80,56,28],[320,56,50,24]]}];
const SEASON={ember:hills_(["#4c3c40","#685250","#8a6e62","#b0927c","#d8bca0"],["#342a36","#4a3c46","#665256","#846c68","#a88e82","#ccb4a0"]),marsh:hills_(["#4c5c4c","#64745c","#7c8c6c","#98a480","#b8c09c"],["#1c4c4c","#2a605a","#3c7868","#549078","#74a88c","#a0c8ac"]),autumn:hills_(["#7c5c34","#987440","#b89450","#d0b068","#ecd498"],["#5c5c2c","#7c7434","#a08c3c","#c0a044","#d8b854","#f0d880"]),snow:hills_(["#8c98b0","#a8b4cc","#c4d0e4","#dce6f4","#f4f8ff"],["#8ca4c4","#a8bcd8","#c4d4e8","#dce8f4","#ecf4fc","#ffffff"])};
const makeWorld=(LAND,no=LANDS.indexOf(LAND))=>{
const W=768,H=480,C=8,CW=W/C,CH=H/C,{fbm,vn,hash,ramp,tint,ss,soft,art,put,poly,oval,lin,glow,pal,cl,cv,box,wind,fire,flag,sway,crown,pine,grass}=Scenery.kit,SE=SEASON[LAND.season],snow=LAND.season==="snow",fall=LAND.season==="autumn",bog=LAND.season==="marsh",ash=LAND.season==="ember",GR=Scenery.colours(LAND.season).GR;
const{coast,rx}=LAND,PL=LAND.pl,BR=LAND.br.map(y=>[rx(y),y]),ROADS=LAND.roads(BR);
const seg=(x,y,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],k=cl(((x-a[0])*u+(y-a[1])*v)/(u*u+v*v));return Math.hypot(x-a[0]-u*k,(y-a[1]-v*k)*1.15)};
const road=(x,y)=>{let d=99;for(const r of ROADS)for(let i=1;i<r.length;i++){const a=r[i-1],b=r[i];if((a[0]<b[0]?a[0]:b[0])-x>=d||x-(a[0]>b[0]?a[0]:b[0])>=d||((a[1]<b[1]?a[1]:b[1])-y)*1.15>=d||(y-(a[1]>b[1]?a[1]:b[1]))*1.15>=d)continue;const v=seg(x,y,a,b);if(v<d)d=v}return d};
const WOODS=LAND.woods,HILLS=LAND.hills;
const inn=(L,x,y)=>{let m=9;for(const[a,b,c,d]of L){const h=Math.hypot((x-a)/c,(y-b)/d);if(h-.25<m)m=Math.min(m,h+(vn(x/13,y/11,a)-.5)*.5)}return m};
const onBridge=(x,y)=>BR.some(b=>Math.abs(y-b[1])<10&&Math.abs(x-b[0])<30);
const NAMES={plain:{n:"Plain",v:1,a:0,d:0},road:{n:"Road",v:1.3,a:0,d:0},wood:{n:"Forest",v:.62,a:15,d:1},hill:{n:"Hill",v:.55,a:20,d:2},bridge:{n:"Bridge",v:1.15,a:0,d:0},fort:{n:"Fort",v:1,a:15,d:2},town:{n:"Town",v:1,a:10,d:1},water:{n:"Water",v:0,a:0,d:0}};
const raw=(x,y)=>{if(y<coast(x)+3)return"water";if(onBridge(x,y))return"bridge";if(Math.abs(x-rx(y))<17)return"water";for(const k in PL)if(Math.hypot(x-PL[k].x,(y-PL[k].y-10)*1.3)<30)return PL[k].kind==="fort"?"fort":"town";if(road(x,y)<9)return"road";if(inn(HILLS,x,y)<.95)return"hill";if(inn(WOODS,x,y)<1)return"wood";return"plain"};
/* the board: 12 by 10 tiles laid over the painted land. The river tile of each row blocks the way, bridges open it. */
const TW=64,TH=48,NX=W/TW,NY=H/TH,COST={plain:1,road:1,bridge:1,town:1,fort:1,wood:2,hill:2},T=[],stand=[];
const id=(x,y)=>cl(y/TH|0,0,NY-1)*NX+cl(x/TW|0,0,NX-1);
for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const x=i*TW+TW/2,y=j*TH+TH/2,n={};for(const a of[-22,0,22])for(const b of[-16,0,16]){const k=raw(x+a,y+b);n[k]=(n[k]||0)+1}
  T.push((rx(y)/TW|0)===i||y<coast(x)+3?"water":(n.wood||0)>3?"wood":(n.hill||0)>3?"hill":(n.road||0)>1?"road":"plain");stand.push([x,y+4])}
for(const[x,y]of BR){const k=id(x,y);T[k]="bridge";stand[k]=[x,y]}
for(const k in PL){const p=PL[k],q=id(p.x,p.y+16);p.tile=q;T[q]=p.kind==="fort"?"fort":"town";stand[q]=[cl(p.x,(q%NX)*TW+24,(q%NX)*TW+40),p.y+20]}
const type=(x,y)=>T[id(x,y)],land=(x,y)=>NAMES[type(x,y)],near4=k=>[k%NX?k-1:-1,k%NX<NX-1?k+1:-1,k-NX,k+NX].filter(q=>q>=0&&q<T.length);
const apart=(a,b)=>Math.abs(a%NX-b%NX)+Math.abs((a/NX|0)-(b/NX|0));
// every tile a squad can walk to: cost so far and the tile it came from. shut(k): may not pass
function reach(from,move,fly,shut=()=>false){const o=new Map([[from,{c:0,p:-1}]]),Q=[from];while(Q.length){Q.sort((a,b)=>o.get(b).c-o.get(a).c);const k=Q.pop(),c=o.get(k).c;for(const q of near4(k)){const d=COST[T[q]]??(fly?1:99),n=c+(fly?1:d);if(n>move||shut(q))continue;if(!o.has(q)||n<o.get(q).c){o.set(q,{c:n,p:k});Q.push(q)}}}return o}
const trail=(o,k)=>{const L=[];for(;k>=0&&o.has(k);k=o.get(k).p)L.unshift(k);return L};

const SAND=pal("#b08c58","#c8a468","#dcbc80","#ecd49c","#f8e8b8"),DIRT=ash?pal("#241a26","#382a34","#544046","#78605c","#a08878"):snow?pal("#6c6474","#8c8490","#aca4ac","#c8c0c4","#e4dce0"):pal("#7c5c3c","#94704a","#ac885c","#c4a070","#dcbc8c"),ROCK=pal("#4c4440","#6c5c50","#8c7860","#ac9878","#ccb894","#e4d4b0"),MAPG=pal(...(SE?.MAPG??["#286438","#3a7c3e","#509448","#6cac50","#8cc460","#b0d87c"])),HILLG=pal(...(SE?.HILLG??["#5c7c40","#789450","#98a860","#b8bc74","#d8d090"])),ST=pal("#403c5c","#5c5878","#7c7898","#9c98b8","#bcb8d0","#e4e0f0");
const ME=3; // map pixels per world unit
let ground,mini,trees,tufts,deco,G_,done=false,job=null;
/* the land is painted in small steps, a few milliseconds at a time behind the menu. Whoever needs it at once gets the rest in one go;
   its ground comes ready painted from img/map; only if that picture is missing is it worked out here, point by point */
let base,pic;const work=ms=>{if(done)return true;if(pic===undefined){pic=0;const i=new Image;i.onload=()=>{const f=()=>pic=i;i.decode().then(f,f)};i.onerror=()=>pic=null;i.src=`img/map/${no}.webp`}if(pic===0)return false;job??=making();const t=performance.now();do{if(job.next().done){done=true;job=null}}while(!done&&performance.now()-t<ms);return done},paint=()=>work(1e9);
function*making(){
  base=cv(W*1.5,H*1.5);const bg_=base.getContext("2d");base.w=W;base.h=H;const dot=(x,y)=>{const n=fbm(x/34,y/24,2),e=vn(x/5,y/4,8)-.5,c=y-coast(x),rd=Math.abs(x-rx(y)),A=cl((c-1-e*3)*.8)*cl((rd-15.5-e*2)*.8);if(A<=0)return null;
    const r=road(x,y)+e*5;let k=.46+(n-.5)*.75;const wd=inn(WOODS,x,y);k-=.2*ss(1.2,.9,wd);let q=ramp(MAPG,k);const mix=(b,m)=>{q=q.map((v,i)=>v+(b[i]-v)*m)};
    const h=inn(HILLS,x,y);if(h<1.02){mix(ramp(HILLG,.35+(.95-h)*.5+(vn(x/11,y/8,33)-.5)*.4),ss(1.02,.86,h));const under=inn(HILLS,x,y+7);if(h<.96&&under>.93)mix(ramp(ROCK,.25+vn(x/3,y/9,4)*.6),ss(.92,.99,under)*ss(.98,.93,h))}
    if(!onBridge(x,y))mix(ramp(DIRT,.66+(n-.5)*.4-ss(3.5,7,r)*.22),ss(8,5.5,r));
    mix(ramp(DIRT,.25+(rd-15)/18),ss(24,20,rd+e*4));mix(ramp(SAND,.3+c/30+e*.2),ss(17,11,c+(n-.5)*-9));return[...q,A]};
  if(pic){bg_.drawImage(pic,0,0);yield}else for(let y=0;y<H*1.5;y+=3){bg_.drawImage(soft(W,2,1.5,(a,b)=>dot(a,b+y/1.5)),0,y);yield}
  ground=art(W,H,ME,()=>{});{const g=ground.getContext("2d");put(g,base,0,0);yield;g.globalCompositeOperation="source-atop";
    // brushwork: short grass strokes, road pebbles, rock hatching
    for(let i=0;i<26000;i++){if(i%300===0)yield;const x=hash(i,1,41)*W,y=hash(i,2,41)*H,k=raw(x,y),e=hash(i,3,41);if(k==="water"||k==="bridge")continue;const r=road(x,y),c=y-coast(x);
      if(r<7||c<14||Math.abs(x-rx(y))<21){if(e<.4)oval(g,e<.2?"rgba(255,240,200,.35)":"rgba(80,54,34,.25)",x,y,.4+e*2,.3+e);continue}
      if(k==="hill"){g.strokeStyle=e>.5?"rgba(240,232,170,.4)":snow?"rgba(110,120,150,.3)":"rgba(76,84,48,.3)"}else g.strokeStyle=ash?(e>.6?"rgba(244,196,150,.32)":"rgba(24,14,26,.36)"):snow?(e>.5?"rgba(255,255,255,.6)":"rgba(120,144,184,.3)"):fall?(e>.55?"rgba(255,224,130,.42)":"rgba(110,64,28,.3)"):e>.55?"rgba(190,228,120,.42)":"rgba(28,84,48,.3)";
      const h=1.6+e*2.4,l=(hash(i,4,41)-.4)*1.8;g.lineWidth=.45;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.2,y-h*.6,x+l,y-h);g.stroke()}
    g.globalCompositeOperation="source-over";for(let i=0;i<150;i++){const a=hash(i,1,43),b=hash(i,2,43),y=b*H,x=rx(y)+(a<.5?-1:1)*(16.5+a*3);if(BR.some(q=>Math.abs(y-q[1])<14)||y<coast(x)+10)continue;const r=.9+hash(i,3,43)*1.6;oval(g,"#5c5468",x+.4,y+.4,r*1.15,r*.8);oval(g,"#a8a0b4",x,y,r,r*.7);oval(g,"#dcd8e4",x-r*.25,y-r*.2,r*.5,r*.3)}}yield;
  mini=cv(W/2,H/2);const mg=mini.getContext("2d");mg.imageSmoothingQuality="high";mg.fillStyle=ash?"#f07828":"#3c8cc8";mg.fillRect(0,0,W,H);mg.drawImage(base,0,0,W/2,H/2);
  G_=grass(GR,150,snow||ash?[]:["#ffffff","#ffc4d8","#fff080"]);yield;tufts=[];for(let i=0;i<1100;i++){const x=hash(i,1,21)*W,y=hash(i,2,21)*H;if(raw(x,y)==="plain"&&road(x,y)>13&&y-coast(x)>24&&Math.abs(x-rx(y))>24)tufts.push([x,y,hash(i,3,21)<.7?0:1,hash(i,4,21)*5|0])}tufts.sort((a,b)=>a[1]-b[1]);{const g=ground.getContext("2d"),keep=[];g.save();g.setTransform(ME,0,0,ME,0,0);tufts.forEach((q,i)=>hash(i,3,77)<.12?keep.push(q):G_.at(g,q[0],q[1],q[2],q[3],3,.85));g.restore();tufts=keep}
  const T=ash?[pal("#2c1c28","#4c2c30","#7c3c30","#b45434","#e07c3c","#f8b860"),pal("#241c28","#3c3038","#584850","#7c686a","#a89088","#d4c0ac"),pal("#301824","#54222c","#842e30","#b8443a","#e07050","#f8ac78")]:snow?[pal("#2c4c60","#4c7084","#84a4b8","#bcd0e0","#e4eef8","#ffffff"),pal("#34545c","#547880","#8cacb4","#c4d8e0","#ecf4fa","#ffffff"),pal("#24445c","#3c6078","#6c90a8","#a4c0d4","#d8e8f4","#ffffff")]:bog?[pal("#142c3c","#1c4450","#2c6064","#44807c","#68a498","#a4d0bc"),pal("#2c2448","#443864","#605084","#8470a4","#ac98c4","#dcccec"),pal("#143434","#1c4c44","#2c6854","#48866a","#74a884","#b0d0a8")]:fall?[pal("#5c2420","#8c3c24","#bc5c2c","#dc8838","#f0b450","#fce08c"),pal("#54341c","#805024","#b07c2c","#d4a438","#ecc858","#fcec9c"),pal("#4c1c28","#7c2c30","#a84438","#cc6848","#e89868","#f8cc98")]:[pal("#123c30","#1e5638","#30743e","#4c9446","#78b858","#b4e07c"),pal("#1c4830","#2e643a","#4a8440","#70a44c","#9cc85c","#d0ec88"),pal("#184448","#245c50","#387c5c","#589c6c","#88bc80","#bce0a0")],
    set=[],pines=[];yield;for(let i=0;i<9;i++){set.push(crown(23+hash(i,1,5)*7,18+hash(i,2,5)*4,T[i%3],200+i,6,6,4));yield}for(let i=0;i<4;i++){pines.push(pine(17,33,T[2-(i&1)*2],i+3,4));yield}
  trees=[];for(let i=0;i<2400;i++){if(i%200===0)yield;const x=hash(i,1,31)*W,y=hash(i,2,31)*H,w=raw(x,y)==="wood",far=road(x,y)>17&&y-coast(x)>26&&Math.abs(x-rx(y))>28;if(!far||!(w||(raw(x,y)==="plain"&&hash(i,3,31)<.045))||Object.values(PL).some(p=>Math.hypot(p.x-x,p.y-y)<50))continue;if(trees.some(t=>Math.hypot(t.x-x,(t.y-y)*1.5)<(w?14:22)))continue;const c=hash(i,4,31)<(snow?.75:.3)?pines[i&3]:set[i%9];trees.push({x,y,c,l:i})}
  yield;deco=places();
}
/* buildings: painted once each, with the moving parts drawn live */
const RED=["#7c2c30","#b04840","#d0685c","#f49c80"],BLU=["#2c4870","#44709c","#6094c4","#a4d0ec"];
const house=(g,x,y,w,h,roof,s)=>{oval(g,"rgba(40,30,60,.3)",x+w/2+2,y+.5,w*.68,2.6);box(g,lin(g,x,0,x+w,0,"#fffaec","#f0e2c4","#c8b08c"),x,y-h,w,h);g.strokeStyle="#8c6448";g.lineWidth=.8;g.strokeRect(x+.4,y-h,w-.8,h-.4);g.beginPath();g.moveTo(x+w*.52,y-h);g.lineTo(x+w*.52,y);g.moveTo(x+w*.52,y-h*.35);g.lineTo(x+w,y-h*.35);g.stroke();
  poly(g,lin(g,0,y-h-9,0,y-h+1,roof[3],roof[2],roof[1]),[[x-2.8,y-h+1.2],[x+1.6,y-h-8.5],[x+w-1.6,y-h-8.5],[x+w+2.8,y-h+1.2]]);g.strokeStyle=roof[0];g.lineWidth=.35;for(let i=1;i<4;i++){const b=y-h-8.5+i*2.5,q=i*1.15;g.beginPath();g.moveTo(x+1.6-q,b);g.lineTo(x+w-1.6+q,b);g.stroke();for(let k=(i&1)*1.6;k<w+q;k+=3.2){g.beginPath();g.moveTo(x+1.6-q+k,b);g.lineTo(x+1.6-q+k,b+2.4);g.stroke()}}box(g,roof[3],x+1.2,y-h-9,w-2.4,1);
  g.fillStyle="#5c4030";g.beginPath();g.roundRect(x+w*.17,y-6,4,6,[2,2,0,0]);g.fill();box(g,"#7c5840",x+w*.64-.6,y-h+2.4,4.2,3.8);box(g,s%2?"#ffe89c":"#a8d8f0",x+w*.64,y-h+3,3,2.6);box(g,roof[0],x+w*.72,y-h-11.5,2.6,4)};
const keep=(g,x,y,w,h)=>{box(g,lin(g,x,0,x+w,0,tint(ST,.95),tint(ST,.62),tint(ST,.3)),x,y-h+3,w,h-3);for(let i=0;i<w-1;i+=5)box(g,tint(ST,i<w*.5?.9:.55),x+i,y-h,3,3.5);g.strokeStyle="rgba(52,44,84,.32)";g.lineWidth=.4;for(let j=6;j<h;j+=4){g.beginPath();g.moveTo(x,y-h+j);g.lineTo(x+w,y-h+j);g.stroke();for(let i=(j&4?2:5);i<w;i+=6){g.beginPath();g.moveTo(x+i,y-h+j);g.lineTo(x+i,y-h+j+4);g.stroke()}}box(g,"rgba(40,32,72,.25)",x,y-2.5,w,2.5)};
const spire=(g,x,y,w,h,c)=>poly(g,lin(g,x,0,x+w,0,c[3],c[2],c[0]),[[x-1.5,y],[x+w/2,y-h],[x+w+1.5,y]]);
const slit=(g,x,y,w=2.4,h=5,c="#38305c")=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,[w/2,w/2,0,0]);g.fill()};
function places(){const mk=(w,h,f)=>art(w,h,4,f);
  return{camp:mk(80,60,g=>{const tent=(x,y,s,c)=>{oval(g,"rgba(40,40,60,.3)",x+2,y,s*1.25,3);poly(g,lin(g,x-s*1.15,0,x+s*1.15,0,c[2],c[1],c[0]),[[x-s*1.15,y],[x-s*.35,y-s*.62],[x,y-s],[x+s*.35,y-s*.62],[x+s*1.15,y]]);for(const u of[-.6,.6])poly(g,c[3],[[x,y-s],[x+u*s*1.05,y],[x+u*s*.8,y]]);poly(g,"#38284c",[[x,y-s*.6],[x+3.4,y],[x-3.4,y]]);poly(g,c[2],[[x,y-s*.62],[x-1,y-s*.3],[x-5,y],[x-3,y]])};tent(22,40,20,["#284878","#4078c0","#74b0ec","#f4ecd4"]);tent(58,38,17,["#8c7458","#ccb088","#f4e8c8","#5890d0"]);tent(40,54,18,["#284878","#4078c0","#74b0ec","#f4ecd4"])}),
    village:mk(90,64,g=>{house(g,6,34,16,9,RED,1);house(g,62,36,18,10,BLU,2);keep(g,34,40,16,30);spire(g,33.5,11,17,12,BLU);box(g,"#ffe070",41.4,-2,1.2,5);box(g,"#ffe070",40,-.8,4,1);slit(g,39,30,6,10);slit(g,40,17,4,7,"#90d8f8");house(g,20,54,17,9,BLU,3);house(g,48,56,18,9,RED,4)}),
    port:mk(100,72,g=>{house(g,4,30,16,9,BLU,1);house(g,26,24,17,10,BLU,2);house(g,50,28,16,9,RED,5);house(g,74,34,18,10,BLU,3);house(g,12,50,18,10,RED,4);house(g,38,46,17,10,BLU,6);house(g,62,54,18,10,BLU,7)}),
    mill:mk(80,60,g=>{for(let r=0;r<4;r++)for(let k=0;k<13;k++){const x=1+k*1.9,y=43+r*5;g.strokeStyle="#c89838";g.lineWidth=.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+.3,y-4);g.stroke();oval(g,"#fcdc70",x+.4,y-4.6,.7,1.5)}oval(g,"rgba(40,30,60,.3)",42,47,14,3);poly(g,lin(g,30,0,52,0,"#fffaf0","#f0e0c0","#b8a07c"),[[33,20],[47,20],[51,46],[29,46]]);poly(g,lin(g,31,0,49,0,"#e88c78","#c0584c","#803038"),[[31,21],[40,9],[49,21]]);slit(g,37,38,6,8,"#5c4030");slit(g,38.3,26,3.4,5,"#6c94bc");house(g,58,48,16,8,RED,3)}),
    tower:mk(44,72,g=>{keep(g,13,64,18,48);keep(g,10,22,24,14);slit(g,19,54,6,10);slit(g,20,32,4,6,"#ffe89c")}),
    fort:mk(110,84,g=>{keep(g,18,74,74,30);keep(g,38,60,34,44);keep(g,6,78,20,46);keep(g,84,78,20,46);spire(g,5.5,33,21,13,RED);spire(g,83.5,33,21,13,RED);slit(g,48,54,14,20,"#281c38");g.strokeStyle="#8c7c9c";g.lineWidth=.7;for(let i=3;i<14;i+=3.4){g.beginPath();g.moveTo(48+i,55);g.lineTo(48+i,74);g.stroke()}for(let j=60;j<74;j+=4){g.beginPath();g.moveTo(48,j);g.lineTo(62,j);g.stroke()}for(const x of[47,54,61])slit(g,x-.8,28,3,7,"#ffc870");slit(g,14.5,46,3,7,"#281c38");slit(g,92.5,46,3,7,"#281c38")})}}
const AN={camp:[40,50],village:[45,52],port:[50,52],mill:[40,48],tower:[22,64],fort:[55,76]};
const puff=(g,x,y,t,s)=>{for(let i=0;i<6;i++){const k=(t*.26+i/6+s)%1;oval(g,`rgba(248,244,250,${.5*(1-k)*Math.min(1,k*6)})`,x+Math.sin(k*5+s)*2+k*9,y-k*20,1+k*3.4,.9+k*2.8)}};
function place(g,p,t){const[a,b]=AN[p.kind],x=p.x-a,y=p.y-b,c=p.own===0?["#60c4ff","#2878c8"]:p.own===1?["#ff6c70","#b82840"]:["#f8f4e4","#b8b0a0"],pole=(X,Y)=>{box(g,"#4c3850",X,Y,1,16);oval(g,"#ffe080",X+.5,Y-.3,1);flag(g,X+1,Y+.5,12,6.5,c[0],c[1],t+X)};
  put(g,deco[p.kind],x,y);
  if(p.kind==="camp"){fire(g,x+8,y+54,t,1,.5);puff(g,x+8,y+42,t,.3);pole(x+22,y+6);pole(x+70,y+20)}
  if(p.kind==="village"){puff(g,x+18,y+14,t,.1);puff(g,x+76,y+15,t,.6);pole(x+42,y-14)}
  if(p.kind==="port"){puff(g,x+16,y+10,t,.2);puff(g,x+88,y+13,t,.7);puff(g,x+51,y+25,t,.4);pole(x+58,y+4)}
  if(p.kind==="mill"){const X=x+40,Y=y+20;for(let i=0;i<4;i++){g.save();g.translate(X,Y);g.rotate(t*.9+i*1.5708);box(g,"#7c5840",0,-.5,22,1);box(g,"#fff8e8",5,.5,16.5,4.4);g.strokeStyle="#c0a884";g.lineWidth=.4;for(let r=5;r<22;r+=3.3){g.beginPath();g.moveTo(r,.5);g.lineTo(r,4.9);g.stroke()}g.strokeRect(5,.5,16.5,4.4);g.restore()}oval(g,"#4c3428",X,Y,1.6);pole(x+66,y+20)}
  if(p.kind==="tower"){fire(g,x+22,y+9,t,3,.6);pole(x+32,y-8)}
  if(p.kind==="fort"){pole(x+15.5,y+5);pole(x+93.5,y+5);pole(x+54,y);fire(g,x+43,y+73,t,1,.5);fire(g,x+67,y+73,t,4,.5)}}
const boat=(g,x,y,t,s)=>{const l=Math.sin(t*.9+s);y+=Math.sin(t*1.5+s)*1.3;g.save();g.translate(x,y);oval(g,"rgba(236,252,255,.5)",1,5,15,1.8);g.rotate(Math.sin(t*1.2+s)*.03);poly(g,lin(g,0,0,0,5.5,"#d8a06c","#9c6440","#6c4030"),[[-12,0],[13,0],[9,5.5],[-7,5.5]]);box(g,"#5c3c2c",-.4,-23,1,23);const sail=(d,w,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(d*.8,-21);g.quadraticCurveTo(d*(w+3+l*1.5),-10,d*w,-2.5);g.lineTo(d*.8,-2.5);g.fill()};sail(1,11,"#fffaec");sail(-1,8,"#e8dcc8");flag(g,.5,-25,7,3,"#ff6c78","#c83c58",t+s);g.restore()};
/* view: camera corner cx,cy; vw,vh the window. actors: [{y,draw(g)}] in world pixels, sorted in with trees and buildings */
const FILM=film("map",W,H,ME,48);
const things=(g,cx,cy,t,L)=>{g.lineCap=g.lineJoin="round";L.sort((a,b)=>a.y-b.y);for(const a of L){if(a.draw)a.draw(g,cx,cy);else if(a.place){g.save();g.translate(-cx,-cy);g.imageSmoothingEnabled=true;place(g,a.place,t);g.restore()}else{g.imageSmoothingEnabled=true;oval(g,"rgba(16,48,44,.33)",a.x-cx+3,a.y-cy,a.c.w*.48,3.4);sway(g,a.c,a.x-cx,a.y-cy+1.5,wind(a.x,a.y,t)*.9)}}};
const motes_=(g,vw,vh,t)=>{for(let i=0;i<(snow?70:ash?44:fall?30:bog?26:18);i++){const a=(hash(i,1,2)*(vw+60)+t*(9+hash(i,2,2)*12))%(vw+60)-30,b=(hash(i,3,2)*(vh+40)+t*(4+i%4))%(vh+40)-20+Math.sin(t*2+i)*4;ash?oval(g,["#ffb850","#ff7c38","#fff0a8"][i%3],a,vh-b,.7+.5*Math.abs(Math.sin(t*3+i))):snow?oval(g,"rgba(255,255,255,.95)",a,b,.8+i%3*.35):bog?oval(g,`rgba(226,255,170,${.35+.6*Math.abs(Math.sin(t*1.4+i*1.7))})`,a,b,1.1):oval(g,fall?["#e88838","#d05834","#f0c050"][i%3]:i%3?"#fff0f4":"#ffc8d4",a,b,fall?1.9:1.2,.35+.5*Math.abs(Math.sin(t*3+i)),t+i)}};
function draw(g,cx,cy,vw,vh,t,actors,low){if(!done&&!paint()){g.fillStyle="#3c8cc8";g.fillRect(0,0,vw,vh);return}
  {const kx=innerWidth/vw,ky=innerHeight/vh;FILM.show(ground,cx,cy,cx+vw,cy+vh,kx,ky,-cx*kx,-cy*ky,0,(q,x,y,w,h)=>land_(q,x,y,w,h,t,low))}
  // whatever stands in front of a squad is drawn again, over it
  const L=actors.slice(),A=actors.filter(a=>a.x!==undefined);for(const q of trees)if(A.some(a=>q.y>a.y&&q.y-38<a.y&&Math.abs(q.x-a.x)<36))L.push(q);for(const k in PL){const p=PL[k];if(A.some(a=>p.y>a.y&&p.y-84<a.y&&Math.abs(p.x-a.x)<72))L.push({y:p.y,place:p})}
  things(g,cx,cy,t,L);motes_(g,vw,vh,t)}
function land_(g,cx,cy,vw,vh,t,low){const x1=cx+vw,y1=cy+vh;g.imageSmoothingEnabled=true;
  // water: deep blue, two layers of dancing light, drawn under the land
  g.fillStyle=lin(g,0,-cy,0,150-cy,...(ash?["#d8481c","#f08430"]:snow?["#38689c","#7cb4d4"]:bog?["#1c4c60","#3c8890"]:["#2468b0","#48a4d8"]));g.fillRect(0,0,vw,vh);
  const flow=(X,Y,w,h,vx,vy,a,k,s)=>{X=Math.max(0,X);Y=Math.max(0,Y);w=Math.min(vw,X+w)-X;h=Math.min(vh,Y+h)-Y;if(w<=0||h<=0)return;g.save();g.beginPath();g.rect(X,Y,w,h);g.clip();g.globalAlpha=a;const W_=256*k,H_=112*k,ox=(((t*vx+s-cx)%W_)+W_)%W_-W_,oy=(((t*vy+s-cy)%H_)+H_)%H_-H_;for(let y=oy;y<vh;y+=H_)if(y+H_>Y&&y<Y+h)for(let x=ox;x<vw;x+=W_)if(x+W_>X&&x<X+w)g.drawImage(ash?Scenery.hot:Scenery.ripple,x,y,W_,128*k);g.restore()};
  if(cy<110){flow(0,-cy,vw,110,7,1.5,.8,.62,0);flow(0,-cy,vw,110,-5,1,.5,.9,70)}{let a=1e9,b=0;for(let y=cy;y<=y1;y+=20){a=Math.min(a,rx(y));b=Math.max(b,rx(y))}flow(a-20-cx,(LAND.sea?50:0)-cy,b-a+40,vh+90,0,ash?7:26,.85,.42,30);flow(a-20-cx,(LAND.sea?50:0)-cy,b-a+40,vh+90,1,ash?4:15,.5,.6,90)}
  if(LAND.sea&&cy<90){boat(g,336-cx+Math.sin(t*.08)*50,24-cy,t,0);boat(g,640-cx+Math.sin(t*.06+2)*34,20-cy,t,2);boat(g,518-cx,40-cy,t,4)}
  g.imageSmoothingEnabled=false;g.drawImage(ground,cx*ME,cy*ME,vw*ME,vh*ME,0,0,vw,vh);g.imageSmoothingEnabled=true;g.lineCap=g.lineJoin="round";
  // surf washing up the beach, foam along the river
  if(cy<110)for(const[o,w,c,p]of[[-3,2.6,"rgba(190,236,250,.6)",.6],[0,1.3,"rgba(255,255,255,.95)",0]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let x=cx-6;x<x1+8;x+=5){const y=coast(x)+o+(Math.sin(t*1.1+x*.045-p)+1)*2.8-cy;x===cx-6?g.moveTo(x-cx,y):g.lineTo(x-cx,y)}g.stroke()}
  for(const d of[-1,1]){g.strokeStyle=ash?"rgba(255,232,130,.85)":"rgba(235,250,255,.6)";g.lineWidth=ash?1.5:.9;g.beginPath();let on=false;for(let y=Math.max(cy-6,LAND.sea?52:-6);y<y1+8;y+=5){const x=rx(y)+d*(15.2+Math.sin(t*1.6+y*.12)*.9)-cx;on?g.lineTo(x,y-cy):g.moveTo(x,y-cy);on=true}g.stroke()}
  for(const[bx,by]of BR){const X=bx-30-cx,Y=by-9-cy;if(X<-70||X>vw||Y<-30||Y>vh)continue;const arc=i=>-3*Math.sin(i/60*3.14);box(g,"rgba(20,44,90,.35)",X+3,Y+17,56,7);for(let i=0;i<60;i+=3.75){const n=hash(i*4,1,by),y=Y+arc(i);box(g,lin(g,0,y,0,y+18,n>.5?"#e0b07c":"#d0a06c",n>.5?"#c08c58":"#b07c4c"),X+i,y,3.45,18);box(g,"#5c3c28",X+i+3.45,y,.35,18)}for(const o of[-3.5,16.5]){for(const[w,c]of[[2.4,"#6c4830"],[1.4,"#c49464"]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let i=0;i<=60;i+=5)i?g.lineTo(X+i,Y+o+arc(i)):g.moveTo(X,Y+o);g.stroke()}for(let i=0;i<=60;i+=15){box(g,"#7c5438",X+i-1.2,Y+o-4+arc(i),2.4,7);oval(g,"#f0cc94",X+i,Y+o-4+arc(i),1.6,.9)}}}
  for(const q of tufts)if(q[0]>cx-8&&q[0]<x1+8&&q[1]>cy&&q[1]<y1+8)G_.at(g,q[0]-cx,q[1]-cy,q[2],q[3],t,.85);
  if(ash)for(let y=Math.floor(cy/44)*44-22;y<y1+50;y+=44)glow(g,rx(y)-cx,y-cy,46+Math.sin(t*1.3+y)*3,"rgba(255,120,40,.3)");
  low?.(g,cx,cy,vw,vh);
  const L=[];for(const q of trees)if(q.x>cx-20&&q.x<x1+20&&q.y>cy-4&&q.y<y1+34)L.push(q);for(const k in PL){const p=PL[k];if(p.x>cx-80&&p.x<x1+80&&p.y>cy-80&&p.y<y1+100)L.push({y:p.y,place:p})}
  things(g,cx,cy,t,L);
  // cloud shadows, birds and drifting petals over everything
  g.imageSmoothingEnabled=true;g.globalAlpha=.34;for(const[k,oy]of[[7,0],[5,118],[8,240],[6,350]]){const o=((t*k+oy*2)%512);for(let x=-512;x<W+512;x+=512){const X=x+o-cx;if(X<vw&&X>-512&&oy-cy<vh&&oy-cy>-130)crisp(g,Scenery.shade,X,oy-cy)}}g.globalAlpha=1;
  for(let f=0;f<3;f++){const X=((t*(16+f*4)+f*300)%(W+160))-80,Y=90+f*130+Math.sin(t*.3+f)*30;for(let i=0;i<5;i++){const a=X-Math.abs(i-2)*7-cx,b=Y+(i-2)*7-cy,u=Math.sin(t*8+i*1.4+f)*2;oval(g,"rgba(16,40,56,.2)",a,b+26,2.4,.8);g.strokeStyle="#fff";g.lineWidth=.9;g.beginPath();g.moveTo(a-3.2,b-u);g.quadraticCurveTo(a-1,b-.6,a,b);g.quadraticCurveTo(a+1,b-.6,a+3.2,b-u);g.stroke()}}
}
return{hide:()=>FILM.hide(),W,H,PL,paint,draw,reach,trail,apart,near4,id,T,stand,TW,TH,NX,NY,COST,NAMES,land,type,work,get base(){return base},get ground(){return paint()?mini:cv(2,2)},season:LAND.season}};
// one land at a time; each is painted the first time it is needed
const WORLDS=[];let World;
const setWorld=c=>{c=LANDS[c]?c:0;World=WORLDS[c]??=makeWorld(LANDS[c]);Scenery.season=World.season;clearTimeout(brush);const w=World,on=()=>{if(World!==w)return;if(typeof Stage!=="undefined"&&Stage.on)brush=setTimeout(on,400);else if(!w.work(4))brush=setTimeout(on,14)};w.work(0);brush=setTimeout(on,300)};let brush=0;
World=WORLDS[0]=makeWorld(LANDS[0]);
