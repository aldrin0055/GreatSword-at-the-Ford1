"use strict";
/* Masteries, learned in the tower: each changes one of a hero's own skills for the rest of the climb.
   [which skill, name, what changes]. pw: more power, f: something it also does, ap: what it costs, then: a second strike afterwards.
   A mastery without a skill (null) is a lasting habit instead. */
const HONE_MAX=3,HONE=(()=>{const then=(to,pw,an="attack3")=>({then:{to,pw,an}}),pw=(n,f)=>({pw:n,f}),f=f=>({f});return{
  ren:[[0,"Eye of the Storm",{f:{ward:2},pw:.15}],[0,"Storm Turns Back",then("next",.7,"attack4")],[1,"The Gate Falls Twice",then("same",.6)],[1,"Rubble",then("col",.4,"combo2")]],
  mira:[[0,"Comet's Tail",then("same",.55,"attack2")],[0,"Hotter Than Red",f({burn:2})],[1,"Whole Flock",then("lane",.55,"combo")],[1,"Light Landing",{ap:1,pw:-.2}]],
  doran:[[0,"Aftershock",then("all",.3,"attack4")],[0,"Broken Ground",f({chill:2})],[1,"Timber!",then("lane",.55,"combo2")],[1,"Second Swing",pw(.35)]],
  sylv:[[0,"Late Autumn",pw(.2,{burn:1})],[0,"One Leaf Left",then("next",.8,"attack2")],[1,"Pulled Tight",f({stun:1})],[1,"Loose Thread",then("lane",.6,"attack3")]],
  guard:[[0,"Through the Gate",then("lane",.6,"attack2")],[0,"Behind My Shield",f({ward:2,breath:2})],[0,"Quick Shove",{ap:1,pw:-.15}],[null,"Third Shield",{pp:1,raise:1}]],
  isla:[[0,"Knife Storm",then("col",.5,"attack4")],[0,"Every Pocket",pw(.35)],[0,"Leave One In",f({burn:3})],[null,"Second Shadow",{dodge:8,crit:8}]],
  tao:[[0,"Second Echo",then("same",.6,"combo2")],[0,"Echo Down the Valley",then("lane",.55,"attack4")],[0,"Bone Deep",f({burn:2,chill:1})],[null,"Answering Fist",{pp:1,pierce:2}]],
  corvin:[[0,"Fat Crows",f({leech:3})],[0,"Whole Murder",then("all",.35,"attack3")],[1,"Toll Again",then("next",.75,"attack4")],[1,"Everyone Hears It",f({chill:2,stun:1})]],
  celeste:[[0,"One More Turn",then("next",.7,"combo2")],[0,"Fine Needles",f({burn:2})],[1,"Broken Mirror Dance",then("col",.5,"attack4")],[1,"Short Step",{ap:1,pw:-.2}]],
  juno:[[0,"Bounces Twice",then("next",.7,"attack3")],[0,"Hollow Points",f({burn:2,chill:1})],[1,"Seventh Goodbye",then("same",.65,"attack2")],[1,"To Whom It May Concern",then("all",.3,"combo")]],
  hilda:[[0,"One O'Clock",then("same",.6,"attack3")],[0,"Warm Light",f({breath:4})],[0,"Ringing Ears",f({stun:1})],[null,"Standing Order",{pp:1,aura:1}]],
  zeph:[[0,"Late Season",then("next",.8,"attack3")],[1,"Never Given Back",f({again:1,leech:4})],[1,"Forked Lightning",then("lane",.55,"attack4")],[2,"Then Frost Again",then("same",.6,"attack2")]],
  hunter:[[0,"And Four",then("same",.55,"attack2")],[0,"Traps for Everyone",then("col",.5,"attack3")],[0,"Quick Snare",{ap:1,pw:-.15}],[null,"Knows the Ground",{hit:12,crit:8}]],
  cleric:[[null,"Overflowing Light",{choir:3}],[null,"Steady Hands",{mend:6}],[null,"Prayer Before Battle",{raise:2}],[null,"Quiet Strength",{pulse:3,ap:1}]],
  sorrel:[[0,"Ripe Orchard",f({breath:4})],[0,"Falling Fruit",f({burn:1,chill:1})],[1,"Two Swallows",then("next",.8,"attack3")],[null,"Wider Sleeves",{choir:3,dodge:6},"Soft Wind heals 3 more, and +6% dodge."]],
  ysra:[[0,"The Line Beyond",then("all",.35,"attack3")],[0,"Quieter Still",pw(.3)],[1,"Fourth Breath",then("same",.65,"attack2")],[1,"Held Breath",f({last:1.4,ward:1})]],
  odalys:[[0,"Bottom Drawer",then("next",.9,"attack4")],[0,"All of It, Sharpened",pw(.2,{chill:1})],[1,"Nor This One",then("lane",.6,"attack3")],[1,"Borrow Mine",f({haste:1})]],
  brannic:[[0,"Lantern in Every Face",f({chill:2})],[0,"Second Round",then("next",.8,"attack2")],[1,"I Said Closed",then("same",.65,"attack4")],[1,"Everybody Out",then("col",.5,"attack3")]],
  casimir:[[0,"Scenic Route",then("next",.75,"attack4")],[0,"Muddy Boots",f({chill:2})],[1,"Reply Requested",then("same",.6,"attack2")],[1,"Express",{ap:1,pw:-.2}]],
  mage:[[0,"Violet Midnight",pw(.25,{burn:1})],[1,"Sixth Moon",then("next",.85,"attack3")],[2,"Lanterns Break",f({burn:2})],[2,"One Lantern Kept",then("same",.8,"attack2")]],
  alden:[[0,"The Road Back",then("next",.7,"attack2")],[0,"Clear the Way",f({chill:1,burn:1})],[1,"Raise It Again",f({ward:2,breath:3})],[1,"Planted Deep",pw(.35)]],
  runa:[[0,"Snowed Under",f({burn:1,chill:1})],[0,"The Wolf Goes Back",then("next",.75,"attack3")],[1,"Third Hunger",then("same",.6,"attack4")],[1,"Shared Meal",f({breath:4})]],
  kesh:[[0,"Taller Grass",then("col",.5,"attack3")],[0,"Pounce Again",then("next",.75,"attack4")],[0,"Go for the Throat",f({burn:2,again:1})],[null,"Tail Up",{pp:1,crit:8}]],
  vesna:[[0,"Crater",then("col",.5,"attack2")],[0,"Longer Fall",pw(.35)],[1,"Second Pass",then("all",.38,"attack3")],[1,"Nothing but Cinders",f({burn:2})]],
  elowen:[[0,"Bow on Top",then("next",.75,"attack2")],[0,"Morning for Everyone",f({breath:4})],[1,"Eighth Feather",then("same",.6,"attack3")],[1,"Soft Landing",f({ward:2,haste:1})]],
  garrick:[[0,"Heavier Weather",pw(.3)],[0,"Hail",then("all",.32,"attack3")],[0,"Under the Wing",f({breath:3,ward:1})],[null,"Roost",{pp:1,raise:1}]],
  rafe:[[0,"With Interest",then("same",.65,"attack4")],[0,"Everyone Pays",then("lane",.55,"combo2")],[0,"Full Moon Rates",f({leech:5,burn:1})],[null,"Off the Chain",{rage:4}]]}})();
const HTO={same:"strikes the same enemy again",next:"strikes the weakest other enemy",lane:"strikes the rest of that line",col:"strikes the rest of that column",all:"strikes everyone else"};
// one entry of a hero's list; the fifth belongs to the skill of their advanced class
const honeOf=(m,i)=>i===4?rankOf(m)?.sk&&["rank","Perfect "+rankOf(m).sk.n,{pw:.35}]:HONE[m.cls]?.[i],honesOf=m=>(m.hone||[]).map(i=>honeOf(m,i)).filter(Boolean);
const honeSk=(m,h)=>h[0]==="rank"?rankOf(m).sk:h[0]===null?null:cls(m).sk[h[0]];
/* a skill as this hero does it now. The name stays, so its scene and its place in a plan stay too */
const honed=(m,s)=>{if(!s||!m.hone?.length)return s;const L=honesOf(m).filter(h=>honeSk(m,h)?.n===s.n);if(!L.length)return s;const o={...s,f:{...s.f},hn:L.length};
  for(const h of L){const q=h[2];if(q.pw)o.pw+=s.pw*q.pw;if(q.ap)o.ap=q.ap;if(q.then)(o.then??=[]).push({...q.then,n:h[1]});for(const k in q.f||{})o.f[k]=/^(stun|haste|again)$/.test(k)?1:k==="last"?Math.max(o.f.last||0,q.f[k]):(o.f[k]||0)+q.f[k]}return o};
const honeTell=h=>{const q=h[2];if(h[3])return h[3];if(h[0]===null)return mtell({f:q});const L=[];if(q.pw>0)L.push(`${Math.round(q.pw*100)}% more power`);if(q.ap)L.push(`costs only ${q.ap} action${q.pw<0?`, with ${Math.round(-q.pw*100)}% less power`:""}`);if(q.then)L.push(`afterwards ${HTO[q.then.to]} at ${Math.round(q.then.pw*100)}% power`);const T=twist(q.f);if(T.length)L.push("also "+T.join(" and "));return L.join(", ").replace(/^./,c=>c.toUpperCase())+"."};
const thenTell=s=>(s.then||[]).map(t=>`, then ${HTO[t.to]} at ${Math.round(t.pw*100)}% power`).join("");
const canHone=m=>(m.hone||[]).length>=HONE_MAX?[]:[0,1,2,3,4].filter(i=>!(m.hone||[]).includes(i)&&honeOf(m,i));
const learn=(m,i)=>{const h=honeOf(m,i);if(!h||(m.hone||[]).includes(i))return;(m.hone??=[]).push(i);if(h[0]===null){m.fx??={};for(const k in h[2])m.fx[k]=(m.fx[k]||0)+h[2][k]}return h};
