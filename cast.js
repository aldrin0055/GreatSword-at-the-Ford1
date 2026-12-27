"use strict";
/* Who moves when. Pictures are the painted puppets of puppet.js; img/cast/cast.json holds only the timing of their moves:
   smooth = {name: {f: frames, ms, hits: frames where blows land, foe: how high the enemy is lifted}} */
let CAST={};const img={};
const load=(k,src)=>new Promise(r=>{const i=new Image;i.onload=i.onerror=()=>r();i.src=src;img[k]=i});
/* each path of an advanced class has strikes and specials of its own (art_a0, art_a1), fetched the first time
   someone needs them, and wears the colours of that path. far = moves that are true shots from a distance */
const grand=m=>{if(m.art||!rankOf(m))return null;const k=cls(m).art+"_a"+m.adv;return CAST[k]&&Puppet.has(k,coat_(m),DYE[coat_(m)])?k:null};
const coat_=m=>{const n=m.look||m.name,w=rankOf(m);if(!w||m.art)return n;const k=n+"^"+m.cls+m.adv;DYE[k]??={...DYE[n],...w.dye};return k};
const ways=(box,m)=>{for(const c of box.querySelectorAll("[data-way]")){const g=c.getContext("2d"),i=+c.dataset.way,t={cls:m.cls,name:m.name,look:m.look,adv:i,ms:[]},k=c.width/(cls(t).big?96:74),an_=ADV[m.cls][i].sk?.an||"special",L=["idle",an_,"idle","combo3"],t0=performance.now()+i*700;let at=0,from=t0;const put=()=>{if(!c.isConnected)return;const now=performance.now();if(!grand(t))from=now;g.clearRect(0,0,c.width,c.height);let a=anim(t,L[at]);if(now-from>(L[at]==="idle"?1100:a.len+150)){at=(at+1)%L.length;from=now;a=anim(t,L[at])}cell(g,t,L[at],frame(a,Math.max(0,now-from),L[at]==="idle"),c.width*.66,c.height*.93,false,k);if(!(m.adv===i||c.closest('[aria-pressed="true"]'))){const y=ADV[m.cls][i].dye?.coat||[270,.5];g.globalCompositeOperation="source-in";const q=g.createLinearGradient(0,0,0,c.height);q.addColorStop(0,`hsl(${y[0]},60%,44%)`);q.addColorStop(.65,`hsl(${y[0]},50%,14%)`);g.fillStyle=q;g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation="source-over"}setTimeout(put,40)};put()}};
const sheet=m=>m.art||grand(m)||cls(m).art, POSED={},anim=(m,an)=>{const a=an[0]==="@"?POSED[an]??={f:[0,0,0,0,0,0],ms:[1,40,40,40,40,1e7],hits:[]}:CAST[sheet(m)].smooth[an];if(!a.len){let t=0;a.at=a.ms.map(v=>(t+=v)-v);a.len=t}return a};
/* everyone on one ruler: a person stands 50 high, whichever way they were painted. Orcs, brutes, the minotaur, riders and great beasts stay
   bigger on purpose. This evens out the drawings; bosses get their extra size from KING in ranks.js */
/* people are sized by the head, not by height: from skull to chin everyone measures the same, hair, hats and horns left out.
   Orcs, brutes, lords and beasts are bigger on purpose. */
const SIZE={casimir:1,brannic:1.15,odalys:0.93,ysra:0.97,sorrel:1,ren:0.96,cade:0.92,guard:0.92,rowan:1.045,cleric:1.045,fenn:0.92,mage:0.92,doran:1.045,isla:0.92,tao:0.87,juno:0.96,hilda:1.045,brigand:1.15,archer:1.095,soldier:1.15,shaman:1.095,boss:1.17,orc:1.22,orchex:1.15,skeleton:1.15,alden:1.04,runa:0.96,vesna:1.02,elowen:1.03,garrick:1.04,orcbrute:1.14,minotaur:1.3,mossgrave:1.28,crocodile:1.2,armadillo:0.88};
SIZE.ren_a0=.9;const evenly=art=>SIZE[art]||(art==="kesh_f"?1.05:art==="alden_f"?1.07:art==="runa_f"?1.06:art==="vesna_f"?1.06:art==="elowen_f"?1.05:/_f$/.test(art)?1.12:SIZE[art.replace(/_a\d$/,"")])||1;
const LOOP={idle:1,idle2:1,idle3:1,idle4:1,tired:1,walk:1,run:1};
const frame=(a,ms,loop)=>{if(loop)ms=((ms%a.len)+a.len)%a.len;let i=a.at.length-1;while(i&&a.at[i]>ms)i--;a.i=i;a.u=Math.max(0,Math.min(.999,(ms-a.at[i])/a.ms[i]));return i};
/* head and shoulders from the sprite, for anyone without a painted portrait: [top above the feet, width shown, how far the head sits forward] */
const MUG={doran:[55,36,0],hilda:[52,35,0],soldier:[59,38,0],boss:[60,41,0],cleric:[52,35,0],corvin:[50,33,0],celeste:[50,33,0],zeph:[49,33,0],mage:[49,33,0],sylv:[49,33,0],brigand:[55,37,1],casimir:[53,36,2],brannic:[61,41,2],odalys:[53,37,2],ysra:[55,38,2],sorrel:[54,40,3],mossgrave:[66,54,11],crocodile:[62,46,16],minotaur:[68,46,2],skeleton:[55,39,1],orchex:[54,39,1],orc:[57,40,1],shaman:[53,37,1],archer:[53,37,1],slime:[27,38,1],wolf:[40,34,15],frostwolf:[40,34,15],emberwolf:[40,34,15],timberwolf:[40,34,15],orcbrute:[62,38,2],warden:[68,46,2],bellgolem:[59,46,0],mirespider:[42,50,6],gloombat:[52,34,2],thornstalker:[37,38,19],lanternwraith:[62,34,0],greatlion:[47,36,15],sabertooth:[40,34,14],armadillo:[38,42,10],chimera:[48,40,11],owlhart:[53,34,5],stingbear:[41,36,13],dragon:[60,44,13],alden:[84,40,-3],runa:[69,43,2],kesh:[82,40,-2],vesna:[86,44,-3],elowen:[84,44,-3],garrick:[91,46,-3],rafe:[47,30,2]};
/* small ready-made faces (img/cast/mugs), so that a list of names does not load everybody's paintings */
let MUGS=null;fetch("img/cast/mugs.json").then(r=>r.json()).then(j=>{const i=new Image;i.onload=()=>MUGS={i,j};i.src="img/cast/mugs.webp"}).catch(()=>0);
const mugKey=m=>{const n=coat_(m);return(m.art||(rankOf(m)?cls(m).art+"_a"+m.adv:cls(m).art))+"|"+(DYE[n]?n:"")};
/* and ready-made small figures (img/cast/figs) for the squad screen */
let FIGS=null;{const i=new Image;i.onload=()=>FIGS=i;i.src="img/cast/figs.webp"}
const figure=(g,m)=>{const q=!window.MUG_&&FIGS&&MUGS?MUGS.j[mugKey(m)]:undefined;if(q!==undefined)return g.drawImage(FIGS,q%MUGS.j.c*108,(q/MUGS.j.c|0)*90,108,90,0,0,108,90);const b=cls(m).big;cell(g,m,"idle",0,b?58:54,84,true,b?1.25:1.72)};
const paints_=m=>{const a=m.art||(rankOf(m)?cls(m).art+"_a"+m.adv:cls(m).art),n=coat_(m);return[a,n,DYE[n]]};
const mugAt=m=>FOOT[m.cls]&&!riding(m)?[54,31,1]:m.cls==="ren"&&m.adv===0?[47,36,-4]:MUG[m.cls];
const mug=(g,m,x,y,n,flip)=>{const q=MUGS?.j[mugKey(m)];if(q!==undefined){const s=MUGS.j.s,c=MUGS.j.c;g.save();g.translate(x+(flip?n:0),y);if(flip)g.scale(-1,1);g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";g.drawImage(MUGS.i,q%c*s,(q/c|0)*s,s,s,0,0,n,n);return g.restore()}if(!window.MUG_&&!MUGS)return;const M=mugAt(m)||[46.5,31,0],k=n/M[1];cell(g,m,"idle",0,x+n*.52+(flip?-1:1)*M[2]*k,y+M[0]*k,flip,k/evenly(sheet(m)))};
function cell(g,m,an,i,x,y,flip,k=1,white=false){const art=sheet(m),n=coat_(m),I=Puppet.has(art,n,DYE[n])||(DYE[n]&&Puppet.R[art]?art:null);if(!I)return;const a=anim(m,an);k*=evenly(art);g.save();g.translate(x,y);g.scale(flip?-k:k,k);window.WHO_=+String(m.id||0).replace(/\D/g,"")%97;window.EDGE_=Arcane.on.get(m);window.LIT_=Arcane.on.lit.get(m)||0;window.NOFX_=/^(mage|shaman|orchex)$/.test(m.cls)&&/^(attack|combo|crit)/.test(an);if(/_f$/.test(art)&&!Puppet.R[I]?.sheet&&/^(death|down)$/.test(an))topple(g,I,an==="down"?1:Math.min(1,(a.at[i]+(a.i===i?a.u||0:0)*a.ms[i])/Math.min(620,a.len*.7)),white);else Puppet.show(g,I,an,i,a.i===i?a.u||0:0,performance.now()/1000,white);g.restore()}
/* the riders on foot have one painting each: beaten, they go over backwards and stay there */
function topple(g,I,k,white){const e=k<.75?(k/.75)**2:1-Math.sin((k-.75)*4*Math.PI)*.05,L=Puppet.R[I].pose.hurt.length-1;if(!white){g.fillStyle="rgba(20,18,30,.5)";g.beginPath();g.ellipse(e*22,.2,14+e*12,2.8,0,0,7);g.fill()}window.NOSHADE=1;g.translate(e*4,-e*13);g.rotate(e*1.5);Puppet.show(g,I,k>.45?"tired":"hurt",k>.45?0:Math.min(3,L),0,performance.now()/1000,white);window.NOSHADE=0}
/* how far a move carries the drawing away from the fighter's own spot */
const carried=(m,an,i)=>{const art=sheet(m),n=coat_(m),I=Puppet.has(art,n,DYE[n])||(DYE[n]&&Puppet.R[art]?art:null);if(!I)return[0,0];const a=anim(m,an),z=evenly(art);return Puppet.where(I,an,i,a.i===i?a.u||0:0).map(v=>v*z)};
/* a crowded battle: whoever is only standing there breathing is drawn into a small picture of their own, renewed 25 times a second
   in turn, and that one picture is laid down in between instead of dozens of strips */
const calmly_=new WeakMap;let turn2=0,left_=3;const newTurn=()=>{left_=3};
function standing(g,m,an,i,x,y,flip,k=1){const T=g.getTransform(),z=Math.abs(T.a)*k*Math.max(1,evenly(sheet(m))),now=performance.now(),art=sheet(m),n=coat_(m),I=Puppet.has(art,n,DYE[n])||(DYE[n]&&Puppet.R[art]?art:null);if(!I)return;let q=calmly_.get(m);const W=100,U=112,w=Math.ceil(2*W*z),h=Math.ceil((U+14)*z),id=I+an+flip+!!Arcane.on.get(m)+Puppet.R[I].k;
  if(!q||Math.abs(q.z-z)>z*.004){if(!q)calmly_.set(m,q={c:document.createElement("canvas"),lag:turn2++%4*10});q.z=z;q.id="";q.c.width=w;q.c.height=h;q.g=q.c.getContext("2d")}
  if(q.id!==id||now-q.at>=40&&left_>0){left_--;q.at=q.id===id&&now-q.at<90?q.at+40:now-q.lag;q.id=id;q.g.setTransform(1,0,0,1,0,0);q.g.clearRect(0,0,q.c.width,q.c.height);q.g.setTransform(T.a,0,0,T.a,0,0);cell(q.g,m,an,i,W*z/T.a,U*z/T.a,flip,k)}
  g.save();g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.drawImage(q.c,Math.round(T.a*x+T.e-W*z),Math.round(T.d*y+T.f-U*z));g.restore()}
/* on the map a crowd is on screen at once: each fighter is drawn into a small picture of their own, refreshed about twenty times
   a second in turn, and that picture is moved about in between */
const lite=new WeakMap;let turn_=0;
function crowd(g,m,an,i,x,y,flip,k=1){const T=g.getTransform(),z=Math.abs(T.a)*k,now=performance.now(),art=sheet(m),n=coat_(m),I=Puppet.has(art,n,DYE[n])||(DYE[n]&&Puppet.R[art]?art:null);if(!I)return;let q=lite.get(m);const w=Math.ceil(150*z),h=Math.ceil(118*z),id=I+an+flip;
  if(!q||q.w!==w){q={c:document.createElement("canvas"),w,at:-1e9,id:"",lag:(turn_++%6)*15};q.c.width=w;q.c.height=h;q.g=q.c.getContext("2d");lite.set(m,q)}
  if(q.id!==id||now-q.at>=(an==="run"?46:92)){q.at=q.id===id?now-(now-q.at>140?q.lag:0):now-q.lag;q.id=id;q.g.setTransform(1,0,0,1,0,0);q.g.clearRect(0,0,w,h);q.g.setTransform(T.a,0,0,T.a,0,0);cell(q.g,m,an,i,75*k,100*k,flip,k)}
  g.save();g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.drawImage(q.c,Math.round(T.a*x+T.c*y+T.e-75*z),Math.round(T.b*x+T.d*y+T.f-100*z));g.restore()}
