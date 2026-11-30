/* ================= jdlgs: SIDE-LINE DIALOGUE SCENES (owner OD 24/11 ~10:05Z «STORY = DIALOGUE SCENES»; Foreman B, review/sideline-dlg) =================
   Every side-line quest that involves a person opens with a short visual-novel scene before its card: the person who comes stands LEFT, she
   stands RIGHT, the speaker is lit and the other dimmed, the line types word by word, tap = finish / next (KIT §95 kitDialogue.play — the ONLY UI,
   law 9; this file draws nothing of its own). Schema: dev/handover/reports/sideline-dialogue.md «## SCHEMA» (one shape for side lines AND roads).
   DATA: DLGS_DATA (jdlgsd.js, built by dev/build/jdlgsd_build.py from dev/handover/content/dlg/*.md) = [{id:"<fam>:<unit id>", dlg:{L,R,watch,at,lines}}].
   RESOLVE: dlgsResolve(spec,{who,txt,at}) (txt(text, speakerRole, listenerRole): {goi}/{xung} are said BY the line's speaker TO the other figure, jvoice kSay) → the KIT §95 call data {bg, figs:[srcL,srcR], names, lines:[{fig,who,text,focus}]} (strings only: a saved
     card keeps it). Every role must be a REAL living person the family's own engine cast (law 6b); a role or placeholder that does not resolve =
     no scene (the card shows as before, never a scene with a wrong person).
   PLAY: a family adapter puts it on its card (m.dlg); the showModal wrapper below plays it ONCE before the card, then the card (the choice) shows.
     Co-op: the card is in this seat's own Q → the scene shows on the seat whose quest it is; nothing is sent (host computes the world only).
   Numbers (law 4): BAL.dlgs (jbal2.js). Off: BAL.dlgs.on=false. */
const DLGS={idx:null,playing:false,n:0,log:[]};
function dlgsData(){if(!DLGS.idx){DLGS.idx={};try{(typeof DLGS_DATA!=="undefined"&&Array.isArray(DLGS_DATA)?DLGS_DATA:[]).forEach(r=>{if(r&&r.id&&r.dlg)DLGS.idx[r.id]=r.dlg})}catch(e){}}return DLGS.idx}
function dlgsGet(id){return dlgsData()[id]||null}
function dlgsOn(){try{return !!(BAL.dlgs&&BAL.dlgs.on)&&typeof kitDialogue!=="undefined"&&typeof kitScene!=="undefined"}catch(e){return false}}
/* a person → {src,n}; her = S (figFor knows her dress / rank) */
function dlgsPer(o,n){try{if(!o)return null;const src=figFor(o)||"";if(!src)return null;return{src,n:n||o.name||"",p:o&&o.ref&&typeof o.ref==="object"&&(o.ref.name||o.ref===S.thO||o.ref===S.emp)?o.ref:o}}catch(e){return null}}/* p = the person (EV-TALK-2: the kit label = KIT 48.6 rank + name entry with the §61 veil, K-TALK-TAG) */
function dlgsMe(){return dlgsPer(S,S&&S.name)}
/* the screen-word pass (j84 VP) on a WHOLE line (fix, every family): the §95 box types a line word by word (one span a word), so the page-wide pass
   saw lone words — «nàng» became «nàng ta» (and «nàng ta» «nàng ta ta»), «ngươi» became «ta», a split item name kept its capital. A spoken line is
   speech (the pass keeps «nàng» / «ngươi» inside “…”), a narration line is narration; the layer is then skipped by the page pass (data-vp-skip). */
function dlgsVp(t,speech){try{if(typeof VP!=="object"||!VP.fix)return dlgsVeil(t);let x=speech?VP.fix("“"+t+"”"):VP.fix(t);if(speech&&/^“[\s\S]*”$/.test(x))x=x.slice(1,-1);else if(speech)return dlgsVeil(t);if(VP.itemLow)x=VP.itemLow(x,"");return dlgsVeil(x)}catch(e){return t}}
/* the name veil (j61) the same way: a person she has not met by name reads «Phi ???» in the line as on the card (the page pass saw «Phú » «Sát » … one word a span and
   never matched, so the scene printed the full name the card hides); the box title is one text node and stays under the page pass */
function dlgsVeil(t){try{return typeof k61Scrub==="function"&&S&&S.known?k61Scrub(t,true,"",t):t}catch(e){return t}}
function dlgsResolve(spec,c){try{if(!spec||!dlgsOn()||!Array.isArray(spec.lines))return null;const B=BAL.dlgs;if(spec.lines.length<B.min||spec.lines.length>B.max)return null;
 const L=spec.L,R=spec.R||"me";if(!L||L===R)return null;const who=r=>r==="me"?dlgsMe():c.who(r);const pL=who(L),pR=who(R);if(!pL||!pR)return null;
 const lines=[];for(const ln of spec.lines){const f=ln.who==="nar"?null:ln.who===L?0:ln.who===R?1:-1;if(f<0)return null;
  const sp=f==null?null:[L,R][f],ls=f==null?null:[R,L][f];const t=String(c.txt?c.txt(ln.text,sp,ls):ln.text||"").trim();if(!t||/\{[^}]*\}/.test(t))return null;lines.push({fig:f,who:f==null?"":[pL.n,pR.n][f],text:dlgsVp(t,f!=null),focus:!!ln.focus&&f!=null})}
 let bg="";try{const a=typeof kitPlaceArt==="function"?kitPlaceArt(spec.at||c.at||(S&&S.place)||"home"):null;bg=a&&a.src||""}catch(e){}
 return{bg,figs:[pL.src,pR.src],names:[pL.n,pR.n],pers:[pL.p||null,pR.p||null],lines,watch:!!spec.watch}}catch(e){console.error(e);return null}}
/* attach to the card the family just pushed (the last Q item pushed since n0, matched by test) */
function dlgsAttach(n0,d,test){if(!d)return false;for(let i=Q.length-1;i>=Math.max(0,n0);i--){const m=Q[i];if(m&&!m.dlg&&(!test||test(m))){m.dlg=d;DLGS.n++;return true}}return false}
/* the player: one kit scene, two full figures (her right), the KIT §95 dialogue; cb when the last line is read */
async function dlgsPlay(d,cb){let done=false,Sc=null,wd=0,to=0;const B=BAL.dlgs,W=B.wd;
 const fin=()=>{if(done)return;done=true;clearInterval(wd);clearTimeout(to);DLGS.playing=false;DLGS.cur=null;document.body.classList.remove("kdlgs-on");try{cb&&cb()}catch(e){console.error(e)}};
 /* close OUR layer only (kitScene.close acts on kitScene.cur: another scene opened since then must not be closed in our place, and our callback must not wait on it) */
 const drop=()=>{try{if(Sc&&kitScene.cur===Sc)kitScene.close(true);else if(Sc&&Sc.L&&Sc.L.isConnected)Sc.L.remove();if(!kitScene.cur)document.body.classList.remove("kscn-on")}catch(e){console.error(e)}};
 DLGS.playing=true;DLGS.held=null;document.body.classList.add("kdlgs-on");
 /* F4 WATCHDOG: DLGS.playing is never left on — the scene layer gone from the page (another scene / a re-render removed it) = end now;
    the last line read but the fade-out never called back within BAL.dlgs.wd.close ms = drop the layer, end (the card shows) */
 wd=setInterval(()=>{if(done)return clearInterval(wd);if(Sc&&Sc.L&&!Sc.L.isConnected){try{DLGS.cur&&DLGS.cur.stop()}catch(e){}drop();fin()}},W.tick);
 try{const U=typeof IMG_U==="function"?IMG_U:(x=>x);Sc=kitScene.open({bg:U(d.bg),intro:B.intro});try{Sc.L.setAttribute("data-vp-skip","")}catch(e){}const g=Sc.L.g,ip=document.documentElement.classList.contains("kv2"),K=ip?B.ipad:B.fold,fh=Math.round(g.H*K.fh);
  await Sc.fig(d.figs[0],{cx:g.w*K.lx,top:g.H-fh,fh,z:2});await Sc.fig(d.figs[1],{cx:g.w*K.rx,top:g.H-fh,fh,z:3});if(done)return;
  Sc.show();const bh=Math.round(g.H*K.boxH),bw=Math.round(g.w*K.boxW);
  /* EV-TALK (OD 30/11 ~12:55Z, point (2) canon ~14:45Z): the kit TWO-BOX dialogue (kitTalk, keeper B) when it is on the page; else the §95 one box (LIVE).
     The data handed over is dlgsTalk(d) (one shape for every family, law 11); the kit draws everything (law 9). */
  const KT=dlgsTalkKit();if(KT){DLGS.cur=KT.play(Sc,Object.assign(dlgsTalk(d),{onDone:()=>{DLGS.cur=null;/* the scene stays as the backdrop of the Bàn bài cards + the result (OD 26/11 ~18:15Z) when the kit can hold it */if(typeof KT.hold==="function"&&kitScene.cur===Sc){try{DLGS.held=KT.hold(Sc,{card:DLGS.card})||null;fin();return}catch(e){console.error(e)}}to=setTimeout(()=>{drop();fin()},W.close);if(kitScene.cur===Sc)Sc.close(fin);else{drop();fin()}}}))}else
  DLGS.cur=kitDialogue.play(Sc,{lines:d.lines,box:()=>({x:Math.round((g.w-bw)/2),y:g.H-bh,w:bw}),onDone:()=>{DLGS.cur=null;to=setTimeout(()=>{drop();fin()},W.close);if(kitScene.cur===Sc)Sc.close(fin);else{drop();fin()}}});
  DLGS.log.unshift({t:Date.now(),n:d.lines.length,who:d.names.join(" · ")});DLGS.log.length=Math.min(DLGS.log.length,20)}catch(e){console.error(e);drop();fin()}}
/* ---------- EV-TALK ADAPTER (worker EV-TALK, FOREMAN D; OD 30/11 ~12:55Z + ~14:45Z + ~13:05Z/~13:15Z + L2849) ----------
   ONE data shape for the kit two-box dialogue (kitTalk, built by keeper B — law 9: this file draws nothing):
     {bg, people:[{src,name,side:"L",box:"top"},{src,name,side:"R",box:"bottom"}], lines:[{side:0|1|null,who,text,focus}], watch, log:true}
     people[0] = the LEFT figure + the TOP speech box (the person who comes / speaks first); people[1] = the RIGHT figure + the BOTTOM box (her,
     or the second person when two others quarrel: watch). side 0/1 = whose box the line types into (that figure + box lit, the other dimmed);
     side null = a narration line (no one lit; the kit decides where it reads). log:true = the «Xem thêm» full log of the scene (owner ~14:45Z).
     Name tags are DATA (people[i].name): the kit places them, never over a picture (OD L2849).
   Every family (j68 j7 j70 j71 j72 ky wc nr rd — 9 adapters above) reaches the screen only through dlgsPlay, so this one seam wires all of them. */
/* EV-TALK-2 (KIT §95.7 real API): people[i].person = the person object (the kit prints the KIT 48.6 rank + name entry on top of the box, never over a picture, L2849);
   at = CA-D5 (chain-audit, owner ~12:55Z «Ta nên liệu thế nào?» comes quickly): at most BAL.dlgs.ask lines type (one tap each) before the Bàn bài cards; the earlier
   lines stand already read in their boxes and stay whole in «Xem thêm» (the scene log) — nothing cut, whole family (law 11: every unit goes through here). */
function dlgsAt(n){try{const k=BAL.dlgs.ask;return k>0&&n>k?n-k:0}catch(e){return 0}}
function dlgsTalk(d){/* a person object that names no one (the Hoàng thượng / Thái hậu painting key {kind}) gives the kit no label: then the plain name is the label */const P=(d.pers||[]).map(p=>p&&(p.name||p.nm||(typeof S!=="undefined"&&p===S))?p:null);return{bg:d.bg,people:[{src:d.figs[0],name:d.names[0],person:P[0]||undefined,side:"L",box:"top"},{src:d.figs[1],name:d.names[1],person:P[1]||undefined,side:"R",box:"bottom"}],
 lines:d.lines.map(l=>({side:l.fig==null?null:l.fig,who:l.who||"",text:l.text,focus:!!l.focus})),watch:!!d.watch,log:true,at:dlgsAt(d.lines.length)}}
/* the kit two-box dialogue, when it is on the page and on (BAL.dlgs.talk !== false: off = the §95 one box, LIVE look) */
function dlgsTalkKit(){try{if(BAL.dlgs&&BAL.dlgs.talk===false)return null;const K=window.kitTalk;return K&&typeof K.play==="function"?K:null}catch(e){return null}}
/* the card waits under the scene: showModal resolves the card's scene ONCE (m.dlg, or a family resolver by the card's pid / tag), plays it, then the card */
DLGS.R=[];/* [{test:m=>bool, fn:m=>resolved|null}] — one per family */
function dlgsFor(m){if(m.dlg)return m.dlg;if(m.__dlgk)return null;m.__dlgk=1;for(const r of DLGS.R){try{if(r.test(m)){const d=r.fn(m);if(d){m.dlg=d;DLGS.n++;return d}return null}}catch(e){console.error(e);return null}}return null}
(function(){if(typeof showModal!=="function")return;const s0=showModal;showModal=function(){const M=$("modal");
  if(DLGS.playing){/* the card stays hidden under the scene; it shows when the last line is read */if(M)M.hidden=true;return}
  /* the card's own gates run first (evGate / j95 actor gate / clash filter may drop or replace it): only a card that is really shown gets its scene */
  const r=s0.apply(this,arguments);try{const m=Q[0];if(!M||M.hidden||!m||!dlgsOn()||!S||S.dead)return r;const d=dlgsFor(m);
   if(d&&!d.done){d.done=1;m.evTalk=1;DLGS.card=m;M.hidden=true;dlgsPlay(d,()=>{if(Q[0]===m){M.hidden=false;/* EV-TALK-2 (K-TALK-CARD): the card was drawn BEFORE it became evTalk:1 (its gates run first): with the kit holding the scene it is drawn again now, so it deals as the Bàn bài FLIP hand over the held scene (kitKind → "hand"; the scene was played: no second talk) */if(DLGS.held&&m.evTalk===1){showModal();return}/* jnolock (outer) judged the screen while the card hid under the scene: judge it now — every visible road greyed → the ONE rule redraws it with «Lui» (law 11, r3 jdeadcard family) */if(typeof kitDomDead==="function"&&m.opts&&!m.opts.some(c=>c&&(c.__nlAdd||c.kgx))&&!(typeof kitCancelIx==="function"&&kitCancelIx(m)>=0)&&kitDomDead()){showModal();return}const f=M.querySelector(".opt:not(:disabled),#mclose");if(f)f.focus({preventScroll:true})}else if(Q.length)showModal()})}}catch(e){console.error(e)}
  return r};window.showModal=showModal})();

/* ---------- family adapters (each resolves its OWN cast: law 6b) ---------- */
/* shared: roles → people of a family actor table (A6 / q72A actors {k,o,n}); {goi}/{xung} said by the line's speaker to the listener (jvoice kSay) */
function dlgsActor(a,nm){if(!a)return null;if(a===S)return dlgsMe();
 /* Thái hậu / Hoàng thượng: figFor picks their painting by kind (figRole), their actor object carries none → pass the kind (law 11: every th/emp scene) */
 if(a.k==="th"||a.k==="emp"){const o=a.k==="emp"?(S.emp||a.o):(S.thO||a.o);return dlgsPer({kind:a.k,ref:o||{},name:a.n},nm||a.n)}
 /* her grown child (j72 req ak): the kid painting set (kidFig), never figFor */
 if((a.k==="ak"||a.k==="kid")&&a.o){try{const src=typeof kidFigSrc==="function"?kidFigSrc(a.o):"";return src?{src,n:nm||a.n||a.o.name||"",p:a.o}:null}catch(e){return null}}
 return dlgsPer(a.f&&a.f.ref?a.f.ref:a.o,nm||a.n)}
function dlgsVoice(a){if(!a)return null;if(a===S)return S;if(a.vo)return a.vo;try{return kSpk(a)||{srv:"f",name:a.n}}catch(e){return null}}
function dlgsCtx(act,fill,at){const maid=S.maid?{k:"maid",o:S.maid,n:S.maid.name}:null;const get=r=>r==="me"?S:r==="M"||r==="maid"?maid:act[r]||null;
 return{who:r=>dlgsActor(get(r)),txt:(t,a,b)=>{const v=dlgsVoice(get(a)),l=dlgsVoice(get(b));if(v&&l)t=kSay(v,l,t);return dlgsGen(fill(t))},at}}
/* the placeholders every family may use (validator GEN): {S} season, {E} Hoàng thượng, {M} her cung nữ — filled the same way for every family (law 11: a family fill that lacks one made the scene silently drop) */
function dlgsGen(t){try{const sea=SEASON[S.month-1];return String(t).replace(/\{S\}/g,sea.toLowerCase()).replace(/\{E\}/g,"Hoàng thượng").replace(/\{M\}/g,S.maid?S.maid.name:"cung nữ")}catch(e){return t}}
/* j72 việc nhờ (110 old templates + THIN P3 composed seeds): the offer card (pid q72o, pp.x). Unit id "j72:<seed id>" / "j72:<old tid>".
   Roles A requester · B second person · M her cung nữ. Place: A comes to where she is / she asked around (A's place). Default background = the place she stands (S.place). A family letter: L = M. */
function dlgsJ72Id(tid){return"j72:"+String(tid).replace(/^c:/,"")}
/* NRASK road asks (Foreman E's roads, jnrask*.js; review r1 law 11: they ARE side-line person asks): the help-hồi card is a j72 offer of a stock
   template nr_<kind> with x.p={nr,nn,av}. Unit "nr:<ask key>#<i>" (key = nrAskId(road, chapter), i = the drawn ask); no ask drawn (av -1) = the
   stock card, unit "j72:nr_<kind>". Roles A = the road NPC who asks (consort / maid / eunuch / man, q72A), B = her road rival when the card has one. */
function dlgsNrId(x){try{const p=x.p||{};if(!/^nr_/.test(x.tid)||!p.nr||p.av==null||p.av<0||typeof nrAskId!=="function")return null;/* the card speaks the ask only when its kind still matches (nrAskOf); else it is the stock card */const a=nrAskL(p.nr,p.nn)[p.av];if(!a||"nr_"+a.k!==x.tid)return null;return"nr:"+nrAskId(p.nr,p.nn)+"#"+p.av}catch(e){return null}}
function dlgsJ72(x,how){const sp=dlgsGet(dlgsNrId(x)||dlgsJ72Id(x.tid));if(!sp)return null;const X=q72X(x);if(!X)return null;
 const A=X.A&&X.A.k==="fam"?(S.maid?{k:"maid",o:S.maid,n:S.maid.name}:null):X.A;
 return dlgsResolve(sp,dlgsCtx({A,B:X.B},t=>q72Txt(t,X),how==="ask"?q72Home(X.A):null))}
DLGS.R.push({test:m=>m.pid==="q72o"&&m.pp&&m.pp.x,fn:m=>dlgsJ72(m.pp.x,m.pp.how)});
/* j68 composed decisions (THIN P4; pid "e68c:<seed id>", pp = the cast a0/a1). Roles A, B (the seed's), M. */
DLGS.R.push({test:m=>/^e68c:/.test(m.pid||""),fn:m=>{const sid=m.pid.slice(5),sp=dlgsGet("j68:"+sid);if(!sp)return null;const s=E68I["c:"+sid],sd=typeof J68C_SEEDS!=="undefined"&&J68C_SEEDS[sid];if(!s||!sd)return null;
 const X=e68X(s,m.pp||{});if(!X)return null;return dlgsResolve(sp,dlgsCtx({A:X.A,B:X.B},t=>e68Fill(j68cO(t,sd),X),null))}});
/* j7 composed intrigue (THIN P2; pid "j7c", pp.sid + pp.c cast). Roles = the seed's role ids (plotter, target, …) + maid. */
DLGS.R.push({test:m=>m.pid==="j7c"&&m.pp&&m.pp.sid,fn:m=>{const sp=dlgsGet("j7:"+m.pp.sid);if(!sp)return null;j7cSeeds();const sd=J7I[m.pp.sid];if(!sd)return null;const X=j7cActors(sd,m.pp.c||{});if(!X)return null;
 return dlgsResolve(sp,dlgsCtx(X,t=>j7cFill(t,X),null))}});
/* WAVE 2 — old j68 situations (EV6 tables j68e/f/g/q; card pid "e68<id>", pp = cast a0..a2 + vi). Unit "j68:<id>". Roles A B C (the EV6 slots a:[kinds], A6 real people) + M.
   Placeholders = the card's own: {A}{B}{C}{M}{S}{W}{P}{E}{it} (e68Fill). A unit with no person slot: L = M (her cung nữ brings it). */
DLGS.R.push({test:m=>{const p=m.pid||"";return /^e68/.test(p)&&!/^e68c:/.test(p)&&typeof E68I!=="undefined"&&!!E68I[p.slice(3)]},fn:m=>{const id=m.pid.slice(3),sp=dlgsGet("j68:"+id);if(!sp)return null;const s=E68I[id],pp=m.pp||{};
 const X=e68X(s,pp);if(!X)return null;/* {it}: a lost-piece card (jlost LO_EV lostItem / hairpinThief, law 6c) names the REAL piece of her chest it bound (pp.lc case), never the old made-up list */
 let it=s.items&&pp.it!=null?s.items[pp.it%s.items.length]:null;if(pp.lc!=null){try{const c=loGet(pp.lc);it=c&&c.k?loNm(c.k):null}catch(e){it=null}}
 return dlgsResolve(sp,dlgsCtx({A:X.A,B:X.B,C:X.C},t=>{t=e68Fill(t,X);return it!=null?t.replace(/\{it\}/g,it):t},null))}});
/* WAVE 2 — old j7 intrigue cards (ev() in j7.js + rcpMama jrcp.js; card pid = the ev id, pp = its params). Unit "j7:<ev id>".
   Cast per card = ONLY the people the card itself shows or names (law 6b); a hidden schemer (pp.a of poisongift / comet / fire, pp.v of doll / guardrumour /
   ghost / taster) is never cast. role → [A6 kind, pp key | null]. M (her cung nữ) is always there. Placeholder {<role>} = that person's name. */
const DLGS_J7O={doll:{},poisongift:{v:["rv","v"]},guardrumour:{},ghost:{},pact:{v:["rv","v"]},eunuch:{sv:["sv","sid"]},empnight:{emp:["emp",null]},minister:{emp:["emp",null]},
 jealousprince:{emp:["emp",null],kid:["kid","k"]},flood:{},newgirl:{},princefever:{kid:["kid","k"],doc:["doc",null]},foreignwed:{emp:["emp",null],kid:["kid","k"]},maidhostage:{v:["rv","v"]},
 doctorblack:{doc:["doc",null]},comet:{v:["rv","v"]},phoenix:{},doanngo:{},trungcuu:{emp:["emp",null]},vulan:{},dongchi:{},thbirthday:{th:["th",null]},caning:{v:["rv","v"]},condemnedmaid:{},
 coldvisit:{f:["rv","f"]},taster:{},letterhome:{},fire:{v:["rv","v"]},rvframe:{a:["rv","a"],b:["rv","b"]},rvquarrel:{a:["rv","a"],b:["rv","b"]},rvmusk:{a:["rv","a"],b:["rv","b"]},
 rvbribe:{a:["rv","a"],b:["rv","b"],ksp:["ksp",null]},rcpMama:{}};
DLGS.R.push({test:m=>!!(m.pid&&m.pid!=="j7c"&&DLGS_J7O[m.pid]&&typeof EVI!=="undefined"&&EVI[m.pid]),fn:m=>{const sp=dlgsGet("j7:"+m.pid);if(!sp)return null;const pp=m.pp||{},C=DLGS_J7O[m.pid],act={};
 for(const r in C){const[k,key]=C[r];if(key&&pp[key]==null)continue;const a=A6(k,key?pp[key]:null);if(a)act[r]=a}
 return dlgsResolve(sp,dlgsCtx(act,t=>String(t).replace(/\{(\w+)\}/g,(x,r)=>act[r]?act[r].n:x),null))}});
/* families whose card is built inside their own closure (j71c, jworldc) call this when they build it: id = unit id, act = their cast table */
function dlgsMk(id,act,fill,at){try{const sp=dlgsGet(id);return sp?dlgsResolve(sp,dlgsCtx(act||{},fill||(t=>t),at)):null}catch(e){console.error(e);return null}}
/* kỳ ngộ (jky + THIN P5 jkyc): the encounter card (pid "kyngo" with choices, or the no-choice card) of KY.cur; ONE scene per encounter. Role W = the person met. */
DLGS.R.push({test:m=>/^kyngo:/.test(m.evId||"")&&typeof KY!=="undefined"&&KY.cur&&m.evId==="kyngo:"+KY.cur.id&&!KY.cur.__dlg,fn:m=>{const c=KY.cur;c.__dlg=1;const w=c.W;if(!w)return null;
 /* law 6b: a hidden person (th_tham plotter, hide:1) is never shown or named; a W that is she herself is no second figure; kind maid (vat_minh) = her own cung nữ */
 if(w.hide||w.ref===S)return dlgsMk("ky:"+c.id,{},t=>t,null);if(w.kind==="maid"&&!w.ref){if(!S.maid)return null;return dlgsMk("ky:"+c.id,{W:{k:"maid",o:S.maid,n:S.maid.name,f:null}},t=>String(t).replace(/\{W\}/g,S.maid.name),null)}
 const n=c.wn||(typeof wName==="function"?wName(w):(w.ref&&w.ref.name)||"");const W={k:w.kind==="el"?"mama":w.kind,o:w.ref||w,n,f:null};
 return dlgsMk("ky:"+c.id,{W},t=>String(t).replace(/\{W\}/g,n),null)}});
/* j70 unit id: composed seed "j70:<seed id>"; old route "j70:<method>:<route>" (old route ids repeat across methods: tsv ×5, bup/thay/chu/son ×2) */
function dlgsJ70Id(p){const r=String(p.r||"");return /^j70c-/.test(r)?"j70:"+r:"j70:"+p.m+":"+r}
/* she saw the tell HERSELF on the spot (j70 goTo): no cung nữ report scene for that plot (law 6b: the scene must match who really saw it) */
if(typeof goTo==="function"){const g0=goTo;goTo=function(k){let pre=null;try{const z=typeof j70==="function"?j70():null;pre=z?new Set(z.pl.filter(p=>p.pend==="seen").map(p=>p.id)):null}catch(e){}
 const r=g0.apply(this,arguments);try{const z=pre&&j70();if(z)for(const p of z.pl)if(p.pend==="seen"&&!pre.has(p.id))p.dlgSelf=1}catch(e){}return r}}
/* j70 plots (51 routes + THIN P6 composed): her people saw a TELL of a plot aimed at her (pid "j70", stage "seen"); L = her cung nữ who saw it. Unit id "j70:<route id>". */
DLGS.R.push({test:m=>m.pid==="j70"&&m.pp&&m.pp.s==="seen",fn:m=>{const p=P70(m.pp.id);if(!p||pt70(p)!==S||!S.maid||p.dlgSelf)return null;return dlgsMk(dlgsJ70Id(p),{},t=>t,null)}});
/* MAIN ROADS (B ROW 4 road-dialogue, E70 job; owner OD 24/11 ~10:05Z «STORY = DIALOGUE SCENES»): every main-road chapter that involves a person opens
   with a scene before its FIRST hồi card (j67 story card, pid "j67", pp = {t thread key, a arc id, b beat id}). Unit id (dev/test/rdlg-inventory.js):
     a hand-typed road chapter «rd:<road>#<n>» (.4 = the premise arc ARC67[road], .5–.11 = jroad rdDef) · a THIN P8 composed premise «rd:<prem>#4» ·
     a composed chapter .5–.11: its first hồi is ONE open part of the origin's pool (jroadc rdcComp(road,n).s: s1 after a won chapter, s2 after a
     middle / lost one) → «rd:<part id>#open» · any other j67 arc (shared «*», st / eg / tm) «rd:<arc id>#arc».
   Roles = the j67 cast words (who67 / TOK67): v v2 (the chapter's consorts, cast ONCE before the first hồi: rdCast), hh, th, emp, maid, eun, doc, dad,
   man, lv, kid, dau, mis, foe, me — each resolved to the REAL person the road itself shows (law 6b); a role with no living person = no scene (the card
   shows as before). Placeholders = the road's own TOK67 tokens ({v} {dad} {sj} {land} …) + GEN ({goi}/{xung} said by the line's speaker to the
   listener, {S} {E} {M}). Co-op: the story card is in this seat's own Q, so the scene shows on the seat whose life it is. Old saves: nothing saved
   changes (a card already past its first hồi never gets one). */
function dlgsRdId(A){try{const a=ARC67[A.a];if(!a)return null;
 if(a.o==="rd"){if(a.rdc){if(typeof rdcComp!=="function")return null;const c=rdcComp(a.road,a.rn),pid=c&&c.s&&c.s[A.cur==="s2"?1:0];return pid?"rd:"+pid+"#open":null}return"rd:"+a.road+"#"+a.rn}
 if(typeof ROAD14==="object"&&ROAD14[A.a])return"rd:"+A.a+"#4";return"rd:"+A.a+"#arc"}catch(e){return null}}
function dlgsRdAct(A){const rv=v=>v&&v.alive&&!v.out&&!v.coop?{k:"rv",o:v,n:v.name,f:pv(v)}:null,mn=m=>m?{k:"man",o:m,n:m.name,f:pMan(m)}:null,kd=k=>k&&k.alive!==false?{k:"kid",o:k,n:k.name}:null;
 const T={};const set=(k,f)=>Object.defineProperty(T,k,{get:()=>{try{return f()}catch(e){return null}},enumerable:true});
 set("v",()=>rv(rv67(A,"v")));set("v2",()=>rv(rv67(A,"v2")));set("hh",()=>qOn()?rv(rivals[0]):null);set("th",()=>A6("th"));set("emp",()=>A6("emp"));
 set("eun",()=>A6("eun"));set("doc",()=>A6("doc"));set("dad",()=>{const d=dad67();/* her father at court speaks as an official to a consort (vi thần / nương nương by her rank, jvoice); a letter line types «cha» / «con» */return d?{k:"man",o:d,n:d.name,f:pMin(d),vo:{role:"x",rw:"quan"}}:null});set("man",()=>mn(man67(A)));
 set("lv",()=>typeof man96==="function"?mn(man96()):null);set("kid",()=>kd(son67()));set("dau",()=>kd(dau67()));set("mis",()=>rv(srvMis67()));
 set("foe",()=>rv(rivals.find(x=>x.enemy&&x.alive)));return T}
function dlgsRd(pp){const A=th67(pp.t);if(!A||A.a!==pp.a||A.cur!==pp.b||A.done||A.i!==0||(A.hist||[]).length)return null;const id=dlgsRdId(A),sp=id&&dlgsGet(id);if(!sp)return null;
 return dlgsResolve(sp,dlgsCtx(dlgsRdAct(A),t=>{t=String(t);arcReveal67(t,A);return t.replace(/\{(\w+)\}/g,(m,k)=>k==="goi"||k==="xung"||k==="Goi"||k==="Xung"||!TOK67[k]?m:TOK67[k](A))},null))}
DLGS.R.push({test:m=>m.pid==="j67"&&!!m.pp&&typeof th67==="function",fn:m=>dlgsRd(m.pp)});
/* one scene at a time (review r3): a game kit motion scene (reward chest, edict, stipend … kmPush) waits while a side-line scene plays (kmPump retries every 250 ms);
   before, a «Phẩm phục» chest could open over the dialogue. The other way round, jdayq holds the card (so its scene) while a motion scene is on screen. */
(function(){if(typeof kmFree!=="function")return;const f0=kmFree;kmFree=function(){if(DLGS.playing)return false;return f0.apply(this,arguments)};window.kmFree=kmFree})();
try{window.DLGS=DLGS;window.dlgsResolve=dlgsResolve;window.dlgsPlay=dlgsPlay;window.dlgsGet=dlgsGet;window.dlgsMk=dlgsMk;window.dlgsRdId=dlgsRdId;window.dlgsRd=dlgsRd;window.dlgsRdAct=dlgsRdAct;window.dlgsTalk=dlgsTalk;window.dlgsTalkKit=dlgsTalkKit}catch(e){}
