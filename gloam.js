"use strict";
/* shadow and light, painted. Shadow is something alive: black arms with hooked tips, lit along one edge, that let go of the ground and
   drift off as smoke. Light comes down in shafts, scatters as long rays, and leaves feathers and small stars behind. */
(()=>{const B=Brush_,{MAKE,hash,vn}=B,{pile,near,blade}=Storm,{min,max,abs,sin,cos,PI,hypot:hyp}=Math;
/* ---- shadow */
// one arm: from x,y along a, L long, bending more and more towards its tip. c0,c1: the part of it that is still there
const arm=(S,x,y,a,L,bend,w,c0=0,c1=1)=>{const N=11;for(let i=0;i<N;i++){const u=i/N,v=(i+1)/N,X=x+cos(a)*L/N,Y=y+sin(a)*L/N,W=t=>w*(1-t)**.8*(c0>0?min(1,max(0,(t-c0)*5)):1)+.25;if(v>c0&&u<c1)S.push([x,y,X,Y,W(u),W(v)]);x=X;y=Y;a+=bend*(.25+u*u*2.1)/N*2.2}return S};
// dark all through, a bright edge where the light falls, a dim one on the far side, embers deep inside
const dark=(S,heat=0,sd=0)=>{const f=near(S);return(x,y)=>{const v=f(x,y);if(v<0)return-1;if(v<1.15){if(f(x-1.1,y-1.4)<0)return v<.55?4:3;return f(x+1.1,y+1.4)<0?0:2}if(v<2)return f(x-2,y-2.4)<0?2:1;return heat&&vn(x*.21+sd,y*.21)<heat?6:vn(x*.13+9,y*.17)>.62?1:0}};
const hook=(X,Y,L,a,bend,w)=>{const f=dark(arm([],X,Y,a,L,bend,w)),R=L+w+2;return{x0:X-R,x1:X+R,y0:Y-R,y1:Y+R,f}};
const shade={
  burst:[8,n=>{const k=(n+.5)/8,up=[.34,.74,.97,1,1,1,1,1][n],let_=[0,0,0,0,.14,.36,.58,.78][n],S=[],N=11;for(let i=0;i<N;i++){const s=(i-(N-1)/2)/((N-1)/2),d=s>0?1:-1,L=(40+hash(i,2)*30+(1-abs(s))*26)*up,a=-PI/2+s*1.12+(hash(i,3)-.5)*.2;arm(S,s*17+s*let_*16,46-let_*20*(.4+hash(i,4)),a,L,d*(i%3?1:-.7)*(1.35+hash(i,5)*.9)+sin(n*.8+i)*.16,(5.6+(1-abs(s))*2.4)*(1-let_*.5),let_*.8)}
    // low coils on the ground, out to both sides
    if(n<6)for(let i=0;i<6;i++){const d=i%2?1:-1;arm(S,d*8,47,d>0?-.12:PI+.12,(24+i*6)*up,-d*(1.5+i*.25),3.4*(1-let_),let_*.8)}
    const f=dark(S,n<4?.24-n*.04:0,n);return B.paint("shade",130,130,f)}],
  spike:[1,()=>{const c=u=>-9+u*u*20-u*3,T=dark([...arm([],-12,34,-2.2,20,-2.2,3),...arm([],2,34,-1.05,18,2.3,2.8)]);return B.paint("shade",40,70,(x,y)=>{const u=(34-y)/66;if(u>=0&&u<1){const w=8.6*(1-u)**.72+.2,d=x-c(u),m=d/w;if(abs(m)<1){const e=(1-abs(m))*w;if(e<.8)return m<0?4:0;if(m<-.62)return 5;if(m<-.4)return 3;const g=abs(d-1.2-sin(u*13)*1.6);if(g<.55&&u>.12&&u<.72&&vn(y*.3,2)>.36)return 6;return m<-.1?2:m<.45?1:u<.5&&m>.8?2:0}}return T(x,y)})}],
  // a stain that creeps outwards on small hooks
  ring:[6,n=>{const k=(n+.6)/6,R=14+34*Math.sqrt(k),S=[];for(let i=0;i<13;i++){const a=i*.4833+hash(i,1)*.3,x=cos(a)*R,y=sin(a)*R*.36,L=(9+hash(i,2)*9)*(1-k*.45);arm(S,x*.93,y*.93,Math.atan2(sin(a)*.36,cos(a)),L,(i%2?1:-1)*1.9,2.7*(1-k*.7))}const f=dark(S);return B.paint("shade",132,58,(x,y)=>{const v=f(x,y);if(v>=0)return v;const Y=y/.36,r=hyp(x,Y),a=Math.atan2(Y,x),o=R*(.93+.1*vn(cos(a)*3+4,sin(a)*3+4)),i=o*(.42+k*.52)*(.85+.3*vn(cos(a)*4+9,sin(a)*4+n));if(r>o||r<i)return-1;if(k>.5&&vn(x*.16,Y*.16)<(k-.5)*1.7)return-1;return o-r<1.7?(y<0?2:4):r-i<1.5?2:0})}],
  puff:[6,n=>{const k=n/5,S=[];for(let i=0;i<5;i++){const a=i*1.257+hash(i,1)+k*.9,d=(4+hash(i,2)*5)*(1+k*1.3),x=cos(a)*d,y=sin(a)*d*.8-k*7,z=(7.4+hash(i,3)*2.6)*(1-k*.82);if(z>.7){S.push([x,y,x+.1,y,z,z]);arm(S,x,y,a,(12+hash(i,4)*6)*(1-k*.35),i%2?2:-2,z*.55)}}return B.paint("shade",60,60,dark(S))}],
  chip:[3,n=>B.paint("shade",24,16,dark(arm([],-8,2,-.35,[17,14,11][n],[1.7,-1.8,1.5][n],[3,2.6,2.1][n])))],
  // a black lance with torn arms streaming back from it
  stroke:[6,n=>{const k=n/5,t0=n<2?0:(n-1)*.17,S=[];if(n<5)for(let i=0;i<8;i++){const u=t0+.08+(i/8)*(.8-t0),d=i%2?1:-1;arm(S,-80+u*160,d*2.2,d>0?2.75:-2.75,(17+hash(i,3)*14)*(1-k*.4),d*(1.15+hash(i,4)*.7),2.5*(1-k*.5))}const f=dark(S);return B.paint("shade",168,40,(x,y)=>{const u=(x+80)/160,e=(u-t0)/(1-t0);if(e>=0&&e<1){const w=6.6*(1-k*.72)*min(1,e*2)**.75*min(1,(1-e)*4.5)**.85*(.86+.28*vn(x*.17+n*5,3)),d=w-abs(y);if(d>0)return d<.9?(y<0?4:3):d<1.8?(y<0?5:2):vn(x*.09-n*2,y*.5)>.66?2:0}return f(x,y)})}],
  slash:[7,n=>blade("shade",n,(X,Y,e,a,i,q)=>hook(X,Y,(10+hash(i,5)*11)*e+1,a-.9-hash(i,q)*.3,1.9,2.9*e+.3),v=>[0,0,0,2,3][v])],
  // claws thrown open out of a small white heart
  hit:[6,n=>{const k=n/5,E=1-(1-min(1,k*1.7+.35))**2,c=[0,0,.05,.36,.58,.78][n],S=[];for(const[i,[a,l]]of[[0,1],[.36,.8],[-.36,.86],[.82,.6],[-.86,.62],[1.5,.5],[-1.45,.46],[2.3,.46],[-2.35,.44],[3.1,.6]].entries())arm(S,-14,0,a,l*66*E,(i%2?1:-1)*(.55+hash(i,2)*.5),(6.4-abs(a)*.7)*(1-k*.45),c);const f=dark(S,n===1||n===2?.2:0),r=[10,13,8,0,0,0][n];return B.paint("shade",136,100,(x,y)=>{const X=x+14,q=r*(.72+.5*vn(Math.atan2(y,X)*3+9,n))-hyp(X,y);return q>r*.34?5:q>1?4:q>0?3:f(x,y)})}],
  // smoke going straight up, torn at both sides; one tile fits on the next
  pillar:[4,n=>{const ph=n/4;return B.paint("shade",64,64,(x,y)=>{const V=(((32-y)/64-ph)%1+1)%1,e=s=>18+5.5*sin(V*12.566+s*1.9)+3.4*sin(V*25.13+s*4),L=-e(0),R=e(1);if(x<L||x>R)return-1;const l=x-L,r=R-x;if(l<1.3)return 4;if(l<3)return 3;if(r<1.3)return 2;const s=sin(V*6.283+x*.24)*.5+sin(V*12.566-x*.33+2)*.5;return s>.72?3:s>.45?2:s>.1?1:s<-.86?6:0})}]};
/* ---- light */
// a feather at X,Y: z half its length, a which way the quill points, f how open it is
const plume=(X,Y,z,a,f=1,i=0)=>{const c=cos(a),s=sin(a),w=z*.36*f,R=z+2;return{x0:X-R,x1:X+R,y0:Y-R,y1:Y+R,f:(x,y)=>{const dx=x-X,dy=y-Y,u=(dx*c+dy*s)/z,v=dy*c-dx*s-(u*u-1)*z*.13*(i%2?1:-1);if(u<-1||u>1)return-1;if(u>.72)return abs(v)<.55?3:-1;const q=(u+1)/1.72,W=w*sin(q**.62*PI)**.7,d=W-abs(v);if(d<0)return-1;if(z>5&&((q*7+abs(v)/w*1.4+i*.37)%1)<.17&&d<W*.62)return v<0?4:2;if(d<.65)return v<0?3:2;if(abs(v)<.45)return 3;return v<0?5:4}}};
// a sliver of light, pointed at both ends
const sliver=(X,Y,z,a,w)=>{const c=cos(a),s=sin(a),R=z+2;return{x0:X-R,x1:X+R,y0:Y-R,y1:Y+R,f:(x,y)=>{const dx=x-X,dy=y-Y,u=(dx*c+dy*s)/z,v=dy*c-dx*s,m=1-abs(u)**1.3-abs(v)/w;return m<0?-1:m*w<.45?2:v<0?5:m>.5?4:3}}};
const spark=(X,Y,z,r=.62)=>({x0:X-z-1,x1:X+z+1,y0:Y-z-1,y1:Y+z+1,f:(x,y)=>{const p=abs(x-X)/z,q=abs(y-Y)/z,m=1-(p**r+q**r);return m<-.02||p>1||q>1?-1:m>.5?5:m>.22?4:3}});
// a long tapered ray from the middle outwards
const ray=(a,r0,r1,w)=>{const c=cos(a),s=sin(a);return(x,y)=>{const u=(x*c+y*s-r0)/(r1-r0);if(u<0||u>1)return-1;const m=abs(y*c-x*s)/(w*min(1,u*6+.35)*(1-u)**.8+.01);return 1-m}};
const best=(L,x,y)=>{let v=-1;for(const f of L)v=max(v,f(x,y));return v};
const light={
  // it opens over them, comes down, and goes up again as feathers
  burst:[8,n=>{const k=(n+.5)/8,w=[2.4,15,20,18,14,9,4.5,0][n],T=[],P=[];for(let i=0;i<11;i++){const a=-PI*(i+.5)/11,l=(18+hash(i,2)*24)*[.3,1,1.25,1.2,1,.75,.5,0][n];T.push(ray(a*1.0,4,l+6,3.4*(1-k*.7)))}
    if(n>1)for(let i=0;i<10;i++){const s=(i%2?1:-1)*(.3+hash(i,4)*.75),e=(k-.2)/.8;P.push(plume(s*(20+e*42),40-hash(i,5)*66-e*20+e*e*18,(8.6+hash(i,6)*3.4)*(1-e*.45),s*.9+PI/2+sin(n*.9+i)*.55,.55+.45*abs(sin(n*.7+i)),i))}
    if(n)for(let i=0;i<5;i++)P.push(spark((hash(i,n)-.5)*76,38-hash(i,n+9)*88,(5+hash(i,3)*4)*(1-k*.35)));if(!n)P.push(spark(0,2,30,.5));const f=pile(P);
    return B.paint("light",130,130,(x,y)=>{const q=f(x,y);if(q>=0)return q;if(w&&y<48){const g=vn(x*.31+2,n*.45),h=vn(x*.7+5,n*.3),W=w*(.74+.42*g)*(1+(48-y)*-.0022),u=abs(x)/W;if(u<1&&y>-66+(k>.45?(k-.45)*150*(.4+h):0)+h*14*u&&48-y>u*u*7){const t=1-u+(g-.5)*.34;return t>.56?5:t>.3?4:t>.12?3:(((x+y|0)&1)?2:3)}}
      // rays along the ground instead of a hoop
      const Y=(y-47)*2.5,v=y<=49?-1:best(T,x,-Y);const v2=y>30&&y<=49?best(T,x,(y-48)*1.15):-1,m=max(v,v2);return m<=0?-1:m>.6?5:m>.3?4:3})}],
  // a blade of light standing in the ground, two small wings at its foot
  spike:[1,()=>{const W=pile([sliver(-6,20,7,.5,2.2),sliver(6,20,7,PI-.5,2.2),spark(0,22,7,.8)]);return B.paint("light",44,70,(x,y)=>{const u=(34-y)/67;if(u>=0&&u<1){const w=u<.16?1.7+u*4:u<.3?2.4+(u-.16)*26:6.2*(1-(u-.3)/.7)**.78+.15,m=x/w;if(abs(m)<1){if((1-abs(m))*w<.75)return m<0?3:1;if(abs(x)<.55)return 5;return m<0?(m<-.55?4:5):m<.55?4:3}}const q=W(x,y);return q})}],
  ring:[6,n=>{const k=(n+.6)/6,R=8+40*Math.sqrt(k),L=Array.from({length:18},(_,i)=>{const a=i*.349+hash(i,1)*.16;return ray(a,R*(.5+k*.38),R*(i%2?1.02:1.3)+6*hash(i,2),(i%2?3.4:4.8)*(1-k*.72))}),P=pile(Array.from({length:6},(_,i)=>{const a=i*1.05+.5+k*.4;return spark(cos(a)*R*1.05,sin(a)*R*.38-sin(k*PI)*7,(5.5+hash(i,4)*3)*(1-k*.4))}));return B.paint("light",136,60,(x,y)=>{const q=n?P(x,y):-1;if(q>=0)return q;const v=best(L,x,y/.36);return v<=0?-1:v>.62?5:v>.34?4:v>.12?3:2})}],
  puff:[6,n=>{const k=n/5,P=[];for(let i=0;i<max(2,6-n);i++){const a=i*2.1+hash(i,1),d=(4+hash(i,2)*8)*(1+k*1.4);P.push(i%2?plume(cos(a)*d,sin(a)*d*.8-k*5,(9+hash(i,3)*2)*(1-k*.35),a+k*2,.6+.4*hash(i,n),i):spark(cos(a)*d,sin(a)*d*.8-k*8,(9-k*5)*(.8+hash(i,4)*.4)))}return B.paint("light",60,60,pile(P))}],
  chip:[3,n=>B.paint("light",24,14,pile([plume(0,0,[10,8.4,7][n],.1,[.95,.75,1][n],n)]))],
  stroke:[6,n=>{const k=n/5,t0=n<2?0:(n-1)*.17,P=pile(n>4?[]:Array.from({length:5},(_,i)=>spark(-66+t0*70+hash(i,n)*(132-t0*70),(hash(i,n+4)-.5)*20,(6+hash(i,5)*3)*(1-k*.4)))),L=[[0,0,5.4,1],[-6.6,.1,1.5,.86],[6.6,.16,1.5,.8],[-10.5,.34,1,.72],[10.5,.3,1,.92]];return B.paint("light",168,36,(x,y)=>{const q=P(x,y);if(q>=0)return q;const u=(x+80)/160;let v=-1,m=0;for(const[i,[o,a,w,b]]of L.entries()){const s=max(a,t0),e=(u-s)/(b-s);if(e<0||e>1)continue;const W=w*(1-k*.62)*min(1,e*2)**.7*min(1,(1-e)*5)**.8,d=1-abs(y-o*(1-k*.3))/max(.2,W);if(d>v){v=d;m=i}}return v<=0?-1:m?(v>.4?4:3):v>.52?5:v>.26?4:v>.1?3:2})}],
  slash:[7,n=>blade("light",n,(X,Y,e,a,i,q)=>sliver(X+cos(a)*5,Y+sin(a)*5,(10+hash(i,5)*9)*e+1,a-.85-hash(i,q)*.2,2.5*e+.3))],
  hit:[6,n=>{const k=n/5,E=1-(1-min(1,k*1.7+.35))**2,c=[0,0,.12,.4,.6,.78][n],L=Array.from({length:12},(_,i)=>{const a=i*PI/6,l=(i===0?70:i%3===0?46:i%3===1?30:24)*(1-(i>3&&i<9?.22:0))*E;return ray(a+(i%3?(hash(i,2)-.5)*.2:0),l*c,l,(i%3===0?7:4.4)*(1-k*.6))}),r=[9,13,9,0,0,0][n],P=pile(n<2?[]:Array.from({length:6},(_,i)=>{const a=i*1.05+.4;return spark(cos(a)*48*E,sin(a)*32*E,(7.5-n)*(.8+hash(i,6)*.5))}));return B.paint("light",136,100,(x,y)=>{const X=x+14,q=P(X,y);if(q>=0)return q;const d=r-hyp(X,y),v=max(best(L,X,y),d>0?d/r+.35:-1);return v<=0?-1:v>.5?5:v>.27?4:v>.09?3:1})}],
  pillar:[4,n=>{const ph=n/4,M=Array.from({length:7},(_,i)=>[(hash(i,1)-.5)*42,((hash(i,2)+ph*(i%2+1))%1)*64-32,2.6+hash(i,3)*1.6]);return B.paint("light",64,64,(x,y)=>{for(const[X,Y,z]of M){const m=1-abs(x-X)/z-abs(((Y-y+32)%64+64)%64-32)/(z*1.5);if(m>0)return m>.3?5:4}const V=y/64*6.283,X=x+sin(V+ph*6.283)*.9,u=abs(X)/23,g=vn(X*.42+3,2)*.6+vn(X*1.15,7+ph*4)*.4;if(u>1)return-1;const t=(1-u)*.95+(g-.5)*1.25+sin(V-ph*6.283+X*.5)*.05;return t>.92?5:t>.5?4:t>.24?3:t>.08?2:-1})}]};
/* a tall shield, seen half from the side: a raised rim, a ridge down the middle, one bright half, one dark, and a cut stone */
MAKE.tower=[1,el=>B.paint(el,44,72,(x,y)=>{const u=(y+32)/64;if(u<0||u>1)return-1;const W=u<.56?15.4-abs(u-.24)*3:15.2*(1-((u-.56)/.44)**1.9)**.8,top=u*64-(1-(x/16)**2)*0-abs(x)*.22;if(abs(x)>W||top<0)return-1;const d=min(W-abs(x),top,(1-u)*60),R=x+2.5;
  if(d<.8)return 0;if(d<3.4)return d<1.6?(x<-2?5:x>8?2:4):d<2.6?(x<-2?4:x>8?1:3):1;const m=abs(R)/6.2+abs(y+7)/9;if(m<1)return m>.76?1:R<0?(y<-7?5:4):(y<-7?4:3);if(abs(R)<.7)return 5;if(abs(R)<1.8)return R<0?4:1;if(abs(y+7)<1.6&&d>3.6)return R<0?4:2;for(const X of[-10,9])for(const Y of[-24,8])if(hyp(x-X,y-Y)<1.5)return y<Y?5:3;const n=vn(x*.12+4,y*.2);return R<0?(n>.66?4:3):n>.62?2:x>8?1:2})];
B.extra.push(E=>E.map(e=>[e,"tower",0]));
const S={shade,light};
/* one long feather, for wings and for the ones that are thrown: a curved quill, soft vane on both sides, parted in two places, down at the foot */
MAKE.feather=[1,el=>B.paint(el,74,30,(x,y)=>{const u=(x+33)/66;if(u<0||u>1)return-1;const c=2.6-10*u*(1-u)*1.1,v=y-c;if(u<.13)return abs(v)<.7?1:-1;const q=(u-.13)/.87,up=v<0,W=(up?6.4:9.2)*min(1,q*5+.25)**.8*(1-q**3.2)**.75,d=W-abs(v);if(d<0)return-1;
  // where the vane has come apart
  for(const[p,z]of up?[[.62,.55]]:[[.4,.5],[.74,.62]]){const g=q-p+abs(v)/W*.13;if(g>0&&g<.03&&abs(v)>W*(1-z))return-1}
  if(abs(v)<.6)return up?3:2;if(q<.12)return vn(x*.9,y*.9)>.45?5:4;if(d<.8)return up?4:2;const b=((x*.5+abs(v)*.62)%2.6+2.6)%2.6<.62;return up?(b?4:5):b?3:d<W*.35?4:q>.8?4:5})];
for(const p of new Set(Object.values(S).flatMap(o=>Object.keys(o)))){const old=MAKE[p],c=old[0];MAKE[p]=[el=>S[el]?.[p]?S[el][p][0]:typeof c==="function"?c(el):c,(el,n)=>S[el]?.[p]?S[el][p][1](n):old[1](el,n)]}
/* where a seal used to be drawn on the ground: the ground itself lets go of small lights, and they rise */
const dress=Relief.dress;Relief.dress=(K,el_)=>{dress(K,el_);const put=B.put;
  // a feather is a thing too: no glow over it, or nobody sees that it is one
  for(const n of["plume","lightwings"]){const old=K[n];if(old)K[n]=(...z)=>{const q=K.fx;K.fx=(a,b,c,d)=>q(a,b,c,d,true);try{return old(...z)}finally{K.fx=q}}}
  K.rune=(x,y,r,ms,i,flat)=>{const e=B.PAL[el_()]?el_():"force",D=Array.from({length:16},(_,j)=>[j*2.4+hash(j,3),.35+hash(j,4)*.75,hash(j,5),.75+hash(j,6)*.6,j%3]);K.fx(ms,(k,g,t)=>{const o=min(1,k*8,(1-k)*6);g.globalAlpha=o*.85;put(g,B.get(e,"glint",1+((t/90|0)%2)),x,y,r/30,r/88);for(const[a,q,p,z,c]of D){const u=(t*.0011+p)%1,R=r*q*(1-u*.35);g.globalAlpha=o*min(1,u*6,(1-u)*2.6);if(c)put(g,B.get(e,"glint",c),x+cos(a+t*.0009)*R,y+sin(a+t*.0009)*R*(flat?.36:.9)-u*(flat?46:14),.3*z*(1-u*.4));else put(g,B.get(e,"chip",(a*9|0)%3),x+cos(a+t*.0009)*R,y+sin(a+t*.0009)*R*(flat?.36:.9)-u*(flat?40:12),.6*z,.6*z,a+u*3)}},[x-r-14,y-(flat?64:r+20),x+r+14,y+r*.4+14],0,false)}};
})();
