"use strict";
/* Saved games. "auto" follows the battle by itself, "prev" keeps the game it replaced, s1-s3 are the player's own slots.
   Every record is written to this device at once, and to the player's private rows in the page's database soon after; the newest record wins. */
const Saves=(()=>{
const KEY="ford-saves-1",SLOTS=["s1","s2","s3"],ALL=["auto","prev",...SLOTS,"prefs","films","spire"];
let R={},db=null,base="",state="local",heard=false,armed=null,timer=0,ready=false;const dirty=new Set,busy=new Set;
try{R=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(R));return true}catch{return false}};
const has=k=>!!R[k]&&!R[k].gone&&typeof R[k].s==="string";
const read=k=>{try{const s=has(k)?JSON.parse(renamed(R[k].s)):null;return s&&s.v===5&&Array.isArray(s.units)&&Array.isArray(s.bench)&&["ren","mira","doran","sylv","boss"].every(i=>s.units.some(u=>u.id===i))&&[...s.units.flatMap(u=>u.m),...s.bench].every(m=>CLS[m.cls]&&Object.values(m.gear||{}).every(id=>ITEMS[id]))?sixes(s):null}catch{return null}};
function put(k,o){R[k]={...o,at:Math.max(Date.now(),(R[k]?.at||0)+1)};keep();dirty.add(k);clearTimeout(timer);timer=setTimeout(push,900);if($("saves").open)paint()}
async function push(){if(!db||!heard)return;clearTimeout(timer);for(const k of[...dirty]){if(busy.has(k))continue;busy.add(k);dirty.delete(k);const at=R[k].at;try{await db.doc(base+k).set(R[k]);state="account"}catch(e){dirty.add(k);state="trouble"}busy.delete(k);if(R[k].at!==at)dirty.add(k)}
  if($("saves").open)note();if(dirty.size&&state!=="trouble"){clearTimeout(timer);timer=setTimeout(push,900)}}
// take whatever the account holds that is newer than this device; true if a newer running game came in
async function pull(){if(!db)return false;let fresh_=false,ok=true;await Promise.all(ALL.map(async k=>{try{const q=await db.doc(base+k).get();if(!q.exists){if(q.metadata?.fromCache)ok=false;else if(R[k])dirty.add(k);return}
    const r=q.data();if(!r||!(r.at>0))return;const mine=R[k];if(!mine||r.at>mine.at){if(k==="auto"&&has("auto")&&!r.gone&&R.auto.g!==r.g)shelve();R[k]={...r};dirty.delete(k);if(k==="auto"&&!r.gone)fresh_=true;if(k==="prefs")prefs_();if(k==="films")films_();if(k==="spire")spire_()}
    else if(mine.at>r.at){if(k==="auto"&&!r.gone&&!mine.gone&&r.g!==mine.g){R.prev={...r,at:Date.now()};dirty.add("prev")}dirty.add(k)}}catch{ok=false}}));
  if(ok)heard=true;state=ok?"account":"trouble";keep();if(dirty.size)push();if($("saves").open)paint();return fresh_}
const shelve=()=>{if(has("auto")){R.prev={...R.auto,at:Date.now()};dirty.add("prev")}};
const pack=S=>({g:S.gid||0,turn:S.turn,begun:!!S.begun,ch:S.ch||0,camp:!!S.camp,dead:S.units.filter(u=>!u.foe&&!u.into&&u.m.every(m=>m.hp<=0)).map(u=>u.id),foes:S.units.filter(u=>u.foe&&u.m.some(m=>m.hp>0)).length,towns:Object.values(S.own).filter(v=>v===0).length,s:JSON.stringify(S)});
function auto_(S){if(!S||!S.ready||!ready)return;if(!S.begun&&has("auto")&&R.auto.g!==S.gid&&R.auto.begun)return;const p=pack(S);if(has("auto")&&R.auto.s===p.s)return;if(has("auto")&&R.auto.g!==p.g&&R.auto.begun)shelve();put("auto",p)}
/* choices that are not part of a game: sound, scenes, battle speed, squad line-up */
function prefs(o){if(!ready)return;put("prefs",{...R.prefs,...o})}
function prefs_(){const p=R.prefs;if(!p)return;if(p.squads)try{localStorage.setItem(BK,renamed(JSON.stringify(p.squads)))}catch{}
  if(p.scenes!==undefined){scenes=!!p.scenes;$("scenes").setAttribute("aria-pressed",scenes)}if(p.sound!==undefined){sound=!!p.sound;$("sound").setAttribute("aria-pressed",sound)}if(p.vol)Sound_.set(p.vol);if(p.cool!==undefined)window.Cool_?.(p.cool);if(p.gentle!==undefined)$("gentle")?.load?.(p.gentle);window.Guide_?.load(p.tips);
  if(LEVELS[p.diff])diff_=p.diff;if($("fast")&&[1,2,3].includes(p.speed)){Stage.speed=p.speed;$("fast").textContent=`${p.speed}×`;$("fast").setAttribute("aria-label",`Speed ${p.speed} times`)}}
/* the player's own cutscenes */
function films(s){if(ready)put("films",{s})}
function spire(s){if(ready)put("spire",{s})}
function spire_(){if(has("spire"))window.Tower_?.take(renamed(R.spire.s))}
// after a climb the story picks up where it was
function back(s){reset(read("auto")||(s?.v===5&&!s.spire?JSON.parse(JSON.stringify(s)):undefined));Home.paint()}
function films_(){if(has("films"))window.Cuts_?.take(R.films.s)}
/* the window */
const ago=t=>{const m=Math.max(0,Date.now()-t)/6e4;return m<1?"just now":m<60?`${m|0} min ago`:m<1440?`${m/60|0} h ago`:m<2880?"yesterday":`${m/1440|0} days ago`};
const note=()=>{$("snote").textContent=state==="account"?"Saved to your Claude account, so you can carry on from any device.":state==="trouble"?"Your account can't be reached right now. Saves stay on this device and will be sent later.":state==="wait"?"Looking for saves in your account…":"Saved on this device only."};
const card=(k,name)=>{const r=R[k],good=has(k)&&read(k),del=armed===k+"-del",over_=armed===k+"-save",can=saved?.ready&&!over;
  return `<article class="scard${has(k)?"":" none"}"><div class="sfaces">${has(k)?["ren","mira","doran","sylv"].map(n=>`<img src="img/face/${n}.webp" alt="" class="${(r.dead||[]).includes(n)?"fell":""}">`).join(""):ic("save")}</div><div class="stext"><b>${name}</b><span>${has(k)?good?`${r.camp?`Camp before chapter ${(+r.ch||0)+1}`:`Chapter ${(+r.ch||0)+1}, turn ${+r.turn||1}`} · ${+r.foes||0} enemy squad${r.foes===1?"":"s"} · ${+r.towns||0} town${r.towns===1?"":"s"}`:"Made by an older version of the game":"Empty"}</span>${has(k)?`<small>${ago(r.at)}</small>`:""}</div><div class="sbtn">${good?`<button class="go" data-do="load" data-k="${k}">${il("play",k==="auto"?"Continue":"Load")}</button>`:""}${SLOTS.includes(k)&&can?`<button data-do="save" data-k="${k}">${il("save",over_?"Replace?":"Save")}</button>`:""}${has(k)&&k!=="auto"?`<button data-do="del" data-k="${k}" aria-label="Delete ${name}">${del?il("bin","Delete?"):ic("bin")}</button>`:""}</div></article>`};
function paint(){const f=document.activeElement?.dataset,a=f?.do&&[f.do,f.k];$("slist").innerHTML=(has("auto")?card("auto","Current game"):"")+(has("prev")?card("prev","Earlier game"):"")+SLOTS.map((k,i)=>card(k,`Slot ${i+1}`)).join("");if(a)$("slist").querySelector(`[data-do="${a[0]}"][data-k="${a[1]}"]`)?.focus();note()}
function open(){armed=null;$("menu").close();paint();if(!$("saves").open)$("saves").showModal()}
function load(k){const s=read(k);if(!s)return;Home.close();if(k!=="auto"&&has("auto")&&R.auto.begun&&R.auto.g!==R[k].g)shelve();$("saves").close();$("build").open&&closeBuild();reset(s);if(S.ready&&!S.camp){log(`Turn ${S.turn}. Welcome back.`);say("Your turn")}}
// closing the builder normally starts the battle with those squads; here another game takes its place
function closeBuild(){const f=$("build").onclose;$("build").onclose=null;$("build").close();setTimeout(()=>$("build").onclose=f,60)}
$("slist").onclick=e=>{const b=e.target.closest("button");if(!b)return;const{do:d,k}=b.dataset;blip(520);if(d==="load")return load(k);
  if((d==="del"||has(k))&&armed!==`${k}-${d}`){armed=`${k}-${d}`;return paint()}armed=null;if(d==="del"){put(k,{gone:true})}else if(saved?.ready){put(k,pack(saved))}paint()};
$("sclose").onclick=()=>$("saves").close();$("savesb").onclick=open;$("snew").onclick=()=>{$("saves").close();Home.close();if($("build").open)return;reset()};
document.addEventListener("visibilitychange",async()=>{if(document.hidden)push();else if(ready&&db){if(await pull())adopt()}});
async function link(){if(!window.claude?.use)return;state="wait";try{const[d,u]=await Promise.all([claude.use("db"),claude.use("user")]),id=u&&await u.id();if(!d||!id){state="local";return}db=d;base=`data/users/${id}/`}catch{state="local"}finally{if($("saves").open)note()}}
/* a newer game arrived from another device: carry on with it, unless something is going on here */
function adopt(){if(window.Tower_?.on)return;const s=read("auto");if(!s||fight||walking||phase!=="own")return;if(Home.on){reset(s);Home.paint();if($("saves").open)paint();return}if(over||!S.ready||S.gid!==s.gid){if(!$("menu").open)open();return}if($("build").open)closeBuild();reset(s);log("Carried on from your other device.");if($("saves").open)paint()}
/* at the start: this device's game waits behind the main menu; the account's newer one takes its place when it arrives */
let settled=true;
async function boot(){const linked=link().then(pull).catch(()=>false);prefs_();films_();spire_();Home.open();
  ready=true;const s=read("auto");reset(s||undefined);Home.paint();
  linked.then(n=>{if(n&&!settled)adopt();Home.paint()});settled=false}
return{shelve(){if(!ready||!has("auto"))return;if(R.auto.begun)shelve();put("auto",{gone:true})},boot,auto:auto_,prefs,films,spire,back,open,done(){if(!ready)return;if(R.auto?.g===S.gid&&!R.auto.gone)put("auto",{g:S.gid,gone:true})},get all(){return R},get state(){return state}}})();
window.Saves_=window.THEATRE?null:Saves;
