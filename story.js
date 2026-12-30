"use strict";
/* The campaign: five chapters, the talk before and after each, and the campfire between them where levels are spent. */
const Campaign=(()=>{
const NAMES=["The ford","Emberwood","Frostgate","The drowned marsh","Cinderpeak"],BOSS=["Varg","Gorrak","Varg","Ysolde","Orrun"],LAST=NAMES.length-1;
const STAT=[["max","Health",4],["str","Strength",1],["skl","Skill",1],["spd","Speed",1],["def","Defence",1]];
/* who speaks: a painted face where there is one, the sprite otherwise. "" is the narrator */
const CAST_={Orrun:{cls:"warden",name:"Orrun"},Ysolde:{cls:"shaman",name:"Ysolde"},Gorrak:{cls:"orcbrute",name:"Gorrak"}};
const INTRO=[[
 ["","The river Lune has one safe crossing. For nine days, nobody who used it has come back."],
 ["Tobin","Tracks everywhere, Captain. Boots, paws, and something with hooves the size of my shield."],
 ["Sylv","Wolves and orcs, sharing one camp. They should be at each other's throats."],
 ["Mira","They follow Varg. He sold his sword to three lords and robbed all three. But beasts don't work for coin."],
 ["Elia","The abbey's bell is gone too. The old one, that was never to be rung. I don't like that it vanished the same week."],
 ["Doran","Then we ask Varg about it. Loudly."],
 ["","Ren draws the greatsword from the grass and looks across the water."],
 ["Mira","You heard the captain. Take the towns, hold the bridges, and break that fort."]],
[["","Two days north, the leaves have turned. The road into Emberwood is cut with fresh cart tracks."],
 ["Pell","Something heavy on those wheels. A bell, maybe. And they were in a hurry."],
 ["Oswin","I found the abbey's record. It is called the Winter Bell. Whoever rings it, every beast in earshot must obey."],
 ["Doran","So the wolves never had a choice. That's a rotten thing to do to a wolf."],
 ["Sylv","The orcs of this wood never raided anyone before. Their chief is Gorrak. He holds the road."],
 ["Elia","If the bell has him, he can't yield, even if he wants to."],
 ["Mira","Then we beat him gently. Or as gently as he lets us."]],
[["","Snow. At the top of the pass stands Frostgate, and behind its wall a bell is tolling, slow as a heartbeat."],
 ["Wren","Every toll wakes something. I can see bones getting up out of the drifts."],
 ["Tobin","He's calling everything in these mountains. If it marches south, there won't be a village left by spring."],
 ["Elia","A bell can be broken. It only has to stop ringing once."],
 ["Doran","Three bridges, one forest, and a great many bruises. I'd say we've earned the last word."],
 ["Mira","We started this at the ford together. Let's finish it the same way. Captain?"],
 ["","Ren is already walking."]],
[["","Spring floods the lowlands. Where the road ends, the marsh begins, and out in the mist small bells are ringing."],
 ["Oswin","Forty of them, hung in the reeds. Each one does a little of what the Winter Bell did."],
 ["Pell","And they're new. The rope is still pale. Somebody is making these."],
 ["Mira","Varg gave us a name on the walk to the abbey. Ysolde. She cast the first bell, and he only stole it from her."],
 ["Gorrak","My people hear the small bells in their sleep. I would like that to stop."],
 ["Elia","Her foundry stands on the last dry hill. Put out the furnace, and there will never be another."],
 ["","Ren looks at the water, takes off a boot, empties it, and puts it back on."],
 ["Doran","That's a yes."]],
[["","The road south turns black. Ash falls like slow snow, and a river of fire runs where the map shows a stream."],
 ["Ysolde","This is where I dug the metal for the Winter Bell. Cinderpeak. It was a quiet mountain then."],
 ["Oswin","It was quiet because somebody was asleep in it. The miners' songs call him Orrun, who carries the roots of the hills."],
 ["Ysolde","I thought I had made a bell that gives orders. But the metal only ever knew one tune. It was his lullaby."],
 ["Elia","And we cracked it. In the snow, all of us cheering."],
 ["Tobin","So he's awake. And he'd be cross with us in particular."],
 ["Mira","Then we go and say sorry. Bring the shields."],
 ["","Ren brushes the ash from a milestone, reads it, and points at the smoke."]]];
const MEET=[[["Varg","So the ford has a keeper after all. Come on, then. My beasts are hungry, and I am bored."]],
 [["Gorrak","Bell... in my head. Cannot stop. Hit hard, little captain. Hit HARD."]],
 [["Varg","You again. Do you know what it costs, to be obeyed? One ring, and nobody ever betrays you."],["Mira","Nobody ever stands with you either. Look behind you, Varg. Then look behind Ren."]],
 [["Ysolde","I had a village once. Wolves came in the night, and nobody held the gate. I made something that would always hold the gate."],["Nessa","Then come and stand at one with us. You don't have to chain anybody to it."],["Ysolde","Everyone leaves in the end, child. Bells do not."]],
 [["Orrun","SMALL ONES. Nine hundred winters I slept. Who broke my song?"],["Ysolde","I did. I stole it first, and it broke after."],["Orrun","Then I will be loud, until the sky learns the tune again."],["Mira","Ysolde, how long to cast a new one?"],["Ysolde","As long as you can keep him busy."]]];
const OUTRO=[[
 ["","The fort's gate falls. Varg is gone through the back of it, and so is the cart."],
 ["Doran","He ran! All that talk, and he ran!"],
 ["Elia","Look at the wolves. They're just leaving. As if they woke up."],
 ["Sylv","The tracks go north, to Emberwood. He can't move fast with that bell."],
 ["Mira","Then we rest tonight, and we follow him tomorrow."]],
[["","Gorrak sinks to one knee. For a moment there is no sound but falling leaves."],
 ["Gorrak","Quiet. It is quiet. You broke its hold on me, captain."],
 ["Nessa","Hold still, please. You're bleeding on my boots."],
 ["Gorrak","Varg took the bell up to Frostgate. He will ring it until the mountain empties. My people will watch your road home."],
 ["Tobin","Never thought I'd be glad of orcs at my back."],
 ["Mira","One more climb, everyone. Eat something. Sleep if you can."]],
[["","The greatsword comes down. The Winter Bell cracks from lip to crown, and the note stops halfway."],
 ["Varg","Listen to that. Nothing. Not one of them stayed."],
 ["Mira","You never asked them to. You'll walk to the abbey with us, and you'll explain yourself to its sisters."],
 ["Wren","The bones have lain down again. And look, wolves on the ridge. They're only watching."],
 ["Doran","So. Who's carrying the bell home?"],
 ["Elia","Leave it. Let the snow have it."],
 ["Varg","Crack that one all you like. I never made it. Ask yourselves who did."]],
[["","The furnace goes dark. One by one, out in the reeds, the little bells stop."],
 ["Ysolde","So quiet. I had forgotten the frogs."],
 ["Nessa","The abbey needs someone who knows metal. Hinges, mostly. And a gate."],
 ["Ysolde","You would let me build you a gate?"],
 ["Mira","We'd let you help hold it."],
 ["Gorrak","I will also hold it. I am very good at gates."],
 ["","That night the ground shakes, once, like a sleeper turning over. Far to the south, a mountain begins to glow."],
 ["Ysolde","Oh no. Oh, I know that mountain."]],
[["","Orrun goes down on one knee, and the whole valley rings with it. In the sudden hush, somebody strikes a very small bell."],
 ["Orrun","That is... not my song."],
 ["Ysolde","No. Yours was an order to sleep. This one only asks. You can say no."],
 ["Orrun","Nobody asked before."],
 ["Nessa","We could ring it every winter. Somebody would come. We'd take turns."],
 ["Orrun","Then I will listen for you. Mind the step on your way out, small ones. It is hot."],
 ["","The river of fire dims, crusts over, and goes dark. By spring there is grass on it."],
 ["Doran","So we broke a bell, woke a mountain, and sang it back to bed. What do we tell people?"],
 ["Mira","That the road is open."],
 ["","People cross the ford again now. Some say a swordsman still sits under the great tree above it, keeping an eye on the road. Once a year he packs a small bell and walks south."],
 ["","The end. Thank you for playing."]]];

/* talk */
const box=$("story"),tx=$("stext"),nm=$("sname");let L=[],at_=0,then=null,timer=0,shown=0,raf=0,who_=null;
const calm=matchMedia("(prefers-reduced-motion: reduce)");
// two people share the screen: the art faces left, so whoever stands on the left is mirrored to look at the other
const SIDE=[0,1].map(i=>({c:$(i?"sface2":"sface"),act:Living.actor(),who:"",mood:"calm"})),sback=$("sback").getContext("2d");let seat={},fireside=null,tick_=0;
const GUEST=/^(Varg|Gorrak|Orrun|Ysolde)$/,FOE=/^(Varg|Gorrak|Orrun)$/,person=w=>CAST_[w]||[...S.units.flatMap(u=>u.m),...S.bench].find(m=>m.name===w);
const of_=([w,t])=>w||(/^Ren(?!'s)\b/.test(t)?"Ren":"");
function seats(){seat={};const N=[...new Set(L.map(of_).filter(Boolean))],guests=N.some(n=>GUEST.test(n))&&N.some(n=>!GUEST.test(n));let k=0;for(const n of N)seat[n]=guests?+GUEST.test(n):N.length===1?+FOE.test(n):k++%2;for(const s of SIDE)s.who=""}
function paintFace(now){if(!box.open)return;raf=requestAnimationFrame(paintFace);const tick=tick_++;if(fireside&&tick%4===3)campfire(sback,now,fireside,70);
  for(const s of SIDE){// whoever is only listening moves more quietly
    if(s.who&&(s.who!==who_?tick%4!==1:tick%2))continue;const g=s.c.getContext("2d"),n=s.c.width,w=s.who;if(!w)continue;g.clearRect(0,0,n,n);const p=img["c_"+w],t=L[at_][1],talk=L[at_][0]===w&&shown<t.length;
    if(p?.naturalWidth)Living.draw(g,n,p,w,now,s.act,{mood:s.mood,ch:talk?t[shown]:null});
    else{const m=person(w);if(m){const a=anim(m,"idle"),k=calm.matches?0:Math.sin(now/900)*2-(talk?Math.abs(Math.sin(now/95))*5:0);cell(g,m,"idle",frame(a,calm.matches?0:now,true),n*.52,n+70+k,false,8)}}}}
// how each line is said. Lines not listed here are said calmly
const FEEL={happy:["You heard the captain","Then we beat him gently","Three bridges, one","We started this at","So the wolves never had a choice. That's","That's a yes","Look at the wolves","Never thought I'd be glad","One more climb","The bones have lain","Leave it. Let","The abbey needs someone","We'd let you","We could ring it","That the road is open","Then come and stand","Then we go and say","Then we rest"],
 laugh:["Then we ask Varg","So. Who's carrying","So we broke a bell","So the ford has a keeper"],angry:["They follow Varg","Wolves and orcs","You again","Nobody ever stands","You never asked them","He's calling everything","Varg gave us a name","He ran!","Hold still, please"],
 sad:["The abbey's bell is gone","If the bell has him","And we cracked it","Listen to that. Nothing","It was quiet because","Crack that one","Ren looks at the water","Ren brushes the ash"],shock:["Tracks everywhere","Every toll wakes","Something heavy on","And they're new","So he's awake","I found the abbey's record","Forty of them"]};
const feel=t=>Object.keys(FEEL).find(k=>FEEL[k].some(s=>t.startsWith(s)))||"calm";let mood_="calm";
function line(){clearInterval(timer);const[w,t,f]=L[at_],n=of_(L[at_]);who_=n;mood_=f||feel(t);{const v=Voices_.story(t),x=L[at_+1]&&Voices_.story(L[at_+1][1]);Sound_.voice(v);if(x)Sound_.ahead(x)}
  if(n){const s=SIDE[seat[n]];if(s.who!==n){s.who=n;s.c.classList.remove("in");void s.c.offsetWidth;s.c.classList.add("in");tick_=0}s.mood=mood_}
  SIDE.forEach((s,i)=>{s.c.classList.toggle("on",!!n&&s.who===n);s.c.classList.toggle("empty",!s.who);if(s.who!==n&&s.mood==="laugh")s.mood="happy"});
  box.className=(w?"":"tell ")+(FOE.test(w)?"foe ":"")+(w&&seat[w]?"right ":"")+(SIDE.some(s=>s.who)?"":"none ")+(fireside?"fire":"");nm.textContent=w;nm.hidden=!w;shown=calm.matches?t.length:0;
  tx.innerHTML=`<span></span><i aria-hidden="true"></i>`;const a=tx.firstChild,b=tx.lastChild,put=()=>{a.textContent=t.slice(0,shown);b.textContent=t.slice(shown)};put();if(!calm.matches)timer=setInterval(()=>{shown=Math.min(t.length,shown+1);put();if(shown>=t.length)clearInterval(timer)},24);
  $("snext").innerHTML=il("play",at_===L.length-1?"Done":"Next");$("sdots").textContent=`${at_+1} of ${L.length}`}
function next(){if(shown<L[at_][1].length){clearInterval(timer);shown=L[at_][1].length;tx.firstChild.textContent=L[at_][1];tx.lastChild.textContent="";return}if(++at_>=L.length)return end();line()}
function end(){clearInterval(timer);Sound_.hush();cancelAnimationFrame(raf);if(box.open)box.close();const f=then;then=null;fireside=null;f?.()}
function play(lines,f,card,by){if(!lines?.length||quiet()){f?.();return}L=lines;at_=0;then=f;fireside=by||null;seats();if(by)set_??=Scenery.make("Plain",World.season);for(const q of new Set(lines.map(of_)))if(img["c_"+q]?.naturalWidth)Living.want(q);$("scard").innerHTML=card?`<small>${card[0]}</small>${card[1]}`:"";$("scard").hidden=!card;box.showModal();raf=requestAnimationFrame(paintFace);line();$("snext").focus({preventScroll:true})}
const quiet=()=>window.THEATRE||quick;
box.addEventListener("cancel",e=>{e.preventDefault();end()});box.addEventListener("click",e=>{if(e.target.closest("#sskip"))return end();next()});
addEventListener("keydown",e=>{if(box.open&&(e.key==="ArrowRight"||(e.key===" "||e.key==="Enter")&&!e.target.closest?.("button"))){e.preventDefault();e.stopPropagation();next()}},true);

/* chapters. Everyone keeps their level and place; wounds heal and the fallen come back */
const grow=(m,n)=>{m.lv=(m.lv||1)+n;m.pts=(m.pts||0)+n*2};
const pack=s=>JSON.stringify({u:part(JSON.parse(JSON.stringify(s.units))).filter(u=>!u.foe).map(u=>({id:u.id,name:u.name,tac:u.tac,lv:u.lv,exp:u.exp,m:u.m})),b:s.bench,bag:s.bag,coins:s.coins});
function make(ch,src,s){const N=fresh(ch,s.diff),B=JSON.parse(src);for(const u of N.units)if(!u.foe){const o=B.u.find(q=>q.id===u.id);Object.assign(u,{tac:o.tac,lv:o.lv,exp:o.exp,m:o.m})}N.bench=B.b;N.bag=B.bag;N.coins=B.coins;purse(N);const all=[...N.units.flatMap(u=>u.m),...N.bench];all.forEach((m,i)=>{m.id="m"+i});ids=all.length;for(const m of[...N.units.filter(u=>!u.foe).flatMap(u=>u.m),...N.bench])m.hp=m.max;N.gid=s.gid;N.base=src;N.ready=true;return N}
// what comes after this battle: the next chapter, the same one again, or nothing
function after(s,win){const ch=s.ch||0;if(win&&ch<LAST){const t=JSON.parse(pack(s)),to=AT[ch]||0;for(const u of t.u)for(const m of u.m)grow(m,Math.max(2,to-(m.lv||1)));for(const m of t.b)grow(m,Math.max(1,to-2-(m.lv||1)));const N=make(ch+1,JSON.stringify(t),s);N.camp=true;N.chest=several(N,3,ch?[0,.35]:[0,.8]);window.Town_?.stock(N);return N}
  if(!win&&s.base){const N=make(ch,s.base,s);N.told=true;N.again=true;N.seen=s.seen;return N}return null}
function from(ch){let s=purse(fresh(0,S?.diff));s.gid=1+Math.floor(Math.random()*1e9);s.ready=true;s.coins=80;for(let i=0;i<Math.min(ch,LAST);i++){for(const u of s.units)if(!u.foe)for(const m of u.m)grow(m,1);for(let j=0;j<7;j++){const id=find(s,ODDS[i]);if(id)s.bag.push(id);s.coins+=30}s=after(s,true);s.diff=S?.diff||s.diff;const c=s.chest;s.chest=null;if(i<ch-1)s.bag.push(c[0]);else s.chest=c}return s}
// scenes from the cutscene maker follow the ones the game came with
const tale=(ch,w,f)=>window.Cuts_?Cuts_.moment(ch,w,f):f?.();
function begin(){const ch=S.ch||0;if(S.again){S.again=false;save();return play(AGAIN[ch],()=>say("Your turn"))}if(S.told)return say("Your turn");S.told=true;save();play(INTRO[ch],()=>tale(ch,"s",()=>say("Your turn")),[`Chapter ${ch+1}`,NAMES[ch]])}
function meets(){if(S.met||auto||!fight||fight.e.id!=="boss")return;S.met=true;play(MEET[S.ch||0])}

// at the start of your turn, at most one short scene, and only if everyone in it is still standing
function beat(){if(auto||over||fight||quiet()||phase!=="own")return;const seen=S.seen??=[],up=new Set(own().flatMap(alive).map(m=>m.name)),can=l=>l.every(q=>!of_(q)||up.has(of_(q))),show=(id,l)=>{seen.push(id);save();play(l)};
  const gone=S.units.find(u=>!u.foe&&!u.into&&u.id!=="ren"&&u.id!=="mira"&&u.m.length&&u.m.every(m=>m.hp<=0));if(gone&&!seen.includes("loss")&&can(LOSS(""))&&!gone.m.some(m=>m.was))return show("loss",LOSS(gone.name));
  const F=S.units.filter(u=>u.foe),is={town:Object.entries(S.own).some(([k,v])=>v===0&&k!=="camp"),half:F.filter(u=>hpOf(u)<=0).length*2>=F.length,late:S.turn>=6};
  const b=(BEATS_[S.ch||0]||[]).find(b=>is[b.on]&&!seen.includes(b.id)&&can(b.l));if(b)show(b.id,b.l)}

/* the campfire */
const camp=$("camp"),fg=$("cfire").getContext("2d");let P={},Q={},pick=null,set_=null,cr=0;
const crew=()=>[...army().flatMap(q=>q.m),...S.bench],left=m=>(m.pts||0)-STAT.reduce((n,[k])=>n+(P[m.id]?.[k]||0),0),cap=(m,k)=>{const b=k==="max"&&m.base?hale(m.base[0]):(m.base||[m.max,m.str,m.skl,m.spd,m.def])[STAT.findIndex(s=>s[0]===k)];return b+worn(m,k)+(rankOf(m)?.b[k]||0)+(k==="max"?28:7)},now_=(m,k)=>m[k]+(P[m.id]?.[k]||0)*STAT.find(s=>s[0]===k)[2];
const waits=(m,k)=>Q[m.id]?.[k]===undefined,stars=m=>due(m).filter(k=>waits(m,k)).length+(rankDue(m)&&Q[m.id]?.adv===undefined?1:0);
const ranks=m=>{const L=ADV[m.cls];if(!L)return"";const open_=rankDue(m),got=open_?Q[m.id]?.adv:m.adv,lock=(m.lv||1)<RANK_AT;return`<section class="mile rank${lock?" lock":""}"><h4>${ic("rank")}Class upgrade<small>${lock?"Locked until level "+RANK_AT:open_?got===undefined?"Two shapes at the altar":"Can change until you march":"Chosen"}</small></h4><div>${L.map((w,i)=>`<button data-rank="${i}" aria-pressed="${got===i}" ${open_?"":"disabled"}><canvas width="176" height="176" data-way="${i}" aria-hidden="true"></canvas><b>${w.c}</b><span>${w.about}.</span><span><strong>${gains(w)}</strong></span>${w.sk?`<span><strong>${w.sk.n}</strong>: ${mtell({sk:w.sk}).replace(/^./,c=>c.toLowerCase())}</span>`:""}<span><strong>${w.f[0]}</strong>: ${mtell({f:w.f[1]}).replace(/^./,c=>c.toLowerCase())}</span></button>`).join("")}</div></section>`};
const miles=m=>AT.map((l,k)=>{const d=duo(m,k);if(!d)return"";const open_=due(m).includes(k),got=open_?Q[m.id]?.[k]:m.ms?.[k],lock=(m.lv||1)<l;return`<section class="mile${lock?" lock":""}"><h4>${ic("special")}Level ${l}<small>${lock?"Locked":open_?got===undefined?"Pick one":"Can change until you march":"Learned"}</small></h4><div>${d.map((o,i)=>`<button data-mile="${k}" data-i="${i}" aria-pressed="${got===i}" ${open_?"":"disabled"}><b>${ic(o.sk?"special":"passive")}${o.n}</b><span>${o.sk?"New skill":"Passive"}. ${mtell(o)}</span></button>`).join("")}</div></section>`}).join("");
const TIPS={max:"Survives longer",str:"Hits harder",skl:"Hits more often, with more critical hits",spd:"Acts sooner and dodges more",def:"Takes less from every blow"};
function open(){if(S.chest)return Gear.open3(open);P={};Q={};pick=crew().find(m=>m.pts>0||due(m).length||rankDue(m))||crew()[0];set_=Scenery.make("Plain",World.season);paint();if(!camp.open)camp.showModal();cancelAnimationFrame(cr);cr=requestAnimationFrame(fire)}
// the meadow behind the fire and the grass before it are painted in turn on their own sheets; the fire and the people move on every frame
const sheets_=new WeakMap();
function campfire(g,now,X_,top=108){const c=g.canvas,k=c.width/320,t=now/1000,K=Scenery.kit;let L=sheets_.get(c);if(!L||L.w!==c.width||L.h!==c.height||L.set!==set_){const mk=a=>{const q=document.createElement("canvas");q.width=c.width;q.height=c.height;return q.getContext("2d",{alpha:a})};sheets_.set(c,L={w:c.width,h:c.height,set:set_,n:0,a:mk(false),b:mk(true)})}
  const all=L.n<1,n=L.n++;if(all||n%2===0){const q=L.a;q.setTransform(k,0,0,k,-160*k,-top*k);set_.back(q,t,0);q.globalCompositeOperation="multiply";q.fillStyle="#46508e";q.fillRect(160,0,320,300);q.globalCompositeOperation="source-over"}
  if(all||n%2){const q=L.b;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,L.w,L.h);q.setTransform(k,0,0,k,-160*k,-top*k);set_.front(q,t,0)}
  g.setTransform(1,0,0,1,0,0);g.drawImage(L.a.canvas,0,0);g.setTransform(k,0,0,k,-160*k,-top*k);g.globalCompositeOperation="lighter";K.glow(g,320,186,130*(1+.03*Math.sin(t*9)),"rgba(255,140,50,.55)");g.globalCompositeOperation="source-over";
  K.oval(g,"rgba(20,12,24,.5)",320,190,16,4);for(const a of[-.5,.4]){g.save();g.translate(320,188);g.rotate(a);K.box(g,"#5c3c28",-11,-1.8,22,3.6);g.restore()}K.fire(g,320,187,t,1,1.5);
  for(const[m,an,x,y,flip]of X_){const a=anim(m,an);cell(g,m,an,frame(a,calm.matches?0:now+x*9,true),x,y,flip,.82)}g.setTransform(1,0,0,1,0,0);g.drawImage(L.b.canvas,0,0)}
function fire(now){if(!camp.open)return;cr=requestAnimationFrame(fire);if(box.open)return;const X=[244,281,359,396],Y=[197,184,184,197];campfire(fg,now,army().map((q,i)=>[q.m[0],q.m[0]===pick?"victory":["idle2","idle","idle3","idle"][i],X[i],Y[i],i<2]))}
/* talks by the fire. The first time you hear one, everyone in it gets a point to spend */
const talks=()=>TALKS[S.ch||0]||[],fresh_=()=>talks().filter(t=>!(S.heard||[]).includes(t.id)).length;
function talkbar(){const n=fresh_();$("ctalk").innerHTML=il("chat","Talk")+(n?`<b class="badge">${n}</b>`:"");$("ctalk").setAttribute("aria-label",n?`Talk, ${n} new`:"Talk");$("ctalk").hidden=!talks().length}
function listing(){$("klist").innerHTML=talks().map((t,i)=>{const N=[...new Set(t.l.map(of_).filter(Boolean))].slice(0,2),old=(S.heard||[]).includes(t.id);return`<button data-t="${i}"><span class="duo">${N.map(n=>`<canvas width="112" height="112" data-n="${n}"></canvas>`).join("")}</span><span><b>${t.t}</b><small>${N.join(" and ")}</small></span><em>${old?"Heard":"+1 point each"}</em></button>`}).join("");
  for(const c of $("klist").querySelectorAll("canvas")){const n=c.dataset.n,m=person(n)||{name:n,cls:"boss",art:"boss"};face(c,m)}}
$("ctalk").onclick=()=>{listing();$("talks").showModal()};$("kclose").onclick=()=>$("talks").close();
$("klist").onclick=e=>{const b=e.target.closest("[data-t]");if(!b)return;const t=talks()[b.dataset.t],N=[...new Set(t.l.map(of_).filter(Boolean))],C=N.map(person).filter(Boolean).slice(0,3),P_=[[272,194,true],[368,194,false],[404,206,false]];$("talks").close();blip(520);
  play(t.l,()=>{const h=S.heard??=[];if(!h.includes(t.id)){h.push(t.id);for(const m of crew())if(N.includes(m.name))m.pts=(m.pts||0)+1;save();snd("level")}paint();$("ctalk").focus()},null,C.map((m,i)=>[m,"idle2",...P_[i]]))};
function paint(keep){talkbar();const all=crew(),m=pick,q=home(m);$("cwhere").textContent=`Next: chapter ${(S.ch||0)+1}, ${NAMES[S.ch||0]}`;
  $("clist").innerHTML=all.map(p=>`<button data-m="${p.id}" aria-pressed="${p===m}" aria-label="${esc(p.name)}, level ${p.lv||1}${left(p)?`, ${left(p)} points to spend`:""}${stars(p)?", new skill to choose":""}"><canvas width="96" height="96"></canvas><span>${esc(p.name)}</span>${left(p)?`<b>${left(p)}</b>`:""}${stars(p)?`<em title="A new skill to choose">★</em>`:""}</button>`).join("");$("clist").querySelectorAll("button").forEach((b,i)=>face(b.firstChild,all[i]));
  $("cone").innerHTML=`<div class="who"><canvas width="216" height="216"></canvas><div><h3>${esc(m.name)}</h3><p>${job(m)}, level ${m.lv||1}. ${q?`In ${esc(title(q))}`:"On the bench"}${m.q?`. ${QUIRK[m.q].n}`:""}</p></div><p class="pts" role="status"><b>${left(m)}</b> point${left(m)===1?"":"s"}</p></div>${STAT.map(([k,n,by])=>{const v=now_(m,k),c=cap(m,k),more=v>m[k];return`<div class="srow"><button data-less="${k}" ${P[m.id]?.[k]?"":"disabled"} aria-label="Take a point back from ${n}">−</button><div><span>${n}</span><strong>${more?`${m[k]} → <em>${v}</em>`:v}</strong><div class="bar"><i style="width:${100*Math.min(1,m[k]/c)}%"></i>${more?`<s style="width:${100*(v-m[k])/c}%"></s>`:""}</div><small>${v+by>c?"As high as this class goes":TIPS[k]}</small></div><button data-more="${k}" ${left(m)>0&&v+by<=c?"":"disabled"} aria-label="Raise ${n} to ${v+by}">+${by}</button></div>`}).join("")}${ranks(m)}${miles(m)}`;face($("cone").querySelector("canvas"),m);ways($("cone"),m);
  const n=all.reduce((s,p)=>s+left(p),0);const w=all.reduce((s,p)=>s+stars(p),0);$("cspread").disabled=!n&&!w;$("cleft").textContent=w?`${w} new skill${w>1?"s":""} to choose${n?`, ${n} points left`:""}. Both wait for you if you march on.`:n?`${n} points left in the whole company. Unspent points are kept.`:"Every point is spent.";if(keep)(camp.querySelector(keep+":not(:disabled)")||$("cgo")).focus({preventScroll:true})}
const add=(m,k,n)=>{const p=P[m.id]??={};p[k]=(p[k]||0)+n};
/* a sensible spread: each fighter raises what their class leans on, turn by turn */
function spread(m){const w=LEAN[m.cls]||["str","max","spd"];let i=0,miss=0;while(left(m)>0&&miss<9){const k=miss<w.length?w[i%w.length]:STAT[miss%5][0],by=STAT.find(s=>s[0]===k)[2];if(now_(m,k)+by<=cap(m,k)){add(m,k,1);miss=0}else miss++;i++}for(const k of due(m))if(waits(m,k)){const d=duo(m,k),far=cls(m).ap>2||!cls(m).sk.length;(Q[m.id]??={})[k]=d[0].sk&&!far?1:0}if(rankDue(m)&&Q[m.id]?.adv===undefined)(Q[m.id]??={}).adv=/guard|cleric|hilda|alden|garrick/.test(m.cls)?1:0}
function commit(){for(const m of crew()){for(const[k,,by]of STAT){const n=P[m.id]?.[k]||0;if(!n)continue;m[k]+=n*by;m.pts-=n}const q=Q[m.id];if(q)for(const k in q)if(k!=="adv"&&due(m).includes(+k)){m.ms??=[];while(m.ms.length<+k)m.ms.push(null);m.ms[k]=q[k]}if(q?.adv!==undefined&&rankDue(m))promote(m,q.adv);m.hp=m.max}P={};Q={}}
function leave(){commit();save();S.base=pack(S);S.camp=false;save();S.ready=false;cancelAnimationFrame(cr);camp.close();sel=own()[0];refresh();builder()}
$("clist").onclick=e=>{const b=e.target.closest("button");if(b){pick=crew().find(m=>m.id===b.dataset.m);blip(520);paint(`[data-m="${pick.id}"]`)}};
$("cone").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.rank){const i=+b.dataset.rank,q=Q[pick.id]??={};if(q.adv===i){delete q.adv;snd("tap");return paint(`[data-rank="${i}"]`)}return Altar.open(pick,{sel:i,free:1,pick(i){q.adv=i},back(){paint(`[data-rank="${q.adv??i}"]`)}})}if(b.dataset.mile){const k=+b.dataset.mile,i=+b.dataset.i,q=Q[pick.id]??={};if(q[k]===i)delete q[k];else q[k]=i;snd("level");return paint(`[data-mile="${k}"][data-i="${i}"]`)}const{more,less}=b.dataset;add(pick,more||less,more?1:-1);paint(`[data-${more?"more":"less"}=${more||less}]`)};
$("cspread").onclick=()=>{for(const m of crew())spread(m);blip(600,.3,"triangle",1200);paint("#cgo")};$("cgo").onclick=()=>{blip(520,.2,"triangle",1040);leave()};
$("chome").onclick=()=>{commit();save();cancelAnimationFrame(cr);camp.close();Home.open()};camp.addEventListener("cancel",e=>e.preventDefault());
return{lords:CAST_,from,NAMES,BOSS,LAST,INTRO,OUTRO,after,begin,meets,beat,play,open,repaint(){paint()},get picked(){return pick},spread(){for(const m of crew())spread(m);commit()},leave,get talking(){return box.open},get open_(){return box.open||camp.open},outro:(ch,f)=>play(OUTRO[ch],()=>tale(ch,"e",f))}})();
window.Campaign_=window.THEATRE?null:Campaign;

// the map behind a conversation only needs half the frames
window.Campaign_talk=()=>Campaign.talking;
