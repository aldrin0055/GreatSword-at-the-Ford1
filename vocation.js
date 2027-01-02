"use strict";
/* Taking up a new class changes what a hero does, not only what they wear. Each path has skills of its own in place of the old ones, with
   other targets, other effects and other scenes, and a new way to end a combo.
   KIT: element, name and move of the combo finisher, then one line for every skill of the old class, in the same order:
   [name, scene, whom it hits, power, what else it does]. A null scene keeps the one the skill already has. */
const KIT=(()=>{const O="one",R="row",L="lane",A="all";return{
ren:[["azure","Dusk on Both Edges","combo2",["Blue Crossing","crossing",L,1.15,{burn:2}],["Blue Spiral","fall",O,1.7,{stun:1,burn:1}],["Eye of the Tempest","circle",R,1.02,{burn:1,again:1}]],
     ["crimson","Order of March","combo",["Through the Gate","crossing",L,1.1,{burn:1,ward:1}],["The Last Word","fall",O,1.7,{stun:1,burn:1}],["Fire by Ranks","volley",A,.68,{burn:1}]]],
mira:[["light","Three Sunrises","combo3",["First Light","sever",O,1.7,{last:1.35}],["Roll of Dawn","calling",R,.9,{burn:1}]],
      ["wax","Left, Right, Together","combo2",["Flags Forward","crossing",L,1.15,{ward:1}],["Dance of the Colours","circle",R,.85,{breath:3}]]],
doran:[["ice","Snow Off the Roof","combo3",["White Slope","surge",L,1.1,{chill:2}],["Cornice","fall",R,.95,{stun:1}]],
       ["leaf","Knock on Wood","combo",["Root and Stone","breaker",O,1.5,{ward:2}],["Green Wall","surge",R,.95,{leech:4}],["Whole Forest at Once","bloom",A,.62,{burn:1}]]],
sylv:[["steel","Between Two Breaths","combo",["Moonlit Line","snipe",L,1.2,{chill:1}],["No Second Arrow","mark",O,1.75,{again:1}],["Every Star Has a Name","rain",A,.66,{last:1.3}]],
      ["ice","Down Like Weather","combo2",["Cloudburst","rain",A,.68,{burn:1}],["Migrating Birds","volley",R,1,{haste:1}]]],
guard:[["ward","Closing the Portcullis","combo3",["Four Walls","breaker",O,1.3,{ward:1,stun:1}],["Everyone Behind Me",0,0,0,{regroup:1,ward:1,firm:1}],["The Wall Falls Forward","roof",R,.85,{chill:1}]],
       ["gilt","Quarter Past","combo",["Relief of the Guard","crossing",L,1,{ward:1}],["Double the Watch",0,0,0,{regroup:1,ward:1,up:2}]]],
isla:[["glass","Which One Was Me","combo",["Hall of Mirrors","crossing",R,1,{again:1,chill:1}]],
      ["petal","Thorn Last","combo2",["Pressed Flower","sever",O,1.7,{last:1.4}],["Garden of Knives","herd",A,.72,{again:1}]]],
tao:[["bolt","Clap of Three","combo3",["Weather in the Hands","circle",R,.95,{stun:1}],["Thunder Lets Go","roof",A,.68,{burn:1}]],
     ["steel","Both Arms at Once","combo",["Fold and Hold","mantis",O,1.45,{ward:2,leech:4}],["Tall Grass, Two Blades","herd",A,.66,{chill:1}]]],
corvin:[["shade","Third Row, Fourth Row","combo3",["Reaping by Moonlight","circle",R,1.18,{leech:4}],["Nothing Left Standing","sever",O,1.78,{last:1.4}]],
        ["lamp","Last Door on the Left","combo",["Lamplighter","orbit",A,.73,{chill:1}],["Slow Procession","crossing",L,1.24,{leech:5}]]],
celeste:[["star","Quicker Than Wishing","combo",["Tail of Light","crossing",L,1.29,{again:1}],["Falling, Beautifully","fall",O,1.85,{burn:2}]],
         ["petal","Thank You, No","combo2",["Winter Garden","circle",R,1.09,{ward:1}],["Pin and Petal","breaker",O,1.67,{chill:2}],["Rose Tide","sweep",A,.74,{ward:1}]]],
juno:[["gilt","Exhale","combo2",["Two Miles Out","snipe",L,1.42,{last:1.3}],["With Regards","mark",O,2.01,{stun:1}],["Last Round for All","volley",A,.78,{burn:1}]],
      ["fire","Bang, Then Blade","combo3",["Cut and Fire","duel",R,1.05,{burn:2}],["Front and Back","duel",A,.66,{burn:1}]]],
hilda:[["light","Bread, Then Battle","combo",["Long Summer","sunrise",A,.66,{ward:1}],["Table for Everyone",0,0,0,{firm:2,ward:2}]],
       ["quake","Guilty on All Counts","combo3",["Sentence Passed","fall",O,1.65,{stun:1}],["Order in Here",0,0,0,{up:3,firm:1}],["The Whole Court","bloom",A,.72,{stun:1}]]],
zeph:[["star","Three Small Comets","combo3",["Twelve Swords at Midnight","orbit",A,.74,{chill:1}],["The Pole Star Falls","calling",O,1.8,{stun:1,burn:1}],["Third Comet","crossing",L,1.25,{burn:2}]],
      ["ink","Chisel Work","combo",["Four Gateposts","circle",R,1.12,{ward:1,burn:1}],["A Longer Sword","breaker",O,1.85,{stun:1,chill:1}],["Six Walls","fall",O,1.75,{ward:2}]]],
hunter:[["gilt","Glove Off","combo2",["Circling High","hawk",O,1.89,{stun:1}],["Bring It Back","fetch",O,1.38,{pull:1,chill:1}],["Feathers in the Sun","rain",A,.74,{burn:1}]],
        ["leaf","Now You See Trees","combo3",["Every Bush at Once","rain",A,.64,{chill:1}],["Vine and Heel",null,O,1.15,{pull:1,burn:1}]]],
ysra:[["ice","Snow Makes No Sound","combo",["Footprints, Then None","crossing",L,1.44,{chill:1}],["The Quiet After","sever",O,2.02,{last:1.3}],["First Snow","sweep",A,.76,{chill:1}]],
      ["steel","Both Ends of It","combo3",["Wide Berth","kama",R,1,{ward:1}],["Come Closer","haul",O,1.55,{stun:1,pull:1}]]],
odalys:[["steel","And Another Thing","combo3",["Grand Opening","calling",A,.80,{burn:1}],["Six Arguments","breaker",O,1.90,{stun:1}],["Clearing the Shelves","herd",R,1.1,{burn:1}]],
        ["leaf","Sign Here for It","combo",["Issue of the Day","orbit",R,.95,{ward:1}],["Inventory","spiral",O,1.5,{haste:1}]]],
brannic:[["quake","Bolt, Bar, Chain","combo",["Second Lock","surge",R,.9,{ward:2}],["Heavy Hinges","fall",O,1.55,{stun:1}],["Not Tonight",null,O,1.3,{push:1,chill:2}]],
         ["bash","And Your Hat","combo2",["Pass It On","pound",A,.68,{stun:1}],["Strike a Light","flint",O,1.65,{burn:2}],["Mind the Step","step",O,1.5,{push:1,burn:1}],["Everybody Out","roof",R,1,{stun:1}]]],
casimir:[["gilt","Hear Ye","combo2",["The Royal Road","surge",L,1.2,{burn:2}],["Red Wax, Gold Seal","sever",O,1.7,{stun:1}],["Summoned to Court",null,O,1.35,{pull:1,burn:1}],["News for the Whole Town","sweep",A,.74,{chill:1}]],
         ["shade","Left on the Doorstep","combo",["Both Sides of the Road","lane",R,1,{chill:1}],["Signed Twice","signed",O,1.6,{leech:5}],["Come Alone","alone",O,1.3,{pull:1,chill:2}]]],
sorrel:[["petal","Bow, and Blossom","combo2",["Hundred Blossoms","rain",A,.55,{breath:3}],["Heron's Return","orbit",R,.8,{haste:1,breath:2}]],
        ["gale","Hem of the Storm","combo3",["Violet Squall","spiral",R,.95,{chill:1}],["Falcon's Return","mark",O,1.5,{again:1}]]],
cleric:[["star","","",["Hush, All of You",0,"foes",0,{weak:2}]],["light","","",["Smoke in Their Eyes",0,"foes",0,{soft:1}]]],
mage:[["fire","Underlined Twice","combo2",["Chapter of Ashes","volley",R,.95,{burn:1}],["Spark in the Margin","spiral",O,1.5,{burn:2}],["Library Fire","rain",A,.62,{burn:1}]],
      ["ice","Footnote","combo3",["Long Winter's Reading","surge",L,1.21,{chill:2}],["Frozen Mid-Sentence","mark",O,1.65,{stun:1}],["Snow on the Pages","orbit",A,.58,{chill:1}]]],
alden:[["bolt","Hooves Like Weather","combo",["Storm at the Gate","fall",R,1,{stun:1}],["Split the Sky","sever",O,1.7,{last:1.3}],["Ride With Me",0,0,0,{up:3,regroup:1}]],
       ["ward","Toll Paid","combo3",["Nobody Passes","surge",L,1.05,{ward:2}],["Milestone","breaker",O,1.5,{ward:2,stun:1}],["Close Ranks",0,0,0,{firm:2,ward:1,regroup:1}]]],
runa:[["ice","Tracks in Fresh Snow","combo3",["White Pack","calling",A,.68,{chill:1}],["North Wind's Teeth","spiral",O,1.6,{leech:5}]],
      ["steel","Mine, and Mine","combo",["Circle the Little Ones","circle",R,.95,{leech:4}],["Under One Moon","crossing",O,1.55,{ward:2}],["The Pack Is Here","herd",A,.68,{leech:2}]]],
kesh:[["fire","Paws on Hot Stone","combo2",["Highest Rock","fall",R,1,{burn:1}],["Noon on Every Side","bloom",A,.72,{burn:1}]],
      ["shade","Left Hand, Right Hand","combo",["Two Lamps Moving","crossing",O,1.65,{again:1}],["Night Comes Down","herd",A,.72,{chill:1}]]],
vesna:[["fire","Three Hot Breaths","combo",["Falling Coal","fall",R,1.05,{burn:1}],["Sky of Cinders","rain",A,.68,{burn:1}]],
       ["bolt","Thunder First","combo3",["Out of the Black","calling",R,1,{stun:1}],["Eye of It","spiral",O,1.6,{chill:2}],["Rain With Teeth","bloom",A,.72,{chill:1}]]],
elowen:[["light","Good Morning to You","combo2",["Sunrise Over Everyone","calling",A,.64,{breath:3}],["Mind Your Heads","orbit",R,.95,{ward:1}]],
        ["gale","Gone Already","combo",["Nine Winds","crossing",L,1.2,{haste:1}],["Cut From the Blue","sever",O,1.65,{again:1}],["One Long Turn","sweep",A,.72,{haste:1}]]],
garrick:[["bolt","Hammer, Tongs, Hammer","combo3",["Forge of Heaven","fall",R,1,{stun:1}],["Sparks for All","sweep",A,.6,{scatter:1,burn:1}]],
         ["quake","This Is My Roof","combo",["Nest of Stone","breaker",O,1.4,{ward:3}],["Beat of Wings","calling",A,.55,{scatter:1,ward:1}],["Roof and All","roof",R,.95,{stun:1}]]],
rafe:[["crimson","Teeth, Then Regret","combo3",["Red Tide Rising","circle",R,1,{leech:3}]],
      ["steel","Short Chain","combo",["Counting to Ten","breaker",O,1.45,{ward:2,leech:4}],["Ten","sweep",A,.68,{leech:2}]]]}})();
// the kits are laid over the classes: everything about a class that is not listed here stays as it was
for(const c in KIT)KIT[c].forEach((k,i)=>{const w=ADV[c][i],b=AFOOT[c]===i?{...CLS[c],art:c+"_f",big:0,fly:0}:CLS[c],[el,fin,move,...L]=k,sk=L.map(([n,scene,area,pw,f],j)=>{const o=b.sk[j]||{ap:2,an:"special"};
    if(!pw)return{...o,n,pw:0,area:area||o.area,f:{...f,once:1},show:"word"};return{...o,n,pw,area,f,show:scene===null?o.show:/^special/.test(scene)?undefined:"v"+j,...(/^special/.test(scene||"")?{an:scene}:{})}});
  w.el=el;w.kit={...b,sk,cs:fin?[fin,move]:b.cs}});
/* and before any path is taken, everybody knows at least one way to deal with a crowd: [element, name, scene, whom it hits, power, what else] */
const CROWD={ren:["bolt","Ford in Flood","sweep","all",.62,{burn:1}],mira:["light","All the Herons Rise","bloom","row",.95,{chill:1}],doran:["quake","Shake the Orchard","roof","all",.6,{stun:1}],sylv:["leaf","Through the Hedge","snipe","lane",1.15,{burn:1}],
guard:["ward","Everybody Back","roof","row",.75,{ward:1}],isla:["steel","Knives for Everyone","herd","all",.64,{burn:1}],tao:["gale","Echo, Echo, Echo","sweep","row",.95,{chill:1}],corvin:["shade","Every Crow at Once","rain","all",.64,{leech:2}],
celeste:["petal","The Whole Bouquet","herd","all",.64,{chill:1}],juno:["gilt","Everybody Duck","volley","all",.66,{burn:1}],hilda:["light","Morning Bells","bloom","all",.58,{ward:1}],hunter:["leaf","Geese in November","rain","all",.66,{chill:1}],
ysra:["gale","Wind Across the Lake","sweep","all",.66,{burn:1}],odalys:["steel","Down the Counter","herd","lane",1.15,{burn:1}],brannic:["bash","Mind the Queue","roof","row",.85,{chill:1}],casimir:["gale","Post for Everyone","volley","all",.66,{chill:1}],
sorrel:["petal","Paper Storm","spiral","row",.85,{chill:1}],alden:["light","Hooves in Line","sweep","row",.9,{ward:1}],runa:["ice","Howl on the Hill","bloom","all",.62,{chill:1}],kesh:["steel","Stripes Everywhere","herd","all",.64,{burn:1}],
vesna:["fire","Smoke on the Roofs","rain","all",.66,{burn:1}],elowen:["gale","Feathers Everywhere","volley","all",.66,{chill:1}],garrick:["quake","Wings Like Doors","roof","row",.95,{stun:1}],rafe:["steel","Moon in the Water","herd","row",.95,{leech:3}]};
for(const c in CROWD){const[,n,,area,pw,f]=CROWD[c];CLS[c].sk=[...CLS[c].sk,{n,an:"special",ap:2,pw,area,f,show:"crowd"}];if(FOOT[c])FOOT[c].sk=[...FOOT[c].sk,CLS[c].sk.at(-1)]}
/* what the long count of simulated fights gave back to people who were falling behind: stronger skills [before a path, first path, second path],
   and a lasting habit of n steps, by turns a harder blow and a thicker skin */
const FAIR={
SK:{sylv:[1.15,1.2,1],isla:[1.15,1,1.1],tao:[1.1,1,1],corvin:[1.15,1.2,1.2],celeste:[1.12,1.15,1.1],juno:[1.2,1.15,1],zeph:[1.15,1.1,1.15],hunter:[1.15,1.15,1.2],ysra:[1.15,1.15,1.05],odalys:[1.12,1.15,1],casimir:[1.12,1.15,1],sorrel:[1,1,1.12],mage:[1.2,1.15,1.2],runa:[1.08,1,1],kesh:[1.12,1,1.05],vesna:[1.15,1.1,1.1],elowen:[1.2,1.1,1.05],rafe:[1.1,1,1]},
UP:{mira:[1,2,0],doran:[1,1,0],sylv:[5,6,3],isla:[5,2,3],tao:[3,0,2],corvin:[5,7,6],celeste:[5,6,4],juno:[7,7,2],hilda:[0,0,1],zeph:[6,4,5],hunter:[6,6,6],ysra:[7,5,3],odalys:[6,6,3],casimir:[5,5,2],sorrel:[4,4,7],cleric:[1,2,0],mage:[8,7,8],runa:[3,2,0],kesh:[4,2,2],vesna:[6,4,3],elowen:[6,3,2],garrick:[1,1,0],rafe:[3,2,1]}};
const boonOf=n=>n?{might:(n+1)>>1,...(n>1?{tough:n>>1}:{})}:null;
for(const c in FAIR.SK){const[a,b,d]=FAIR.SK[c],by=(L,k)=>{if(k!==1)for(const s of L)if(s.pw)s.pw=Math.round(s.pw*k*100)/100};CLS[c].sk=CLS[c].sk.map(s=>({...s}));by(CLS[c].sk,a);if(FOOT[c]){FOOT[c].sk=FOOT[c].sk.map(s=>({...s}));by(FOOT[c].sk,a)}ADV[c].forEach((w,i)=>by([...w.kit.sk,w.sk],i?d:b))}
/* whatever somebody learns on a second path hits harder than what they knew before: than the best skill of the same reach, and than all of them together */
{const REACH={one:1,lane:.72,row:.62,all:.48},r_=s=>REACH[s.area]||1,top_=(L,f)=>Math.max(0,...L.map(f));for(const c in ADV){const B_=CLS[c].sk.filter(s=>s.pw>0&&!/pals|foes/.test(s.area));if(!B_.length)continue;const mean=B_.reduce((a,s)=>a+s.pw/r_(s),0)/B_.length;for(const w of ADV[c])for(const s of[...w.kit.sk,w.sk])if(s?.pw>0&&!/pals|foes/.test(s.area)){const same=top_(B_,q=>r_(q)===r_(s)?q.pw:0);s.pw=Math.round(Math.max(s.pw,same*1.12,mean*r_(s)*1.12)*100)/100}}}
for(const c in FAIR.UP){const[a,b,d]=FAIR.UP[c];for(const k of[CLS[c],FOOT[c]])if(k)k.boon=boonOf(a);[b,d].forEach((n,i)=>ADV[c][i].kit.boon=boonOf(n))}
/* a new class takes up a new weapon. w: its kind, when that changes, and with it what it beats; n: its name; f: what it does on top */
const ARMS={ren:[{n:"Twin swords",f:{crit:6}},{n:"Wide greatsword",f:{pierce:1}}],mira:[{n:"Sun lance",f:{hit:8}},{n:"Banner lance",f:{ward:1}}],doran:[{n:"Ice axe",f:{pierce:1}},{n:"Branch axe",f:{hide:1}}],
sylv:[{n:"Tall silver bow",f:{back:2}},{n:"Short teal bow",f:{hit:8}}],guard:[{n:"Sword and tower shield",f:{hide:1}},{w:"lance",n:"Spear and round shield",f:{first:2}}],isla:[{n:"Glass daggers",f:{crit:6}},{n:"Rose daggers",f:{hit:8}}],
tao:[{n:"Bronze fists",f:{crit:6}},{n:"Arm blades",f:{dodge:5}}],corvin:[{n:"Jagged scythe",f:{pierce:1}},{n:"Lantern scythe",f:{hit:8}}],celeste:[{n:"Star rapier and shield",f:{first:2}},{n:"Rapier and dagger",f:{dodge:5}}],
juno:[{n:"Long rifle",f:{back:2}},{n:"Pepper gun and sabre",f:{crit:6}}],hilda:[{w:"lance",n:"Sun spear and shield",f:{ward:1}},{n:"Two-handed hammer",f:{pierce:1}}],zeph:[{n:"Star sword",f:{crit:6}},{n:"Rune sword",f:{ward:1}}],
hunter:[{n:"Crossbow and falcon",f:{pierce:1}},{n:"Living bow",f:{dodge:5}}],ysra:[{n:"Katana and short sword",f:{crit:6}},{n:"Chained sickles",f:{first:2}}],odalys:[{n:"Five hidden weapons",f:{crit:6}},{n:"Green baton",f:{ward:1}}],
brannic:[{n:"Iron tonfa",f:{hide:1}},{n:"Stone gauntlets",f:{crit:6}}],casimir:[{n:"Banner glaive",f:{hit:8}},{n:"Twin black glaives",f:{first:2}}],sorrel:[{n:"Blossom fans",f:{ward:1}},{n:"Steel fans",f:{pierce:1}}],
cleric:[{n:"Star staff",f:{dodge:5}},{n:"Fire staff",f:{ward:1}}],mage:[{n:"Scorched book",f:{pierce:1}},{n:"Silver book and pen",f:{hit:8}}],alden:[{n:"Tournament lance",f:{pierce:1}},{w:"axe",n:"Halberd and road lantern",f:{hide:1}}],
runa:[{n:"Ice axe",f:{crit:6}},{w:"lance",n:"Barbed harpoon and rope",f:{hit:8}}],kesh:[{n:"Golden sabre",f:{crit:6}},{n:"Twin black sabres",f:{first:2}}],vesna:[{n:"Barbed lance",f:{pierce:1}},{n:"Whip sword",f:{hit:8}}],
elowen:[{w:"axe",n:"Morning star",f:{crit:6}},{n:"Thin curved sword",f:{dodge:5}}],garrick:[{n:"War hammer",f:{pierce:1}},{n:"Gryphon-beak pick",f:{ward:1}}],rafe:[{n:"Great steel claws",f:{crit:6}},{n:"Silver claws",f:{dodge:5}}]};
for(const c in ARMS)ARMS[c].forEach((a,i)=>{const w=ADV[c][i];w.arm=a;a.k=a.w||CLS[c].w;w.kit={...(w.kit||CLS[c]),w:a.k}});
const KINDS={sword:"Sword",lance:"Lance",axe:"Axe"},
  armTell=(w,c)=>`${w.arm.w?`${KINDS[w.arm.k]}, beats ${KIN_N[OVER[KIN[w.arm.k]]].toLowerCase()}. `:""}${tellsOf({f:{...w.arm.f,...w.kit.boon}})}`;

/* ---- the scenes. Twelve ways to win an argument, each told in the element, with the weapon and at the pace of whoever is telling it */
(()=>{
const B=Brush,PI=Math.PI,sin=Math.sin,cos=Math.cos,min=Math.min,max=Math.max,rnd=(a,b)=>a+Math.random()*(b-a),H=24;
const thing=(K,el,kind,o,ms)=>{const P=[];K.fx(ms,(k,g,t)=>{o.f?.(t,k);if(!(o.z>.03))return;const c=B.get(el,kind,o.n||0),A=(o.al??1)*min(1,k*12,(1-k)*9);if(o.tail){P.unshift([o.x,o.y,o.a||0]);if(P.length>10)P.pop();for(let i=min(P.length-1,o.tail*3);i>0;i-=3){g.globalAlpha=A*.24;B.put(g,c,P[i][0],P[i][1],o.z,o.z,P[i][2])}}g.globalAlpha=A;B.put(g,c,o.x,o.y,o.z,o.z,o.a||0)},null);return o};
const mid=T=>[T.reduce((a,t)=>a+t.x,0)/T.length,T.reduce((a,t)=>a+t.y,0)/T.length],ends=(K,d=60)=>{const X=K.T.map(t=>t.x),a=min(...X)-d,b=max(...X)+d;return K.s>0?[b,a]:[a,b]},pace=K=>K.T.length>4?.6:K.T.length>2?.8:1,
  go=async(K,x,y,ms,n=13)=>{K.P(n);K.dash(x,y,ms,n);await K.to(x,y,ms,.7)};
/* what each element sounds like, what it throws, and what it leaves where it lands */
const SND={violet:"flame",azure:"flame",crimson:"flame",fire:"flame",ice:"ice",bolt:"thunder",light:"holy",star:"stars",gilt:"holy",shade:"shade",lamp:"shade",leaf:"gale",petal:"gale",gale:"gale",ink:"gale",quake:"quake",steel:"sword",ward:"block",glass:"ice",wax:"bell",bash:"heavy"},
  SHOT={ice:"dart",steel:"dart",gilt:"dart",star:"blade",light:"blade",wax:"blade",violet:"flame",azure:"flame",fire:"flame",crimson:"flame",lamp:"flame",shade:"feather",leaf:"feather",gale:"feather",petal:"feather",ink:"feather",quake:"crag",bash:"crag",ward:"hex",glass:"glass",bolt:"dart"},
  own=el=>el==="glass"?"ward":el;
const say=(K,el,o)=>K.S(SND[el]||"force",o);
const lands=(K,el,t,z=1)=>{const x=t.x,y=t.y;
  if(/violet|azure|crimson|fire/.test(el))K.pyre(x,y+3,(K.T.length>2?92:116)*z,900);
  else if(/ice|glass/.test(el)){K.spike(x-10,y+2,1.05*z,-.24);K.spike(x+11,y+3,1.2*z,.2);K.shatter(x,y-H)}
  else if(el==="bolt"){for(const d of[-22,18])K.bolt(x+d,y-210,x+d*.2,y,380,d<0?4:2.4);K.crack(x,y,30*z)}
  else if(/light|star|gilt/.test(el)){K.pillar(x,y,11*z,460);for(let i=0;i<3;i++)K.star(x+rnd(-24,24),y-rnd(8,52),15,i*60)}
  else if(/shade|lamp/.test(el)){K.spike(x-9,y+2,.95*z,-.2);K.spike(x+10,y+3,1.1*z,.18);K.smoke(x,y);K.souls(x,y-18,K.v,4)}
  else if(el==="petal")K.petals(x,y-16,"#ff8ab0",22);else if(el==="leaf"){K.leaves(x,y-20,90,12,850);K.rock(x,y+3,.8)}
  else if(/gale|ink/.test(el)){K.wave(x+K.s*56,y-22,x-K.s*62,24*z,320);K.leaves(x,y-20,70,7,700)}
  else if(el==="ward")K.lances(x,y+3,5,.9);
  else{K.crack(x,y,38*z);for(const d of[-1,1])K.rock(x+d*15,y+3,.95*z)}};
const cut=(K,t,a,l=48,r=1.1)=>{K.cut(t.x,t.y-H,a,l,300);K.S("sword",{rate:r,every:0})},over=async(K,el,k=1)=>{const n=K.T.length;for(const t of K.T){lands(K,el,t,k);K.finish(t);await K.w(n>3?35:60)}};
const open=(K,el,L,d=.36)=>{K.el(own(el));K.look(L);K.dim(d)};
const F={
 // straight up, a held breath, and down on top of them
 async fall(K,el){const{T,s,v}=K,[cx,cy]=mid(T);open(K,el,[v,...T]);K.P(12);K.gather(260);await K.w(260);K.P(16);K.dust();K.S("swingbig",{rate:.9});const up=K.rise(108,300);await K.to(cx+s*22,cy+1,310);await up;for(const t of T)K.shadow(t.x,t.y,620);K.P(19);say(K,el,{rate:.8});K.S("charge",{rate:1.2});await K.w(330);
   K.P(17);for(let i=1;i<6;i++)K.ghost(17,v.x,v.y,{lift:108-i*19,at:i*16,a:.42});await K.fall(120);K.P(22);K.S("heavy",{rate:.65});K.quake(170);K.crack(cx,cy,T.length>1?60:46);for(const t of T){K.hit(t,0,2);K.push(t,14,240)}await K.w(210);K.P(7);K.S("great");for(const t of T)cut(K,t,-.5,56,.9);await K.w(90);await over(K,el,1.1);await K.w(400)},
 // the blow goes into the ground here, and comes out of the ground over there
 async surge(K,el){const{T,s,v}=K,[cx,cy]=mid(T),[a,b]=ends(K,70);open(K,el,[v,...T]);await go(K,a+s*8,cy+1,230);K.P(8);K.gather(320);K.S("charge",{rate:.7});await K.w(340);K.P(7);K.S("swingbig",{rate:.7});K.S("quake",{rate:.8,every:0});say(K,el,{rate:.75,every:0});K.crack(v.x-s*20,v.y,40);K.quake(150);
   const Q=[...T].sort((p,q)=>(q.x-p.x)*s),X=v.x-s*24;for(const t of T)K.wave(X,t.y-14,b,26,480);for(const[i,t]of Q.entries()){await K.w(i?90:150);lands(K,el,t,.8);K.hit(t,0,3);K.toss(t,30,420)}await K.w(260);
   K.P(20);K.S("swingbig",{rate:.85,every:0});K.moon(v.x-s*28,cy-H,60,s,360);for(const t of T){K.wave(X,t.y-26,b,32,340);K.hit(t,1,3)}await K.w(230);K.P(23);await over(K,el,1.1);K.quake(120);await K.w(380)},
 // in among them, and round, and round, and round
 async circle(K,el){const{T,s,v}=K,[cx,cy]=mid(T);open(K,el,[v,...T],.32);K.P(5);await K.w(150);await go(K,cx+s*12,cy+2,210);say(K,el,{rate:.9});for(let i=0;i<3;i++){K.P([20,6,20][i]);K.spin(1,210);K.S("swingbig",{rate:.85+i*.12,every:0});const r=58+i*20;K.moon(cx,cy-20-i*5,r,i%2?-s:s,330);for(const t of T){K.hit(t,i,5);K.motes(t.x,t.y-H,own(el),6);K.push(t,i%2?-8:8,180)}await K.w(215)}
   K.P(21);K.gather(300);K.S("charge",{rate:1.1});for(const t of T)K.toss(t,34,520);await K.w(330);K.P(7);K.S("great",{rate:.8});K.moon(cx,cy-H,112,s,480);for(const t of T)K.hit(t,3,5);await K.w(150);await over(K,el);K.quake(130);await K.w(250);K.P(23);await K.w(200)},
 // the wind picks them up. Everything after that happens in the air
 async spiral(K,el){const{T,s,v}=K,far=wpn(v.m).far;open(K,el,[v,...T]);K.P(33);K.gather(300);say(K,el,{rate:.8});await K.w(320);if(!far)await go(K,mid(T)[0]+s*50,mid(T)[1]+1,190);K.P(far?22:20);K.S("gale",{rate:1.2,every:0});for(const t of T){K.twister(t.x,t.y+4,108,1250);K.toss(t,60,1150)}
   for(let i=0;i<4;i++){for(const t of T){const y=t.y-H-t.h;K.cut(t.x,y,[.5,-.6,1.1,-.2][i],44,260);K.motes(t.x,y,own(el),7);K.hit(t,i,6)}K.S("sword",{rate:1+i*.1,every:0});if(!far){K.P([6,29,19,20][i]);v.x+=(i%2?1:-1)*7}await K.w(180)}
   K.P(21);await K.w(330);K.P(7);K.S("heavy",{rate:.7});for(const t of T){K.hit(t,4,6);K.crack(t.x,t.y,36)}K.quake(150);await K.w(110);await over(K,el,1.1);await K.w(420)},
 // the weapon goes up, the light goes down, and something answers
 async calling(K,el){const{T,s,v}=K,n=T.length>1?2:3,q=SHOT[el]||"dart",e=own(el);open(K,el,[v,...T],.5);K.P(33);K.S("charge",{rate:.8});await K.w(230);K.P(8);say(K,el,{rate:.7});K.star(v.x,v.y-72,24);K.glowUp(600);const L=[];
   for(const t of T)for(let i=0;i<n;i++){const o=thing(K,e,q,{x:t.x+(i-(n-1)/2)*26,y:t.y-150-(i%2)*18,z:0,a:q==="dart"||q==="blade"||q==="feather"?PI/2:0,n:q==="flame"?i*3:0},2500);L.push([o,t,i]);K.ease(k=>{o.z=(q==="crag"?.5:.95)*k},200)}K.look(T);await K.w(480);
   K.P(7);K.S("swingbig",{rate:.7});await Promise.all(L.map(async([o,t,i],j)=>{await K.w(i*150+(j%5)*24);const y=o.y,x=o.x;o.tail=2;await K.ease(k=>{o.y=y+(t.y-16-y)*k*k;o.x=x+(t.x-x)*k*.7},180);o.z=0;K.spark(t.x,t.y-14,11);K.S("lance",{rate:.9+i*.1,every:40});K.hit(t,i,n+1)}));K.quake(100);await K.w(200);K.P(22);await over(K,el,1.15);await K.w(420)},
 // one walk, one stroke. The rest is waiting for them to notice
 async sever(K,el){const t=K.T[0],{s,v}=K;open(K,el,[t],.58);await go(K,t.x+s*78,t.y+1,220,14);K.P(5);K.S("taut",{rate:.8});K.gather(420);await K.w(460);K.P(21);K.star(v.x-s*12,v.y-30,15);await K.w(170);K.P(13);K.S("dodge",{rate:1.3});const x0=v.x,x1=t.x-s*74;K.beam(x0,t.y-H,x1-s*30,t.y-H,5,520);for(let i=1;i<6;i++)K.ghost(13,x0+(x1-x0)*i/6,t.y+1,{at:i*12,a:.4});await K.to(x1,t.y+1,90,1);K.P(18);K.freeze(90);K.touch(t);await K.w(430);
   K.P(23);K.S("great",{rate:.75});say(K,el,{rate:1.1,every:0});K.line?.(t.x,t.y-H,-.5*s,86,44,560);for(const a of[-.5,.55])K.cut(t.x,t.y-H,a*s,66,460);K.hit(t,0,2);await K.w(190);lands(K,el,t,1.25);K.finish(t);await K.w(480)},
 // it does not break the first time. Nor the second
 async breaker(K,el){const t=K.T[0],{s,v}=K;open(K,el,[t],.3);await go(K,t.x+s*40,t.y+1,210);for(let i=0;i<3;i++){K.P([5,8,21][i]);await K.w(130+i*70);K.P([6,20,7][i]);K.S("heavy",{rate:1.05-i*.15,every:0});K.cut(t.x,t.y-H,[.3,-.4,1.3][i],46+i*8,300);K.crack(t.x,t.y,22+i*13);K.hit(t,i,5);K.push(t,8+i*4,200);K.quake(50+i*30);await K.w(130)}
   K.P(12);K.gather(300);say(K,el,{rate:.7});await K.w(320);K.P(16);K.S("swingbig",{rate:.8});K.toss(t,48,520);K.moon(t.x,t.y-34,62,s,360);K.hit(t,3,5);const up=K.rise(56,190);await up;K.P(17);await K.fall(110);K.P(22);K.S("heavy",{rate:.5});K.quake(200);K.crack(t.x,t.y,58);await K.w(70);lands(K,el,t,1.3);K.finish(t);await K.w(480)},
 // there, and back, and there, faster than they can turn round
 async crossing(K,el){const{T,s,v}=K,z=pace(K),[a,b]=ends(K,64),[,cy]=mid(T),n=T.length>1?3:4;open(K,el,[v,...T],.44);K.P(5);K.gather(240);say(K,el,{rate:1.1});await K.w(250);await go(K,a,cy+1,170);for(let i=0;i<n;i++){const to=i%2?a:b,y=cy+(i%2?7:-6);K.face(to);K.P([13,14,28,13][i]);K.dash(to,y,170*z,13);K.trail(v.x,y-H,to,y-H,7+i,360);K.S("dodge",{rate:1+i*.12,every:0});const run=K.to(to,y,175*z,1);for(const t of T){cut(K,t,[.5,-.5,.15,-1][i],46,1+i*.1);K.hit(t,i,n+1)}await run;K.P(18);await K.w(85*z)}
   K.face(mid(T)[0]);K.P(21);await K.w(260);K.P(23);K.S("great");for(const t of T)for(const d of[-1,1])K.cut(t.x,t.y-H,.75*d,58,420);await K.w(80);await over(K,el,1.05);await K.w(400)},
 // three fans of whatever comes to hand, each wider than the last
 async volley(K,el){const{T,s,v}=K,q=SHOT[el]||"dart",e=own(el),spin=q==="flame"||q==="crag";open(K,el,[v,...T],.36);K.P(16);await K.hop(v.x+s*16,v.y,230,28,14);for(let r=0;r<3;r++){K.P(21);await K.w(r?110:220);K.P(r===2?22:[6,29][r]);say(K,el,{rate:.9+r*.12,every:0});const x0=v.x-s*18,y0=v.y-H,m=3+r;K.star(x0,y0,15+r*3);await Promise.all(Array.from({length:m},async(_,i)=>{const t=T[(i+r)%T.length],u=i-(m-1)/2,o=thing(K,e,q,{x:x0,y:y0,z:q==="crag"?.42:.85,a:0,n:i*2%12,tail:2},460);await K.w(i*18);
      await K.ease(k=>{const x=x0+(t.x-x0)*k,y=y0+(t.y-H-y0)*k+sin(k*PI)*u*26;o.a=spin?k*5:Math.atan2(y-o.y,x-o.x);o.x=x;o.y=y},220);o.z=0;K.spark(t.x,t.y-H,9)}));for(const t of T){K.hit(t,r,4);K.push(t,6,160)}}
   await K.w(120);await over(K,el,1.1);K.quake(110);K.P(23);await K.w(400)},
 // one line of light, from one end of the field to the other
 async snipe(K,el){const{T,s,v}=K,y=T[0].y-H,[,b]=ends(K,140);open(K,el,[v,...T],.56);K.P(14);await K.to(v.x+s*14,v.y,190);K.P(21);const x0=v.x-s*20,y0=v.y-H;K.S("taut",{rate:.7});K.thread(x0,y0,T[0].x,y,620);K.gather(480);await K.w(560);K.star(x0,y0,20);await K.w(110);K.P(22);K.S(/gilt|fire/.test(el)?"gun":"bow",{rate:.6});K.S("force",{rate:1.2});K.beam(x0,y0,b,y,13,560);K.freeze(80);for(const t of T){K.star(t.x,t.y-H,24);K.hit(t,0,2);K.push(t,20,320)}K.quake(110);await K.w(300);K.P(23);await over(K,el,1.05);await K.w(420)},
 // three small ones to hold them where they are, and then the one that was meant
 async mark(K,el){const t=K.T[0],{s,v}=K,q=SHOT[el]||"dart",e=own(el);open(K,el,[v,t],.48);K.P(16);await K.hop(v.x+s*12,v.y-2,220,26,14);const x0=()=>v.x-s*18,fly=async(z,ms,h,X,Y)=>{const a0=x0(),b0=v.y-H,o=thing(K,e,q,{x:a0,y:b0,z,a:0,tail:3},ms+140);await K.ease(k=>{const x=a0+(X-a0)*k,y=b0+(Y-b0)*k-sin(k*PI)*h;o.a=Math.atan2(y-o.y,x-o.x);o.x=x;o.y=y},ms);o.z=0;K.spark(X,Y,10)};
   for(let i=0;i<3;i++){K.P([6,29,6][i]);say(K,el,{rate:1.1+i*.1,vol:.7,every:0});await fly(q==="crag"?.4:.7,190,[34,-14,20][i],t.x+[-9,9,0][i],t.y-[14,30,40][i]);K.hit(t,i,5);await K.w(50)}K.P(21);K.gather(380);K.look([t]);K.S("charge",{rate:1.1});await K.w(420);K.P(22);say(K,el,{rate:.65,every:0});K.beam(x0(),v.y-H,t.x,t.y-H,9,320);await fly(q==="crag"?.8:1.6,150,0,t.x,t.y-H);K.freeze(80);K.push(t,24,340);K.quake(120);lands(K,el,t,1.2);K.finish(t);await K.w(520)},
 // up they all go, out of sight. Count to one
 async rain(K,el){const{T,s,v}=K,q=SHOT[el]||"dart",e=own(el),N=min(24,10+T.length*3);open(K,el,[v,...T],.44);K.P(16);K.S("wings",{rate:1});await K.rise(44,230);K.P(19);say(K,el,{rate:1.2});K.star(v.x-s*10,v.y-96,20);for(let i=0;i<5;i++)K.beam(v.x-s*8,v.y-80,v.x-s*(20+i*22),v.y-250,4,320);await K.w(190);await K.fall(170);K.P(23);K.look(T);await K.w(150);
   const J=Array.from({length:N},async(_,i)=>{await K.w(i*32);const t=T[i%T.length],X=t.x+rnd(-24,24),Y=t.y-rnd(2,18),x=X+s*70,y=Y-200,o=thing(K,e,q,{x,y,z:q==="crag"?.34:.72,a:Math.atan2(Y-y,X-x),n:i%12,tail:2},420);if(q==="flame")o.a=.35*s;if(i%4===0)say(K,el,{rate:1.4,vol:.4,every:60});await K.ease(k=>{o.x=x+(X-x)*k;o.y=y+(Y-y)*k},210);o.z=0;K.spark(X,Y,8)});for(let r=0;r<3;r++){await K.w(270);for(const t of T)K.hit(t,r,4)}await Promise.all(J);K.P(22);await over(K,el);K.quake(120);await K.w(420)},
 // they turn round whoever called them, once for luck, and then each of them has somewhere to be
 async orbit(K,el){const{T,s,v}=K,q=SHOT[el]||"dart",e=own(el),n=max(5,min(8,T.length+3)),L=[],c={r:0,a:0,on:1};open(K,el,[v,...T],.46);K.P(33);say(K,el,{rate:.8});for(let i=0;i<n;i++){const o=thing(K,e,q,{x:v.x,y:v.y-30,z:0,a:0,n:i%12},2600);o.f=t=>{if(!o.out){const w=t*.0052+i*2*PI/n;o.x=v.x+cos(w)*c.r;o.y=v.y-30+sin(w)*c.r*.42;o.z=(q==="crag"?.34:.62)*(c.r/46)*(1+sin(w)*.18);o.a=q==="flame"?0:w+PI/2;if(q==="flame")o.n=((t/60|0)+i*2)%12}};L.push(o)}
   await K.ease(k=>{c.r=46*k},380);K.gather(300);K.P(8);await K.w(330);K.P(22);K.S("force",{rate:1.1});K.look(T);await Promise.all(L.map(async(o,i)=>{await K.w(i*62);const t=T[i%T.length],x=o.x,y=o.y,h=(i%2?1:-1)*(22+i*5);o.out=1;o.tail=2;K.S("magic",{rate:1.1+i*.06,vol:.5,every:40});await K.ease(k=>{const X=x+(t.x-x)*k,Y=y+(t.y-H-y)*k+sin(k*PI)*h;if(q!=="flame")o.a=Math.atan2(Y-o.y,X-o.x);o.x=X;o.y=Y},230);o.z=0;K.spark(t.x,t.y-H,10);const m=Math.floor(n/T.length)+1;K.hit(t,min(m-1,Math.floor(i/T.length)),m+1)}));
   await K.w(170);K.P(7);await over(K,el,1.1);await K.w(420)}};
Object.assign(F,{
 // one blow that does not stop: it leaves the weapon and rolls over the whole field, and they go down in the order it reaches them
 async sweep(K,el){const{T,s,v}=K,[cx,cy]=mid(T),[a,b]=ends(K,64);open(K,el,[v,...T],.4);await go(K,a+s*18,cy+1,230);K.P(5);K.gather(380);K.S("charge",{rate:.8});await K.w(200);K.P(21);K.star(v.x+s*20,v.y-30,16);await K.w(210);K.P(6);K.S("swingbig",{rate:.75});say(K,el,{rate:.85,every:0});
   const Q=[...T].sort((p,q)=>(q.x-p.x)*s),x0=v.x-s*20,L=Math.abs(b-x0),ms=max(420,min(640,L*2.4));for(const[i,z]of[[0,1],[1,.8]]){K.w(i*170).then(()=>{K.wave(x0,cy-24,b,(i?30:44)*z,ms);if(!i)K.moon(v.x-s*26,cy-H,64,s,340)})}
   await Promise.all(Q.map(async t=>{const d=min(1,Math.abs(t.x-x0)/L)*ms;await K.w(d*.92);cut(K,t,-.35*s,54,1);K.hit(t,0,2);K.push(t,16,260);K.motes(t.x,t.y-H,own(el),8);await K.w(180);K.hit(t,1,2)}));K.P(7);K.S("great",{rate:.9});K.moon(v.x-s*30,cy-H,78,-s,380);await K.w(130);
   for(const t of Q){lands(K,el,t,.95);K.finish(t);await K.w(45)}K.quake(110);K.P(23);await K.w(400)},
 // first only a small light at everybody's feet. Then all of it at once
 async bloom(K,el){const{T,s,v}=K,e=own(el);open(K,el,[v,...T],.48);K.P(33);K.gather(520);say(K,el,{rate:1.2,vol:.7});await K.w(240);for(const[i,t]of T.entries()){K.crack(t.x,t.y+1,16);K.motes(t.x,t.y-4,e,8);K.star(t.x,t.y-6,11);K.S("magic",{rate:1+i*.09,vol:.5,every:0});await K.w(T.length>4?55:85)}
   K.P(8);K.S("charge",{rate:1.25});K.look(T);for(let i=0;i<4;i++){for(const t of T)K.motes(t.x+rnd(-16,16),t.y-2,e,4);await K.w(85)}K.P(7);K.S("force",{rate:.75});say(K,el,{rate:.7,every:0});K.quake(150);for(const t of T){lands(K,el,t,1.1);K.toss(t,38,540);K.hit(t,0,3)}await K.w(230);for(const t of T)K.hit(t,1,3);await K.w(200);
   K.P(22);K.S("great",{rate:.9});for(const t of T)for(const d of[-1,1])K.cut(t.x,t.y-H-(t.h||0),.8*d,50,320);await K.w(110);for(const t of T){K.spark(t.x,t.y-H,14);K.finish(t)}K.P(23);await K.w(420)},
 // from one to the next to the next, never stopping, and only then does any of them notice
 async herd(K,el){const{T,s,v}=K,far=wpn(v.m).far,Q=[...T].sort((p,q)=>(q.x-p.x)*s||p.y-q.y),z=T.length>4?.72:T.length>2?.86:1;open(K,el,[v,...T],.42);K.P(5);K.gather(220);say(K,el,{rate:1.15});await K.w(230);
   for(const[i,t]of Q.entries()){const y=t.y+(i%2?6:-5),x=t.x-s*34,x0=v.x,y0=v.y;K.face(x);K.P([13,14][i%2]);K.dash(x,y,150*z,13);K.S("dodge",{rate:1+i*.1,every:0});K.trail(x0,y0-H,x,y-H,8,360);await K.to(x,y,155*z,1);K.P([6,20,29,7][i%4]);cut(K,t,[.5,-.6,.2,-.95][i%4],54,1+i*.07);K.hit(t,0,2);K.push(t,9,170);await K.w(78*z)}
   const l=Q.at(-1);K.face(l.x);K.P(18);K.dust();K.S("taut",{rate:1.1});await K.w(330);K.P(23);K.S("great");for(const[i,t]of Q.entries()){for(const d of[-1,1])K.cut(t.x,t.y-H,.8*d,58,400);K.hit(t,1,2);lands(K,el,t,.95);K.finish(t);await K.w(40)}K.quake(100);await K.w(420)},
 // into the middle of them from above, and the ground passes it on
 async roof(K,el){const{T,s,v}=K,[cx,cy]=mid(T);open(K,el,[v,...T],.34);K.P(12);K.gather(240);await K.w(240);K.P(16);K.dust();K.S("swingbig",{rate:.9});const up=K.rise(84,250);await K.to(cx+s*16,cy+2,270);await up;K.shadow(cx,cy,360);K.P(19);K.S("charge",{rate:1.2});await K.w(190);K.P(17);await K.fall(110);K.P(22);K.S("heavy",{rate:.6});K.S("quake",{rate:.9,every:0});say(K,el,{rate:.75,every:0});K.quake(190);K.crack(cx,cy,62);
   const D=T.map(t=>[t,Math.hypot(t.x-cx,(t.y-cy)*1.8)]).sort((p,q)=>p[1]-q[1]);for(const d of[-1,1])K.wave(cx,cy-10,cx+d*150,22,420);await Promise.all(D.map(async([t,d])=>{await K.w(min(320,d*2.1));K.rock(t.x,t.y+3,.8);K.hit(t,0,3);K.toss(t,30,430)}));await K.w(220);K.P(20);K.spin(1,220);K.S("swingbig",{rate:.8,every:0});K.moon(cx,cy-H,96,s,400);for(const t of T)K.hit(t,1,3);await K.w(230);K.P(7);await over(K,el,1.05);K.quake(110);await K.w(400)}});
for(const c in CROWD)for(const k of[c,c+"_f"])if(k===c||SHOWS[k])(SHOWS[k]??={}).crowd=K=>F[CROWD[c][2]](K,CROWD[c][0]);
for(const c in KIT)KIT[c].forEach((k,i)=>{const o=SHOWS[c+"_a"+i]??={};k.slice(3).forEach((l,j)=>{if(F[l[1]]&&!o["v"+j])o["v"+j]=K=>F[l[1]](K,k[0])})});
// the pictures these scenes throw are painted before the fight
B.extra.push(()=>Props.cast.flatMap(m=>{const w=CROWD[m.cls],k=KIT[m.cls]?.[m.adv]||(w&&!rankOf(m)?[w[0],"","",[w[1],w[2]]]:null);if(!k||!k.slice(3).some(l=>/calling|volley|mark|rain|orbit/.test(l[1])))return[];const q=SHOT[k[0]]||"dart";return Array.from({length:q==="flame"?12:q==="glass"?3:1},(_,n)=>[own(k[0]),q,n])}));
window.KITSCENES=F})();
