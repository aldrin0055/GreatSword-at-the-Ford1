"use strict";
/* Music, effects and voices. Files load only when sound is on. snd(name) plays an effect; the music follows what is on screen. */
const LOOPS_={title: 65.1522, map: 75.4393, camp: 61.7231, boss: 89.1429, battle: 76.8192};
const Sound_=(()=>{
const NAMES="axe block bow buff chest claw coins crit dodge equip fall fire fist gallop great gun heal horn lance level magic march roar slime sword tap wings swing swingbig heavy thunder flame ice holy shade gale quake stars force charge ko".split(" "),/* a second set, all in one file */NEW_="fan fanbig draw katana armoury steel tonfa glaive chain taut rope lash silk toss rally curse".split(" ");let new_=null;
/* a third set, in new2.json: howls, blades that meet, and what casting sounds like, one for every element */
const MORE_="clashl1 clashl2 clashl3 clashh1 clashh2 clashh3 clashp1 clashp2 clashp3 clashf1 clashf2 clashf3 clash1 clash2 clash3 clash4 clashbig grind unsheathe howl1 howl2 howlbig castmagic castfire castice castbolt castdark castlight castwind castearth bell".split(" "),MANY_={clash:4,clashl:3,clashh:3,clashp:3,clashf:3,howl:2},turn_={},/* other names for sounds there are */SAME_={cry:"roar",growl:"howlbig",guard:"block",scythe:"glaive",sharpen:"unsheathe",slash:"katana"};let more_=null;
const fresh2_=n=>(more_??=fetch("snd/new2.json").then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{more_=null;throw e})).then(p=>Uint8Array.from(atob(p[n==="howl1"?"howl":n]),c=>c.charCodeAt(0)).buffer);
const fresh_=n=>(new_??=fetch("snd/new.json").then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{new_=null;throw e})).then(p=>Uint8Array.from(atob(p[n]),c=>c.charCodeAt(0)).buffer);
const LOUD={clashl1:0.8,clashl2:0.8,clashl3:0.8,clashh1:0.95,clashh2:0.95,clashh3:0.95,clashp1:0.85,clashp2:0.85,clashp3:0.85,clashf1:0.75,clashf2:0.75,clashf3:0.75,clash1:.85,clash2:.85,clash3:.85,clash4:.8,clashbig:1,grind:.5,unsheathe:.6,howl1:.6,howl2:.6,howlbig:.75,castmagic:.7,castfire:.85,castice:.75,castbolt:.75,castdark:.8,castlight:.7,castwind:.8,castearth:.9,bell:.6,tap:.35,march:.4,horn:.4,gallop:.55,wings:.6,howl:.7,roar:.7,crit:1,buff:.55,heal:.7,level:.7,block:.75,dodge:.6,swing:.5,swingbig:.6,charge:.6,heavy:.85,thunder:.95,flame:.85,ice:.9,holy:.8,shade:.85,gale:.8,quake:.95,stars:.85,force:.85,ko:1,fan:.6,fanbig:.75,draw:.7,katana:.85,armoury:.75,steel:.8,tonfa:.85,glaive:.8,chain:.8,taut:.85,rope:.75,lash:.8,silk:.65,toss:.85,rally:.85,curse:.8};
// how much of each sound rings on in the open air, and which ones push the music down for a moment
const AIR={clashl1:0.25,clashl2:0.25,clashl3:0.25,clashh1:0.45,clashh2:0.45,clashh3:0.45,clashp1:0.25,clashp2:0.25,clashp3:0.25,clashf1:0.15,clashf2:0.15,clashf3:0.15,bell:.4,clash1:.35,clash2:.35,clash3:.35,clash4:.35,clashbig:.5,howl1:.3,howl2:.3,howlbig:.35,castmagic:.25,castlight:.3,castdark:.3,castice:.25,castbolt:.3,katana:.35,draw:.25,armoury:.25,rally:.45,curse:.45,taut:.25,crit:.4,heavy:.25,thunder:.5,holy:.5,ice:.4,stars:.45,shade:.35,ko:.6,horn:.5,howl:.6,roar:.4,sword:.2,great:.25,magic:.35,gun:.4,block:.3},DIP=/^(howlbig|clashbig|crit|thunder|quake|ko|holy|stars|flame|shade)$/;
const vol={music:.6,fx:.8,voice:1};let G=null,warm=false,fail=0;const buf={},wait_={},last={},spot={};let cur=null,duck=1;
function on(){if(!sound||document.hidden)return false;try{ac??=new AudioContext;if(!G){G={};const c=ac.createDynamicsCompressor();c.threshold.value=-8;c.ratio.value=6;c.connect(ac.destination);for(const k in vol){G[k]=ac.createGain();G[k].gain.value=vol[k]**1.6;G[k].connect(c)}const n=ac.sampleRate*1.3|0,b=ac.createBuffer(2,n,ac.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);let v=0;for(let i=0;i<n;i++){const u=i/n;v+=((Math.random()*2-1)-v)*(.55-.42*u);d[i]=v*Math.exp(-u*5.5)*Math.min(1,i/500)}}const h=ac.createConvolver();h.buffer=b;G.air=h;h.connect(G.fx)}return true}catch{return false}}
// a file that fails to load is tried again a little later, never in a tight loop
function get(n){if(buf[n]||wait_[n])return wait_[n]||Promise.resolve(buf[n]);return wait_[n]=(n.startsWith("v/")?spoken(n):NEW_.includes(n)?fresh_(n):MORE_.includes(n)?fresh2_(n):fetch(`snd/${n}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()})).then(b=>ac.decodeAudioData(b)).then(b=>{buf[n]=b;delete wait_[n];return b}).catch(()=>{fail++;setTimeout(()=>delete wait_[n],8000);return null})}
// voices travel in packs: one per speaker, and story lines twenty at a time
const packs=new Map;
function spoken(n){const k=n.slice(2),f=k.startsWith("s_")?"s"+Voices_.pack(k.slice(2)):k.slice(0,-2);if(!packs.has(f)){packs.set(f,fetch(`snd/v/${f}.json`).then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{packs.delete(f);throw e}));if(packs.size>12)packs.delete(packs.keys().next().value)}return packs.get(f).then(p=>Uint8Array.from(atob(p[k]),c=>c.charCodeAt(0)).buffer)}
function warmup(){if(warm)return;warm=true;NAMES.forEach(get);NEW_.forEach(get);MORE_.forEach(get)}
function play(n,o={}){if(!on()||ac.state!=="running"||quick)return;warmup();n=SAME_[n]||n;const t=performance.now();if(t-(last[n]||-1e4)<(o.every??75))return;last[n]=t;if(MANY_[n]){const k=MANY_[n],i=turn_[n]=((turn_[n]??-1)+1+(k>2?Math.random()*(k-1)|0:0))%k;n+=i+1}const b=buf[n];if(!b)return;
  const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=(o.rate||1)*(n==="horn"||n==="level"||n==="heal"?1:.94+Math.random()*.12);g.gain.value=(LOUD[n]??.85)*(o.vol??1);s.connect(g);
  if(o.x!==undefined&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=Math.max(-.6,Math.min(.6,o.x));g.connect(p).connect(G.fx)}else g.connect(G.fx);if(AIR[n]){const w=ac.createGain();w.gain.value=AIR[n];g.connect(w).connect(G.air)}s.start();if(DIP.test(n)&&cur){const m=G.music.gain,t0=ac.currentTime,L=vol.music**1.6*duck;m.cancelScheduledValues(t0);m.setTargetAtTime(L*.45,t0,.03);m.setTargetAtTime(L,t0+.35,.3)}}
let talk=null;
function hush(){if(talk){try{talk.stop()}catch{}talk=null}}
function voice(n){hush();if(!on()||!n)return;const mine=talk={stop(){}};get(n).then(b=>{if(talk!==mine||!b||!on())return;const s=ac.createBufferSource();s.buffer=b;s.connect(G.voice);s.start();s.onended=()=>{if(talk===s)talk=null;if(n.startsWith("v/s_"))delete buf[n]};talk=s})}
// battle cries: loaded for the fighters on the field only, and let go when others take their place
let bank=[],shout=null;
function fetch_(L){for(const n of bank)if(!L.includes(n))delete buf[n];bank=L;if(on()&&vol.voice>0&&!quick)L.forEach(get)}
function cry(n,o={}){if(!on()||ac.state!=="running"||quick||vol.voice<.01)return 0;const b=buf[n];if(!b){get(n);return 0}if(shout){try{shout.stop(ac.currentTime+.05)}catch{}}
  const s=ac.createBufferSource(),g=ac.createGain(),w=ac.createGain();s.buffer=b;s.playbackRate.value=o.rate||1;g.gain.value=.95;w.gain.value=.16;s.connect(g);if(ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=Math.max(-.4,Math.min(.4,o.x||0));g.connect(p).connect(G.voice);p.connect(w)}else{g.connect(G.voice);g.connect(w)}w.connect(G.air);s.start();s.onended=()=>{if(shout===s)shout=null};shout=s;cries++;
  if(cur){const m=G.music.gain,t0=ac.currentTime,L=vol.music**1.6*duck;m.cancelScheduledValues(t0);m.setTargetAtTime(L*.5,t0,.04);m.setTargetAtTime(L,t0+b.duration,.3)}return b.duration/(o.rate||1)}
let cries=0;
/* one piece at a time. Each remembers its place, so the map theme carries on after a fight */
function want(){if(!on())return null;if(window.Cuts_?.on)return Cuts_.music;if(window.Home_?.on)return"title";if(window.Tower_?.on&&!fight)return"camp";if(over)return $("overt").textContent==="Victory"?"victory":"defeat";if($("camp")?.open)return"camp";if(fight||Stage.on)return[fight?.e,fight?.a,fight?.d].some(q=>q?.id==="boss"||q?.foe&&miniOf(q)||q?.m?.[0]?.cls==="boss")?"boss":"battle";return window.THEATRE?null:"map"}
function halt(c,fade){const t=ac.currentTime;if(LOOPS_[c.n])spot[c.n]=c.from+(t-c.t0);c.g.gain.cancelScheduledValues(t);c.g.gain.setValueAtTime(c.g.gain.value,t);c.g.gain.linearRampToValueAtTime(0,t+fade);c.s?.stop(t+fade+.05);for(const k in c.beds||{})c.beds[k].s.stop(t+fade+.05)}
function tune(){const n=want();if(!G)return;if(n&&ac.state!=="running")return;
  const d=talk?.buffer?.4:$("story")?.open?.65:1;if(d!==duck){duck=d;G.music.gain.setTargetAtTime(vol.music**1.6*d,ac.currentTime,.25)}
  if(cur?.n===n)return;if(cur){halt(cur,.7);const old=cur.n;cur=null;for(const k in LOOPS_)if(k!==old&&k!==n&&k!=="map"&&k!=="battle")delete buf[k]}if(!n||vol.music<.01||held_&&(n==="boss"||n==="battle"))return;
  const c=cur={n,s:null,g:ac.createGain(),t0:ac.currentTime,from:0};c.g.gain.value=0;c.g.connect(G.music);
  get(n).then(b=>{if(cur!==c)return;if(!b){cur=null;return}const s=c.s=ac.createBufferSource(),L=LOOPS_[n],t=ac.currentTime;s.buffer=b;if(L){s.loop=true;s.loopStart=.25;s.loopEnd=.25+L;c.from=n==="map"||n==="camp"?(spot[n]||0)%L:0}c.f=ac.createBiquadFilter();c.f.type="lowpass";c.f.frequency.value=18000;s.connect(c.f);c.f.connect(c.g);c.t0=t;if(BAR_[n])lay(c);c.g.gain.setValueAtTime(0,t);c.g.gain.linearRampToValueAtTime(1,t+(n==="battle"||n==="boss"||!L?.15:1.2));s.start(t,(L?.5:0)+c.from)})}
/* the music follows the fight. Three layers of drums lie over the battle tunes, in step with them, and come and go with the bar:
   drive once blood has been drawn, war when a side is half beaten or a leader has changed, dread when your own side is nearly done */
const BAR_={battle:1.2004,boss:1.714287},BED_={drive:.24,war:.36,dread:.42};let heat_=null,hot_={drive:0,war:0,dread:0};
const bed_=n=>(heat_??=fetch("snd/heat.json").then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{heat_=null;throw e})).then(p=>ac.decodeAudioData(Uint8Array.from(atob(p[n]),c=>c.charCodeAt(0)).buffer));
async function lay(c){const B={};try{const K=Object.keys(BED_),L=await Promise.all(K.map(k=>bed_(c.n+"_"+k)));if(cur!==c)return;const at=ac.currentTime+.06,len=LOOPS_[c.n]/16/(c.n==="boss"?.8125:1);
  K.forEach((k,i)=>{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=L[i];s.loop=true;s.loopStart=.25;s.loopEnd=.25+len;g.gain.value=0;s.connect(g);g.connect(c.g);s.start(at,.25+(.25+at-c.t0)%len);B[k]={s,g,v:0}});c.beds=B}catch{}}
function heat(){const o={drive:0,war:0,dread:0},S=Stage;if(!S.on||S.prep||S.over)return o;let a=0,A=0,b=0,B=0,rage=0;for(const v of Object.values(S.V)){const m=v.m.max||1,h=Math.max(0,v.to);if(v.q.foe){b+=h;B+=m;if(h>0)rage=Math.max(rage,v.rage||0)}else{a+=h;A+=m}}
  if(!A||!B)return o;const us=a/A,lo=Math.min(us,b/B);if(!a||!b)return o;o.dread=us<.3?1:0;o.war=rage||lo<.45?o.dread?.5:1:0;o.drive=o.dread?0:lo<.9||rage?o.war?.7:1:0;return o}
function stir(){const c=cur;if(!c?.beds)return;hot_=heat();const t=ac.currentTime,b=BAR_[c.n],nx=c.t0+Math.ceil((t-c.t0+.02)/b)*b;
  for(const k in c.beds){const q=c.beds[k],v=hot_[k]*BED_[k];if(q.v===v)continue;const up=v>q.v;q.v=v;q.g.gain.cancelScheduledValues(t);q.g.gain.setTargetAtTime(v,up?nx:t,up?.05:.5)}
  if(c.dim!==hot_.dread){c.dim=hot_.dread;c.f.frequency.cancelScheduledValues(t);c.f.frequency.setTargetAtTime(c.dim?1500:18000,t,.5)}}
/* a leader changes: a drawn breath, the music holds still, and the blow lands with the big drums */
function turn(){if(!on()||ac.state!=="running")return;const t=ac.currentTime,m=G.music.gain,L=vol.music**1.6*duck;m.cancelScheduledValues(t);m.setTargetAtTime(L*.1,t,.12);m.setTargetAtTime(L*1.12,t+.85,.03);m.setTargetAtTime(L,t+3.4,.8);
  bed_("turn").then(b=>{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=.8;s.connect(g);g.connect(G.fx);s.start(0,Math.min(.8,Math.max(0,ac.currentTime-t)))}).catch(()=>{})}
/* before a boss there is no music at all. It begins with him, on his first step */
let held_=0;function brink(){held_=performance.now();if(cur){halt(cur,.45);cur=null}if(on()&&ac.state==="running")bed_("turn").catch(()=>{})}
function land(boom){if(!held_)return;held_=0;if(!on()||ac.state!=="running")return;if(boom)bed_("turn").then(b=>{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=.85;s.connect(g);g.connect(G.fx);s.start(0,.85)}).catch(()=>{});tune()}
setInterval(()=>{if(held_&&(!Stage.on||performance.now()-held_>9000))held_=0;tune();stir()},200);
function wake(){if(on()){if(ac.state!=="running")ac.resume().catch(()=>{});warmup()}}
addEventListener("pointerdown",wake,true);addEventListener("keydown",wake,true);
document.addEventListener("visibilitychange",()=>{if(!ac)return;if(document.hidden)ac.suspend();else if(sound)ac.resume().catch(()=>{})});
document.addEventListener("click",e=>{if(e.target.closest?.("button"))play("tap")},true);
/* the sliders */
const box=$("vols");
function paint(){box?.querySelectorAll("input").forEach(i=>{i.value=Math.round(vol[i.dataset.v]*100);i.nextElementSibling.textContent=i.value+"%"})}
box?.addEventListener("input",e=>{const k=e.target.dataset.v;vol[k]=e.target.value/100;e.target.nextElementSibling.textContent=e.target.value+"%";if(on())G[k].gain.setTargetAtTime(vol[k]**1.6*(k==="music"?duck:1),ac.currentTime,.03)});
box?.addEventListener("change",e=>{window.Saves_?.prefs({vol:{...vol}});if(e.target.dataset.v==="fx")play("sword");if(e.target.dataset.v==="voice")voice("v/Mira_o")});
paint();$("sound").setAttribute("aria-pressed",sound);
return{turn,brink,land,lull(ms){if(!cur||!on())return;const m=G.music.gain,t0=ac.currentTime,L=vol.music**1.6*duck;m.cancelScheduledValues(t0);m.setTargetAtTime(L*.12,t0,.05);m.setTargetAtTime(L,t0+Math.max(.15,ms/1000)+.12,.35)},play,voice,ahead(n){if(on()&&vol.voice>.01)get(n)},cry,fetch:fetch_,hush,wake,flip(){if(sound)wake();else{hush();if(cur){halt(cur,.2);cur=null}}},set(v){for(const k in vol)if(typeof v?.[k]==="number"&&v[k]>=0&&v[k]<=1)vol[k]=v[k];paint();if(G)for(const k in vol)G[k].gain.value=vol[k]**1.6},get state(){return{ctx:ac?.state,cur:cur?.n,playing:!!cur?.s,heat:cur?.beds?{...hot_}:null,loaded:Object.keys(buf),cries,fail,vol:{...vol}}},get air(){return G?.fx}}})();
window.Sound__=Sound_;
function snd(n,o){Sound_.play(n,o)}
/* what each fighter's blow sounds like */
const BLOW={ren:"great",boss:"great",orcbrute:"axe",wolf:"claw",frostwolf:"claw",emberwolf:"claw",timberwolf:"claw",rafe:"claw",greatlion:"claw",sabertooth:"claw",armadillo:"great",mossgrave:"great",crocodile:"great",chimera:"claw",owlhart:"lance",stingbear:"claw",kilnback:"great",frostram:"great",glassmantis:"sword",ferryman:"axe",reedhydra:"claw",lampjaw:"claw",furnaceman:"great",dragon:"great",slime:"slime",minotaur:"axe",warden:"great",bellgolem:"great",mirespider:"claw",gloombat:"claw",thornstalker:"lance",hilda:"great",garrick:"great",hunter:"fist",archer:"fist",sylv:"fist",juno:"fist"},ARM={sword:"sword",axe:"axe",lance:"lance",bow:"bow",gun:"gun",fist:"fist",claw:"claw",tome:"magic",staff:"magic",fan:"wings"};
const panOf=v=>(v.x/Scenery.W-.5)*2;
function blowOf(v){if(!v?.m)return"bow";if(/^special/.test(v.an)&&(v.m.cls==="emberwolf"||v.m.cls==="vesna"&&v.m.adv!==1))return"fire";return(v.m.cls==="ren"&&rankOf(v.m)&&v.m.adv===0||v.m.cls==="vesna"&&v.m.adv===1||v.m.cls==="tao"&&rankOf(v.m)&&v.m.adv===1?"sword":v.m.cls==="hilda"&&v.m.adv===0?"lance":BLOW[v.m.cls])||ARM[cls(v.m).w]||"sword"}
/* drawing on an element: everybody who gathers strength sounds like what they are made of */
const CASTS={fire:"castfire",crimson:"castfire",violet:"castfire",azure:"castfire",hell:"castfire",lamp:"castfire",paper:"castfire",ice:"castice",ward:"castice",glass:"castice",bolt:"castbolt",shade:"castdark",ink:"castdark",light:"castlight",star:"castlight",gilt:"castlight",leaf:"castwind",gale:"castwind",wind:"castwind",petal:"castwind",bloom:"castwind",silk:"castwind",quake:"castearth",rock:"castearth",soil:"castearth",bark:"castearth",steel:"unsheathe",iron:"unsheathe",wax:"unsheathe"};
function castOf(el,o={}){const n=CASTS[el]||"castmagic";snd(n,{...o,every:420,rate:(o.rate?.9+.1*o.rate:1)*(.96+Math.random()*.08)})}
function cryOf(v){const k=v.m.cls;snd(/wolf|runa|rafe/.test(k)?v.m.art==="lycan"||KING[v.m.name]?"howlbig":"howl":/^orc|minotaur|warden|kesh/.test(k)?"roar":"buff",{x:panOf(v)})}
function rideOf(v){const c=cls(v.m);if(c.fly)snd("wings",{x:panOf(v)});else if(/alden|minotaur|warden/.test(v.m.cls))snd("gallop",{x:panOf(v)})}
