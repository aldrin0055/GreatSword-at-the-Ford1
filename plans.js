"use strict";
/* Orders for one fighter: up to four rules, read from the top each time it is their turn. do: what; when: only if this is true; aim: at whom.
   The first rule that fits is carried out. If none does, they decide for themselves. */
const PLAN_MAX=4;
const WHENS={
  // about themselves
  hi:{g:"Themselves",n:"I'm over half health",s:"HP over 50%",d:"Only while they have more than half their health left.",f:(a,c)=>c.hp[a.id]>a.max*.5},
  lo:{g:"Themselves",n:"I'm under half health",s:"HP under 50%",d:"Only once they are badly hurt.",f:(a,c)=>c.hp[a.id]<=a.max*.5},
  first:{g:"Themselves",n:"My first action",s:"First action",d:"Only the first time they act in a battle.",f:(a,c)=>c.ap[a.id]>=cls(a).ap+fx(a,"ap")},
  last:{g:"Themselves",n:"My last action",s:"Last action",d:"Only when this is the last action they have left.",f:(a,c)=>c.ap[a.id]===1},
  lit:{g:"Themselves",n:"My aura is burning",s:"Aura burning",d:"Only once their aura is full and lit.",f:(a,c)=>!!c.lit?.[a.id]},
  // about the enemy
  many:{g:"Enemies",n:"3 or more standing",s:"3+ enemies",d:"Only while at least three enemies are standing.",f:(a,c)=>c.foes.length>2},
  few:{g:"Enemies",n:"1 or 2 standing",s:"1-2 enemies",d:"Only when one or two enemies are left.",f:(a,c)=>c.foes.length<3},
  col:{g:"Enemies",n:"2 or more in one column",s:"Full column",d:"Good for skills that hit a whole column.",f:(a,c)=>[0,1,2].some(k=>c.foes.filter(y=>colOf(y)===k).length>1)},
  row:{g:"Enemies",n:"2 or more in one line",s:"Full line",d:"Good for skills that hit a whole line, which is three rows deep.",f:(a,c)=>linesOf(c.foes)[0]?.length>1},
  wind:{g:"Enemies",n:"Their leader winds up a great blow",s:"Great blow coming",d:"Only while a boss is preparing the attack that marks your fighters.",f:(a,c)=>c.wind},
  // about friends
  hurt:{g:"Friends",n:"Someone is under half health",s:"Friend hurt",d:"Only when somebody else in the squad is badly hurt.",f:(a,c)=>c.pals.some(m=>m!==a&&c.hp[m.id]<=m.max*.5)},
  fell:{g:"Friends",n:"Someone has fallen",s:"Friend fallen",d:"Only after somebody in the squad has gone down.",f:(a,c)=>c.pals.length<c.start},
  alone:{g:"Friends",n:"I'm the last one standing",s:"Alone",d:"Only when everyone else in the squad is down.",f:(a,c)=>c.pals.length<2},
  r1:{g:"Round",n:"First round",s:"Round 1",d:"Only in the first of the three rounds.",f:(a,c)=>c.turn===0},
  r3:{g:"Round",n:"Last round",s:"Round 3",d:"Only in the third and last round.",f:(a,c)=>c.turn===2}};
/* aim: s sorts the targets, best first; f leaves some out, and the rule is skipped if nobody is left */
const AIMS={
  low:{g:"Health",n:"Lowest health",s:"Lowest HP",d:"Whoever has the least health left. Good for finishing people off.",s_:(a,y,c)=>-c.hp[y.id]},
  high:{g:"Health",n:"Highest health",s:"Highest HP",d:"Whoever has the most health left.",s_:(a,y,c)=>c.hp[y.id]},
  pct:{g:"Health",n:"Most badly hurt",s:"Most hurt",d:"Whoever has lost the largest share of their health.",s_:(a,y,c)=>-c.hp[y.id]/y.max},
  half:{g:"Health",n:"Under half health only",s:"Under 50%",d:"Only people under half health. The rule is skipped if there are none.",f:(a,y,c)=>c.hp[y.id]<=y.max*.5},
  full:{g:"Health",n:"Unhurt only",s:"Unhurt",d:"Only people who haven't been hurt yet. The rule is skipped if there are none.",foe:1,f:(a,y,c)=>c.hp[y.id]>=y.max},
  soft:{g:"Strength",n:"Weakest defence",s:"Least defence",d:"Whoever has the lowest defence.",foe:1,s_:(a,y)=>-y.def},
  strong:{g:"Strength",n:"Hardest hitter",s:"Strongest",d:"Whoever has the most strength.",s_:(a,y)=>y.str},
  quick:{g:"Strength",n:"Fastest",s:"Fastest",d:"Whoever has the most speed.",s_:(a,y)=>y.spd},
  lead:{g:"Strength",n:"The leader",s:"Leader",d:"The squad's leader first, then anyone.",s_:(a,y,c)=>+c.heads.includes(y)},
  weak:{g:"Kind",n:"Weak to my weapon",s:"My weapon wins",d:"Swords beat axes, axes beat lances, lances beat swords. Shots beat magic, magic beats fists and claws, fists and claws beat shots. Skipped if nobody fits.",foe:1,f:(a,y)=>beats(cls(a).w,cls(y).w)},
  open:{g:"Health",n:"Guard broken",s:"Guard broken",d:"Whoever's guard is broken first, then whoever is closest to it.",foe:1,s_:(a,y,c)=>(c.open[y.id]?10:0)-c.gd[y.id]},
  far:{g:"Kind",n:"Bows, guns and magic",s:"Ranged first",d:"People who fight from a distance first, then anyone.",s_:(a,y)=>+!!wpn(y).far},
  fly:{g:"Kind",n:"Flyers",s:"Flyers first",d:"People in the air first, then anyone. Bows and guns hurt them more.",s_:(a,y)=>+!!(cls(y).fly||y.cls==="gloombat")},
  front:{g:"Place",n:"Front column",s:"Front",d:"Whoever stands furthest forward.",s_:(a,y)=>-colOf(y)},
  back:{g:"Place",n:"Back column",s:"Back",d:"Whoever stands furthest back. Fighters on foot can still only reach the front.",s_:(a,y)=>colOf(y)},
  lane:{g:"Place",n:"My own lane",s:"My lane",d:"Whoever stands in the same lane.",s_:(a,y)=>-Math.abs(laneOf(y)-laneOf(a))}};
/* everything this fighter could be told to do */
const dos=m=>{const far={row:"a whole column",one:"one enemy",all:"every enemy",lane:"a whole lane"},L=cls(m).w==="staff"
  ?[{k:"heal",n:"Heal",ic:"mend",d:"Heals one friend. Uses 1 action."},{k:"bless",n:"Bless",ic:"hymn",d:"Strengthens the whole squad, once a battle. Uses 1 action."}]
  :[...(cls(m).w==="fan"?[{k:"breeze",n:"Soft Wind",ic:"mend",d:"Heals everyone in the squad who is hurt. Uses 1 action."}]:[]),...[...cls(m).sk,...picks(m).flatMap(o=>o.sk||[])].map(s=>honed(m,s)).map(s=>({k:"s:"+s.n,n:artOf(m,s),ic:"special",sk:s,d:`${s.pw?`Hits ${far[s.area]} with ${Math.round(s.pw*100)}% power`:s.area==="foes"?"For all enemies":"For the whole squad"}${twist(s.f).map(t=>", "+t).join("")}${thenTell(s)}. Uses ${s.ap} action${s.ap>1?"s":""}.`})),
    {k:"hit",n:"Plain attack",ic:"fight",d:"One enemy. Uses only 1 action, so they can act more often."},...(wpn(m).far?[]:[{k:"clash",n:"Clash",ic:"counter",d:"Locks weapons with the enemy facing them in the same row. The stronger one wins and hits half as hard again. Skipped if nobody faces them."}]),{k:"team",n:"Team combo",ic:"pincer",d:"Starts a team combo with neighbours who can still act, up to twice a battle. The enemy squad may answer: then it becomes a team clash, and the stronger side breaks through."}];
  return[...L,{k:"any",n:"Best move",ic:"dice",d:"They choose what to do. You choose when, and at whom."}]};
// plans written before the skills were renamed still find them
const WAS={"Eye of the Tempest":"Blue Fuse","Thunder Spiral":"Blue Spiral","Thunder Crossing":"Blue Crossing","Violet Fuse":"Blue Fuse","Violet Spiral":"Blue Spiral","Violet Crossing":"Blue Crossing","Nine Shadows":"Knife Weather","Falling Alphabet":"Season of Swords","Gravity Rune":"Borrowed Lightning","Stormfall":"Heavy Weather","Skylight":"Ribbon of Morning","Falling Dawn":"Seven Feathers","Death from Above":"The Long Fall","Ember Pass":"Cinder Pass","Jungle Ambush":"Tall Grass","Judgement":"Noon Bell","Lance Charge":"The Long Road","Thundering Ride":"Falling Standard","Rage Whirl":"Stormwake","Earth Crusher":"Fallen Gate","Pillar Charge":"Red Comet","Skyfall Lance":"Heron Dive","Earthquake":"Fault Walker","Skyfall Axe":"Treefeller","Falling Rain":"Thousand Leaves","Charged Shot":"Silver Thread","Vanishing Cuts":"Knife Weather","Hundred Fists":"Mountain Echo","Grim Harvest":"Crow Harvest","Soul Rend":"Last Toll","Piercing Star":"Needle Waltz","Silver Rain":"Mirror Petals","Piercing Round":"Ricochet Parade","Bullet Storm":"Six Goodbyes","Falling Star":"Falling Alphabet","Star Pillar":"Gravity Rune","Meteor":"Violet Hour","Winter Howl":"Avalanche Run","Snow Pounce":"Two Hungers","Moonlit Fury":"Moon Debt"};
// and so do orders given before somebody took up another class: the skill in the same place answers to the old name
const heir=(m,k)=>{if(!k?.startsWith("s:"))return;const n=k.slice(2),L=[CLS[m.cls],FOOT[m.cls],...(ADV[m.cls]||[]).map(w=>w.kit)];for(const c of L){const i=c?.sk?c.sk.findIndex(s=>s.n===n):-1,s=i>=0&&cls(m).sk[i];if(s&&s.n!==n)return dos(m).find(d=>d.k==="s:"+s.n)}};
const doOf=(m,k)=>dos(m).find(d=>d.k===k)||(k?.startsWith("s:")&&WAS[k.slice(2)]?dos(m).find(d=>d.k==="s:"+WAS[k.slice(2)])||heir(m,"s:"+WAS[k.slice(2)]):heir(m,k));
// what a guard steps in for, and what a duellist answers
const CARE={cover:{any:["Anyone","Steps in for any friend close by."],weak:["The hurt","Saves the move for friends under half health."],key:["Leader and back line","Saves the move for the leader, healers, archers and mages."],no:["Nobody","Never steps in."]},
  riposte:{any:["Always","Strikes back at the first blow from close by."],safe:["While healthy","Strikes back only while over half health."],low:["When hurt","Saves the move until under half health."],no:["Never","Never strikes back."]}};
const caresFor=(g,d,hp,lead)=>{const k=g.care||"any";return k==="any"||k==="weak"&&hp[d.id]<=d.max*.5||k==="key"&&(d===lead||!!wpn(d).far)};
const answers=(m,hp)=>{const k=m.care||"any",half=hp[m.id]<=m.max*.5;return k==="any"||k==="safe"&&!half||k==="low"&&half};
/* ready-made orders to start from */
const READY=m=>{if(cls(m).w==="staff")return{
    "Healer":[{do:"heal",when:"hurt",aim:"pct"},{do:"bless"},{do:"heal",aim:"pct"}],"Blesser":[{do:"bless"},{do:"heal",aim:"pct"}],"Bodyguard":[{do:"heal",aim:"lead"},{do:"bless"}]};
  if(cls(m).w==="fan")return{"Healer":[{do:"breeze",when:"hurt"},{do:"any"}],"Dancer":[{do:"s:Swallow's Return"},{do:"any"}],"Fighter":[{do:"s:Orchard Wind",when:"many"},{do:"any",aim:"half"}]};
  return{"Finisher":[{do:"any",aim:"half"}],
  "Hunter":[{do:"any",aim:"far"}],
  "Slayer":[{do:"any",aim:"strong"}],
  "Team player":[{do:"team",when:"first"},{do:"any",when:"hurt",aim:"strong"},{do:"team"}]}};
// orders can outlive a skill that was swapped away, so only rules that still make sense count
const planOf=m=>(Array.isArray(m.plan)?m.plan:[]).filter(r=>r&&doOf(m,r.do)).slice(0,PLAN_MAX);
