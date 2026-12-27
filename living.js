"use strict";
/* Living portraits: a painted bust that breathes, turns its head, blinks, glances about, changes its expression and moves its lips.
   img/live/<name>.webp holds small painted patches (eyes for each mood, then nine mouths); a shader bends the finished face. */
const Living=(()=>{
const MOODS=["calm","happy","angry","sad","shock"],OPEN=/^(tobin|elia|wren|fenn|juno)$/,XI={laugh:0,angry:1,hurt:2,shock:3},GRIN=/^(ren|doran|hob|brannic)$/,STIFF=/^(tobin|varg|bram|hob|soldier|shaman|fenn|oswin|wren)$/;
const calm=matchMedia("(prefers-reduced-motion: reduce)"),sheet={};let map=null;
const boxes=()=>map??=fetch("img/live/face.json").then(r=>r.json()).then(j=>map=j).catch(()=>map={});
const get=n=>{if(!sheet[n]){const i=sheet[n]=new Image;i.src=`img/live/${n}.webp`}return sheet[n]};
const N=480,VS="attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}";
const FS=`precision highp float;varying vec2 v;uniform sampler2D s;uniform vec4 f;uniform vec4 p;uniform vec2 q;
void main(){vec2 u=v*480.,c=f.xy;float r=f.z,ny=f.w,head=1.-smoothstep(ny-24.,ny+64.,u.y),d=length((u-c)/vec2(r,r*1.15));
vec2 k=u-vec2(c.x+18.,ny+10.);vec2 o=head*(p.z*vec2(-k.y,k.x)+vec2(0.,p.w));
float face=exp(-d*d*.9);o+=vec2(p.x,p.y)*face*head+vec2(p.x*.35,0.)*head;
float hair=smoothstep(1.1,2.1,d)*(head*.8+.2)*smoothstep(0.,60.,480.-u.y);
o+=hair*q.y*vec2(sin(q.x*1.9+u.y*.021+u.x*.012)*2.6+sin(q.x*3.1+u.y*.037)*1.1,cos(q.x*1.6+u.x*.02)*1.1);
float ch=smoothstep(ny,ny+90.,u.y)*smoothstep(0.,110.,480.-u.y);o.y+=ch*p.w*1.25;
vec2 t=(u-o)/480.;if(t.y<0.||t.x<0.||t.x>1.||t.y>1.)gl_FragColor=vec4(0.);else gl_FragColor=texture2D(s,t);}`;
let gl=null,cv=null,U=null,dead=false;
function start(){if(gl||dead)return gl;cv=document.createElement("canvas");cv.width=cv.height=N;gl=cv.getContext("webgl",{premultipliedAlpha:true,alpha:true,antialias:false});if(!gl){dead=true;return null}
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);
  if(!gl.getProgramParameter(P,gl.LINK_STATUS)){dead=true;gl=null;return null}
  gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,"a");const a=gl.getAttribLocation(P,"a");gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);U={};for(const k of["f","p","q"])U[k]=gl.getUniformLocation(P,k);
  cv.addEventListener("webglcontextlost",()=>{gl=null;dead=true});return gl}
// one actor per portrait on screen: remembers its blink, its glance and how its head is held
const actor=()=>({n:"",blink:0,next:1500,look:0,lookT:2500,say:0,m:-1,x:0,y:0,r:0,last:0,key:"",cell:-1,fade:0,old:null,flat:null,fg:null,tex:null});
const shape=(ch,mood,k)=>{ch=(ch||" ").toLowerCase();const low=mood==="sad"||mood==="angry";if(!/[a-z]/.test(ch)||/[mbp]/.test(ch))return -2;if(/[ouwq]/.test(ch))return 6;if(/[aih]/.test(ch))return low?mood==="angry"?3:7:4;return low?8:5};
const rest=(n,mood)=>mood==="angry"||mood==="sad"?2:mood==="shock"?6:mood==="happy"||mood==="laugh"?(GRIN.test(n)?-1:0):OPEN.test(n)?0:-1;
/* g: 2d context, size: its width; base: the painted bust; o: mood, ch (the letter being spoken, or nothing) */
function draw(g,size,base,name,now,A,o={}){const n=name.toLowerCase();if(!map||map.then)boxes();const B=map&&!map.then?map[n]:null,S=B&&get(n),ok=S?.complete&&S.naturalWidth,still=calm.matches,X=B?.x&&get(n+"-x"),xok=!!(X?.complete&&X.naturalWidth);let mood=o.mood||"calm";if(mood==="hurt"&&!B?.x)mood="sad";
  if(A.n!==n){Object.assign(A,actor(),{flat:A.flat,fg:A.fg,tex:A.tex,n,next:now+900+Math.random()*1800,lookT:now+1800,last:now})}
  // someone with faces painted for them is shown exactly as painted: no drawn mouths, brows or glances, only a blink on the calm face
  const own=!!B?.own,cell=xok&&mood in XI?XI[mood]:-1;if(own&&cell<0)mood="calm";
  const dt=Math.min(60,now-A.last)/1000;A.last=now;let lid=0;
  if(!still&&mood!=="laugh"){if(now>A.next){A.blink=now;A.next=now+(Math.random()<.18?260:1900+Math.random()*3200)}const b=now-A.blink;lid=b<45?1:b<120?2:b<175?1:0;
    if(now>A.lookT){A.look=mood==="calm"||mood==="sad"?[0,-1,0,1][Math.random()*4|0]:0;A.lookT=now+(A.look?900:2200)+Math.random()*1400}}
  let e=0,m=rest(n,mood);
  if(mood==="laugh")e=17;else{const i=Math.max(0,MOODS.indexOf(mood==="laugh"?"happy":mood==="hurt"?"sad":mood));e=i*3+lid;if(!lid&&i===0&&A.look)e=A.look<0?15:16}
  if(o.ch!=null&&!still){if(now>A.say){A.say=now+78;const x=shape(o.ch,mood);A.m=x===-2?(OPEN.test(n)||GRIN.test(n)?mood==="calm"||mood==="happy"||mood==="laugh"?0:1:m):x}m=A.m}
  if(own){m=-1;e=e===1||e===2?e:0}
  const key=cell<0?n+e+","+m+(ok?1:0):n+"x"+cell;
  if(!A.flat){A.flat=document.createElement("canvas");A.flat.width=A.flat.height=N;A.fg=A.flat.getContext("2d")}const flat=A.flat,fg=A.fg;
  if(start()){if(!A.tex){gl.bindTexture(gl.TEXTURE_2D,A.tex=gl.createTexture());for(const[k,x]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,x);A.key=""}else gl.bindTexture(gl.TEXTURE_2D,A.tex)}
  if(A.key!==key){if(A.cell!==cell&&A.key&&!still&&start()){A.old??=document.createElement("canvas");A.old.width=A.old.height=N;gl.drawArrays(gl.TRIANGLES,0,3);A.old.getContext("2d").drawImage(cv,0,0);A.fade=now}A.cell=cell;A.key=key;fg.clearRect(0,0,N,N);if(cell>=0)fg.drawImage(X,cell%2*N,(cell>>1)*N,N,N,0,0,N,N);else fg.drawImage(base,0,0,N,N);
    if(ok&&cell<0){const[ex,ey,ew,eh]=B.e,[mx,my,mw,mh]=B.m;if(e){fg.clearRect(ex,ey,ew,eh);fg.drawImage(S,e%6*ew,(e/6|0)*eh,ew,eh,ex,ey,ew,eh)}if(m>=0){if(e){const y=Math.max(my,ey+eh);fg.save();fg.beginPath();fg.rect(mx,y,mw,mh);fg.clip()}fg.clearRect(mx,my,mw,mh);fg.drawImage(S,m*mw,3*eh,mw,mh,mx,my,mw,mh);if(e)fg.restore()}}
    if(start())gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,flat)}
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";
  if(still||!start()){g.drawImage(flat,0,0,size,size);return}
  // the head eases towards where the mood and the speech want it
  const t=now/1000,sp=o.ch!=null?1:0,P={calm:[0,0,0],happy:[1.5,-1,.012],laugh:[2,-3,.02],angry:[-3,3,-.018],sad:[-1.5,5,-.026],shock:[3,-4,.014],hurt:[-3,5,-.022]}[own?"calm":mood]||[0,0,0],z=1-Math.exp(-dt*5);
  A.x+=(P[0]+A.look*3+Math.sin(t*.63)*2.2+sp*Math.sin(t*2.3)*2-A.x)*z;A.y+=(P[1]+Math.sin(t*.81+1)*1.6+sp*Math.sin(t*4.1)*2.2-A.y)*z;A.r+=(P[2]+Math.sin(t*.52+2)*.011+sp*Math.sin(t*1.7)*.009-A.r)*z;
  const br=Math.sin(t*1.75)*1.9+(mood==="laugh"&&!own?Math.abs(Math.sin(t*9))*-2:0),cx=B?B.e[0]+B.e[2]*.5:185,cy=B?B.e[1]+B.e[3]+14:165,ny=B?B.m[1]+B.m[3]+26:255;
  gl.viewport(0,0,N,N);gl.uniform4f(U.f,cx,cy,72,ny);gl.uniform4f(U.p,A.x,A.y,A.r,br);gl.uniform2f(U.q,t,STIFF.test(n)?.45:1);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);const f=A.fade?(now-A.fade)/130:1;if(f<1&&A.old){const q=g.globalAlpha;g.drawImage(A.old,0,0,size,size);g.globalAlpha=q*Math.max(0,f);g.drawImage(cv,0,0,size,size);g.globalAlpha=q}else g.drawImage(cv,0,0,size,size)}
// one painted expression as it is, for the panels in battle: [picture, x, y, side], or nothing
const pose=(n,mood)=>{n=n.toLowerCase();if(!map||map.then||!map[n]?.x)return null;const X=get(n+"-x");return X.complete&&X.naturalWidth?[X,XI[mood]%2*N,(XI[mood]>>1)*N,N]:null};
const want=n=>{n=n.toLowerCase();const f=()=>map[n]?.x&&get(n+"-x");get(n);!map||map.then?boxes().then(f):f()};
return{own:n=>!!(map&&!map.then&&map[n.toLowerCase()]?.own),draw,actor,pose,ready:boxes,want,moodsOf:n=>{const b=map&&!map.then&&map[n.toLowerCase()];return b?.own?b.x?["calm","laugh","angry","shock","hurt"]:["calm"]:[...MOODS,"laugh"]},has:n=>!!(map&&!map.then&&map[n.toLowerCase()]),moods:[...MOODS,"laugh"]}})();
