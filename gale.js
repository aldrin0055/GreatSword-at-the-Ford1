"use strict";
/* wind, leaves and petals, painted. Wind has a body: a torn funnel with streaks winding round it, near side and far side, never a stack of hoops.
   A leaf has a point, a stalk, a lit half, a shaded half and a rib between them; a petal is broad, soft and notched. */
(()=>{const B=Brush_,{MAKE,PAL,hash,vn}=B,{pile,blade}=Storm,{min,max,abs,sin,cos,PI,hypot:hyp}=Math,cl=k=>k<0?0:k>1?1:k,WIND=/^(leaf|petal|gale|bloom|fern)$/,green=el=>el==="leaf"||el==="fern",
  // the fan dancer's colours are cream and pale green in another order, so her tones are swapped as they are laid down
  FERN=[0,7,7,3,4,5,6],paint=(el,w,h,f)=>B.paint(el,w,h,el==="fern"?(x,y)=>{const v=f(x,y);return v<0?v:FERN[v]}:f);
// a leaf or a petal lying at X,Y: z half its length, a which way it points, f how flat it is turned towards us (1 open, .15 on edge)
const leaf=(X,Y,z,a,f,i=0)=>{const c=cos(a),s=sin(a),w=z*(.44+hash(i,3)*.12)*f,b=(hash(i,4)-.5)*.5,R=z+2;return{x0:X-R,x1:X+R,y0:Y-R,y1:Y+R,f:(x,y)=>{const dx=x-X,dy=y-Y,u=(dx*c+dy*s)/z;if(u<-1.25||u>1)return-1;const v=dy*c-dx*s-b*z*(1-u*u)*.5;if(u<-.92)return abs(v)<.5?1:-1;const q=(u+.92)/1.92,W=w*sin(q**.72*PI)**.85,d=W-abs(v);if(d<0)return-1;if(z<4)return d<.5?1:v<0?4:3;
  if(d<.7)return v<0&&u>-.3?3:0;if(abs(v)<.42&&u<.72&&f>.35)return 1;if(z>8&&abs(((u*3.4+abs(v)/z*2.4)%1+1)%1-.5)<.1)return v<0?3:2;return v<0?(d<W*.42&&u>-.2?5:4):d<W*.4?2:3}}};
const petal=(X,Y,z,a,f,i=0)=>{const c=cos(a),s=sin(a),w=z*(.62+hash(i,3)*.12)*f,R=z+2;return{x0:X-R,x1:X+R,y0:Y-R,y1:Y+R,f:(x,y)=>{const dx=x-X,dy=y-Y,u=(dx*c+dy*s)/z,v=dy*c-dx*s;if(u<-1||u>1)return-1;const q=(u+1)/2,W=w*(q<.68?sin(q/.68*PI/2)**1.25:Math.sqrt(max(0,1-((q-.68)/.32)**2))),n=(1-abs(v)/(w*.34+.01))*.3;if(u>1-n)return-1;const d=W-abs(v);if(d<0)return-1;if(d<.6||u>.97-n)return v<0?2:1;
  const t=.3+q*.5-(v/w)*.24+(d<W*.3?.06:0);return q<.2?1:t>.86?5:t>.6?4:t>.38?3:2}}};
// whatever a whirlwind of something else carries: a small cut splinter
const grain=(X,Y,z,a,f,i=0)=>{const c=cos(a),s=sin(a),w=z*.55*max(.4,f),R=z+1;return{x0:X-R,x1:X+R,y0:Y-R,y1:Y+R,f:(x,y)=>{const dx=x-X,dy=y-Y,v=(dy*c-dx*s)/w,m=1-abs((dx*c+dy*s)/z)-abs(v);return m<0?-1:m*w<.5?1:v<0?4:3}}};
const bit=(el,...a)=>(green(el)?leaf:WIND.test(el)?petal:grain)(...a);
/* the funnel. k: how grown (0-1) o: how much is left (1-0). n of N runs once round */
const funnel=(el,n,N,k,o,{H=94,foot=48,fly=12}={})=>{const ph=n/N,h=H*k,cx=Y=>sin(Y*.045+ph*6.283)*(2+Y*.05),R=Y=>(6+Y*.3+max(0,Y-60)*.14)*(.55+.45*k)*(1+(1-o)*.5),F=[],K_=[];
  // what it has picked up goes round with it, small and dim behind, large and bright in front
  for(let i=0;i<fly;i++){const t=(hash(i,2)+ph*(i%3?1:2))*6.283,Y=(.06+.9*((hash(i,5)+ph*(i%2))%1))*h,r=R(Y)*(1.02+hash(i,6)*.34)*(1+(1-o)*1.1),z=(3.6+hash(i,7)*3.2)*(sin(t)>0?1.15:.75),q=bit(el,cx(Y)+cos(t)*r,foot-Y+sin(t)*r*.26,z,t*1.7+i*1.3,.3+.7*abs(sin(t*1.5+i)),i);(sin(t)>0?F:K_).push(q)}const f=pile(F),b=pile(K_);
  return(x,y)=>{const v=f(x,y);if(v>=0)return v;const Y=foot-y;let r=-1;if(Y>=-1&&Y<h+6){const w=R(max(0,Y))*(.93+vn(Y*.16+3,ph*4,4)*.2),u=(x-cx(Y))/w,top=h-(1-u*u)*w*.2;if(abs(u)<1&&Y<top+4){const g=Math.asin(u),bow=cos(g)*w*.3;
      // each streak is one long thread climbing round the wall: thin, bright along its lower edge, trailing off behind
      const side=(a,far)=>{const V=Y+(far?-bow:bow),p=((a/6.283-ph)%1+1)%1,T=V/11.5-p*2,m=Math.floor(T),e=T-m,z=((m%8)+8)%8,on=(p+hash(z,3))%1,len=.62+hash(z,5)*.3+(o-1)*.55;if(V>h+2||V<-3||on>len)return-1;const tp=sin(min(1,on/len)**.7*PI)**.6,th=(.34+hash(z,7)*.42)*tp*(.55+.45*o)+(vn(p*22,V*.5,22)-.5)*.16,d=e/th;if(d>1)return-1;return far?(d<.5?2:1):d<.16?2:d<.4?5:d<.62?4:d<.84?3:2};
      const q=side(g/2+1.571,0);r=q>=0?max(1,q-(u>.5?1:0)):side(4.712-g/2,1);r=min(5,r)}
      // the ground it stands on is being swept
      if(r<0&&Y<9*o&&abs(x)<26*k&&vn(x*.16+ph*9,Y*.3)>.62+Y*.03)r=Y<3?2:3}const z=b(x,y);return r>=2?r:z>=0?max(1,z-1):r}};
// one tapered comma of wind along a flat ring: from angle a, long l, at radius r. returns depth 0-1 or -1
const comma=(x,Y,r,a,l,w)=>{const d=hyp(x,Y);if(d<r-w||d>r*1.2+w)return-1;const e=((Math.atan2(Y,x)-a)/6.2832%1+1)%1/(l/6.2832);if(e>1)return-1;const q=r*(1+.2*e),W=w*sin(e**.6*PI);return W<=0?-1:1-abs(d-q)/W};
const own=el=>({
  twist:[8,n=>paint(el,130,130,funnel(el,n,8,1,1))],
  burst:[8,n=>{const k=(n+.5)/8;if(!green(el))return bloom_(el,n);return paint(el,130,130,funnel(el,n*1.3%8,8,[.4,.8,1,1,1,1,1,1][n],[1,1,1,1,1,.72,.42,.14][n],{fly:13}))}],
  // swept outwards: commas of wind chasing each other, leaves between them
  ring:[6,n=>{const k=(n+.6)/6,C=Array.from({length:8},(_,i)=>[(17+34*Math.sqrt(k))*(.72+hash(i,2)*.42),i*.785+hash(i,3)*.5+k*1.5,.75+hash(i,4)*.5,(4.6+hash(i,5)*2.6)*(1-k*.8)]),f=pile(Array.from({length:8},(_,i)=>{const a=i*.785+k*1.9+.4,r=(20+38*Math.sqrt(k))*(.9+hash(i,8)*.2);return bit(el,cos(a)*r,sin(a)*r*.38-sin(k*PI)*4,5.4*(1-k*.45),a+1.4,.35+.6*hash(i,n+3),i)}));return paint(el,128,56,(x,y)=>{const q=f(x,y);if(q>=0)return q;const Y=y*2.5;let v=-1;for(const c of C)v=max(v,comma(x,Y,...c));return v<=0?-1:v<.22?2:v<.5?3:v<.78?4:5})}],
  // a handful let go
  puff:[6,n=>{const k=n/5,f=pile(Array.from({length:max(2,7-n)},(_,i)=>{const a=i*2.4+hash(i,1),d=(4+hash(i,2)*8)*(1+k*1.2);return bit(el,cos(a)*d,sin(a)*d*.8+k*k*6,(5.8+hash(i,3)*2.4)*(1-k*.4),a+k*3.4+i,.35+.6*abs(sin(n*1.1+i*2)),i)}));return paint(el,56,56,f)}],
  chip:[3,n=>paint(el,22,14,pile([bit(el,0,0,[8.4,7,5.6][n],.12,[.9,.7,.95][n],n+4)]))],
  petal:[2,n=>paint(el,20,16,pile([bit(el,0,0,8,0,n?.72:1,n+6)]))],
  // an arrow of wind: a bright line, two loose streamers curling off it, and leaves dragged along
  stroke:[6,n=>{const k=n/5,t0=n<2?0:(n-1)*.17,L=[[0,0,3.6,1,0],[-6.5,.12,1.9,.8,1],[6.5,.2,1.7,.72,2],[-10,.4,1.1,.78,3],[10.5,.05,1.1,.5,4]],f=pile(n>4?[]:Array.from({length:6},(_,i)=>{const u=hash(i,n>>1)*.85+t0*.3;return bit(el,-72+u*140,(hash(i,5)-.5)*22,(5.2-hash(i,6)*1.8)*(1-k*.4),hash(i,7)*1.2-.6+k,.4+.5*hash(i,n+9),i)}));return paint(el,164,34,(x,y)=>{const q=f(x,y);if(q>=0)return q;const u=(x+80)/160;let v=-1,m=0;for(const[o,a,w,b,j]of L){const e=(u-max(a,t0))/(b-max(a,t0));if(e<0||e>1)continue;const Y=o*(1-e*.55)+sin(e*4.4+j*1.7+n*.5)*(j?1.9:.7),W=w*(1-k*.55)*min(1,e*2.2)**.8*min(1,(1-e)*6)**.8,d=1-abs(y-Y)/max(.15,W);if(d>v){v=d;m=j}}return v<=0?-1:m?(v<.4?3:4):v<.24?1:v<.42?3:v<.62?4:5})}],
  slash:[7,n=>blade(el,n,(X,Y,e,a,i,n_)=>bit(el,X,Y,(5+hash(i,5)*4.4)*e+.6,a-.35+hash(i,n_)*.5,.6+hash(i,n_+2)*.4,i))],
  // blades of leaf thrown out of the wound, and the heart of it
  hit:[6,n=>{const k=n/5,E=1-(1-min(1,k*1.7+.35))**2,f=pile([[0,1],[.34,.74],[-.38,.8],[.8,.5],[-.88,.55],[1.55,.42],[-1.45,.38],[2.5,.4],[-2.4,.36],[3.14,.5]].map(([a,l],i)=>{const L=l*60*E,z=max(1.2,(k<.4?L*.5:L*.3)*(1-k*.35)),d=k<.4?L*.5:L*(.55+k*.4);return bit(el,-14+cos(a)*d,sin(a)*d,z,a+(k>.4?(hash(i,n)-.5)*1.6:0),(k<.4?.5:.35+.6*hash(i,n))*(z>16?.5:1),i)}));return paint(el,132,96,(x,y)=>{const R=(15-k*7)*E,r=hyp(x+14,y),a=Math.atan2(y,x+14),t=n>2?-1:R*(.72+.5*vn(a*3+9,n))-r;return t>2.2?5:t>.9?4:t>0?3:f(x,y)})}],
  // tall grass: thin bent blades, dark at the root, light where the wind lays them over, a few gone to seed
  ...(green(el)?{tuft:[3,n=>{const L=Array.from({length:15},(_,i)=>{const h=24+hash(i,n)*26;return{x:(i-7)*2.7+(hash(i,n+3)-.5)*3,h,l:(hash(i,n+9)-.38)*(7+h*.3),w:1.25+hash(i,n+5)*.9,d:hash(i,n+7),s:hash(i,n+11)>.84}}).sort((a,b)=>a.d-b.d);return paint(el,56,58,(x,y)=>{for(let i=L.length;i--;){const b=L[i],u=(27-y)/b.h;if(u<-.05||u>1.06)continue;const c=b.x+b.l*u*u,m=x-c;if(b.s&&u>.78){const q=abs(m)/(2.1*sin(min(1,(1.06-u)/.28)*PI)+.01);if(q<1)return(y+(m>0?1:0)|0)%3?6:4}const W=b.w*(1-max(0,min(1,u)))**.55+.25;if(abs(m)>W)continue;const t=u*.8+b.d*.3-(m*(b.l>0?1:-1)>W*.1?.16:0);return t<.2?0:t<.42?1:t<.64?2:t<.88?3:4}return-1})}]}:{}),
  // the same funnel wall going straight up; one tile fits on the next
  pillar:[4,n=>{const ph=n/4;return paint(el,64,64,(x,y)=>{const V=(32-y)/64,u=(x-sin(V*6.283+ph*6.283)*2)/25;if(abs(u)>1)return-1;const g=Math.asin(u),side=(a,far)=>{const p=((a/6.283+V-ph)%1+1)%1,s=vn(p*3+2,(V*3+p*3)%3,3)*.6+vn(p*7,(V*7+p*7)%7,7)*.4,d=s-.4;return d<0?-1:far?1:d<.04?1:d<.12?2:d<.22?3:d<.33?4:5},q=side(g/2+1.571,0);return q>=0?q:side(4.712-g/2,1)})}],
  ...(green(el)?{spike:[1,()=>{const c=u=>sin(u*3.3)*8*u+sin(u*7)*1.4,T=[.12,.26,.4,.54,.68,.8].map((u,i)=>[c(u),33-u*64,i%2?1:-1,6.6*(1-u*.55)]),f=pile([leaf(c(.33)+9,33-.4*64,8.5,-.75,.85,2),leaf(c(.58)-8.6,33-.66*64,7.6,-2.3,.9,5),leaf(c(.97)+1,33-.97*62,5.6,-1.35,.7,7)]);return paint(el,40,68,(x,y)=>{const u=(33-y)/64,q=f(x,y);if(q>=0)return q;if(u<0||u>1)return-1;const w=5.6*(1-u)**.62+.5,d=x-c(u),m=d/w;if(abs(m)<1)return(1-abs(m))*w<.75?0:m<-.42?4:m<.1?3:m<.5?2:1;
      for(const[X,Y,s,l]of T){const e=((x-X)*s-w*.7)/l;if(e<-.2||e>1)continue;const y0=Y+e*e*3.4-e*4.6,h=(1-max(0,e))*2.6;if(abs(y-y0)<h)return h-abs(y-y0)<.6?0:y<y0?5:3}return-1})}]}
  :{spike:[1,()=>paint(el,44,68,pile([petal(-11,18,17,-2.1,.72,1),petal(11,18,17,-1.04,.72,2),petal(-6,9,24,-1.78,.7,3),petal(6.5,9,24,-1.36,.7,4),petal(0,4,30,-1.571,.66,5),petal(-10,26,9,-2.6,.8,6),petal(10,26,9,-.54,.8,7)]))]})});
/* a blossom that opens and is blown apart: the petals leave on a curve, with a breath of wind behind each */
function bloom_(el,n){const k=(n+.5)/8,e=1-(1-k)**2.4,L=[],C=[];for(let j=0;j<3;j++)for(let i=0;i<6+j*2;i++){const N=6+j*2,go=max(0,k-.28)/.72,a=i/N*6.283+j*.5+k*.5+go*(1.5-j*.2),r=[6,13,21][j]*min(1,.45+e*.8)+go*(16+hash(i,j)*30),z=([8,11,13][j]*min(1,.5+e))*(1-go*.5);if(go>.75&&hash(i,j+7)<(go-.75)*2.4)continue;L.push([j,petal(cos(a)*r,14+sin(a)*r*.82-go*8+go*go*16,z,a+go*(1.3+hash(i,j+3)*2),go>.05?.45+.5*abs(sin(go*6+i)):.85,i+j*9)]);if(go>.05&&j&&i%2)C.push([r*.82,a-.95,.9,2.6*(1-go)+.4])}
  const f=pile(L.sort((a,b)=>b[0]-a[0]).map(q=>q[1])),R=n<4?6.4-n*.9:0;return paint(el,130,130,(x,y)=>{const d=hyp(x,y-14);if(d<R)return d<R*.55?5:6;const q=f(x,y);if(q>=0)return q;let v=-1;for(const c of C)v=max(v,comma(x,(y-14)/.82,...c));return v<=0?-1:v<.5?3:4})}
const S={};for(const el of["leaf","petal","gale","bloom","fern"])S[el]=own(el);
// a whirlwind is a whirlwind, whatever it is made of
MAKE.twist=[8,(el,n)=>own(el).twist[1](n)];
for(const p of new Set(Object.values(S).flatMap(o=>Object.keys(o)))){const old=MAKE[p],c=old[0];MAKE[p]=[el=>S[el]?.[p]?S[el][p][0]:typeof c==="function"?c(el):c,(el,n)=>S[el]?.[p]?S[el][p][1](n):old[1](el,n)]}
B.extra.push(E=>E.filter(e=>WIND.test(e)).flatMap(e=>[...[0,1,2,3,4,5,6,7].map(n=>[e,"twist",n]),[e,"petal",0],[e,"petal",1]]));
const dress=Relief.dress;Relief.dress=(K,el_)=>{dress(K,el_);const e=()=>PAL[el_()]?el_():"leaf";
  // leaves are things, not light: laid straight on the field, without the glow that belongs to magic and would bleach them
  const fx0=K.fx;K.fx=(ms,f,b,at,solid,...r)=>fx0(ms,f,b,at,solid||WIND.test(el_()),...r);
  // the aim: a taut line of light with a glint running along it to the mark, and a small star where it will land
  K.thread=(x0,y0,x1,y1,ms)=>{const el=el_(),p=PAL[el]||PAL.steel||PAL.force;fx0(ms,(k,g,t)=>{const u=min(1,k*3.2),o=min(1,(1-k)*7),X=x0+(x1-x0)*u,Y=y0+(y1-y0)*u,L=hyp(X-x0,Y-y0)||1,n=Math.ceil(L/2),nx=-(Y-y0)/L,ny=(X-x0)/L,run=(t*.0034)%1;for(let i=0;i<=n;i++){const q=i/n,w=sin(q*PI)*sin(t*.05+q*9)*(1-min(1,k*2.4))*2.2,near=max(0,1-abs(q-run)*7);g.globalAlpha=o*(.42+near*.58);g.fillStyle=p[near>.5?5:4];const z=near>.4?2:1.2;g.fillRect(x0+(X-x0)*q+nx*w-z/2,y0+(Y-y0)*q+ny*w-z/2,z,z)}if(u===1){g.globalAlpha=o;B.put(g,B.get(PAL[el]?el:"force","glint",[1,2,3,2][(t/85|0)%4]),x1,y1,.5+.1*sin(t*.02))}},[min(x0,x1)-24,min(y0,y1)-24,max(x0,x1)+24,max(y0,y1)+24],0,false)};
  // the whirlwind walks a little, leans, and throws leaves out at the top
  K.twister=(x,y,h,ms)=>{const el=e(),z=h/96,D=Array.from({length:12},(_,i)=>[Math.random(),Math.random()*6.28,.6+Math.random()*.6,i&1]);K.S("gale",{rate:.7});K.fx(ms,(k,g,t)=>{const u=1-(1-min(1,k*4))**2,A=min(1,k*7,(1-k)*5),X=x+sin(t*.0042)*5;g.globalAlpha=A;B.put(g,B.get(el,"ring",1+(t/95|0)%3),X,y+2,.8*z);B.put(g,B.get(el,"twist",(t/52|0)%8),X,y-48*z*u+3,z*1.18,z*u);for(const[p,a,q,i]of D){const v=(t*.0011+p)%1,r=(10+v*46)*z;g.globalAlpha=A*min(1,v*5,(1-v)*4);B.put(g,B.get(el,"petal",i),X+cos(a+v*8)*r,y-h*(.1+v*.95)+sin(a+v*8)*r*.28,q,q*(.25+.75*abs(sin(t*.008+a))),a+t*.007)}},[x-h*.8-34,y-h*1.25-20,x+h*.8+34,y+34],0,WIND.test(el))}};
})();
