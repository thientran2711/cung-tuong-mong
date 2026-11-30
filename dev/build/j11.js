/* ================= SETTINGS, SOUND, FEEDBACK, SCENE LAYER ================= */
const RM=(()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}})();
/* ONE-LINE SWITCH (owner question OPEN: sound on by default?). false = "Bật âm thanh" until the player turns it on (unchanged). Set true to ship sound-on-by-default. */
const SND_DEFAULT=false;
const OPT=Object.assign({snd:SND_DEFAULT,mus:.5,sfx:.7,mute:false,vib:true,fxon:true},(()=>{try{return JSON.parse(localStorage.getItem("hclh-opt")||"{}")}catch(e){return{}}})());
function saveOpt(){try{localStorage.setItem("hclh-opt",JSON.stringify(OPT))}catch(e){}}
/* ---- audio: HTMLAudio, starts after the first tap, missing files fail silently ---- */
const AU={unlocked:false,cur:null,curName:"",duck:1,cache:{}};
function auOk(){return AU.unlocked&&OPT.snd&&!OPT.mute&&!document.hidden}
/* review/audio-ipad (OD 25/11 ~23:30Z «Trên iPad là không thấy nghe tiếng nhạc»): a CDN track (KMUS_NEW, other origin) played through the AudioContext
   (auRoute → createMediaElementSource) WITHOUT crossOrigin is a tainted source: WebKit (iPad / iPhone Safari) and Chrome without the service worker
   output pure silence ("MediaElementAudioSource outputs zeroes due to CORS access restrictions"). The CDN sends Access-Control-Allow-Origin: *, so every
   element whose file is on another origin is made in CORS mode BEFORE its src is set (auSrc: ONE helper for every <audio> of the game). */
function auSrc(a,u){try{if(new URL(u,location.href).origin!==location.origin)a.crossOrigin="anonymous"}catch(e){}a.src=u;return a}
window.auSrc=auSrc;
function mkAudio(n,loop,route){try{const a=auSrc(new Audio(),kmusUrl(n));a.loop=!!loop;a.preload="auto";a.addEventListener("error",()=>{a.dead=1;kmusFail(n,a)});if(route)auRoute(a);return a}catch(e){return null}}
/* ---- iOS / WebAudio layer (review/result-sfx): iPhone ignores element.volume and only unlocks audio on touchend / click / keydown (not a touch pointerdown).
   AU.ctx = one AudioContext, resumed + a silent buffer played on every real gesture (re-armed after the page was hidden or the phone interrupted it).
   Music (and the heartbeat loop) go through a GainNode and expose the same `volume` property, so the slider, mute and ducking work on iPhone; sfx play from decoded
   AudioBuffers (jsfx sfx()) through a GainNode too. Everything falls back to plain HTMLAudio when WebAudio is missing. */
function auRoute(a){try{if(!AU.ctx||AU.ctx.state==="closed"||a.__gain)return;const src=AU.ctx.createMediaElementSource(a),g=AU.ctx.createGain();src.connect(g);g.connect(AU.ctx.destination);let v=1;a.__gain=g;
 Object.defineProperty(a,"volume",{configurable:true,get:()=>v,set:x=>{v=Math.max(0,Math.min(1,+x||0));g.gain.value=v}})}catch(e){}}
function auBuf(n){if(!AU.ctx)return null;const c=AU.bufs||(AU.bufs={});const e=c[n];if(e&&!(e.fail&&performance.now()-e.ft>4000))return e.buf||null;const o=c[n]={buf:null,fail:0,ft:0};
 try{fetch(`audio/${n}.mp3`).then(r=>r.ok?r.arrayBuffer():Promise.reject(new Error(r.status))).then(ab=>new Promise((ok,no)=>{const p=AU.ctx.decodeAudioData(ab,ok,no);if(p&&p.catch)p.catch(no)})).then(b=>{o.buf=b}).catch(()=>{o.fail=1;o.ft=performance.now()})}catch(e){o.fail=1;o.ft=performance.now()}return null}
const AU_PRELOAD=["sfx-win","sfx-fail","sfx-learn-good","sfx-learn-bad","sfx-seal-stamp","sfx-tap","sfx-expose","sfx-scheme","sfx-rank-new","sfx-podium","sfx-buy","sfx-coin"];
function auUnlock(){try{const C=window.AudioContext||window.webkitAudioContext;
 if(C&&!AU.ctx){try{AU.ctx=new C({latencyHint:"interactive"})}catch(e){try{AU.ctx=new C()}catch(x){}}}
 try{if(navigator.audioSession&&navigator.audioSession.type!=="playback")navigator.audioSession.type="playback"}catch(e){}
 const c=AU.ctx;if(c&&c.state!=="running"){const p=c.resume();if(p&&p.catch)p.catch(()=>{})}
 if(c&&!AU.silent){AU.silent=1;try{const s=c.createBufferSource();s.buffer=c.createBuffer(1,1,22050);s.connect(c.destination);s.start(0)}catch(e){}if(!AU.pre){AU.pre=1;AU_PRELOAD.forEach(auBuf)}}
 /* review/sfx-instant (OD 24/11 item 2): ONE context for every synth sound too (bell, kg82Pluck fallback, Sổ tuần knock) — a lazily made second context starts suspended outside a gesture = a silent first sound */
 if(c){if(!window.__bellCtx)window.__bellCtx=c;else if(window.__bellCtx!==c&&window.__bellCtx.state!=="running"){try{const p=window.__bellCtx.resume();if(p&&p.catch)p.catch(()=>{})}catch(e){}}}
 if(!AU.unlocked){AU.unlocked=true;auTick()}if(AU.onUnlock)AU.onUnlock()}catch(e){if(!AU.unlocked)AU.unlocked=true}}
window.auUnlock=auUnlock;
function musVol(){return OPT.mute||!OPT.snd?0:OPT.mus*AU.duck}
function fadeTo(a,v,ms,done){if(!a)return;const v0=a.volume,t0=performance.now();const st=()=>{const f=Math.min(1,(performance.now()-t0)/ms);try{a.volume=Math.max(0,Math.min(1,v0+(v-v0)*f))}catch(e){}if(f<1)setTimeout(st,60);else if(done)done()};st()}
function startTrack(n){const a=mkAudio(n,false,true);if(!a)return null;a.volume=0;
 /* review/sansang-music-fix (OD 25/11 ~04:10Z «hết nghe nhạc luôn»): a track that ENDS without its hand-off (timeupdate missed the last 1.6 s while a
    mini-game held the main thread) or ERRORS (network drop / cache miss mid-stream) used to stay AU.cur forever = silence until reload; now it is replaced */
 a.addEventListener("playing",()=>{if(AU.cur===a)AU.mFail=0});
 a.addEventListener("ended",()=>{if(AU.cur===a&&!a.handoff)auMusRestart(0)});
 a.addEventListener("error",()=>{a.dead=1;if(AU.cur===a)auMusRestart(1)});a.addEventListener("timeupdate",()=>{if(AU.curName!==n||a.handoff||!a.duration)return;if(a.currentTime>a.duration-1.6){a.handoff=1;const b=startTrack(n);if(b){AU.cur=b;fadeTo(b,musVol(),1500)}fadeTo(a,0,1500,()=>{try{a.pause()}catch(e){}})}});if(auOk()){const p=a.play();if(p&&p.catch)p.catch(()=>{})}return a}
function setMusic(n){if(AU.curName===n&&AU.cur&&!AU.cur.dead)return;if((!AU.cur||AU.cur.dead)&&AU.curName===n&&performance.now()<(AU.mNext||0))return;AU.curName=n;const old=AU.cur;const a=startTrack(n);AU.cur=a;if(a)fadeTo(a,musVol(),1200);if(old)fadeTo(old,0,1200,()=>{try{old.pause()}catch(e){}})}
function heartLoop(on){try{if(on&&auOk()){if(!AU.hb){AU.hb=mkAudio("sfx-heartbeat",true,true)}if(AU.hb&&AU.hb.paused){AU.hb.volume=OPT.sfx*.6;const p=AU.hb.play();if(p&&p.catch)p.catch(()=>{})}}else if(AU.hb&&!AU.hb.paused)AU.hb.pause()}catch(e){}}
function sfx(n){if(!auOk())return;try{let a=AU.cache[n];if(!a){a=AU.cache[n]=mkAudio(n,false)}if(!a||a.dead)return;const b=a.cloneNode();b.volume=OPT.sfx;const p=b.play();if(p&&p.catch)p.catch(()=>{});
 AU.duck=.45;if(AU.cur)AU.cur.volume=musVol();clearTimeout(AU.dt);AU.dt=setTimeout(()=>{AU.duck=1;if(AU.cur)AU.cur.volume=musVol()},650)}catch(e){}}
/* KIT §93.x «not a danger» (KK29, SELSCENE-18 request, MAIN 140): the red whole-screen wash (kitAlarm), the heartbeat and the tension music mean DANGER. A card is NOT a danger when it has a pid and any of: (1) `nodanger:1` on the card (m.nodanger, or kit panel spec.nodanger) — the per-card flag any scene sets; (2) its pid is an act picker she opened herself (KIT_ACT_PIDS, jk2b); (3) its pid starts with a KIT_NODANGER_PRE prefix (selection day: selx*, kc2Sel); (4) it is on the routine / story / invitation list KIT_NODANGER_PIDS (ksp prep night1 night2 shop nfch nfsum kyngo j71i j67 …). The older internal «already alarmed» mark q.__kmA keeps working (kitAlarm fires once per card). ONE function for the alarm (j93), the heartbeat (here) and the music (here); no other place keeps its own skip list. */
const KIT_NODANGER_PRE=["selx","kc2Sel"];const KIT_NODANGER_PIDS=["ksp","prep","night1","night2","shop","giftpick","plantpick","taintpick","evpick","itarget","plantsv","nfch","nfld","nfsum","kyngo","j71i","j67"];/* nfch / nfsum = Kính sự phòng night report + flip choice (as ksp), kyngo = a kỳ ngộ (happy encounter), j71i = Hoàng thượng's invitation (Lời mời), j67 = a story chapter she is walking (Chính tuyến / Phụ tuyến): none is a sudden threat (SELSCENE-18 list, MAIN 140) */
function kitNoDanger(m){try{if(!m||!m.pid)return true;if(m.nodanger||m.kit&&m.kit.nodanger)return true;const p=String(m.pid);if(KIT_NODANGER_PIDS.includes(p))return true;if(typeof KIT_ACT_PIDS!=="undefined"&&KIT_ACT_PIDS.has(p))return true;return KIT_NODANGER_PRE.some(x=>p.indexOf(x)===0)}catch(e){return false}}
window.kitNoDanger=kitNoDanger;
/* ================= KIT MUSIC (KK18, KIT §96; owner OD 24/11 ~09:45Z: a music group per event family, popups switch the music, tabs are not one loop) =================
   ONE chooser: musicCtx() returns "bgm-<key>"; jpres kpresPlan asks kmusEvent() for a card's key (its group->mus strings stay as the old-six fallback).
   Keys = reports/F-music.md §3-§5. New keys (KMUS_NEW) are served from the CDN (IMG_BASE+"audio/bgm-<key>.mp3", never git); the old six stay local.
   A missing file falls back along KMUS_FB, never silence. An event track holds >= BAL.kmus.holdMs before the base returns (two chained cards do not flap). */
const KMUS_NEW=new Set("day-xuan day-ha day-thu day-dong day-sang day-chieu night-2 tension-2 joy sad mourning romance thitam contest banquet conferral daile sel-nhapcung sel-dientuyen sel-chochieu end end-grand end-kyngo".split(" ").concat("newyear nguyentieu thanhminh doanngo phoenix thattich vulan trungthu vantho trungcuu thanhtho dongchi lapbat giaothua".split(" ").map(x=>"fest-"+x)));
const KMUS_FB=(()=>{const f={"joy":"day","night-2":"night","romance":"night","thitam":"night","tension-2":"tension","sad":"sorrow","mourning":"sorrow","end":"sorrow","contest":"festival","banquet":"festival","conferral":"festival","daile":"festival","sel-nhapcung":"festival","sel-dientuyen":"festival","sel-chochieu":"festival","end-grand":"festival","end-kyngo":"festival","lanhcung":"cold"};["xuan","ha","thu","dong","sang","chieu"].forEach(x=>f["day-"+x]="day");KMUS_NEW.forEach(k=>{if(/^fest-/.test(k))f[k]="festival"});return f})();
/* card category (jpres evArtCat) -> key; "a|b" alternates per card. Group table below is the fallback for a category not listed. */
const KMUS_CAT={"lu-lut":"tension","han-han":"tension","bien-ai":"tension","tham-quan":"tension","thang-tran":"joy","duoc-mua":"joy","dai-xa":"joy","hoa-than":"mourning","quoc-tang":"mourning","tang-le":"mourning","te-le":"mourning","hoang-de-vui":"joy","tu-tinh":"romance","mat-uoc":"romance","hoang-de-dem":"thitam","di-san":"sad","hoang-de-gian":"tension|tension-2","hinh-phat":"tension|tension-2","hoa-hoan":"tension|tension-2","lanh-cung":"cold","yen-tiec":"banquet","tan-phong":"conferral","tuyen-tu":"sel-nhapcung","sinh-no":"joy","con-tre":"joy","chuyen-la":"night-2","qua-tang":"joy","hao-huu":"joy","tai-nghe":"contest","dieu-troi":"night-2","dieu-lanh":"joy","benh-tat":"sad","dich-benh":"sad","tranh-sung":"tension|tension-2","tin-don":"tension|tension-2","tai-mat":"tension|tension-2","mat-bao":"tension|tension-2","am-muu":"tension|tension-2","vu-oan":"tension|tension-2","hoi-lo":"tension|tension-2","dau-doc":"tension-2","hai-thai":"tension-2","kyngo":"joy"};
const KMUS_GRP={"trung-phat":"tension|tension-2","muu-ke":"tension|tension-2","hai-nguoi":"tension-2","cham-con":"joy","hoc-tap":"contest"};
function kmusUrl(n){const k=String(n).replace(/^bgm-/,"");const cdn=/^bgm-/.test(n)&&KMUS_NEW.has(k)&&!AU.kmusLocal;return(cdn&&typeof IMG_BASE==="string"?IMG_BASE:"")+"audio/"+n+".mp3"}
function kmusFail(n,a){try{const k=String(n).replace(/^bgm-/,""),f=KMUS_FB[k];if(!f||AU.curName!==n||AU.cur!==a)return;const fn="bgm-"+f;AU.curName=fn;const b=startTrack(fn);AU.cur=b;if(b)fadeTo(b,musVol(),1200)}catch(e){}}
function kmusEvent(c,g,P,m){try{let v=KMUS_CAT[c]||(/^fest/.test(c||"")?"fest":"")||KMUS_GRP[g]||"";if(!v)return"";if(v==="fest"){const f=festToday();return f&&KMUS_NEW.has("fest-"+f.k)?"fest-"+f.k:"festival"}
 if(v.indexOf("|")>0){const o=v.split("|");if(m&&m.__mk)return m.__mk;AU.alt=(AU.alt||0)+1;v=o[AU.alt%o.length];if(m)m.__mk=v}return v}catch(e){return""}}
function kmusBase(){const b=S.buoi||0,night=b>=B4L;let c;
 if(typeof isKc==="function"&&isKc()){return S.kc.tt&&S.kc.tt.done?"sel-chochieu":"sel-nhapcung"}
 if(night)c=["night","night-2"];else{const se="day-"+(SEAK[SEASON[(S.month||1)-1]]||"xuan");c=b===0?["day-sang",se]:b===2?["day-chieu",se]:[se,"day"]}
 const sig=b+"|"+(S.month||0)+"|"+(typeof tab==="string"?tab:"");const st=AU.kb||(AU.kb={sig:"",k:"",n:0});
 if(st.sig!==sig||!c.includes(st.k)){const odd=/^(go|rel|men|staff|inv|story)$/.test(typeof tab==="string"?tab:"")?1:0;st.n++;let k=c[(st.n+odd)%c.length];if(k===st.k)k=c[(c.indexOf(k)+1)%c.length];st.k=k;st.sig=sig}
 return st.k}
function kmusKey(){if(!S)return"day-xuan";const m=Q[0];let et="";try{et=typeof kitEndType==="function"?kitEndType(m):""}catch(e){}
 if(et)return et==="grand"||et==="throne"?"end-grand":et==="rare"||et==="fate"?"end-kyngo":"end";
 if(S.dead)return"end";if(S.place==="lc")return"cold";
 if(m){if(m.__presMus&&(m.pid||m.evId))return m.__presMus.replace(/^bgm-/,"");
  if(m.pid==="night1"||m.pid==="night2"||m.cls==="night")return"thitam";
  if(m.pid==="kcE"&&m.pp){const e=m.pp.e;if(e==="so")return"sel-nhapcung";if(e==="phuc")return"contest";if(e==="dien")return"sel-dientuyen"}
  if(m.pid&&m.pid!=="ksp"&&m.pid!=="prep"&&m.pid!=="shop"&&!m.nodanger&&!(m.kit&&m.kit.nodanger)&&!KIT_NODANGER_PRE.some(x=>String(m.pid).indexOf(x)===0))return"tension"}/* LC16 merge: KIT §93.9 not-a-danger cards keep the base music (rule from kit-opts-pack-4) */
 if(S.mg||document.getElementById("kg82"))return"contest";
 const f=festToday();if(f)return KMUS_NEW.has("fest-"+f.k)?"fest-"+f.k:"festival";
 return kmusBase()}
function musicCtx(){if(!S)return"bgm-day";const k=kmusKey(),t=performance.now(),H=(BAL.kmus&&BAL.kmus.holdMs)||6000,h=AU.mk||(AU.mk={k:"",t:0,ev:0});
 const ev=!!(Q[0]||S.dead||S.place==="lc"||S.mg||festToday());
 if(h.k&&h.k!==k&&h.ev&&!ev&&t-h.t<H){clearTimeout(AU.mkt);AU.mkt=setTimeout(()=>{try{auTick()}catch(e){}},H-(t-h.t)+60);return"bgm-"+h.k}
 if(h.k!==k){h.k=k;h.t=t}h.ev=ev;return"bgm-"+k}
function auTick(){if(!AU.unlocked)return;const m0=Q[0];if(!(m0&&m0.pid&&/^bgm-tension/.test(musicCtx())))heartLoop(false);if(!OPT.snd||OPT.mute){if(AU.cur)try{AU.cur.volume=0}catch(e){}return}setMusic(musicCtx());if(AU.cur){try{AU.cur.volume=musVol();if(AU.cur.paused&&!document.hidden){const p=AU.cur.play();if(p&&p.catch)p.catch(()=>{})}}catch(e){}}}
/* music watchdog (review/sansang-music-fix): render() → auTick() is the only other place that wakes the music, and a mini-game / focus view
   renders nothing for minutes — every 2.5 s while sound is on and the page is visible: a dead / ended / paused current track is restarted, a track
   whose clock stood still for 3 checks (stalled stream) is replaced, a suspended / interrupted AudioContext (music is routed through it) is resumed.
   Failures back off 2 s → 4 s → … 30 s (offline with no cached music never spins). */
function auMusRestart(fail){const old=AU.cur;AU.cur=null;if(old){old.handoff=1;try{old.pause()}catch(e){}}
 if(fail){AU.mFail=(AU.mFail||0)+1;AU.mNext=performance.now()+Math.min(30000,2000*Math.pow(2,AU.mFail-1))}else AU.mNext=0;
 const n=AU.curName;AU.curName="";if(!auOk()||performance.now()<(AU.mNext||0)){AU.curName=n;return}try{auTick()}catch(e){}}
function auWatch(){try{if(!auOk())return;const c=AU.ctx;if(c&&c.state!=="running"&&c.state!=="closed"){const p=c.resume();if(p&&p.catch)p.catch(()=>{})}
 const a=AU.cur;if(!a){if(performance.now()>=(AU.mNext||0)){AU.curName="";auTick()}return}
 if(a.dead||a.error){if(performance.now()>=(AU.mNext||0))auMusRestart(1);return}if(a.ended){auMusRestart(0);return}
 if(a.paused){a.__st=0;const p=a.play();if(p&&p.catch)p.catch(()=>{});return}
 const t=a.currentTime;/* a stall counts only once the track had data (readyState ≥ 2: a fresh track still loading on a slow phone is not stalled); one that never gets data is replaced after ~20 s */
 if(t===a.__lt&&!a.seeking){a.__st=(a.__st||0)+1;if((a.readyState>=2&&a.__st>=3)||a.__st>=8){a.__st=0;auMusRestart(1)}}else a.__st=0;a.__lt=t}catch(e){}}
setInterval(auWatch,2500);
/* real gestures only: touchend / click / pointerup / keydown unlock iOS; pointerdown counts for a mouse (or when WebAudio is missing), a touch pointerdown is not a gesture there */
for(const ev of ["touchend","click","pointerup","keydown"])document.addEventListener(ev,auUnlock,{capture:true,passive:true});
/* a touch pointerdown once the page already had a real gesture (sticky activation): wake the existing context right at the finger-down, so the tap sound
   (mini-game strokes play on pointerdown) is not lost to a context that is still resuming at touchend (review/sfx-instant) */
document.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"||!(window.AudioContext||window.webkitAudioContext))auUnlock();
 else if(AU.ctx&&AU.ctx.state!=="running"&&AU.ctx.state!=="closed"){try{const p=AU.ctx.resume();if(p&&p.catch)p.catch(()=>{})}catch(x){}}},{capture:true,passive:true});
window.addEventListener("pageshow",()=>{AU.silent=0});
document.addEventListener("visibilitychange",()=>{try{if(document.hidden){if(AU.cur)AU.cur.pause()}else{AU.silent=0;if(AU.ctx&&AU.ctx.state!=="running"){const p=AU.ctx.resume();if(p&&p.catch)p.catch(()=>{})}auTick()}}catch(e){}if(PX.app){try{document.hidden?PX.app.ticker.stop():PX.app.ticker.start()}catch(e){}}});
/* ---- feedback(kind): sound + haptics + visual, one helper ---- */
const VIB={tap:8,coin:15,decree:[20,40,20],promote:[30,30,60],poison:[80,40,120],expose:[120],birth:[15,30,15,30,15],night:[10],heart:[40,120,40,600],hit:[30]};
const SFXN={tap:"sfx-tap",open:"sfx-open",coin:"sfx-coin",decree:"sfx-decree",promote:"sfx-promote",poison:"sfx-poison",expose:"sfx-expose",birth:"sfx-birth",night:"sfx-night",page:"sfx-page",step:"sfx-step",good:"sfx-learn-good",bad:"sfx-learn-bad",verdict:"sfx-decree",hit:"sfx-expose"};
function vib(k){if(!OPT.vib)return;try{if(navigator.vibrate&&VIB[k])navigator.vibrate(VIB[k])}catch(e){}}
function feedback(k,o){o=o||{};if(SFXN[k])sfx(SFXN[k]);vib(k);if(!OPT.fxon||RM)return;
 const g=$("game");
 if(k==="poison"){fxCls("shake-hard",g);fxOver("vig-red");pxBurst("red",30)}
 else if(k==="expose"){fxCls("shake-hard",g);fxOver("crack")}
 else if(k==="hit"){fxCls("shake",g);fxOver("vig-red")}
 else if(k==="decree"){fxOver("rim-gold");pxBurst("gold",40)}
 else if(k==="promote"){fxOver("rim-gold");pxBurst("gold",60);stamp(o.t||"Tấn phong","gold")}
 else if(k==="verdict"){fxCls("shake",g);stamp(o.t||"Định tội","red")}
 else if(k==="birth"){fxOver("flash-white");pxBurst("petal",50)}
 else if(k==="favour"){pxBurst("petal",24)}
 else if(k==="coin"){coinPop(o.n)}
 else if(k==="ink"){fxOver("ink")}
 else if(k==="ash"){pxBurst("ash",40)}}
function fxCls(c,el){if(!el)return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c);setTimeout(()=>el.classList.remove(c),kitPace(750))}
function fxOver(c){const d=document.createElement("div");d.className="fxo "+c;document.body.appendChild(d);setTimeout(()=>d.remove(),kitPace(/night/.test(c)?2100:1300))}
function stamp(t,c){const d=document.createElement("div");d.className="stamp "+(c||"red");d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),kitPace(1500))}
function coinPop(n){if(typeof kitStatFx==="function"&&n)return kitStatFx([{k:"bac",dv:+n}],{src:"coin"});const e=$("hud-bac");if(!e)return;const r=e.getBoundingClientRect();const d=document.createElement("div");d.className="coinp";d.textContent="◉ +"+(n||"");d.style.left=r.left+"px";d.style.top=r.top+"px";document.body.appendChild(d);setTimeout(()=>d.remove(),kitPace(900))}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("button");if(b&&!b.disabled)feedback(b.closest("#tabs")?"page":"tap")},true);
/* ---- hooks into the game (wrapping the shared functions, so NPC events show too when they touch the player) ---- */
(function(){const W=(n,f)=>{const o=window[n];if(typeof o!=="function")return;window[n]=f(o)};
 W("bestow",o=>function(p,why){const r=o.apply(this,arguments);if(p===S)feedback("decree");return r});
 W("promoteP",o=>function(p){const r=o.apply(this,arguments);if(r&&p===S)feedback("promote",{t:S.rank>=7?"Phong hậu":"Tấn phong"});return r});
 W("deathSentence",o=>function(p,why){const me=typeof p==="string"||p===S;if(me){feedback("expose");feedback("verdict",{t:"Ban chết"})}else feedback("verdict",{t:"Ban chết"});return o.apply(this,arguments)});
 W("fall",o=>function(p){feedback(p===S?"expose":"ink");feedback("verdict",{t:"Phế"});return o.apply(this,arguments)});
 W("punish",o=>function(p){if(typeof p==="string"||p===S)feedback("hit");return o.apply(this,arguments)});
 W("birthP",o=>function(p){const r=o.apply(this,arguments);if(p===S&&!S.dead)feedback("birth");return r});
 W("nightFx",o=>function(){feedback("night");feedback("favour");return o.apply(this,arguments)});
 /* buổi / tuần change: no page sound, no dark wipe (owner 15/11: it read as a page flip) — jbuoi.js paints the transition */

 W("goTo",o=>function(k){const r=o.apply(this,arguments);if(S&&S.place===k&&k!=="home")feedback("step");if(k==="lc")feedback("ash");return r});
 W("over",o=>function(){const r=o.apply(this,arguments);auTick();return r});
 W("showModal",o=>function(){const r=o.apply(this,arguments);const m=Q[0];if(m){if(m.pid&&!kitNoDanger(m)){feedback("heart");heartLoop(true)}else sfx("sfx-open");if(m.cls==="night"||m.pid==="night1"||m.pid==="night2")nightFade()}auTick();return r});
 W("apply",o=>function(fx){const b=S&&S.bac;const r=o.apply(this,arguments);if(S&&!quiet&&S.bac>b)feedback("coin",{n:S.bac-b});return r});
 W("openMG",o=>function(k,lv,cb){return o.call(this,k,lv,g=>{feedback(g>=2?"good":"bad");cb(g)})});
 const P=ACT.poison.f;ACT.poison.f=function(a,t){const r=P.apply(this,arguments);if(t===S||a===S)feedback(t===S?"poison":"ink");return r};
 for(const k of ["frame","kframe","kpoison","musk"]){const F=ACT[k].f;ACT[k].f=function(a,t){const r=F.apply(this,arguments);if(a===S&&/thành|tìm thấy|sảy|trúng|đào được/.test(r)&&!/bị lộ|phát giác|chặn kịp/.test(r))feedback("ink");if(t===S&&!/chặn kịp/.test(r))feedback("hit");return r}}
 W("render",o=>function(){const r=o.apply(this,arguments);try{auTick();pxScene();hudTween();tokAnim();if(S&&!S.dead&&!pxPreload.done)pxPreload()}catch(e){}return r})})();
function inkWipe(){if(!OPT.fxon||RM)return;fxOver("inkwipe")}
function nightFade(){if(!OPT.fxon||RM)return;fxOver("nightf")}
/* HUD numbers count smoothly */
const HV={};function hudTween(){for(const k of ["bac","suc","sung","danh"]){const e=$("hud-"+k);if(!e)continue;const sp=e.querySelector("span"),to=S[k];const fr=HV[k]==null?to:HV[k];HV[k]=to;if(fr===to||RM){sp.textContent=hudFmt(k,to);continue}
 const t0=performance.now();const st=()=>{const f=Math.min(1,(performance.now()-t0)/500);sp.textContent=hudFmt(k,Math.round(fr+(to-fr)*f));if(f<1)requestAnimationFrame(st)};requestAnimationFrame(st)}}
/* tokens: slide in only for people who just arrived */
let tokPrev=new Set();function tokAnim(){const now=new Set();document.querySelectorAll("#tokens .tok").forEach(b=>{const n=b.textContent;now.add(n);b.classList.add("bob");if(!tokPrev.has(n)&&!RM)b.classList.add("enter")});tokPrev=now}
/* ---- PixiJS scene layer behind the people; falls back to the static image ---- */
const PX={app:null,loading:false,failed:false,key:"",bg:null,parts:[],tex:{},layer:null,fxl:null,t:0};
/* ONE Pixi loader (stage layer here, FX overlay in jfx): the library is bundled with the site (dev/vendor, listed in assets.json → sw.js caches it,
   so it plays offline) and only fetched when a Pixi layer is first needed — never on the title / loading screen */
const PIXI_SRC="dev/vendor/pixi-8.5.2.min.js";
function kitPixi(){if(window.PIXI&&window.PIXI.Application)return Promise.resolve(window.PIXI);if(kitPixi.p)return kitPixi.p;
 kitPixi.p=new Promise((ok,no)=>{const s=document.createElement("script");s.src=PIXI_SRC;s.async=true;s.onload=()=>window.PIXI?ok(window.PIXI):no(new Error("pixi"));s.onerror=()=>{kitPixi.p=null;s.remove();no(new Error("pixi load"))};document.head.appendChild(s)});return kitPixi.p}
function pxLoad(){if(PX.loading||PX.app||PX.failed||RM)return;PX.loading=true;
 kitPixi().then(async()=>{try{const app=new PIXI.Application();const st=$("stage");await app.init({backgroundAlpha:0,resizeTo:st,antialias:false,autoDensity:true,resolution:Math.min(2,devicePixelRatio||1)});
  app.ticker.maxFPS=15;/* PERF (owner 16/11 lag): the backdrop only breathes ±0.3 %, so 15 fps is invisible; every frame of this canvas costs a full-stage WebGL composite, double with the weather canvas */
  /* lag-play (owner 16/11 15:05Z): the stage collapses to 0 px under other tabs; resizing the WebGL canvas to 0 and back reallocated its
     buffers twice per tab switch (0.5-5 s on a slow phone). A hidden (0-size) stage keeps its canvas; same size = nothing to do. */
  {const r0=app.resize;if(typeof r0==="function")app.resize=function(){try{const e=this.resizeTo||st,w=e.clientWidth,h=e.clientHeight;if(!w||!h)return;const sc=this.screen;if(sc&&Math.round(sc.width)===Math.round(w)&&Math.round(sc.height)===Math.round(h))return}catch(x){}return r0.apply(this,arguments)}}
  const c=app.canvas;c.className="pxc";st.insertBefore(c,$("stop")&&$("stop").parentNode===st?$("stop"):null);PX.app=app;PX.layer=new PIXI.Container();PX.fxl=new PIXI.Container();app.stage.addChild(PX.layer,PX.fxl);
  app.ticker.add(pxTick);PX.loading=false;PX.key="";pxScene()}catch(err){PX.failed=true;PX.loading=false}}).catch(()=>{PX.failed=true;PX.loading=false})}
/* review/lag-play-2: the first Pixi load (script parse + WebGL init, ~1-4 s on a slow phone) used to land inside her first tab / act tap.
   Once a life is in play, at the first idle moment (~2.5 s after), fetch + run the library, then open the stage layer if the stage is on
   screen. Same loader (kitPixi), same layer (pxLoad); nothing new is drawn. Skipped when effects are off / reduced motion. */
function pxPreload(){if(pxPreload.done||RM||typeof OPT!=="object"||!OPT.fxon)return;pxPreload.done=1;
 const ric=window.requestIdleCallback||(f=>setTimeout(f,1));
 setTimeout(()=>ric(()=>{kitPixi().then(()=>ric(()=>{try{const st=$("stage");if(S&&!S.dead&&st&&st.clientWidth>0&&st.clientHeight>0)pxLoad()}catch(e){}
  /* the FX overlay app (jfx kfApp: hidden canvas, ticker stopped until an effect plays) */
  ric(()=>{try{if(typeof kfApp==="function"&&!(typeof kfStill==="function"&&kfStill()))kfApp().catch(()=>{})}catch(e){}},{timeout:3000})},{timeout:3000})).catch(()=>{})},{timeout:4000}),2500)}
function pxCap(){return kitView().pages===1?60:120}
function pxKind(){const P=placeOf(S.place),night=(S.buoi||0)===B4L,out=["vuon","lc","home","tgk","maid"].includes(P.sc),w=S.wx?S.wx.k:"dust";
 if(out){const m={petal:"petal",rain:"rain",mist:"smoke",dust:night?"fly":"dust",sun:"dust",storm:"rain",leaf:"leaf",wind:"leaf",snow:"snow",snowh:"snow",frost:"snow",snowp:"snow"}[w]||"dust";return m}
 if(P.sc==="tn"||P.sc==="tnn")return"smoke";if(P.sc==="thu")return"dust";if(night)return"fly";return w==="rain"||w==="storm"?"rain":"dust"}
async function pxScene(){if(!S||RM||!OPT.fxon){if(PX.app)PX.app.canvas.style.display="none";return}if(!PX.app){pxLoad();return}PX.app.canvas.style.display="";pxWake();
 lightTick();const P=placeOf(S.place),k=P.sc+"|"+pxKind()+"|"+(S.wx?S.wx.k:"")+"|"+(S.buoi||0);if(PX.key===k)return;PX.key=k;
 for(const p of PX.parts)p.destroy();PX.parts=[];/* KIT §102.6 (KK38, RV-OB-NGOAICUNG iPad Khuê phòng buổi chiều: a FLAT GREY box while the next room picture loaded): the old painting stays until the new one is drawn */PX.oldBg=PX.oldBg||[];if(PX.bg){PX.oldBg.push(PX.bg);PX.bg=null}const dropOld=()=>{for(const b of PX.oldBg.splice(0))try{b.destroy({texture:false})}catch(e){}};
 /* ONE backdrop (owner 11/15): the Pixi room copy uses the very picture #scimg shows (kitFloorFit may swap in the portrait painting) */
 const m0=/url\(["']?([^"')]+)["']?\)/.exec(($("scimg")||{}).style?$("scimg").style.backgroundImage||"":"");
 const src=SCIMG[P.sc]?(m0?m0[1]:`img/${SCIMG[P.sc]}.webp`):null;PX.bgSrc=src;PX.src=src;if(src){try{const t=await PIXI.Assets.load(src);if(PX.key!==k||PX.src!==src)return;const sp=new PIXI.Sprite(t);sp.anchor.set(.5);PX.bg=sp;PX.layer.addChildAt(sp,0);dropOld();PX.bgTry=0;$("scimg").style.opacity="0"}catch(e){dropOld();$("scimg").style.opacity="1";pxBgRetry(src)}}else{dropOld();$("scimg").style.opacity="1"}}
/* review/room-bg (owner 29/11 ~19:23Z iPad: «mất cái nền phòng nãy giờ»): a room painting the Pixi copy failed to load (weak line) was never asked again
   — PX.key kept this buổi's key, and PIXI.Assets keeps the failed promise — so the stage showed the CSS #scimg alone, itself empty after the same
   failure (jcdn part 3 now retries that one) → the stage's own kit stripes until the next buổi. Now: the same back-off as jcdn (1.5 / 4 / 10 / 30 s,
   then every 30 s) while that picture is still the stage's; the failed promise is dropped so PIXI asks the line again. */
function pxBgRetry(src){if(!src)return;PX.bgTry=PX.bgTrySrc===src?(PX.bgTry||0)+1:1;PX.bgTrySrc=src;clearTimeout(PX.bgT);
 PX.bgT=setTimeout(()=>{if(PX.src!==src||PX.bg)return;if(document.hidden){pxBgRetry(src);return}try{const L=PIXI.Assets.loader;if(L&&L.promiseCache)delete L.promiseCache[src]}catch(x){}PX.key="";try{pxScene()}catch(x){}},[1500,4000,10000,30000][Math.min(PX.bgTry-1,3)])}
/* celebration bursts are PAINTED sprites on the jfx canvas (kfPx); no code-drawn particles remain in j11 */
function pxBurst(kind,n){try{const m={gold:"goldpetals",petal:"petals",ash:"ash",red:"ash"}[kind];if(m&&typeof kfPx==="function")kfPx(m)}catch(e){}}
function pxTick(tk){const d=tk.deltaTime,W=PX.app.screen.width,H=PX.app.screen.height;PX.t+=d/60;
 if(PX.bg){const K=window.KIT_PXBG;/* KIT 31.4: the Pixi room copy uses the SAME crop as #scimg (KIT_FANCHOR / KIT_FLOOR), with only a faint breath, so feet stay on the painted floor */
 const im=$("scimg"),mu=im&&/url\(["']?([^"')]+)["']?\)/.exec(im.style.backgroundImage||"");
 const tw=PX.bg.texture.width,th=PX.bg.texture.height;
 /* ONE backdrop (owner 11/15): the Pixi copy is drawn only when it is exactly the picture and crop #scimg shows; else the CSS backdrop alone */
 const same=!!(mu&&PX.bgSrc===mu[1]&&K&&K.dw&&K.dh&&Math.abs(K.dw/K.dh-tw/th)<.03);
 if(PX.bg.visible!==same)PX.bg.visible=same;const op=same?"0":"1";if(im&&im.style.opacity!==op)im.style.opacity=op;
 if(same){let sc=K.dw/tw,cx=K.x0+K.dw/2,cy=K.y0+K.dh/2;
  /* KIT_BD rule (owner 11/15 "two backdrops"): ONE picture covers the WHOLE stage box — a stale or short crop never leaves a band where the
     stage background or another picture shows; grow to cover and keep the edges inside the picture */
  const need=Math.max(W/tw,H/th);if(sc<need)sc=need;const hw=tw*sc/2,hh=th*sc/2;cx=Math.min(hw,Math.max(W-hw,cx));cy=Math.min(hh,Math.max(H-hh,cy));
  PX.bg.scale.set(sc*(1.003+.003*Math.sin(PX.t/9)));PX.bg.x=cx;PX.bg.y=cy}
 else{const sc=Math.max(W/PX.bg.texture.width,H/PX.bg.texture.height)*1.08;PX.bg.scale.set(sc*(1+.03*Math.sin(PX.t/9)));PX.bg.x=W/2+Math.sin(PX.t/13)*W*.02;PX.bg.y=H/2+Math.cos(PX.t/17)*H*.015}}
 if(S&&S.wx&&S.wx.k==="storm"&&Math.random()<.003*d*((BAL.wx.day.bolt||[])[Math.max(1,Math.min(3,S.wx.kl||3))]||1)){sfx("sfx-thunder");if(typeof kfBolt==="function")kfBolt()}  /* lightning = kit weather layer kfBolt (jfx): flashes the WHOLE stage frame */
 for(const p of PX.parts){const v=p.v;if(v.kind==="lamp"){if(v.on>0){v.on-=d}else p.alpha=Math.min(.55,p.alpha+.01*d)*(RM?1:.85+.15*Math.sin(PX.t*9+v.ph));p.x=v.fx*W;p.y=v.fy*H;continue}if(v.kind==="star"){p.y=v.fy*H;p.alpha=.5+.4*Math.sin(PX.t*2+v.ph);continue}v.ph+=.02*d;if(S&&S.wx&&S.wx.k==="wind")p.x+=1.2*d;p.x+=(v.vx+Math.sin(v.ph)*.3)*d;p.y+=v.vy*d;if(v.kind==="fly"){p.alpha=.4+.5*Math.sin(v.ph*3);p.x+=Math.sin(v.ph*1.3)*.4*d;p.y+=Math.cos(v.ph)*.4*d}if(v.kind==="petal"||v.kind==="leaf")p.rotation+=.02*d;
  if(p.y>H+12){p.y=-10;p.x=Math.random()*W}if(p.y<-20){p.y=H+10;p.x=Math.random()*W}if(p.x<-20)p.x=W+10;if(p.x>W+20)p.x=-10}
 for(const p of PX.fxl.children.slice()){const v=p.v;v.vy+=.15*d;p.x+=v.vx*d;p.y+=v.vy*d;p.rotation+=.05*d;v.life-=d;p.alpha=Math.max(0,v.life/90);if(v.life<=0)p.destroy()}
 /* PERF (owner 16/11 lag): the backdrop is a still painting; nothing moves on this canvas (weather is the jfx canvas). Once laid out, draw it ONCE and stop the ticker; pxWake() draws again on scene change / resize. Two live full-stage WebGL canvases made weather scenes lag. */
 if(PX.bg&&!PX.parts.length&&!PX.fxl.children.length){PX.idle=(PX.idle||0)+1;if(PX.idle>3){PX.idle=0;PX.app.ticker.stop()}}else PX.idle=0}
function pxWake(){try{if(PX.app&&!PX.app.ticker.started&&!(typeof kitStageCovered==="function"&&kitStageCovered()))PX.app.ticker.start()}catch(e){}}
window.addEventListener("resize",()=>{pxWake();setTimeout(pxWake,300)});
/* ---- settings pop-over on the title screen ---- */
function optHTML(){return `<div class="optbox"><button class="btn" id="o-snd">${OPT.snd?"Tắt âm thanh":"Bật âm thanh"}</button>
 <label>Nhạc <input type="range" id="o-mus" min="0" max="1" step=".05" value="${OPT.mus}"></label><label>Hiệu ứng âm <input type="range" id="o-sfx" min="0" max="1" step=".05" value="${OPT.sfx}"></label><label>Giọng <input type="range" id="o-vo" min="0" max="1" step=".05" value="${OPT.vo==null?.7:OPT.vo}"></label>
 <label><input type="checkbox" id="o-mute" ${OPT.mute?"checked":""}> Tắt tiếng</label><label><input type="checkbox" id="o-vib" ${OPT.vib?"checked":""}> Rung</label><label><input type="checkbox" id="o-fx" ${OPT.fxon?"checked":""}> Hiệu ứng hình</label></div>`}
function wireOpt(){const T=$("title");if(!T)return;let b=T.querySelector(".optwrap");if(!b){b=document.createElement("div");b.className="optwrap";T.querySelector(".tbox").appendChild(b)}b.innerHTML=optHTML();
 $("o-snd").onclick=()=>{OPT.snd=!OPT.snd;AU.unlocked=true;saveOpt();wireOpt();auTick();if(OPT.snd)sfx("sfx-tap")};
 $("o-mus").oninput=e=>{OPT.mus=+e.target.value;saveOpt();auTick()};$("o-sfx").oninput=e=>{OPT.sfx=+e.target.value;saveOpt()};if($("o-vo"))$("o-vo").oninput=e=>{OPT.vo=+e.target.value;saveOpt();voice("f-softlaugh",1)};
 $("o-mute").onchange=e=>{OPT.mute=e.target.checked;saveOpt();auTick()};$("o-vib").onchange=e=>{OPT.vib=e.target.checked;saveOpt()};$("o-fx").onchange=e=>{OPT.fxon=e.target.checked;saveOpt();pxScene()}}
(function(){const o=window.showTitle;if(typeof o==="function")window.showTitle=function(){const r=o.apply(this,arguments);try{wireOpt()}catch(e){}return r}})();
