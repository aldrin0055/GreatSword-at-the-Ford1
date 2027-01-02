"use strict";
/* What a blow knocks loose: stones and splinters that fly, tumble, hop, lie for a moment and sink away, and sparks that cool as they fall.
   The pieces were cut with Agent Sprite Forge (MIT, github.com/0x0funky/agent-sprite-forge), see sprites/shards.py. */
const Shards=window.Shards=(()=>{const P=[[[0,40,40,[[18,28],[22,27],[18,30],[16,30],[18,28],[22,28],[18,29],[16,29]]],[40,38,38,[[16,28],[12,29],[14,28],[19,27],[16,27],[12,27],[14,26],[19,26]]],[78,30,30,[[10,20],[13,22],[16,21],[14,22],[10,23],[13,21],[16,18],[14,17]]],[108,40,40,[[21,26],[18,24],[23,19],[26,17],[21,19],[18,24],[23,25],[26,26]]],[148,36,36,[[19,25],[19,26],[17,27],[17,26],[19,26],[19,25],[17,24],[17,24]]],[184,38,38,[[17,31],[21,31],[16,32],[16,28],[17,23],[21,20],[16,23],[16,28]]],[222,40,40,[[22,23],[24,26],[17,28],[19,31],[22,31],[24,27],[17,22],[19,21]]],[262,40,40,[[24,19],[19,21],[22,24],[24,24],[24,26],[19,26],[22,23],[24,20]]],[302,34,34,[[19,27],[15,30],[15,27],[21,20],[19,16],[15,20],[15,23],[21,25]]],[336,40,40,[[15,33],[18,32],[17,30],[16,32],[15,31],[18,31],[17,30],[16,31]]],[376,34,34,[[17,22],[18,26],[18,28],[17,28],[17,26],[18,23],[18,20],[17,20]]]],[[410,36,36,[[18,25],[19,29],[14,31],[17,30],[18,28],[19,27],[14,24],[17,22]]],[446,32,32,[[18,20],[16,24],[13,26],[17,27],[18,24],[16,24],[13,21],[17,21]]],[478,30,30,[[14,20],[14,19],[13,19],[14,18],[14,16],[14,19],[13,21],[14,22]]],[508,30,30,[[18,20],[17,22],[13,20],[18,18],[18,14],[17,18],[13,20],[18,21]]],[538,36,36,[[16,28],[17,29],[11,31],[13,30],[16,27],[17,26],[11,25],[13,28]]],[574,38,38,[[19,21],[20,27],[18,31],[17,30],[19,26],[20,25],[18,23],[17,20]]],[612,32,32,[[11,24],[14,23],[14,22],[14,23],[11,24],[14,24],[14,24],[14,24]]],[644,34,34,[[16,27],[18,26],[14,25],[18,26],[16,27],[18,27],[14,26],[18,27]]],[678,32,32,[[16,24],[17,25],[14,23],[16,26],[16,25],[17,23],[14,22],[16,23]]],[710,30,30,[[11,21],[13,22],[12,23],[12,23],[11,23],[13,21],[12,20],[12,20]]],[740,32,32,[[12,21],[14,22],[14,25],[14,27],[12,27],[14,27],[14,25],[14,22]]]]],{min,max,sin,cos,abs,hypot,floor}=Math,F=620,LIE=1.05,Z=.36;
// its own dice, so that the fights and the older effects fall as they always did
let sd=11;const R=()=>(sd=sd*16807%2147483647)/2147483647;
const im=new Image;let on=false;im.onload=()=>{on=true};im.src="img/ui/shards.webp";
// which pieces an element breaks off [0 stone, 1 splinter], the colours from dark to light (none: as painted), and how its sparks cool
const FIRE=["#fffbe0","#ffe070","#ff9a30","#e04818","#7c1c14"],E_={
 quake:[0,0,["#fff6d8","#ffd070","#e08a30","#a04c20","#4c2818"]],ice:[1,0,["#ffffff","#d8f6ff","#7cd0f8","#3c80d0","#204080"]],
 fire:[0,["#1a0c0c","#3c1812","#7a2410","#d8501c","#ffb040","#fff0b0"],FIRE],crimson:[0,["#16080c","#340c12","#6c1018","#c0281c","#ff6c40","#ffd8a0"],["#fff4e0","#ffb070","#ff5c38","#c01c20","#5c0c1c"]],
 violet:[1,["#180a34","#38186c","#6a2cc0","#a458f0","#dca4ff","#fff4ff"],["#ffffff","#f0c8ff","#c070f8","#7c30c8","#3c1470"]],shade:[1,["#0c0618","#22103c","#3c1c68","#6430a0","#9858d0","#d8b0ff"],["#f4dcff","#c088ff","#8040d0","#4c2088","#200c40"]],
 bolt:[0,["#0c1020","#1c2844","#34507c","#5c8cc8","#a0dcff","#ffffff"],["#ffffff","#d0f0ff","#80c4ff","#3c78e8","#1c3080"]],light:[1,["#3c1c08","#8a4c10","#d08c20","#ffc848","#fff0a0","#ffffff"],["#ffffff","#fff4b8","#ffd050","#d88c20","#6c3c10"]],
 leaf:[0,["#1c100a","#3c2414","#6c4424","#a07040","#cca468","#f0dca8"],["#fcffd8","#d0f070","#80c440","#3c8830","#1c4820"]],wind:[0,["#14302c","#28564e","#4c8c80","#84c0b0","#c0ece0","#ffffff"],["#ffffff","#d8fff4","#90dccc","#489c98","#1c5050"]],
 steel:[1,["#14181c","#2c343c","#54626c","#8c9ca8","#c8d8e0","#ffffff"],["#ffffff","#fff0c0","#ffc860","#d07c30","#5c3020"]],ink:[1,["#041c20","#0c3c40","#146c70","#30a8a0","#80e8d8","#f0fff8"],["#f0fff8","#a0f0dc","#40c0b0","#187c84","#0c3c48"]],
 petal:[1,["#3c0c1c","#7c1c38","#c84068","#f080a0","#ffc0cc","#fff6f0"],["#fff6f0","#ffc8d0","#f88098","#c83c60","#681c38"]]},
 SAME={rock:"quake",soil:"quake",iron:"steel",bash:"quake",force:"steel",ward:"ice",gale:"violet",star:"light",gilt:"light",lamp:"leaf",bark:"leaf",bloom:"leaf",wax:"crimson",paper:"fire"},of=e=>E_[e]||E_[SAME[e]]||E_.steel;
const cs=new Map,rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const sheet=e=>{if(!on)return null;if(!e[1])return im;let c=cs.get(e);if(c)return c;c=document.createElement("canvas");c.width=im.width;c.height=im.height;const g=c.getContext("2d",{willReadFrequently:true});g.drawImage(im,0,0);const I=g.getImageData(0,0,c.width,c.height),d=I.data,C=e[1].map(rgb),top=e[0]?225:150;
 for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const l=min(.999,max(0,(d[i]*.4+d[i+1]*.48+d[i+2]*.12-20)/top))*5,a=C[l|0],b=C[(l|0)+1],f=l%1;for(let j=0;j<3;j++)d[i+j]=a[j]+(b[j]-a[j])*f}g.putImageData(I,0,0);cs.set(e,c);return c};
let L=[],S=[],few=false;
// n pieces out of the ground at x,y
const fly=(el,x,y,n,t,pow=1)=>{const e=of(el),K=P[e[0]],M=few?44:80;n=few?Math.ceil(n*.6):n;for(let i=0;i<n;i++){const q=K[floor(R()*K.length)],a=-1.57+((i+.5)/n-.5)*2.6+(R()-.5)*.4,s=(130+R()*120)*pow,vx=cos(a)*s*1.05,sp=(R()<.5?-1:1)*(9+R()*9),r=R()*8;let v=-sin(a)*s*1.15+30,u=vx,w=sp,X=x,T=0,turn=0;const H=[];
  for(let b=0;b<3;b++){const air=2*v/F;H.push([T,air,X,u,v,turn,w]);T+=air;X+=u*air;turn+=w*air;v*=.34;u*=.45;w*=.45}
  const f=((floor(r+turn)%8)+8)%8,B=q[3][f];L.push({e,q,t,y,d:(R()-.5)*26,z:Z*(.6+R()*.75),r,H,T,X,turn,f,tall:B[1]>B[0]?(R()<.5?-1:1)*(1.35+R()*.4):0,low:min(B[0],B[1]),end:T+LIE*(.7+R()*.6)})}
 if(L.length>M)L.splice(0,L.length-M)};
const cool=(el,x,y,n,t,pow=1)=>{const c=of(el)[2],M=few?40:80;n=few?Math.ceil(n*.6):n;for(let i=0;i<n;i++){const a=-R()*3.14,s=(70+R()*210)*pow;S.push([x,y,cos(a)*s,sin(a)*s,(.38+R()*.34),R()<.3?2:1.1,c,t])}if(S.length>M)S.splice(0,S.length-M)};
const one=(g,o,s,rest)=>{const[sy,w,h]=o.q;let X=o.X,y=0,turn=o.turn,f=o.f,e=1;if(!rest){let H=o.H[0];for(const q of o.H)if(s>=q[0])H=q;const k=s-H[0];X=H[2]+H[3]*k;y=max(0,H[4]*k-F*k*k/2);turn=H[5]+H[6]*k;f=((floor(o.r+turn)%8)+8)%8}else e=min(1,(o.end-s)/.24);
 const Y=o.y+o.d*min(1,s*3),z=o.z,c=sheet(o.e);if(!c||e<=0)return;const A=g.globalAlpha;g.globalAlpha=A*.3*max(.25,1-y/90);g.fillStyle="#120a08";g.beginPath();g.ellipse(X,Y+1,w*z*.42*e,w*z*.15*e,0,0,7);g.fill();g.globalAlpha=A;
 g.save();g.translate(X,Y-y-o.low*z*.46+(1-e)*o.low*z*.6);g.rotate(o.tall+(turn-o.turn)*.42);g.scale(z*e,z*e);g.drawImage(c,f*w,sy,w,h,-w/2,-h/2,w,h);g.restore()};
const tidy=t=>{if(L.length&&(L=L.filter(o=>(t-o.t)/1000<o.end&&t>=o.t-1)).length);if(S.length)S=S.filter(o=>(t-o[7])/1000<o[4]&&t>=o[7]-1)};
/* the hot edge a blade leaves: it burns white behind the steel, cools through gold and red, and is eaten up from its tail. bend 0 is a straight cut.
   o {el,x,y,a turn,d side,r radius or half length,w width,bend from..to} */
let edges=[];const SN=.55,snap=v=>Math.round(v/SN)*SN;
const edge=(o,now)=>{edges=edges.filter(t=>now-t<460);if(edges.length>=(few?5:10))return null;edges.push(now);const C=of(o.el)[2],ca=cos(o.a),sa=sin(o.a),d=o.d||1,len=o.bend?o.r*abs(o.bend[1]-o.bend[0]):o.r*2,N=min(70,max(12,Math.round(len/1.15)));
 const at=u=>{let X,Y;if(o.bend){const t=o.bend[0]+(o.bend[1]-o.bend[0])*u;X=cos(t)*o.r*d;Y=sin(t)*o.r}else{X=(u*2-1)*o.r;Y=-sin(u*3.14)*o.r*.07}return[o.x+X*ca-Y*sa,o.y+X*sa+Y*ca]},Q=Array.from({length:N+1},(_,i)=>{const u=i/N,p=at(u),q=at(min(1,u+.02)),e=at(max(0,u-.02)),m=hypot(q[0]-e[0],q[1]-e[1])||1;return[p[0],p[1],-(q[1]-e[1])/m,(q[0]-e[0])/m,R()]});
 return(g,k)=>{const h=1-(1-min(1,k/.2))**2,q=k<.24?0:((k-.24)/.76)**.85;if(q>=h)return;for(let i=0;i<=N;i++){const u=i/N;if(u<q||u>h)continue;const v=(u-q)/(h-q||1),W=o.w*sin(3.14*min(1,v**1.5*.97+.03))**.7*(1-k*.45),p=Q[i],c=max(0,(k-u*.2)*4.6+(1-v)*.9+(p[4]-.5)*.5);if(W<.35)continue;
   for(const[f,b]of[[1,1.5],[.62,.6],[.28,-.5]]){const s=max(SN,W*f);g.fillStyle=C[min(4,max(0,Math.round(c+b)))];g.fillRect(snap(p[0]-p[2]*W*.25-s/2),snap(p[1]-p[3]*W*.25-s/2),snap(s)+.1,snap(s)+.1)}}
  if(k<.2){const p=Q[min(N,floor(h*N))],s=o.w*1.5;g.fillStyle="#fff";g.fillRect(p[0]-s,p[1]-.5,s*2,1);g.fillRect(p[0]-.5,p[1]-s,1,s*2)}}};
return{edge,fly,cool,clear(){L=[];S=[];edges=[]},set few(k){few=k},get n(){return[L.length,S.length]},
 // lying: under the feet of everybody
 back(g,t){if(!L.length&&!S.length)return;tidy(t);const k=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;for(const o of L){const s=(t-o.t)/1000;if(s>=o.T)one(g,o,s,true)}g.imageSmoothingEnabled=k},
 // flying: over the light, so that a bright blow does not swallow them
 front(g,t){if(!L.length&&!S.length)return;const q=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;for(const o of L){const s=(t-o.t)/1000;if(s<o.T)one(g,o,s,false)}g.imageSmoothingEnabled=q;
  for(const[x,y,a,b,l,z,c,t0]of S){const s=(t-t0)/1000,u=s/l,X=x+a*s*(1-.35*u),Y=y+b*s+230*s*s,d=hypot(a,b+460*s)||1,n=max(1,(1-u)*4*z),h=z*(1-u*.45);for(let i=0;i<n;i++){g.fillStyle=c[min(4,floor(u*4.2+i*.5))];g.fillRect(X-a/d*i*1.7,Y-(b+460*s)/d*i*1.7,h,h)}}}}})();
