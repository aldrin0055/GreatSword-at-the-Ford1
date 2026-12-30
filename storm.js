"use strict";
/* lightning and ice, painted. A bolt is one crooked channel with a white-hot heart that throws off thinner and thinner forks and
   crawls away along the ground. Ice is cut crystal: three lit faces, a slanted tip, frost at the foot, and it breaks into pieces. */
(()=>{const B=Brush_,{MAKE,paint,hash,vn,fb,PAL}=B,{min,max,abs,sin,cos,PI,hypot:hyp}=Math,cl=k=>k<0?0:k>1?1:k;
/* ---- lightning */
// a crooked way from one point to another: halved again and again, each time knocked aside a little less
const way=(x0,y0,x1,y1,a,sd,d=4)=>{const l=hyp(x1-x0,y1-y0)||1,nx=-(y1-y0)/l,ny=(x1-x0)/l;let P=[[x0,y0],[x1,y1]];for(let i=0;i<d;i++,a*=.6){const Q=[P[0]];for(let j=1;j<P.length;j++){const A=P[j-1],C=P[j],o=(hash(j*7+i*31,sd)-.5)*2*a,t=.42+hash(j*5+i*17,sd+3)*.16;Q.push([A[0]+(C[0]-A[0])*t+nx*o,A[1]+(C[1]-A[1])*t+ny*o],C)}P=Q}return P};
// S collects pieces [ax,ay,bx,by,wa,wb]; gone: how much of it has already died away
const lay=(S,P,w0,w1,sd=0,gone=0)=>{const n=P.length-1,off=i=>i<0||i>=n||hash(i>>1,sd+77)<gone;for(let i=0;i<n;i++){if(gone&&off(i))continue;const a=w0+(w1-w0)*i/n,b=w0+(w1-w0)*(i+1)/n;S.push([...P[i],...P[i+1],gone&&off(i-1)?-.5:a,gone&&off(i+1)?-.5:b])}};
const fork=(S,x0,y0,x1,y1,w,sd,{a=15,n=4,l=30,gone=0,end=.8}={})=>{const P=way(x0,y0,x1,y1,a,sd),th=Math.atan2(y1-y0,x1-x0);lay(S,P,w,w*end,sd,gone);for(let i=0;i<n;i++){const j=(P.length-1)*(.12+.72*(i+hash(i,sd+5)*.7)/n)|0,s=(i+sd)%2?1:-1,b=th+s*(.4+hash(i,sd+8)*.4),L=l*(.6+hash(i,sd+9)*.9),[X,Y]=P[j],x=X+cos(b)*L,y=Y+sin(b)*L,q=way(X,Y,x,y,L*.2,sd+i*13+1,3);lay(S,q,w*.5,0,sd+i,gone);if(L>l*.8){const m=q[q.length*.45|0],c=b-s*.75;lay(S,way(m[0],m[1],m[0]+cos(c)*L*.45,m[1]+sin(c)*L*.45,L*.1,sd+i*13+7,2),w*.28,0,sd+i,gone)}}return S};
// how deep inside the channel a spot lies; sorted into rows so that nobody has to ask every piece
const near=S=>{const R=new Map,Z=7;for(const q of S){const m=max(q[4],q[5])+1.6,x0=min(q[0],q[2])-m,x1=max(q[0],q[2])+m,y1=max(q[1],q[3])+m,e=[...q,x0,x1,q[2]-q[0],q[3]-q[1],1/((q[2]-q[0])**2+(q[3]-q[1])**2||1)];for(let r=Math.floor((min(q[1],q[3])-m)/Z);r<=Math.floor(y1/Z);r++)for(let c=Math.floor(x0/Z);c<=Math.floor(x1/Z);c++){const id=r*999+c;let L=R.get(id);if(!L)R.set(id,L=[]);L.push(e)}}
  return(x,y)=>{const L=R.get(Math.floor(y/Z)*999+Math.floor(x/Z));let v=-9;if(L)for(const[a,b,,,w,e,x0,x1,dx,dy,m]of L){if(x<x0||x>x1)continue;const u=cl(((x-a)*dx+(y-b)*dy)*m),p=x-a-dx*u,q=y-b-dy*u,d=w+(e-w)*u-Math.sqrt(p*p+q*q);if(d>v)v=d}return v}};
const lit=v=>v>.75?5:v>.05?4:v>-.55?3:v>-1.1?2:-1;
// little sparks thrown out: drawn-out diamonds
const sparks=(n,sd,r0,r1,k,flat=1)=>{const L=Array.from({length:n},(_,i)=>{const a=-PI*(.06+.88*hash(i,sd)),r=r0+(r1-r0)*k*(.5+hash(i,sd+2)*.6);return[cos(a)*r,sin(a)*r*flat+k*k*26,cos(a),sin(a)*flat,(1.2+hash(i,sd+4)*1.4)*(1-k*.6)]});return(x,y)=>{for(const[X,Y,p,q,z]of L){const dx=x-X,dy=y-Y;if(abs(dx)+abs(dy)>z*7)continue;const u=abs(dx*p+dy*q)/(z*3.4),w=abs(dy*p-dx*q)/z,v=1-u-w;if(v>0)return v>.4?5:6;if(v>-.35)return 2}return-1}};
const strike=n=>{const k=(n+.5)/8,w=[1.2,3.5,3.1,1.7,3,2,1.3,.8][n],sd=n<3?11:n<5?47:83,S=[],gone=[0,0,0,.12,0,.2,.45,.72][n];fork(S,(hash(sd,1)-.5)*34,-66,0,47,w,sd,{a:23,n:n?6:3,l:38,gone,end:1.15});
  // it runs away over the ground in crooked legs
  const g=[0,.55,.8,.9,1,1,1,1][n];if(g)for(let i=0;i<9;i++){const a=i*.698+hash(i,sd)*.5,L=(26+hash(i,sd+1)*30)*g;lay(S,way(0,47,cos(a)*L*1.1,47+sin(a)*L*.3,L*.2,sd+i*5,3),min(2,w*.7),0,sd+i,gone*.9)}
  const f=near(S),r=[7,23,19,11,20,11,5,0][n],P=n?sparks(9,sd,14,64,k,.9):null;return(x,y)=>{const a=r&&abs(x)<r*1.6&&abs(y-47)<r*.7?Math.atan2((y-47)*2.5,x):9,q=a<9?1-hyp(x,(y-47)*2.5)/(r*(.62+.85*vn(a*2.6+9,sd)**1.6)):-1,v=f(x,y),t=q>0?(q>.42?5:q>.2?4:q>.07?3:2):q>-.07&&r?0:-1,l=lit(v);if(l>=0&&(l>t||t<0))return l;if(t>=0)return t;return P?P(x,y):-1}};
/* ---- ice */
// one crystal from its foot: th leans it, lit from the left. gives the tone, or -1
const gem=(X,Y,h,w,th,i=0)=>{const c=cos(th),s=sin(th),tip=.66+hash(i,5)*.1,o=(hash(i,8)-.5)*.5,r1=-.34+hash(i,6)*.16,r2=.3+hash(i,7)*.2;return{x0:X+min(0,s*h)-w-2,x1:X+max(0,s*h)+w+2,y0:Y-h*c-3,y1:Y+w*abs(s)+2,f:(x,y)=>{const dx=x-X,dy=Y-y,u=(dx*s+dy*c)/h,a=dx*c-dy*s;if(u<-.02||u>1)return-1;const t=u<tip?0:(u-tip)/(1-tip),W=w*(.74+.26*min(1,u*3))*(1-t)+.01,C=t*o*w,q=(a-C)/W;if(abs(q)>1)return-1;const e=(1-abs(q))*W;if(e<.75||(1-u)*h<.9)return 0;
    // three faces, the slanted cap a tone brighter, a thin light along the ridges
    const k=q<r1?0:q<r2?1:2,cap=u>tip-(k===1?.05:-.02)?1:0;if(abs(a-C-r1*W)<.42&&u>.12)return 5;let v=[4,3,1][k]+cap*(k===2?1:1);if(k===0&&e<1.5&&u>.25)return 5;if(k===1&&!cap&&((u*h*.5+a*.9+i*3)%13+13)%13<1.6)v=4;if(k===2&&u<.2)v=1;return min(5,v)}}};
const pile=G=>(x,y)=>{let r=-1;for(const q of G){if(x<q.x0||x>q.x1||y<q.y0||y>q.y1)continue;const v=q.f(x,y);if(v>=0)r=v}return r};
// a broken piece: a crooked four-sided splinter with one bright and one dark side
const bit=(X,Y,z,a,i)=>{const c=cos(a),s=sin(a),A=z*(1.15+hash(i,2)*.7),C=z*(.55+hash(i,3)*.3),k=hash(i,4)*.5-.25;return(x,y)=>{const dx=x-X,dy=y-Y;if(abs(dx)>A+1||abs(dy)>A+1)return-1;const u=(dx*c+dy*s)/A,v=(dy*c-dx*s)/C+u*k,m=1-abs(u)-abs(v);if(m<0)return-1;return m*C<.62?0:v<0?(u>0?5:4):u>.1?3:2}};
const frost=(r,sd,k)=>(x,y)=>{if(y<48-r*.45)return-1;const Y=(y-48)*3.1,a=Math.atan2(Y,x),q=hyp(x,Y),j=((a+PI)/(2*PI)*17)%1,t=abs(j-.5)*2,o=r*(.72+hash(((a+PI)/(2*PI)*17|0)%17,sd)*.3+t*.22);if(q>o)return-1;if(k>.7&&vn(x*.2,Y*.2)<(k-.7)*3.4)return-1;return q>o-2.4?5:q>o-6?4:vn(x*.13+3,Y*.13)<.42?3:4};
const freeze=n=>{const k=(n+.5)/8,grow=[.42,.94,1.06,1,1,1,0,0][n],G=[],D=[];
  const N=11;for(let j=0;j<N;j++){const i=[0,10,1,9,2,8,3,7,4,6,5][j],s=(i-5)/5,th=s*.92+(hash(i,3)-.5)*.16,late=abs(s)*.4,g=n?1:max(.2,1-late),h=(26+hash(i,1)*17+(1-abs(s))*42)*grow*g,w=(5.2+hash(i,2)*2.6+(1-abs(s))*2.6)*(n?1:.7),X=s*21,Y=46+(1-abs(s))*2-(j%2)*3;if(grow)G.push(gem(X,Y,h,w,th,i));else for(let m=0;m<3;m++){const u=(m+.6)/3.2,H=26+hash(i,1)*17+(1-abs(s))*42,e=(n-5.4)/2,x=X+sin(th)*H*u+s*30*e+(hash(i,m+20)-.5)*16*e,y=min(47-hash(i,m)*4,Y-cos(th)*H*u-16*e*(1-u)+52*e*e*(1.1-u*.5));D.push(bit(x,y,(6.2-m*.7)*(1-e*.42),th+PI/2+(hash(i,m+9)-.5)*5*e,i*3+m))}}
  // stumps at the foot, splinters in the air on the way up
  if(grow)for(let i=0;i<6;i++){const s=(i-2.5)/2.5;G.push(gem(s*26,49,(9+hash(i,12)*8)*min(1,grow),4.4,s*.7+(hash(i,13)-.5)*.5,i+20))}if(n===1||n===2)for(let i=0;i<9;i++){const a=-PI*(.08+.84*hash(i,31)),r=(34+hash(i,32)*26)*(n===1?.85:1.1);D.push(bit(cos(a)*r,24+sin(a)*r,2.6,a,i))}
  const g=pile(G),fr=frost([30,46,52,54,54,54,52,46][n],4,k),crack=n===5?near([[-9,46,2,20,.5,.4],[2,20,-7,-4,.4,.4],[2,20,17,2,.4,.2],[14,46,24,22,.5,.3],[-20,46,-30,26,.5,.3],[-7,-4,3,-24,.4,.2]]):null;
  return(x,y)=>{for(const d of D){const v=d(x,y);if(v>=0)return v}const v=g(x,y);if(v>=0)return n===0&&v?max(4,v):crack&&crack(x,y)>-.2?0:v;return fr(x,y)}};
/* a swung blade of either: a razor edge with streaks behind it; from the edge fly forks, or crystals grow out along it */
const blade=(el,n)=>{const k=n/6,go=min(1,(n+1)/3),wear=max(0,(k-.3)/.7),tail=wear**1.25*.8,ice=el==="ice",G=[],S=[],at=q=>{const a=(tail+(1-tail)*q)*go*3.5-2.45;return[cos(a),sin(a),a]};
  for(let i=0;i<(ice?11:7);i++){const q=(i+.5+hash(i,3)*.5)/(ice?11.5:7.5),[c,s,a]=at(q),e=sin(min(1,q*1.05)*PI)**.6*(1-wear*.6);if(ice)G.push(gem(c*59,s*59*.62,(7+hash(i,5)*9)*e+.5,2.7*e+.4,Math.atan2(c-s*1.15,-(s*.62+c*.7)),i));else{const b=a+.95-hash(i,n)*.5,L=(13+hash(i,n+4)*13)*e,x=c*60,y=s*60*.62;lay(S,way(x,y,x+cos(b)*L,y+sin(b)*L*.7,L*.26,n*13+i,3),1.6*e,0,i)}}
  const f=ice?pile(G):near(S);return paint(el,140,92,(x,y)=>{const Y=y/.62,a=Math.atan2(Y,x),s=(a+2.45)/3.5,r=hyp(x,Y)/63,v=f(x,y),o=ice?v:lit(v);if(o>=0&&r>.9)return o;if(s<0||s>1||s>go)return-1;const q=(s/go-tail)/(1-tail);if(q<0||r>1)return-1;
    const th=.56*min(1,q**.95*1.3)*min(1,(1-q)*5.5)**.6*(1-wear*.55)+.02,d=(1-r)/th;if(d>1)return-1;const st=vn(r*34+3,a*1.1+n*.23)*.72+vn(r*71,a*2.3)*.28,hold=-.04+d*.5+(1-q)*.22+wear*.3;if(d>.17&&st<hold)return st>hold-.06?(d<.6?1:0):-1;if(d<.1)return 5;if(d<.19)return 4;const z=st*1.1+(q-.55)*.5-d*.62;return z>.62?4:z>.24?3:z>-.04?2:1})};
/* ---- each picture they have of their own; everything else stays as it was */
const own={bolt:{
  burst:[8,n=>paint("bolt",130,130,strike(n))],
  slash:[7,n=>blade("bolt",n)],
  // a rope of three bolts, the same at both ends so that it can be stacked to the sky
  pillar:[4,n=>{const S=[];for(const[w,a,o]of[[1.5,15,1],[1.5,15,2],[6.4,8,3]])lay(S,way(0,-33,0,33,a,n*17+o,4),w,w,o);const f=near(S);return paint("bolt",64,64,(x,y)=>{const v=f(x,y);return v>2.6?5:v>.9?4:v>-.4?3:v>-1.4?2:-1})}],
  spike:[4,n=>{const S=[];fork(S,(hash(n,1)-.5)*9,-34,0,34,1.6,n*19+5,{a:12,n:3,l:19,end:1.1});const f=near(S);return paint("bolt",36,66,(x,y)=>lit(f(x,y)))}],
  // a knot of sparks that jumps about and goes out
  puff:[6,n=>{const S=[],m=6-(n>>1),r=(17+n*1.6);for(let i=0;i<m;i++){const a=i*6.283/m+hash(i,n)*.9,L=r*(.55+hash(i,n+4)*.55);lay(S,way(cos(a)*n*1.3,sin(a)*n*1.3,cos(a)*L,sin(a)*L,L*.3,n*9+i,3),1.9-n*.24,0,n+i,n>3?.35:0)}const f=near(S),q=6.4-n*1.7;return paint("bolt",56,56,(x,y)=>{const v=lit(f(x,y)),t=q>0?q-hyp(x,y):-1;return max(v,t>1.6?5:t>.6?4:t>0?3:-1)})}],
  chip:[3,n=>{const P=[[-9+n*2,1],[-3,-2.4],[1,2],[9-n*2,-1]],S=[];lay(S,P,1.7,-.4,n,.001);const f=near(S);return paint("bolt",22,10,(x,y)=>lit(f(x,y)))}],
  // a stroke is itself a bolt with teeth
  stroke:[6,n=>{const S=[],w=[3.4,3.1,2.6,1.9,1.4,.9][n],q=n<2?0:(n-1)*.11;fork(S,-80+q*150,0,80,0,w,n*23+3,{a:9,n:5,l:21,gone:n>2?(n-2)*.16:0,end:.55});if(n<4)lay(S,way(-66+q*120,2,58,-1,11,n*7+90,5),1.1,.3,n,.1);const f=near(S);return paint("bolt",164,34,(x,y)=>lit(f(x,y)))}],
  // no hoop on the ground: legs of lightning running outwards
  ring:[6,n=>{const S=[],k=(n+.6)/6;for(let i=0;i<11;i++){const a=i*.5712+hash(i,3)*.35,r0=8+34*k*k,r1=r0+(18+hash(i,n)*13)*(1-k*.45);lay(S,way(cos(a)*r0,sin(a)*r0*.38,cos(a+.16)*r1,sin(a+.16)*r1*.38,5.5,n*11+i,4),2.1*(1-k*.6),.25,n+i,k*.5)}const f=near(S);return paint("bolt",124,52,(x,y)=>lit(f(x,y)))}],
  // needles that cannot fly straight
  hit:[6,n=>{const S=[],k=n/5,E=1-(1-min(1,k*1.7+.35))**2;[[0,1],[.36,.7],[-.4,.78],[.85,.46],[-.92,.52],[1.7,.38],[-1.6,.36],[2.6,.36],[-2.5,.34],[3.14,.46]].forEach(([a,l],i)=>{const L=l*62*E*(.85+hash(i,n)*.3),r0=k<.3?0:L*(k-.3)*1.1;lay(S,way(-14+cos(a)*r0,sin(a)*r0,-14+cos(a)*L,sin(a)*L,L*.13,n*17+i,4),(i?2.4:3.6)*(1-k*.72),.2,n+i,k>.5?k*.4:0)});const f=near(S),R=(15-k*4)*E;return paint("bolt",132,96,(x,y)=>{const v=lit(f(x,y)),X=x+14,a=Math.atan2(y,X),t=n>2?-1:R*(.75+.5*vn(a*3+9,n))-hyp(X,y);return max(v,t>2.4?5:t>1?4:t>0?3:t>-.7?0:-1)})}]},
ice:{
  burst:[8,n=>paint("ice",130,130,freeze(n))],
  spike:[1,()=>{const f=pile([gem(-7,34,38,5.4,-.24,3),gem(8,34,44,5.6,.2,7),gem(0,35,65,8.6,.03,5),gem(-4,35,17,4.6,-.36,9),gem(5,35,15,4.4,.4,11)]);return paint("ice",36,66,f)}],
  // cold breath: soft lobes, no speckles, thinning from the middle
  puff:[6,n=>{const k=n/5,L=Array.from({length:13},(_,i)=>{const a=i*2.4+hash(i,3)*.6,d=(i?4+hash(i,5)*11:0)*(1+k*.6);return[cos(a)*d*1.2,sin(a)*d*.6-k*2,(i?5+hash(i,6)*5:10)*(1-k*.2)]}),F=(x,y)=>{let f=0;for(const[a,b,z]of L){const d=1-((x-a)**2+((y-b)*1.2)**2)/(z*z);if(d>0)f+=d*d}return f};return paint("ice",56,56,(x,y)=>{const X=x+(vn(x*.24,y*.24+n)-.5)*6,Y=y+(vn(x*.24+9,y*.24+n)-.5)*5,f=F(X,Y);if(f<.12||fb(x*.1+n*.4,y*.17+4)<k*.7-min(.16,f*.1))return-1;const v=.44+(min(1.1,f)-min(1.1,F(X-2.2,Y-3.4)))*.9;return v<.26?2:v<.44?3:v<.82?4:5})}],
  // a spear of ice, splinters breaking off along it
  stroke:[6,n=>{const k=n/5,u=n<2?0:(n-1)*.16,G=[],D=[];for(let i=0;i<4;i++){const X=-34+u*110+i*23*(1-u),t=(i%2?1:-1);if(X<62&&n<4)G.push(gem(X,t*1.5,(10+hash(i,3)*8)*(1-k*.4),2.6,PI/2+t*-.55,i))}if(n<5){const W=5-k*2.4,l=1-u*1.02,c=-26+u*106;G.push(gem(c+1,0,54*l,W,-PI/2,4),gem(c,0,104*l,W,PI/2,2))}for(let i=0;i<8;i++)if(n>1)D.push(bit(-70+i*20+hash(i,n)*8,(i%2?1:-1)*(4+k*8),2.6*(1-k*.5),i,i));const f=pile(G);return paint("ice",164,34,(x,y)=>{for(const d of D){const v=d(x,y);if(v>=0)return v}return f(x,y)})}],
  slash:[7,n=>blade("ice",n)],pillar:[4,n=>paint("ice",64,64,(x,y)=>{const v0=(y+32)/64,q=vn(x*.16+4,(v0+n/4)*5,5)*.6+vn(x*.4,(v0+n/4)*11,11)*.4,v=1-abs(x)/27-(1-q)*.42;return v<=0?-1:v<.07?1:v<.17?2:v<.36?3:v<.6?4:5})],
  chip:[3,n=>{const f=bit(0,0,[7.2,5.6,4.4][n],.14,n*3+1);return paint("ice",22,14,f)}],
  // frost that shoots out over the ground in needles
  ring:[6,n=>{const k=(n+.6)/6,G=Array.from({length:17},(_,i)=>{const a=i*.3696+hash(i,2)*.2,r=(18+38*Math.sqrt(k))*(.86+hash(i,4)*.26),c=cos(a),s=sin(a)*.38,l=(15+hash(i,6)*9)*(1-k*.5),m=hyp(c,s);return[c*r,s*r,c/m,s/m,l,(3.3+hash(i,7)*1.5)*(1-k*.45),hash(i,9)]}).filter(q=>k<.55||q[6]>(k-.55)*1.7).sort((a,b)=>a[1]-b[1]);return paint("ice",124,56,(x,y)=>{let r=-1;for(const[X,Y,c,s,l,w]of G){const dx=x-X,dy=y-Y;if(abs(dx)>l||abs(dy)>l)continue;const u=(dx*c+dy*s)/l+.55,a=dy*c-dx*s,W=w*(u<.3?u/.3:(1-u)/.7);if(u<0||u>1||abs(a)>W)continue;r=W-abs(a)<.6?0:a<-.1*W?5:a<W*.4?4:2}return r})}],
  // thrown: one long clear point with a broken root
  dart:[1,()=>paint("ice",64,20,pile([gem(-12,-1,17,2.6,PI/2-.3,3),gem(-14,2,15,2.4,PI/2+.34,6),gem(-14,0,14,3,-PI/2-.35,8),gem(-14,0,16,3,-PI/2+.3,9),gem(-17,0,48,4.6,PI/2,2)]))],
  // the great one: a clear point as long as a man, smaller crystals grown along its root
  lance:[1,()=>paint("ice",150,48,pile([gem(-30,-3,34,4.4,PI/2-.42,3),gem(-34,4,31,4.2,PI/2+.46,6),gem(-26,0,32,5,-PI/2-.5,8),gem(-26,1,34,5,-PI/2+.42,9),gem(-24,0,46,5.4,-PI/2-.04,12),gem(-14,-3,26,3.4,PI/2-.26,14),gem(-36,0,108,8.4,PI/2,2),gem(-30,3,24,3.6,PI/2+.3,17),gem(-40,-2,20,3.4,PI/2-.35,18)]))],
  flake:[4,n=>paint("ice",13,13,(x,y)=>{const r=hyp(x,y);if(n===3)return r<1.7?5:r<2.6?4:-1;const a=Math.atan2(y,x)+n*.26,j=((a/(PI/3)%1)+1)%1-.5,u=r*cos(j*PI/3+0),b=abs(r*sin((abs(j)-.5)*PI/3)),R=[5.8,5,4.2][n];if(r>R)return-1;return r<1.2||b<.62?5:abs(r-R*.62)<.75&&b<1.7?4:-1})],
  // a man shut in: thick clear crystals leaning together
  block:[1,()=>paint("ice",84,92,pile([gem(-20,44,46,9,-.3,2),gem(21,44,50,9.4,.28,8),gem(-10,45,74,11.5,-.09,4),gem(12,45,70,11.5,.12,9),gem(1,46,84,12.5,.02,6),gem(-26,46,20,6,-.5,12),gem(27,46,22,6.4,.5,14),gem(-9,47,24,7,-.16,16),gem(13,47,20,6.6,.2,18)]))]}};
for(const p of new Set(Object.values(own).flatMap(o=>Object.keys(o)))){const old=MAKE[p]||[1,el=>MAKE.spike[1](el,0)],c=old[0];MAKE[p]=[el=>own[el]?.[p]?own[el][p][0]:typeof c==="function"?c(el):c,(el,n)=>own[el]?.[p]?own[el][p][1](n):old[1](el,n)]}
B.extra.push(E=>E.includes("ice")?[["ice","block",0]]:[]);
/* a long bolt from anywhere to anywhere: pieces of the painted channel end to end, a new crooked way every few moments */
const arc=(g,x0,y0,x1,y1,w,t,A=1)=>{const L=hyp(x1-x0,y1-y0),n=max(1,Math.round(L/150)),a=Math.atan2(y1-y0,x1-x0);g.globalAlpha=A;for(let i=0;i<n;i++){const u=(i+.5)/n;B.put(g,B.get("bolt","stroke",((t+i)%2+2)%2),x0+(x1-x0)*u,y0+(y1-y0)*u,L/n/156,w*((t+i)%4<2?1:-1),a)}g.globalAlpha=1};
const cloudy=[0,1].map(l=>{let c;return()=>c??=paint("cloud",84,54,(()=>{const L=Array.from({length:10},(_,i)=>[(i%5-2)*13+hash(i,3)*6,(i<5?5:-6)+hash(i,4)*5,11+hash(i,5)*7]),F=(x,y)=>{let f=0;for(const[a,b,z]of L){const d=1-((x-a)**2+((y-b)*1.1)**2)/(z*z);if(d>0)f+=d*d}return f};return(x,y)=>{const f=F(x,y);if(f<.1)return-1;if(f<.16)return 0;const v=.42+(min(1.2,f)-min(1.2,F(x-2.6,y-4)))*.8+l*.24;return v<.32?1:v<.5?2:v<.78?3:4}})())});
const dress=Relief.dress;Relief.dress=(K,el_)=>{dress(K,el_);const box=(x,y,r)=>[x-r,y-r,x+r,y+r];
  K.bolt=(x0,y0,x1,y1,ms=260,W=2.6)=>{const Q=Math.random()*40|0,z=W/2.7,down=y1-y0>70;K.fx(ms,(k,g)=>{const n=k*7|0,A=k>.62?(1-k)/.38:1;if(k>.14&&k<.2)return;arc(g,x0,y0,x1,y1,z*(1.25-k*.6),n+Q,A);g.globalAlpha=A;B.put(g,B.at("bolt","hit",.12+k*.8),x1,y1,.42*z,.42*z,down?1.57:Math.atan2(y1-y0,x1-x0));if(down)B.put(g,B.at("bolt","ring",k),x1,y1+5,.5*z)},[min(x0,x1)-60,min(y0,y1)-20,max(x0,x1)+60,max(y0,y1)+44])};
  K.cloud=(x,y,w,ms)=>{const L=Array.from({length:9},(_,i)=>[(i/8-.5)*w,sin(i*2.3)*6,.6+(1-abs(i/8-.5)*2)*.42,i]);K.fx(ms,(k,g,t)=>{const A=min(1,k*5,(1-k)*5),f=sin(t*.021)>.84;for(const[a,b,z,i]of L){g.globalAlpha=A;B.put(g,cloudy[f&&i%2?1:0](),x+a*(.6+.4*min(1,k*4))+sin(t*.002+a)*3,y+b,z*(i%2?-1:1),z*.8)}if(f)arc(g,x+sin(t)*w*.3,y+6,x+sin(t)*w*.3+sin(t*3)*30,y+66,.6,t/70|0,A)},[x-w*.6-70,y-w*.6-40,x+w*.6+70,y+w*.6+130])};
  // frozen where they stand: it climbs from the feet, catches the light, and cracks just before it goes
  K.freezeIn=(t,ms)=>{const c=B.get("ice","block",0),z=max(.72,min(1.7,(t.big||1)))*.74;K.S("ice",{rate:.8,every:90});K.fx(ms,(k,g)=>{const u=min(1,k*ms/170),e=k>1-110/ms,s_=g.imageSmoothingEnabled,n=max(1,c.height*(1-(1-u)**2)|0),q=z/2,X=t.x+(e?sin(k*400)*1.2:0),Y=t.y-t.h+7;B.put(g,B.at("ice","ring",.25+k*.2),t.x,t.y-t.h+3,.62*z);g.imageSmoothingEnabled=false;g.globalAlpha=.8;g.drawImage(c,0,c.height-n,c.width,n,X-c.width*q/2,Y-n*q,c.width*q,n*q);g.imageSmoothingEnabled=s_;const p=(k*ms%620)/620;if(p<.4){g.globalAlpha=1;B.put(g,B.at("ice","glint",p*2.5),X-9*z+p*30*z,Y-(60-p*60)*z,.45)}},box(t.x,t.y-t.h-30*z,74*z),0,true)}};
/* falling snow: painted flakes when near, a speck of light when far. X,Y where it is, z how near, r its own turn */
const snow=(g,X,Y,z,r=0)=>{if(z<.62){g.fillStyle="#dcecfa";g.fillRect(X,Y,1.5,1.5);return}const i=z>1.05?(r*7|0)%3:3;B.put(g,B.get("ice","flake",i),X,Y,.5+z*.42,undefined,i<3?r:0)};
B.extra.push(E=>E.includes("ice")?[["ice","dart",0],["ice","lance",0],...[0,1,2,3].map(n=>["ice","flake",n])]:[]);
window.Storm={arc,snow}})();
