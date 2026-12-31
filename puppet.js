"use strict";
/* Painted puppets. One picture cut into parts, moved by the joint positions of every old frame, blended so movement is smooth at any frame rate.
   Everything is in old sprite pixels, feet at 0,0, y down. */
const Puppet=(()=>{const R={},ask=new Set;const D=Math.PI/180,cl=(v,a,b)=>v<a?a:v>b?b:v;
const get=src=>new Promise((r,j)=>{const i=new Image;/* unpacked away from the picture loop, so nothing stutters when it is first drawn */i.onload=()=>i.decode().then(()=>r(i),()=>r(i));i.onerror=j;i.src=src}),json=u=>fetch(u).then(r=>r.json());
// asked for the first time: fetch the picture, the moves and the effects; the old sprite stands in until they are here
const got={},packs={},pack=n=>{const p=packs[n]??=json(`img/pack/${n}.json`).catch(e=>{delete packs[n];throw e});clearTimeout(late[n]);late[n]=setTimeout(()=>delete packs[n],5000);return p},late={};let index=null;
/* Phones have little memory: a character's pictures stay only while someone is showing them. Every few seconds those unseen for a while
   are let go, oldest first, until the rest fits. They come back by themselves the next time they are needed. */
const ROOM=70e6,seen={},uses={},weigh=p=>p?(p.naturalWidth||p.width||0)*(p.naturalHeight||p.height||0)*4:0;
const sizes=()=>{const S=new Set;for(const I in R){const r=R[I];for(const p of[r.pic,r.white,r.M?.pic,r.M?.white,r.fx?.pic])if(p)S.add(p)}let n=0;for(const p of S)n+=weigh(p);return n};
function tidy(){const now=performance.now();let n=sizes();for(const I of Object.keys(R).sort((a,b)=>(seen[a]||0)-(seen[b]||0))){if(n<ROOM)break;if(now-(seen[I]||0)<4000)break;delete R[I];ask.delete(I);const F=uses[I]||[];delete uses[I];for(const u of F)if(!Object.values(uses).some(L=>L.includes(u)))delete got[u];n=sizes()}}
setInterval(tidy,1500);
// the slashes and flashes are a picture of their own, fetched when a fight needs them
const kept={};
const spark=r=>{if(r.fx.pic||r.fx.ask)return r.fx.pic;r.fx.ask=file(r.fx.u).then(p=>{r.fx.pic=p}).catch(()=>{r.fx.ask=null});return null};
// every picture and move lives in one of a few packs; once taken out it is dropped from the pack
const file=u=>got[u]??=(async()=>{const x=await(index??=json("img/pack/index.json").catch(e=>{index=null;throw e}));if(u==="rigs.json")return x.rigs;if(kept[u])return get("data:image/webp;base64,"+kept[u]);let P=await pack(x.ix[u]);if(P[u]===null){delete packs[x.ix[u]];P=await pack(x.ix[u])}for(const f in P)if(f.endsWith(".fx.webp")&&P[f])kept[f]=P[f];const v=P[u];if(typeof v!=="string"){/* the step cycles were drawn heel first; play them the other way so a lifted foot swings forward */if(v.p&&!v.fwd){v.fwd=1;for(const n of["walk","run"])if(v.p[n]){v.p[n].reverse();if(Array.isArray(v.s?.[n]))v.s[n].reverse()}}return v}const i=await get("data:image/webp;base64,"+v);P[u]=null;return i})().catch(e=>{delete got[u];throw e}),BASE={frostwolf:"wolf",emberwolf:"wolf",timberwolf:"wolf"},TONE={frostwolf:[206,.42,1.22],emberwolf:[14,.62,1],timberwolf:[30,.34,1]};
/* upgraded classes painted anew: no longer a dyed copy of the first class */
const ANEW={ren_a0:"ren2"};
const id=(k,name,D)=>D?k+"|"+name:k;
function has(k,name,D){const I=id(k,name,D);if(R[I]){seen[I]=performance.now();return I}if(k&&!ask.has(I)){ask.add(I);const b0=k.replace(/_a\d$/,""),G0=ANEW[k]||BASE[b0]||b0;let b=G0;(async()=>{const G=await file("rigs.json");/* a class with sheets of its own */if(b0!==k&&G[k])b=k;const g=G[b];if(!g)return;if(b===k&&b0!==k||ANEW[k])D=g.hair&&D?.hair?{hair:D.hair}:null;const own=D?.fur?b+"_"+D.fur:b;/* the lycan has a black and a white painting too */const[p,q]=await Promise.all([file(own+".webp"),file(k+".json")]);const F=[k+".json",k+".fx.webp"];let mp=null;if(g.mount)mp={...G[g.mount],pic:await file(g.mount+".webp")};let pic=p;if(TONE[k]&&!D)pic=await tone(p,TONE[k]);if(D&&!D.fur)pic=await paint(p,g,b,D);if(mp)F.push(g.mount+".webp");if(pic===p)F.push(own+".webp");uses[I]=F;seen[I]=performance.now();if(pic!==p&&!Object.values(uses).some(L=>L.includes(b+".webp")))delete got[b+".webp"];add(I,g,pic,q.p,mp);R[I].fx={...q,u:k+".fx.webp"}})().catch(()=>ask.delete(I))}return null}
const wait=k=>new Promise(r=>{const f=()=>has(k)||k in{}?r():setTimeout(f,40),T=setTimeout(r,9000);f()});
const copy=p=>{const c=document.createElement("canvas");c.width=p.width;c.height=p.height;const g=c.getContext("2d",{willReadFrequently:true});g.drawImage(p,0,0);return[c,g]};
const hsl=(h,s,l)=>{const f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1))))};return[f(0),f(8),f(4)]};
// recolouring goes in thin strips, a few milliseconds at a time, one picture after the other, so the game keeps moving meanwhile
let line_=Promise.resolve();const each=(p,boxes,f)=>line_=line_.then(()=>dyeing(p,boxes,f),()=>dyeing(p,boxes,f));
const dyeing=async(p,boxes,f)=>{const[c,g]=copy(p);let t0=performance.now();for(const[B,k]of boxes)for(let y=0;y<B[3];y+=24){if(performance.now()-t0>5){await new Promise(r=>setTimeout(r,8));t0=performance.now()}const b=[B[0],B[1]+y,B[2],Math.min(24,B[3]-y)],q=g.getImageData(...b),d=q.data;for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const R=d[i]/255,G=d[i+1]/255,B=d[i+2]/255,M=Math.max(R,G,B),m=Math.min(R,G,B),e=M-m,l=(M+m)/2,s=e?e/(1-Math.abs(2*l-1)):0,h=e?60*(M===R?((G-B)/e+6)%6:M===G?(B-R)/e+2:(R-G)/e+4):0,o=f(h,s,l,e/(M||1),k);if(o){d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2]}}g.putImageData(q,b[0],b[1])}const o=document.createElement("canvas");o.width=c.width;o.height=c.height;o.getContext("2d").drawImage(c,0,0);c.width=c.height=0;return o};
// a beast takes on another coat all over; eyes, fangs and the darkest ink stay
const tone=(p,T)=>each(p,[[[0,0,p.width,p.height],""]],(h,s,l)=>l<.07||l>.9||(s>.85&&l>.4&&l<.62&&(h<25||h>335))?null:hsl(T[0],Math.min(1,T[1]*(.55+s*.8)),Math.min(.97,l*(T[2]||1))));
/* people: cloth, orc skin and hair are dyed apart, while faces, steel, leather and gold stay as painted */
const PLAIN=/^(juno|brigand|doran|orcbrute|soldier)$/,WILD=/^(minotaur|lycan|crocodile|skeleton)$/;
function paint(p,r,b,D){if(r.hair&&b.includes("_a")){const w=r.hair;return each(p,[[[0,0,p.width,p.height],""]],(h,s,l)=>s>w[2]&&l>.1&&l<.93&&h>=w[0]&&h<=w[1]?hsl(D.hair[0],Math.min(1,D.hair[1]*(.75+s*.9)),Math.min(.95,l*.97)):null)}const C=D.coat||D.hide||D.skin||D.trim||D.wing;if(!C)return p;if(r.dye)return each(p,[[[0,0,p.width,p.height],""]],(h,s,l)=>{const[a,z,m,top=.9]=r.dye;if(s>m&&l>.06&&l<top&&(a<z?h>=a&&h<=z:h>=a||h<=z))return hsl(C[0],Math.min(1,C[1]*(.6+s*.6)),Math.min(.97,l));const w=r.all;return w&&D.hair&&s>w[2]&&l>.06&&l<.93&&h>=w[0]&&h<=w[1]&&!D.keep?hsl(D.hair[0],D.hair[1]*(.75+s*.6),Math.min(.97,l*1.05)):null});if(r.beast||r.bst||WILD.test(b))return tone(p,[C[0],Math.min(.75,C[1]*1.25),1.04]);const H=D.hide||D.skin,orc=/^(orc|shaman)/.test(b);
  return each(p,Object.entries(r.parts).filter(([k])=>k!=="w"&&k!=="s"&&k!=="w2").map(([k,v])=>[v.b,k]),(h,s,l,v,k)=>{if(v<.28||l<.08)return null;if(orc&&h>50&&h<112)return H?hsl(H[0],Math.min(s,H[1]*1.5),l):null;const top=k==="head"||k==="neck",hood=/^(shaman|orchex|hunter|archer|fenn)$/.test(b);if(k==="hair")return null;if(top&&!(hood&&!(h>8&&h<48)))return null;if(h>12&&h<56)return PLAIN.test(b)&&h<40&&/^(body|skirt|t)/.test(k)&&l<.5?hsl(C[0],s*.8,l):null;return hsl(C[0],Math.min(s,.2+C[1]),l)})}
const CELLS=[];const blank=(r,n)=>{const q=CELLS.findIndex(e=>e.p===r.pic&&e.n===n);if(q>=0){const e=CELLS.splice(q,1)[0];CELLS.push(e);return e.c}const b=r.sheet[n],e=CELLS.length>11?CELLS.shift():{c:document.createElement("canvas")},g=e.c.getContext("2d");e.p=r.pic;e.n=n;e.c.width=b[2];e.c.height=b[3];g.drawImage(r.pic,b[0],b[1],b[2],b[3],0,0,b[2],b[3]);g.globalCompositeOperation="source-in";g.fillStyle="#fff";g.fillRect(0,0,b[2],b[3]);return e.c};
const flash=r=>{if(!r.white){const c=document.createElement("canvas"),g=c.getContext("2d");c.width=r.pic.width;c.height=r.pic.height;g.drawImage(r.pic,0,0);g.globalCompositeOperation="source-in";g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);r.white=c}return r.white};
/* Whole paintings: twelve poses per character, never cut. The old joints only say where the body is: how far forward, how high, how much it spins.
   A new pose arrives with a small stretch, and the last one lingers for a moment as a faint trail during strikes. */
const blit=(g,r,n,x,y,a,sx=1,sy=1,rot=0,flip)=>{const b=r.sheet[n],z=1/r.k;g.save();g.globalAlpha*=a;g.translate(x,y);if(flip)g.scale(-1,1);if(rot){const h=22;g.translate(0,-h);g.rotate(rot);g.translate(0,h)}g.scale(z*sx,z*sy);g.imageSmoothingEnabled=true;g.imageSmoothingQuality=fine;g.drawImage(r.pic,b[0],b[1],b[2],b[3],-b[4],-b[5],b[2],b[3]);g.restore()};
/* Standing still, but alive: a painting is laid down in strips. The feet stay planted, the knees give, the chest fills, the head follows late;
   whatever hangs behind (hair, cape, tail, wings) trails in the air, and now and then somebody shifts, looks about or bounces on their toes.
   Everyone has a temper: r how fast, a how deep, c how loose their cloth, b how springy. */
const smooth_=(a,b,v)=>{v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v)},beat=new Map,beatOf=k=>{let v=beat.get(k);if(v===undefined){let h=7;for(const c of k)h=(h*31+c.charCodeAt(0))%997;beat.set(k,v=h/997)}return v};
const TEMPER={quick:{r:1.3,a:1.15,c:1.15,b:1.1},heavy:{r:.74,a:1.7,c:.75,b:.25},cloth:{r:.88,a:1.25,c:1.6,b:.2},proud:{r:.95,a:1.4,c:1.25,b:.45},beast:{r:1.4,a:1.45,c:1.35,b:.35},bone:{r:1.15,a:.7,c:1.2,b:.7}},
MOOD={};for(const[k,L]of[["quick","isla tao zeph juno rafe archer hunter sylv mira"],["heavy","doran hilda boss guard soldier orc orcbrute minotaur crocodile brigand"],["cloth","fenn mage celeste sorrel cleric nessa shaman orchex rowan"],["bone","skeleton"]])for(const n of L.split(" "))MOOD[n]=TEMPER[k];
const mood_=(r,k)=>MOOD[k.split("|")[0].replace(/_a\d$/,"")]||(r.bst?TEMPER.beast:TEMPER.proud);
function breathe(g,r,n,x,y,t,an,k,flip){const b=r.sheet[n],z=1/r.k,q=(beatOf(k)+Math.abs(window.WHO_||0)*.377)%1,M=mood_(r,k),tired=an==="tired",guard=an==="guard",T=t*(tired?3.6:(2+q*.3)*M.r)+q*6.28,A=tired?2:guard?.8:M.a*1.25,H=Math.min(b[5]*z,50),N=13,h=b[3]/N,
  lung=Math.sin(T)+.18*Math.sin(2*T),late=Math.sin(T-.55)+.18*Math.sin(2*T-1.1),
  // a small gesture every few seconds, different ones in turn
  P=5.2+q*3.1,c=t/P+q*5,turn=(c|0)%4,p=cl((c%1)*P/1.15,0,1),G=tired||guard?0:Math.sin(p*Math.PI),
  hop=turn===0&&G?Math.abs(Math.sin(p*Math.PI*2))*(1.2+M.b*1.6):0,look=turn===1?G*1.7:turn===3?-G*1.2:0,sigh=turn===2?G*1.3:0,
  sway=Math.sin(t*.62+q*9)*(tired?.6:.95)+Math.sin(t*.27+q*4)*.45,knee=(Math.sin(T*.5+1)*.5+.5)*(.35+M.b*.7)+(tired?.5:0),
  wind=t*(1.7+M.r*.7)+q*6.28,L=-b[4]*z,W=(b[2]-b[4])*z,cL=r.bst?-24:-11,cR=r.bst?13:9,loose=M.c*(tired?.7:1)*(r.fly?1.9:1),big=Math.min(1.7,Math.max(0,W-cR)/13);
  g.save();g.translate(x,y);if(flip)g.scale(-1,1);g.imageSmoothingEnabled=true;g.imageSmoothingQuality=fine;
  const rise=v=>A*(lung*.5*smooth_(.22,.62,v)+late*.42*smooth_(.6,.8,v))+(hop-knee+sigh)*smooth_(.02,.3,v),up=i=>(b[5]-i*h)*z;let Y=-up(0)-rise(up(0)/H);
  for(let i=0;i<N;i++){const v=(up(i)+up(i+1))/2/H,Y1=-up(i+1)-rise(up(i+1)/H),w=1+A*.016*lung*smooth_(.36,.56,v)*(1-smooth_(.68,.82,v)),dx=sway*Math.pow(cl(v,0,1.3),1.6)-look*smooth_(.6,.85,v),sh=Math.min(h+.7,b[3]-i*h),dh=(Y1-Y)*sh/h,sy=b[1]+i*h,
      hang=smooth_(.05,.3,v),fl=hang*loose*big*(.95*Math.sin(wind-v*(r.bst?1.3:3.1))+(r.bst?.15:.4)*Math.sin(wind*1.7-v*(r.bst?2:5))+hop*.4),fr=hang*.3*M.c*Math.sin(T*.5-v*1.4);
    // three pieces: what is carried in front, the body, and what trails behind
    const a0=L<cL-3?cL:L,a1=W>cR+3?cR:W,put=(p0,p1,q0,q1)=>g.drawImage(r.pic,b[0]+(p0-L)/z,sy,(p1-p0)/z,sh,q0*w+dx,Y,(q1-q0)*w,dh);
    if(a0>L)put(L,Math.min(a0+.25,W),L-fr,a0+.25);put(a0,a1,a0,a1);if(a1<W)put(a1-.25,W,a1-.25,W+fl);Y=Y1}
  g.restore()}
/* Odalys never keeps a weapon. Where it is in each painting: kind, lines from the hand to the tip [width, x, y, ...] and a head [x, y, radius], as parts of the picture.
   When the next pose holds another kind, one turns into the other in the middle of a twirl. */
const ARMS={odalys:{"0":["b",[[0.08,0.06,0.303,0.3,0.134]]],"1":["b",[[0.05,0.757,0.423,0.946,0.552]]],"2":["b",[[0.069,0.757,0.52,0.934,0.619]]],"3":["b",[[0.05,0.738,0.408,0.946,0.567]]],"4":["b",[[0.07,0.821,0.458,0.95,0.577]]],"5":["p",[[0.069,0.698,0.163,0.044,0.014],[0.054,0.797,0.192,0.966,0.252]]],"6":["p",[[0.05,0.391,0.338,0.013,0.338],[0.035,0.47,0.338,0.798,0.338]]],"7":["x",[[0.05,0.46,0.597,0.282,0.717]],[0.203,0.756,0.198]],"8":["s",[[0.099,0.075,0.283,0.085,0.144,0.154,0.054,0.284,0.014],[0.099,0.035,0.303,0.154,0.303]],[0.841,0.467,0.189]],"9":["d",[[0.398,0.224,0.38,0.224,0.74]]],"11":["b",[[0.05,0.432,0.872,0.701,0.813]]],"12":["b",[[0.07,0.761,0.387,0.96,0.476]]],"13":["b",[[0.06,0.07,0.687,0.219,0.687],[0.05,0.279,0.707,0.398,0.756]]],"14":["b",[[0.08,0.786,0.597,0.955,0.716]]],"15":["b",[[0.059,0.767,0.333,0.955,0.441]]],"16":["b",[[0.079,0.791,0.478,0.95,0.567]]],"17":["w",[[0.08,0.224,0.42,0.224,0.28,0.333,0.14,0.403,0.03],[0.08,0.224,0.42,0.224,0.53,0.323,0.65,0.403,0.76],[0.05,0.204,0.38,0.015,0.38],[0.012,0.423,0.07,0.801,0.38,0.423,0.74]]],"19":["s",[[0.12,0.2,0.223,0.3,0.124,0.45,0.054,0.64,0.034],[0.07,0.1,0.333,0.13,0.353]]],"20":["f",[[0.05,0.619,0.174,0.718,0.274,0.817,0.403],[0.05,0.212,0.433,0.064,0.373,0.024,0.254,0.103,0.104,0.252,0.045,0.381,0.045]],[0.877,0.582,0.109]],"21":["b",[[0.089,0.263,0.213,0.362,0.044]]],"22":["h",[[0.05,0.48,0.58,0.282,0.69]],[0.172,0.74,0.199]],"23":["b",[[0.089,0.056,0.203,0.324,0.044]]],"24":["b",[[0.09,0.045,0.268,0.295,0.1]]],"25":["b",[[0.09,0.32,0.56,0.06,0.649]]],"26":["b",[[0.1,0.33,0.599,0.06,0.708]]],"27":["b",[[0.089,0.334,0.569,0.056,0.689]]],"28":["p",[[0.112,0.18,0.022,0.839,0.222],[0.05,0.331,0.669,0.242,0.744]],[0.133,0.699,0.169]],"29":["x",[[0.045,0.352,0.579,0.242,0.678]],[0.173,0.758,0.189]],"33":["b",[[0.11,0.86,0.36,0.93,0.25]]],"34":["b",[[0.1,0.8,0.361,0.95,0.272]]],"35":["b",[[0.079,0.065,0.383,0.173,0.303],[0.079,0.292,0.233,0.342,0.173]]]}},armsOf=key=>ARMS[key.replace(/_a\d$/,"")],MELT=290;
function trace(c,W,l,w,h){c.lineWidth=l[0]*w*W;c.beginPath();c.moveTo(l[1]*w,l[2]*h);let L=0;for(let i=3;i<l.length;i+=2){c.lineTo(l[i]*w,l[i+1]*h);L+=Math.hypot((l[i]-l[i-2])*w,(l[i+1]-l[i-1])*h)}return L+l[0]*w}
const along=(l,u)=>{let L=0;const S=[];for(let i=3;i<l.length;i+=2){const d=Math.hypot(l[i]-l[i-2],l[i+1]-l[i-1]);S.push(d);L+=d}let v=u*L,i=0;while(i<S.length-1&&v>S[i])v-=S[i++];const k=S[i]?Math.min(1,v/S[i]):0,j=1+i*2;return[l[j]+(l[j+2]-l[j])*k,l[j+1]+(l[j+3]-l[j+1])*k]};
/* The change itself. Nothing is ever cut out of her: the old painting stays whole, she whirls the weapon until it is only a blurred streak, and when the streak has passed
   the next painting is there, whole as well. The streak runs around her hand at the length of the weapon. */
const TURN=.36;
function twirl(g,r,M,n,x,y,flip,E,u){const f=flip?-1:1,O=E[M.from],N=E[n],at=(m,p)=>{const b=r.sheet[m];return[x+f*(p[0]*b[2]-b[4])/r.k,y+(p[1]*b[3]-b[5])/r.k]},
  info=(m,e)=>{const l=e[1][0],p=at(m,[l[1],l[2]]),q=at(m,e[2]&&e[0]!=="s"?e[2]:l.slice(-2));return{p,R:cl(Math.hypot(q[0]-p[0],q[1]-p[1])+(e[2]&&e[0]!=="s"?5:3),15,46),a:Math.atan2(q[1]-p[1],q[0]-p[0])}},
  A=O&&info(M.from,O),B=N&&info(n,N),first=u<TURN,I=first?A||B:B||A;if(!I)return;const k=first?u/TURN:(u-TURN)/(1-TURN),G_=g.globalAlpha,p=I.p,R=I.R*(first?1:.96+.1*k),dir=-f;
  // how much of the circle is blurred, and where the bright front edge is
  const span=first?.4+3.6*k*k:4*(1-k)**1.5,front=first?I.a+dir*(k*k*6.2):I.a-dir*(1-k)**2*5.2,al=first?Math.min(1,.25+k*1.1):Math.min(1,(1-k)*1.5);if(al<=.02)return;g.save();g.translate(p[0],p[1]);
  // each streak is one tapered crescent: thick at the front edge, nothing at the tail
  for(const[w,c,o,l]of[[.62,"#93a4b8",.3,1],[.34,"#d3deea",.55,.86],[.13,"#ffffff",.95,.7]]){g.globalAlpha=G_*al*o;g.fillStyle=c;g.beginPath();const S=22,L=span*l;for(let i=0;i<=S;i++){const a=front-dir*L*i/S;g.lineTo(Math.cos(a)*R,Math.sin(a)*R)}for(let i=S;i>=0;i--){const q=1-i/S,a=front-dir*L*i/S,d=R*(1-w*Math.min(1,q*q*(3-2*q)+.02));g.lineTo(Math.cos(a)*d,Math.sin(a)*d)}g.fill()}
  // sparks thrown off the rim as it opens
  if(!first&&k<.7){g.fillStyle="#fff";for(let i=0;i<7;i++){const a=I.a+i*.9+k*dir*2,d=R*(1+k*(.35+(i*.37%1)*.5)),z=1.7*(1-k/.7);g.globalAlpha=G_*(1-k/.7);g.fillRect(Math.cos(a)*d-z/2,Math.sin(a)*d-z/2,z,z)}}g.restore();
  // and light runs once along the new edge
  if(!first&&N&&k>.45){const l=N[1][0],T=at(n,along(l,smooth_(.45,1,k))),z=6.5*Math.sin((k-.45)/.55*3.14);g.save();g.globalAlpha=G_;g.fillStyle="#fff";g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=(i%2?.14:1)*z;g.lineTo(T[0]+Math.cos(a)*q,T[1]+Math.sin(a)*q)}g.fill();g.restore()}}
// one of her weapons by itself, cut out of a painting: the picture, its golden twin, where the tip is and which way it points
const CUT={p:[28,[0]],x:[28,[1],1],s:[19,[0,1]],h:[22,[0],1],f:[20,[],1],d:[9,[0]],b:[0,[0]]},cut_={};
const FREE={t:["brannic",11,[0.061, 0.035, 0.852, 0.232, 0.831]]};
function arm(kind){const own=FREE[kind],who=own?own[0]:"odalys",k=Object.keys(R).find(k=>k.startsWith(who)&&R[k].sheet);if(!k)return null;const r=R[k];if(cut_[kind]?.p===r.pic)return cut_[kind];const[n,I_,H_]=own?[own[1],[0]]:CUT[kind],e=own?["t",[own[2]]]:ARMS.odalys[n],b=r.sheet[n],w=b[2],h=b[3],mk=()=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c},c=mk(),g=c.getContext("2d");g.lineCap=g.lineJoin="round";for(const i of I_){trace(g,1,e[1][i],w,h);g.stroke()}if(H_){g.beginPath();g.arc(e[2][0]*w,e[2][1]*h,e[2][2]*w,0,7);g.fill()}
  g.globalCompositeOperation="source-in";g.drawImage(r.pic,b[0],b[1],w,h,0,0,w,h);const l=I_.length?e[1][I_[0]]:[0,e[2][0],e[2][1]-.1,e[2][0],e[2][1]],T=H_?[e[2][0]*w,e[2][1]*h]:kind==="d"?[(l[1]+l[3])/2*w,(l[2]+l[4])/2*h]:[l[l.length-2]*w,l[l.length-1]*h];
  return cut_[kind]={p:r.pic,c,x:T[0],y:T[1],k:1/r.k,a:Math.atan2(T[1]-l[2]*h,T[0]-l[1]*w)}}
// a hero whose third sheet has not been painted yet uses the closest pose they do have
const SPARE_={o:"0",p:"1",q:"2",r:"3",s:"5",t:"6",u:"9",v:"a",w:"i",x:"n",y:"n",z:"a"},have=(r,c)=>r.sheet[parseInt(c,36)]?c:SPARE_[c]||"0";
// people whose bird is out hunting: they are shown without it until it is back on the glove (r.free: which picture stands in for which)
const away=new Set,flown=()=>Object.values(R).find(r=>r.free);
// the falcon alone: 45 gliding, 46 wings raised, 47 perched. d: 1 as painted, looking left
const bird=(g,n,x,y,z=1,a=0,d=1)=>{const r=flown();if(!r)return;const b=r.sheet[n],k=z/r.k;g.save();g.translate(x,y);g.scale(d,1);g.rotate(a);g.scale(k,k);g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";g.drawImage(r.pic,b[0],b[1],b[2],b[3],-b[2]/2,-b[3]/2,b[2],b[3]);g.restore()};
// one loose picture out of a painted set, drawn around its middle
const piece=(g,art,n,x,y,z=1,a=0,d=1)=>{const r=R[art],b=r?.sheet?.[n];if(!b)return;const k=z/r.k;g.save();g.translate(x,y);g.scale(d,1);g.rotate(a);g.scale(k,k);g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";g.drawImage(r.pic,b[0],b[1],b[2],b[3],-b[2]/2,-b[3]/2,b[2],b[3]);g.restore()};
// a weapon in each hand: what each striking pose leaves in the air [picture, x, y, wide, high, turn], one line for each blade
const THRUST_=[["stroke",-27,-24,-.36,.42,.02],["stroke",-23,-15,-.33,.38,-.06]],TWIN={casimir_a1:{6:THRUST_,22:THRUST_,29:THRUST_,20:[["slash",-3,-22,-.66,.26,-.08],["slash",4,-15,.56,.22,.1]],28:[["slash",-9,-27,-.5,.6,-.5],["slash",-4,-22,-.42,.5,-.35]],17:[["slash",-9,-24,-.55,.62,-.45],["slash",-3,-18,-.46,.5,-.25]],18:[["slash",-6,-9,-.56,.24,.04]],14:[["slash",6,-20,.44,.36,.2]]}};
function posed(g,k,an,i,u,t,white,ask){const r=R[k],key=k.split("|")[0],Q=r.sq[key]||Object.values(r.sq)[0],one_=an[0]==="@",q=one_?have(r,an[2])+have(r,an[1]).repeat(5):Q[an]||Q.idle,N=q.length,F=r.pose[an]||r.pose.idle,loop=/^(idle|walk|run|tired)/.test(an),j=Math.min(i,F.length-1),A=F[j],B=F[j+1<F.length?j+1:loop?0:j],I=Math.min(i,N-1),n=parseInt(q[I],36),mv=(a,b)=>(a+(b-a)*(u||0))/10,e=r.fx;
  if(r.bst&&A[17]===0)return;const low=r.bst?P=>P[2]:P=>Math.min(P[9],P[16])-19,down=n===11,step=an==="run"||an==="walk",still=/^(idle|tired|guard)/.test(an);
  let x=step||still||down||one_?0:cl(mv(A[0],B[0])-r.pose.idle[0][0]/10,-26,26),y=step||still||down||one_?0:cl(mv(low(A),low(B)),0,70);if(y<1.2)y=0;if(ask)return[x,y];if(r.fly&&!/^(11|12|15|18|23)$/.test(n))y+=8+(still||step?Math.sin(t*2.3+beatOf(k)*6)*2:0);
  const spin=y>3&&!r.bst&&!/^(crocodile|mossgrave)/.test(key)?A[36]+A[37]:0,flip=!!A[r.bst?15:38]&&!still&&!/^(alden|kesh|vesna|elowen|garrick)/.test(key);
  let c=0;while(c<8&&I-c>0&&q[I-c-1]===q[I])c++;const age=c+(u||0),was=I-c>0?parseInt(q[I-c-1],36):n,pop=still||step||was===n?0:Math.max(0,1-age/2.4);
  let sx=1,sy=1,rot=0;if(step){const v=((I%4)+(u||0))/4;y+=Math.sin(v*Math.PI)*(n===1||n===3&&!r.bst?2.2:n>24?.35:.5)*(an==="walk"?.5:1)}
  const hit=n===6||n===19||n===20||n===22||n===29;if(hit){sx+=pop*.1;sy-=pop*.06;x-=pop*5.5}else if(n===5||n===8||n===21||n===28||n===16){sy+=pop*.05;sx-=pop*.04;if(n!==16)x+=(1-pop)*2.6}else if(n===7||n===18||n===15||n===12){sy-=pop*.07;sx+=pop*.04}else if(n===13){sx+=.03+pop*.08;x-=pop*2}else if(n===14){rot=-pop*.06}else if((n===10||n===35||n===31)&&!down){rot=.05+pop*.07;x+=pop*2}else if(down){const v=cl((I-q.indexOf("b")+(u||0))/6,0,1);y+=Math.abs(Math.cos(v*Math.PI*1.5))*(1-v)*9;sy-=Math.max(0,.12-v*.12)}
  // after the snap into a pose the body gives and settles, like a spring; a long wind-up trembles with the strain
  if(!still&&!step&&!down){const s=Math.exp(-age*.62)*Math.sin(age*1.9);sy-=s*.05;sx+=s*.036;if((n===5||n===8||n===21)&&age>2.5){sy+=Math.sin(t*21)*.006;x+=Math.sin(t*37)*.35}}
  if(!white&&!window.NOSHADE){const w=(down?r.sheet[11][2]/r.k*.44:hit||n===1||n===3||n===13?19:14)*(1-Math.min(.45,y/60)),b=r.sheet[n],m=(b[2]/2-b[4])/r.k;g.fillStyle="rgba(20,18,30,.5)";g.beginPath();g.ellipse(x+(flip?-1:1)*(down?m:0),.2,r.bst?w*1.6:w,r.bst?3.4:2.8,0,0,7);g.fill()}
  const E=window.NOFX_||TWIN[key]?null:e.s[an]?.[i],D_=n_=>{if(!(n_>=0))return;if(!spark(r))return;const b=e.f[n_],z=1/e.z;g.imageSmoothingEnabled=false;g.drawImage(e.pic,b[0],b[1],b[2],b[3],b[4]*z,b[5]*z,b[2]*z,b[3]*z)};if(E&&!white)D_(E[0]);
  if(white&&white!==2){posed(g,k,an,i,u,t,false);const A=g.globalAlpha;g.globalAlpha=A*.58;posed(g,k,an,i,u,t,2);g.globalAlpha=A;return}const pic=r.pic,box_=r.sheet[n],out_=window.AWAY_&&r.free?.[n];if(out_)r.sheet[n]=r.sheet[out_];if(white){const q=r.sheet[n];r.pic=blank(r,out_||n);r.sheet[n]=[0,0,...q.slice(2)]}
  const W_=!white&&window.MORPH,E_=W_&&armsOf(key);let mu=1;if(E_){const kd=E_[n]?.[0]||"-";if(W_.k!==kd){if(W_.k){W_.from=W_.n;W_.t=W_.clk;W_.snd=1}W_.k=kd}W_.n=n;mu=W_.t===undefined?1:(W_.clk-W_.t)/MELT;if(mu>=0&&mu<TURN&&W_.from!==undefined)r.sheet[n]=r.sheet[W_.from]}
  if(mu>=1&&pop>.05&&!white&&!down&&!out_)blit(g,r,was,x+(hit?4:1.5)*(1-pop),-y,hit?.4*pop:.62*pop,1,1,-spin*D,flip);if(step&&!white&&mu>=1){let c=0;while(c<8&&q[(I-c-1+N)%N]===q[I])c++;const w=parseInt(q[(I-c-1+N)%N],36),o=1-(c+(u||0))/1.8;if(w!==n&&o>0&&r.sheet[w])blit(g,r,w,x,-y,.45*o,1,1,0,flip)}if((still||an==="victory"||n===0)&&!spin&&!rot&&!pop&&!down)breathe(g,r,n,x,-y,t,an,k,flip);else{if(hit&&pop>.12&&!white){blit(g,r,n,x+7,-y,.2*pop,sx,sy,rot-spin*D,flip);blit(g,r,n,x+3.5,-y,.34*pop,sx,sy,rot-spin*D,flip)}blit(g,r,n,x,-y,1,sx,sy,rot-spin*D,flip)}r.pic=pic;r.sheet[n]=box_;if(mu<1)twirl(g,r,W_,n,x,-y,flip,E_,Math.max(0,mu));if(window.EDGE_&&!out_&&!white&&!down&&!rot&&!spin)Arcane.edge(g,window.EDGE_,key,n,x,-y,flip);if(E&&!white)D_(E[1]);
  if(TWIN[key]&&!white&&!one_&&typeof Brush!=="undefined"){const L=TWIN[key][n],k=age/3.4;if(L&&k<1&&was!==n)for(const[f,X,Y,zx,zy,a]of L)Brush.put(g,Brush.at("shade",f,.1+k*.9),x+(flip?-X:X),-y+Y,flip?-zx:zx,zy,flip?-a:a)}}
let fine="high";function show(g,k,an,i,u,t,white){if(R[k].sheet){fine=Math.abs(g.getTransform().a)/R[k].k>.62?"low":"high";return posed(g,k,an,i,u,t,white)}const st=STAND.test(an)&&HOW[R[k].b]&&!R[k].M;fine=Math.abs(g.getTransform().a)/(R[k].M||R[k]).k>.62?"low":"high";const r=R[k],e=r.fx,q=st?null:e.s[an]?.[i],B=n=>{if(!(n>=0)||k==="dragon")return;if(!spark(r))return;const b=e.f[n],z=1/e.z;g.imageSmoothingEnabled=false;g.drawImage(e.pic,b[0],b[1],b[2],b[3],b[4]*z,b[5]*z,b[2]*z,b[3]*z)};const p=r.pose[an]?.[i],m=r.beast||r.M?p&&p.slice(-20):null;if(m&&!white&&m[17]){const l=Math.max(0,Math.min(m[2]/10+((r.M||r).hover||0),60)),v=(r.M||r),w=(v.w/v.k*.42)*(1-Math.min(.45,l/60));g.fillStyle="rgba(20,18,30,.5)";g.beginPath();g.ellipse(m[0]/10,.2,w,3.2,0,0,7);g.fill()}else if(st){if(!white&&!window.NOSHADE){g.fillStyle="rgba(20,18,30,.5)";g.beginPath();g.ellipse(0,.2,(r.an[0]-r.af[0])/r.k/2+7,2.6,0,0,7);g.fill()}}else if(p&&!white&&!m&&p[41]){const l=Math.max(0,Math.min(-(-p[9]-p[16])/20-1,60)),w=(Math.abs(p[8]-p[15])/20+7)*(1-Math.min(.45,l/60));g.fillStyle="rgba(20,18,30,.5)";g.beginPath();g.ellipse((p[8]+p[15])/20,.2,w,2.6,0,0,7);if(!window.NOSHADE)g.fill()}if(q&&!white)B(q[0]);const was=r.pic,wm=r.M?.pic;if(white){r.pic=flash(r);if(wm)r.M.pic=flash(r.M)}draw(g,k,an,i,u,t);r.pic=was;if(wm)r.M.pic=wm;if(q&&!white)B(q[1])}
function add(k,rig,pic,pose,mount){if(rig.bst&&pose.idle[0].length>20)pose=Object.fromEntries(Object.entries(pose).map(([n,F])=>[n,F.map(A=>A.slice(-20))]));R[k]={...rig,pic,pose,b:k.split("|")[0].replace(/_a\d$/,"")};if(mount)R[k].M=mount;const P=pose.idle[0];if(rig.beast||rig.sheet)return;if(mount)mount.h0=0;R[k].lean=Math.atan2(-(P[2]-P[0]),P[3]-P[1])}
const mixA=(a,b,u)=>{const o=new Array(a.length);for(let i=0;i<a.length;i++)o[i]=i===30||i===36||i===37?a[i]+((b[i]-a[i]+540)%360-180)*u:(i>37&&i<42)?a[i]:a[i]+(b[i]-a[i])*u;return o},mixB=(a,b,u)=>{const o=new Array(20);for(let i=0;i<20;i++)o[i]=i===12||i===13||i===14?a[i]+((b[i]-a[i]+540)%360-180)*u:i===15||i===17?a[i]:a[i]+(b[i]-a[i])*u;return o};
// one part: its joint goes to x,y, turned by a, stretched along its bone
function part(g,r,k,x,y,a,sy=1,sx=1){const p=r.parts[k];if(!p)return;const s=1/r.k,b=p.b;g.save();g.translate(x,y);g.rotate(a);g.scale(s*sx,s*sy);g.drawImage(r.pic,b[0],b[1],b[2],b[3],-p.p[0],-p.p[1],b[2],b[3]);g.restore()}
function bone(g,r,k,x,y,X,Y,lo=.62,hi=1.12){const p=r.parts[k];if(!p)return;const e=p.e,L=Math.hypot(e[0],e[1])/r.k,l=Math.hypot(X-x,Y-y),a0=Math.atan2(e[1],e[0]),a1=Math.atan2(Y-y,X-x);
  g.save();g.translate(x,y);g.rotate(a1);g.scale(cl(l/L,lo,hi),1);g.rotate(-a0);const s=1/r.k,b=p.b;g.scale(s,s);g.drawImage(r.pic,b[0],b[1],b[2],b[3],-p.p[0],-p.p[1],b[2],b[3]);g.restore()}
// cloth and hair: strips from the top down, each trailing further behind the movement
function cloth(g,r,k,x,y,a,w,t,ph,amt){const p=r.parts[k];if(!p)return;const b=p.b,s=1/r.k,N=Math.max(4,Math.round(b[3]/5)),h=b[3]/N;g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);
  for(let i=0;i<N;i++){const u=cl((i*h-p.p[1]+h/2)/Math.max(20,b[3]-p.p[1]),0,1),dx=(w*u**1.35*amt+Math.sin(t*2.6+ph-u*2.6)*u*(1.1+Math.abs(w)*.12))*r.k,dy=-Math.max(0,Math.abs(w)-3)*u*.45*r.k*amt;g.drawImage(r.pic,b[0],b[1]+i*h,b[2],Math.min(h+.8,b[3]-i*h),-p.p[0]+dx,-p.p[1]+i*h+dy,b[2],Math.min(h+.8,b[3]-i*h))}g.restore()}
function ik(ax,ay,bx,by,l1,l2,side){let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||.01;const m=(l1+l2)*.999,q=Math.min(d,m),x=(l1*l1-l2*l2+q*q)/(2*q),h=Math.sqrt(Math.max(0,l1*l1-x*x));dx/=d;dy/=d;return[ax+dx*x-dy*h*side,ay+dy*x+dx*h*side]}
/* Beasts, mounts and odd shapes. M: hip x,y, lift, down%, lean, feet, wind, rear, howl, hand angle, spin, pitch, flip, jaw, shown, hand x,y */
function beast(g,r,M,t,an,rider){const q=n=>M[n]/10,K=r.k,s=1/K,d=cl(M[3]/100,0,1),fly=r.fly&&!d?1:0,hov=(r.hover||0)*(1-d)+fly*7,move=/^(walk|run)/.test(an),fast=an==="run"||an==="dash",hit=/^(hurt|guard|dodge)/.test(an),lift=q(2)+hov+(hov?Math.sin(t*2.6)*1.3*(1-d):0),x0=q(0),lean=q(4),wind=q(9)-2;
  const L=r.legs,F=r.foot,mx=r.mid[0],my=r.mid[1],hl=(F-my)/K,drop=d*hl*.66,rear=(cl(q(10),-4,9)+cl(q(11),0,3)*.6)*(1-d),br=Math.sin(t*2.3)*.85*(1-d);
  let tilt=cl(rear*2.1-lean*.85+(hit?0:0),-16,24)*D*(1-d)+(d?.05:0);const run=move?Math.sin((q(5)-q(7))*.25)*.05:0;tilt+=run;
  g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality=fine;if(M[15]){g.translate(2*x0,0);g.scale(-1,1)}
  const by=-hl-lift+drop-br*.8+(move?-Math.abs(Math.sin((q(5)-q(7))*.12))*1.1:0)-Math.max(0,(12-q(1))*0),bx=x0-lean*.35;const roll=(M[13]+M[14]);if(roll){g.translate(bx,by);g.rotate(-roll*D);g.translate(-bx,-by)}
  const at=(px,py)=>{const x=(px-mx)*s,y=(py-my)*s*(1+Math.sin(t*2.3-.25)*.035*(1-d)),c=Math.cos(tilt),n=Math.sin(tilt);return[bx+x*c-y*n,by+x*n+y*c]};
  if(r.blob){const S=M[3]/100,h=q(1)/11,w=1+Math.sin(t*3)*.03,sy=cl(1.02-S*.55+(h-1)*.35,.35,1.35)*(2-w),sx=cl(1/Math.sqrt(sy),.8,1.5)*w,b=r.parts.body.b;g.translate(x0,-q(2));g.transform(sx,0,cl(lean*.03,-.35,.35),sy,0,0);const N=14,H=b[3]/N;for(let i=0;i<N;i++)g.drawImage(r.pic,b[0],b[1]+i*H,b[2],H+.7,-b[2]*s/2+Math.sin(t*4-i*.55)*.45*(1-i/N),(-b[3]+i*H)*s,b[2]*s,(H+.7)*s);g.restore();return null}
  const mid=(q(5)+q(7))/2,two=!L.ff&&!L.fn,air=lift>4;
  const leg=n=>{const Q=L[n];if(!Q)return;const back=n[0]==="b",f=two?(n==="bf"?5:7):(n==="ff"||n==="bn")?(n==="ff"?7:7):5,a=at(...Q[0]),T=r.parts["t"+n].e,C=r.parts["c"+n].e,l1=Math.hypot(...T)*s,l2=Math.hypot(...C)*s;const own=(n==="ff"||n==="bn")?7:5,dx=(q(own)-mid)*(two?.8:.62),up=Math.min(7,Math.max(0,q(own+1))*.7);
    let X=x0+(Q[2][0]-mx)*s+dx,Y=(Q[2][1]-F)*s-up,ro=-Math.min(.7,up*.1);
    if(!back&&rear>1.6){Y-=(rear-1.2)*1.9;X-=(rear-1.2)*.7;ro=.35}
    if(air){const v=(Q[2][0]-Q[0][0])*s;X=a[0]+v+(back?3.6:-2.6)+dx*.4+Math.sin(t*3+(back?1:0))*.5;Y=a[1]+(Q[2][1]-Q[0][1])*s*.86-up*.5;ro=back?.5:-.25}
    X+=(back?1:-1)*d*(back?5:7);Y=Y*(1-d)+(Q[2][1]-F)*s*d;
    const sd=(Q[1][0]-Q[0][0])*(Q[2][1]-Q[0][1])-(Q[1][1]-Q[0][1])*(Q[2][0]-Q[0][0]),z=cl(Math.hypot(X-a[0],Y-a[1])/(l1+l2),1,1.22),kn=ik(a[0],a[1],X,Y,l1*z,l2*z,sd>0?-1:1);part(g,r,"b"+n,X,Y,ro);bone(g,r,"t"+n,a[0],a[1],kn[0],kn[1],.7,1.3);bone(g,r,"c"+n,kn[0],kn[1],X,Y,.6,1.3)};
  const hand0=r.h0??=M[12],ha=((M[12]-hand0+540)%360)-180,flap=t*(hov?(fast?13:8.5):2.2);
  const hinge=(n,h)=>{const[X,Y]=at(...h.at),A=h.am;let a=tilt*.8,sx=1,sy=1;if(h.kd==="wing"){const v=Math.sin(flap),k=hov||air?1:.28;a+=(v*A*k-(lean>4?Math.sign(A)*14:0)-(rear>2?-Math.sign(A)*8:0)+d*A*2.2)*D;sy=hov||air?.86+.14*Math.cos(flap):1}
    else if(h.kd==="tail")a+=(Math.sin(t*2.4)*A*.6+cl(wind,-6,8)*1.2+(fast?-10:0)+(d?6:0))*D;
    else if(h.kd==="sting"){a+=(Math.sin(t*2)*A*.6-cl(lean,0,9)*3.2)*D}
    else if(h.kd==="leg"){const o=move?Math.sin((q(5)-q(7))*.22+(A>0?0:Math.PI))*A*1.5:Math.sin(t*2.2+Y)*A*.12;a=tilt*.4+(o+(lean>3&&X<x0?lean*2:0))*D;if(d){a+=(X<bx?26:-26)*D;sy=.7}if(move)sy=1-Math.max(0,Math.sin((q(5)-q(7))*.22+(A>0?1.5:4.6)))*.12}
    else if(h.kd==="lamp")a=(Math.sin(t*2.1)*A*.7+cl(wind,-6,8)*2+lean*2.4+(rear?rear*2:0))*D;
    else if(h.kd==="arm"){const w=cl(n==="af"?-lean*2+Math.sin(t*2)*2:ha*.8+Math.sin(t*2+1)*2,-150,150);a+=(n==="af"?w:-w*A)*D*-1*(n==="af"?-1:-1)}
    else a+=(Math.sin(t*2.1+X)*A-lean*1.2)*D;part(g,r,n,X,Y,a,sy,sx)};
  const H=Object.entries(r.hinge);for(const[n,h]of H)if(h.z===-2)hinge(n,h);for(const[n,h]of H)if(h.z===-1)hinge(n,h);if(L.bf)leg("bf");if(L.ff)leg("ff");
  if(r.soft){const b=r.parts.body.b,p=r.parts.body.p,N=Math.round(b[3]/4),h=b[3]/N,[X,Y]=[bx,by];g.save();g.translate(X,Y);g.rotate(tilt*.8);g.scale(s,s*(1-d*.55));for(let i=0;i<N;i++){const u=cl((i*h-r.soft*.55)/(b[3]-r.soft*.55),0,1),dx=(Math.sin(t*2.7-u*4)*5*u+cl(wind+lean,-8,14)*u*u*3);g.drawImage(r.pic,b[0],b[1]+i*h,b[2],Math.min(h+.8,b[3]-i*h),-p[0]+dx,-p[1]+i*h,b[2],Math.min(h+.8,b[3]-i*h))}g.restore()}
  else part(g,r,"body",bx,by,tilt,1+Math.sin(t*2.3)*.035,1+Math.sin(t*2.3-.4)*.012);
  for(const[n,h]of H)if(h.z===0)hinge(n,h);const near=()=>{if(L.bn)leg("bn");if(L.fn)leg("fn")};
  const head=()=>{if(!r.nk)return;const[X,Y]=at(...r.nk);part(g,r,"head",X-cl(lean,-3,9)*.12,Y+d*1.2,tilt*.8+(Math.sin(t*1.9)*1.6-cl(lean,-6,9)*.7+cl(q(11),0,3)*8+(hit?10:0)-d*9)*D)};
  if(rider){near();for(const[n,h]of H)if(h.z===1)hinge(n,h);head();const P=at(...r.saddle);rider(P[0],P[1],tilt)}else{near();head();for(const[n,h]of H)if(h.z===1)hinge(n,h)}
  g.restore();return 1}
/* Standing about. The legs stay as they were painted; arms, weapon and head take one of four easy poses that suit the weapon.
   Angles on screen: 90 down, 180 towards the enemy, 270 up. near arm, far arm (upper, lower), weapon, and optional lean, nod */
const HANG=[112,98],HIP=[128,32],EASY={
sword:{low:[[72,96],HANG,26],rest:[[66,236],HIP,318],ready:[[104,166],[118,172],214],hip:[[70,90],HIP,34]},
lance:{low:[[62,128],HANG,270],rest:[[66,232],HIP,312],ready:[[98,156],[112,168],196],hip:[[62,128],HIP,270]},
axe:{low:[[70,92],HANG,24],rest:[[64,238],HIP,316],ready:[[100,160],[116,166],222],hip:[[70,92],HIP,24]},
bow:{low:[[70,104],HANG,158],rest:[[74,118],HIP,150],ready:[[58,112],[112,172],152],hip:[[70,104],[104,140],166]},
gun:{low:[[76,132],[108,140],158],rest:[[66,236],HIP,306],ready:[[92,162],[118,172],190],hip:[[72,120],HIP,140]},
fist:{low:[[74,204],[112,214],0],rest:[[70,88],HANG,0],ready:[[58,214],[138,196],0],hip:[[62,150],HIP,0]},
dagger:{low:[[70,112],[116,128],36],rest:[[60,60],HIP,20],ready:[[86,190],[122,196],196],hip:[[70,100],[118,150],60]},
rapier:{low:[[72,96],HANG,34],rest:[[72,232],HIP,286],ready:[[112,176],HIP,190],hip:[[72,94],HIP,38]},
staff:{low:[[64,124],HANG,270],rest:[[64,124],HIP,274],ready:[[78,150],[126,206],262],hip:[[64,124],[122,170],270]},
tome:{low:[[72,96],[104,186],0],rest:[[74,150],[106,178],0],ready:[[58,226],[116,196],0],hip:[[72,96],[108,194],0]},
own:{low:[0,0,0],rest:[4,-5,0],ready:[-6,7,0],hip:[3,4,0]}};
const HOW={alden_f:"lance",vesna_f:"lance",runa_f:"axe",garrick_f:"axe",kesh_f:"sword",elowen_f:"sword",sorrel:"own",casimir:"own",brannic:"own",odalys:"own",ysra:"own",ren:"sword",cade:"sword",zeph:"sword",boss:"sword",mira:"lance",soldier:"lance",doran:"axe",brigand:"axe",orc:"axe",orcbrute:"axe",hilda:"axe",corvin:"lance",sylv:"bow",hunter:"bow",archer:"bow",juno:"gun",tao:"fist",rafe:"fist",isla:"dagger",celeste:"rapier",rowan:"staff",shaman:"staff",fenn:"tome",orchex:"tome",skeleton:"own",lycan:"own",minotaur:"own",crocodile:"own",mossgrave:"own"},
  LIKE={ren:["low","rest","ready","hip"],zeph:["hip","low","ready","rest"],boss:["hip","rest","low","ready"],cade:["ready","low","rest","low"],hilda:["low","ready","rest","low"],mira:["ready","low","rest","hip"],soldier:["low","ready","low","rest"],corvin:["low","rest","hip","ready"],celeste:["ready","hip","rest","low"],juno:["ready","rest","low","hip"],rafe:["ready","low","hip","rest"],tao:["low","ready","rest","hip"],isla:["ready","low","hip","rest"],doran:["rest","low","hip","ready"],brigand:["low","rest","ready","hip"],orcbrute:["rest","low","ready","hip"],fenn:["low","ready","rest","hip"],orchex:["ready","low","rest","hip"],rowan:["low","ready","hip","rest"],shaman:["ready","low","hip","rest"]};
const STAND=/^(idle[234]?|tired)$/;
function stand(g,r,b,an,t){const K=r.k,s=1/K,own=HOW[b]==="own",tired=an==="tired",nth=an==="idle"?0:+an[4]-1||0,key=tired?"low":(LIKE[b]||["low","ready","hip","rest"])[nth],E=EASY[HOW[b]][key],ph=b.length*1.7+b.charCodeAt(0),T=t*(tired?3.4:2.1)+ph,br=Math.sin(T),sw=Math.sin(t*.7+ph)*.018,F=r.foot,mx=(r.af[0]+r.an[0])/2;
  const drop=(tired?1:.35)-br*.35,lean=(tired?.24:0)+sw,bx=(r.bl[0]-mx)*s-(tired?1:0),by=(r.bl[1]-F)*s+drop,c=Math.cos(-lean),n=Math.sin(-lean),at=(px,py)=>{const x=(px-r.bl[0])*s,y=(py-r.bl[1])*s*(1+br*.03);return[bx+x*c-y*n,by+x*n+y*c]};
  g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality=fine;
  const w=.5+Math.sin(t*.9+ph)*1.1;if(r.parts.hair)cloth(g,r,"hair",...at(...(r.ho||r.hp||r.nk)),-lean*.5,w,t,0,.8);cloth(g,r,"skirt",...(r.cp[1]<r.bl[1]?at(...r.cp):[bx,by]),-lean*(r.cp[1]<r.bl[1]?.4:.12),w,t,1,.6);
  // legs in one piece and planted, just as they were painted: the body breathes and slumps above them
  for(const q of"fn"){const a=q==="f"?r.af:r.an;part(g,r,"L"+q,(a[0]-mx)*s,(a[1]-F)*s,0)}
  const nk=at(...r.nk);part(g,r,"neck",nk[0],nk[1],-lean*.5);torso(g,r,bx,by,lean,1+br*.028,1+br*.016);
  const arm=(q,A,ph2)=>{const U=r.parts["u"+q].e,V=r.parts["a"+q].e,a0=own?Math.atan2(U[1],U[0]):A[0]*D,a1=own?Math.atan2(V[1],V[0])+A*D:A[1]*D,k=Math.sin(T*.5+ph2)*.035+br*.012,[x,y]=at(...(q==="f"?r.sf:r.sn)),l=Math.hypot(...U)*s,m=Math.hypot(...V)*s,ex=x+Math.cos(a0+k*.6-lean)*l,ey=y+Math.sin(a0+k*.6-lean)*l,z=a1+k*1.6-lean;return{x,y,ex,ey,hx:ex+Math.cos(z)*m,hy:ey+Math.sin(z)*m,k}};
  const far=arm("f",tired&&!own?[100,104]:E[1],1),near=arm("n",E[0],0),put=(q,a)=>{bone(g,r,"u"+q,a.x,a.y,a.ex,a.ey,.9,1.1);bone(g,r,"a"+q,a.ex,a.ey,a.hx,a.hy,.9,1.1)};
  const hold=(k,x,y,a,m)=>{const p=r.parts[k];if(!p)return;const b=p.b;g.save();g.translate(x,y);g.rotate(a);g.scale(m*s*r.wk,s*r.wk);g.drawImage(r.pic,b[0],b[1],b[2],b[3],-p.p[0],-p.p[1],b[2],b[3]);g.restore()};
  // the weapon's own picture points up (up 1) or down (up -1); bows are drawn facing the target
  const tip=E[2]*D+near.k*1.4,ang=r.wf?tip+Math.PI:tip+(r.up===-1?-1:1)*Math.PI/2,mir=(r.wm||r.wf?-1:1)*(b==="corvin"&&key!=="ready"&&key!=="rest"?-1:1),wpn=()=>{if(r.wh!=="f")hold("w",near.hx,near.hy,ang,mir)},behind=key==="rest"||r.robe;
  if(behind&&!own)wpn();put("f",far);if(r.wh==="f")hold("w",far.hx,far.hy,Math.sin(T*.5)*.03,1);hold("w2",far.hx,far.hy,ang-.2,1);hold("s",far.hx+1,far.hy-2,Math.sin(T*.5)*.02,1);
  part(g,r,"head",nk[0],nk[1]+Math.sin(T)*.25-Math.sin(T-.6)*.4,(tired?-.16:0)+Math.sin(t*.8+ph)*.022-lean*.6);if(!behind&&!own)wpn();put("n",near);g.restore()}
// beaten: a stagger, then the whole figure tips over backwards, lands with a small bounce and lies still. Nothing folds
function topple(g,r,f){const e=cl((f-9)/13,0,1),a=f<22?e*e*1.45:1.45-Math.abs(Math.sin(cl((f-22)/7,0,1)*Math.PI))*.09,z=Math.sin(Math.min(a,1.5));g.save();g.translate(5-z*17,-z*5);g.rotate(r.b==="crocodile"?a*.6:a);g.translate(-5,0);stand(g,r,r.b,"tired",0);g.restore()}
function draw(g,k,an,i,u,t,o={}){const r=R[k];if(r.sheet)return posed(g,k,an,i,u,t,false);if(!r.beast&&!r.M&&HOW[r.b]){if(an==="death"&&i>5)return topple(g,r,i+(u||0));if(an==="down")return stand(g,r,r.b,"tired",t)}if(STAND.test(an)&&!r.beast&&!r.M&&HOW[r.b])return stand(g,r,r.b,an,t);
  if(r.beast||r.M){const F=r.pose[an]||r.pose.idle,loop=/^(idle|walk|run|tired)/.test(an),i0=Math.min(i,F.length-1),A=F[i0],B=F[i0+1<F.length?i0+1:loop?0:i0],a=A.slice(-20),b=B.slice(-20),M=u&&a[17]&&b[17]&&a[15]===b[15]&&Math.abs(((b[13]-a[13]+540)%360)-180)<100?mixB(a,b,u):a;if(!M[17])return;if(r.beast)return beast(g,r,M,t,an);const v=r.M;v.h0??=0;return beast(g,v,M,t,an,(x,y)=>rider_(g,k,an,i,u,t,{seat:[x,y+1.5]}))}return rider_(g,k,an,i,u,t,o)}
// the painted legs are longer than the old ones: lift the hips until the standing leg is nearly straight, so nobody fights on one knee.
// Wide lunges stay low by themselves, and jumps, rolls and falls are left alone
// how far a foot may be from under its hip: a natural step on the ground, a little more in the air
const shin=(r,s)=>s==="f"?Math.hypot(r.hf[0]-r.af[0],r.hf[1]-r.af[1])/r.k:Math.hypot(r.hn[0]-r.an[0],r.hn[1]-r.an[1])/r.k,step=(dx,l,on)=>{const m=l*(.62-.12*on);return m*Math.tanh(dx/m)},
  // feet may pass each other when walking or lifted, but a planted leg barely crosses the other
  reach=(r,s,dx,on,an,back)=>{const l=shin(r,s),d=step(dx,l,on);if(back)return d;const room=/^(walk|run)$/.test(an)||on<.5?9:l*.1;return s==="f"?Math.min(d,room):Math.max(d,-room)};
function rise(r,P,an){const q=n=>P[n]/10,K=r.k;const low=Math.min(q(9),q(16)),G=1-cl((low-1.6)/5,0,1);let L=1e9;for(const[n,s]of[[4,"f"],[11,"n"]]){const h=s==="f"?r.hf:r.hn,l=shin(r,s),x0=q(0)+(h[0]-r.bl[0])/K,y0=-q(1)+(h[1]-r.bl[1])/K-1.2,ay=-q(n+5)-.6,on=1-cl((q(n+5)-1.2)/3,0,1),dx=r.robe?0:reach(r,s,q(n+4)-x0,on,an,P[34]<-25),up=Math.sqrt(Math.max(4,l*l-dx*dx))-(ay-y0);L=Math.min(L,up+cl(q(n+5)-low-.8,0,3)*10)}
  return cl(L,-3,14)*G*cl(1-Math.abs(P[36]+P[37])/25,0,1)}
// the waist and everything hanging from it stays square over the legs; only what is above the belt leans
function torso(g,r,x,y,lean,sq,fl){const p=r.parts.body;if(!p)return;const b=p.b,S=1/r.k,m=Math.round(p.p[1]),low=(a,b_,rot,q)=>{if(b_<=a)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(S*fl,S*q);g.drawImage(r.pic,b[0],b[1]+a,b[2],b_-a,-p.p[0],a-p.p[1],b[2],b_-a);g.restore()};
  if(r.b==="crocodile")return part(g,r,"body",x,y,-lean,sq,fl);low(Math.max(0,m-3),b[3],-lean*.12,1);low(0,Math.min(b[3],m+2),-lean,sq)}
// a leg is one painted piece from hip to ankle and never folds. Planted, it slants while every level line stays level; lifted, it swings. The boot goes on last, flat on the ground
function limb(g,r,s,x0,y0,ax,ay,on,ro){const K=r.k,a_=r.parts.tn,b_=r.parts.tf,twin=a_&&b_&&a_.e[0]===b_.e[0]&&a_.e[1]===b_.e[1]&&a_.b[2]===b_.b[2],q=twin?"f":s,p=r.parts["L"+q],h=q==="f"?r.hf:r.hn,a=q==="f"?r.af:r.an;if(!p)return;
  const ux=h[0]-a[0],uy=h[1]-a[1],lu=Math.hypot(ux,uy);let tx=(x0-ax)*K,ty=(y0-ay)*K;const lt=Math.hypot(tx,ty)||1,m=cl(lt/lu,.86,1.1)*lu/lt;tx*=m;ty*=m;
  // both of these carry the painted hip to where the hip is now; mix them by how firmly the foot is planted
  const sy=ty/uy,w=Math.min(1.25,Math.hypot(tx-ux,ty)/Math.max(1,Math.abs(ty))),slant=[w,0,(tx-w*ux)/uy,sy],z=(Math.hypot(tx,ty))/lu,an=Math.atan2(ty,tx)-Math.atan2(uy,ux),c=Math.cos(an),n=Math.sin(an),e=[ux/lu,uy/lu],f=z-1,A=1+f*e[0]*e[0],B=f*e[0]*e[1],C=B,E=1+f*e[1]*e[1],swing=[c*A-n*B,n*A+c*B,c*C-n*E,n*C+c*E],k=ty<-6?on*(1-cl((Math.abs(tx-ux)/-ty-.3)/.45,0,1)):0,M=slant.map((v,i)=>v*k+swing[i]*(1-k));
  if(globalThis.LEGS)globalThis.LEGS({s,k:lt/lu,a:Math.atan2(ax-x0,ay-y0),on});const S=1/K,b=p.b,H=Math.min(b[3],Math.round(p.p[1])+1),X=x0-tx/K,Y=y0-ty/K;g.save();g.translate(X,Y);g.transform(M[0]*S,M[1]*S,M[2]*S,M[3]*S,0,0);g.drawImage(r.pic,b[0],b[1],b[2],H,-p.p[0],-p.p[1],b[2],H);g.restore();
  part(g,r,"b"+(twin&&r.b==="crocodile"?"f":s),X,Y,cl(-ro-an*.55,-.6,.6)*(1-on))}
function rider_(g,k,an,i,u,t,o={}){const r=R[k],F=r.pose[an]||r.pose.idle,loop=/^(idle|walk|run|tired)/.test(an),A=F[Math.min(i,F.length-1)],B=F[i+1<F.length?i+1:loop?0:i];
  const P=u&&A[41]&&B[41]&&A[38]===B[38]&&Math.abs(((B[36]-A[36]+540)%360)-180)<100?mixA(A,B,u):A;if(!P[41])return;const q=n=>P[n]/10,K=r.k;
  const hx=q(0),up=o.seat||r.b==="crocodile"?0:rise(r,P,an),sunk=r.b==="crocodile"&&Math.min(q(9),q(16))<2.5&&!(P[36]+P[37])?q(1)-cl(q(1),11.7,13.2):0,hy=-q(1)-up+sunk,cx=q(2),cy=-q(3)-up+sunk,spin=P[36]+P[37];g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality=fine;
  if(o.seat){g.translate(o.seat[0]-hx,o.seat[1]-hy)}else if(P[38]){g.translate(2*hx,0);g.scale(-1,1)}
  if(spin&&!o.seat){g.translate(hx,hy-3);g.rotate(-spin*D);g.translate(-hx,-hy+3)}
  const lean=cl(Math.atan2(-(cx-hx),hy-cy)-r.lean,spin?-1.5:-.5,spin?1.5:.5)*(r.calm&&an==="run"?r.calm:1)*(spin||o.seat?1:.8)*(r.b==="crocodile"?.3:r.b==="minotaur"||r.b==="skeleton"?.5:1),sq=cl(Math.hypot(cx-hx,cy-hy)/9.1,.8,1.1),w=q(32)-2,back=P[34]<-25;
  const at=(px,py)=>{const x=(px-r.bl[0])/K*(back?-1:1),y=(py-r.bl[1])/K*sq,c=Math.cos(-lean),s=Math.sin(-lean);return[bx+x*c-y*s,by+x*s+y*c]};
  const by=hy-1.1,bx=hx;                                             // the belt sits just over the hips
  const sf=at(...r.sf),sn=at(...r.sn),nk=at(...r.nk);
  const legs=(s,n)=>{const croc=r.b==="crocodile",h=s==="f"?r.hf:croc?[84,r.hf[1]-2]:r.hn,[x0,y0]=croc?at(h[0],h[1]-5):[hx+(h[0]-r.bl[0])/K,hy+(h[1]-r.bl[1])/K-1.2],on=1-cl((q(n+5)-1.2)/2.5,0,1),ax=r.robe?x0+cl(q(n+4)-x0,-5,5):x0+reach(r,s,q(n+4)-x0,on,an,back),ay=-q(n+5)-.6,ro=q(n+6)*.28;
    if(r.robe){part(g,r,"b"+s,ax,ay,-ro);return void(r.robe<2&&part(g,r,"c"+s,ax-r.parts["c"+s].e[0]/K,ay-r.parts["c"+s].e[1]/K,0))}// long tunics hide the top of the thigh: carry it on up to the belt so a raised leg stays joined
    if(!croc&&ax<x0-2&&h[1]-r.bl[1]>17){const[X,Y]=at(r.bl[0]+(h[0]-r.bl[0])*.55,r.bl[1]+5),d=Math.hypot(x0-X,y0-Y)||1,e=1.6;bone(g,r,"t"+s,X,Y,x0+(ax-x0)*.12*e,y0+(ay-y0)*.12*e,.45,1.6)}
    limb(g,r,s,x0,y0,ax,ay,on,ro)};
  const seat=()=>{const h=r.hn,x0=hx+(h[0]-r.bl[0])/K*.5-1,y0=hy+1,kx=x0-4.6,ky=y0+5,ax=kx+1.4+Math.sin(t*3)*.2,ay=ky+7.6;part(g,r,"bn",ax,ay,0);bone(g,r,"tn",x0,y0,kx,ky,.7,1.25);bone(g,r,"cn",kx,ky,ax,ay,.7,1.25)};
  // hands keep the old reach, measured from the painted shoulders
  const arm=(s,n,sh)=>{const U=r.parts["u"+s],V=r.parts["a"+s],l1=Math.hypot(...U.e)/K,l2=Math.hypot(...V.e)/K,ox=q(n),oy=-q(n+1),f=(l1+l2)/12.2,ex=sh[0]+(q(n+2)-ox)*l1/6,ey=sh[1]+(-q(n+3)-oy)*l1/6,x=ex+(q(n+4)-q(n+2))*l2/6.2,y=ey-(q(n+5)-q(n+3))*l2/6.2;return{s,sh,ex,ey,x,y}};
  const put=a=>{bone(g,r,"u"+a.s,a.sh[0],a.sh[1],a.ex,a.ey,.5);bone(g,r,"a"+a.s,a.ex,a.ey,a.x,a.y,.5)};
  const sw=r.sw||HOW[r.b]==="bow",F_=arm("f",sw?24:18,sf),N_=arm("n",sw?18:24,sn),hold=(k,h,a,m,l)=>{const p=r.parts[k];if(!p)return;g.save();g.translate(h.x,h.y);g.rotate(a);g.scale(m/K*r.wk,l/K*r.wk);const b=p.b;g.drawImage(r.pic,b[0],b[1],b[2],b[3],-p.p[0],-p.p[1],b[2],b[3]);g.restore()},
    ang=-P[30]*D+(r.wf?Math.PI:(r.up===-1?-1:1)*Math.PI/2),far=r.wh==="f",blade=()=>{if(P[40]&&!far)hold("w",HOW[r.b]==="bow"?F_:N_,ang,r.wf||r.wm?-1:1,r.wf?1:cl(P[31]/100,.45,1))},off=()=>{if(far)hold("w",F_,-lean*.5+Math.sin(t*2)*.05,1,1);hold("w2",F_,ang-.25,1,1);hold("s",{x:F_.x,y:Math.max(F_.y,nk[1]+4.5)},-lean*.4,1,1)};
  if(r.b==="minotaur"&&F_.x>F_.ex-1){const l=Math.hypot(F_.x-F_.ex,F_.y-F_.ey),z=cl(Math.atan2(F_.y-F_.ey,-Math.abs(F_.x-F_.ex)-l*.6),-9,9);F_.x=F_.ex+Math.cos(z)*l;F_.y=F_.ey+Math.sin(z)*l} // the axe is painted in this hand: keep it in front of him
  if(r.b==="skeleton"){const U=r.parts.un.e,V=r.parts.an.e,z=-lean*.4+Math.sin(t*9)*.05,c=Math.cos(z),n=Math.sin(z),m=(a,b)=>[(a*c-b*n)/K,(a*n+b*c)/K],[a,b]=m(...U),[d,e]=m(...V);N_.ex=sn[0]+a;N_.ey=sn[1]+b;N_.x=N_.ex+d;N_.y=N_.ey+e} // the shield stays at the side, off the face
  if(r.parts.hair)cloth(g,r,"hair",...at(...(r.ho||r.hp||r.nk)),-lean*.5,w,t,0,.9);
  cloth(g,r,"skirt",...(r.cp[1]<r.bl[1]?at(...r.cp):[bx,by]),-lean*(r.cp[1]<r.bl[1]?.6:.12),w,t,1,.75);
  if(!o.seat){legs("f",4);legs("n",11)}part(g,r,"neck",nk[0],nk[1],-lean*.5);
  const still=r.mount&&/^(idle[23]|tired)$/.test(an);if(o.seat)seat();torso(g,r,bx,by,lean,sq,back?-1:1);put(F_);off();
  const nod=-q(33)*.12-lean*.55;let veil=r.robe||still;const W=r.parts.w;if(!veil&&W&&!far&&HOW[r.b]!=="bow"){const x=nk[0]-1-N_.x,y=nk[1]-5.4-N_.y,c=Math.cos(-ang),z=Math.sin(-ang),u_=x*c-y*z,v_=(x*z+y*c)*K/r.wk;veil=Math.abs(u_)<5.2&&v_>-W.p[1]&&v_<W.b[3]-W.p[1]||(N_.y<nk[1]+1.2||Math.sin(P[30]*D)>.25)&&Math.abs(N_.x-nk[0])<9}
  if(veil)blade();part(g,r,"head",nk[0],nk[1],nod,1,P[35]<-35?-1:1);
  if(!veil)blade();put(N_);g.restore()}
// everything a fight needs, effects included: resolves when all of it is here, or after ms
const ready=(L,ms=6000)=>new Promise(r=>{const t=performance.now(),f=()=>{let ok=true;for(const[k,n,D]of L){const I=has(k,n,D);if(!I||!spark(R[I]))ok=false}ok||performance.now()-t>ms?r(ok):setTimeout(f,50)};f()});
const where=(k,an,i,u)=>R[k]?.sheet?posed(null,k,an,i,u,0,true,true)||[0,0]:[0,0];
return{piece,away,bird,flown,arm,where,ready,get weight(){return sizes()},add,has,draw,show,R,wait,tone,paint}})();
