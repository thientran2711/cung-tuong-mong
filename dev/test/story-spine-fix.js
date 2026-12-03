/* STORY-SPINE-C regression check for RV-D-8 (review/story-spine-b): every item FAILS on ba429402 and PASSES on the fix.
   1 ENEMY MOVE  (STORY-SPINE-D, RV-D-11: + the card is ONE flat set nhẹ · vừa (· nặng) with real numbers on every face; the chip's odds = its Vừa
                 or none and it names «kẻ thù ra tay»; kitGoalDetail «Kế tiếp» names the move, not the hidden card) an enemy-move month must carry its «Bị vu oan» card (Minh oan); a month whose chosen framer has no real motive opens no enemy move
                 (never em=1 without the card); with a real framer the card is in the queue, the «Mệnh truyện» card is hidden, and BOTH defence
                 outcomes resolve the hồi (cleared → «minh oan: thành», guilty → «minh oan: hỏng»), not «Lỡ dịp».
   2 SELECTION   a new palace life opens no «Việc tháng» before the selection result (before it begins, during the 3 days, ban hoa); it opens once
                 the selection is settled.
   3 NIGHT       (STORY-SPINE-G, RV-D-24 FAIL 1: E2-NIGHT-FLOW's ONE flat night set Nhẹ «Tựa vai lắng nghe» · Vừa «Xin ân» · Nặng «Thì thầm bên gối»)
                 with a «xin cho gia tộc» mission open, the night's «Xin ân · vừa» = the SAME Vừa member the «Mệnh truyện» card shows (own tier,
                 law 2), the night still has ≤3 buttons, one per tier, its line shows «tốn:» when that member costs, and the cost is applied
                 through the card pipeline (chooseM).
   4 ONE CORE    the chapter card prints the carry Lợi thế from BAL (no typed «Lợi thế +1» in jss.js / j67.js).
   usage: node dev/test/story-spine-fix.js [game.html=dev/index.html] [build dir=dev/build] */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const HTML=path.resolve(process.argv[2]||path.join(__dirname,'..','index.html'));const BLD=path.resolve(process.argv[3]||path.join(__dirname,'..','build'));
(async()=>{const res={};
 /* 4: source scan of the chapter-card group (law 4 / law 11) */
 const src=['jss.js','j67.js'].map(f=>{try{return [f,fs.readFileSync(path.join(BLD,f),'utf8')]}catch(e){return [f,'']}});
 const typed=[];for(const [f,t] of src){const re=/["'`][^"'`\n]*Lợi thế [+-]\d[^"'`\n]*["'`]/g;let m;while((m=re.exec(t)))typed.push(f+': '+m[0].slice(0,60))}
 res.onecore={ok:!typed.length,typed};
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:755,height:1000}});await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.goto('file://'+HTML);await p.waitForFunction(()=>window.__ctmBuilt===1,null,{timeout:90000});
 const fresh=o=>p.evaluate(o=>{SLOT=3;document.getElementById('title').hidden=true;window.__forceOrigin=o;window.__nlInner=1;try{start()}finally{window.__nlInner=0}return S.origin.k},o);
 /* 2: selection gate */
 const sel=[];for(const o of ['tt','td','muoi']){await fresh(o);sel.push(await p.evaluate(()=>{const has=()=>Q.some(m=>m&&m.pid==='ss1');const A=S.st.M;const r={o:S.origin.k,start:has()};
  const reset=()=>{Q=Q.filter(m=>m.pid!=='ss1');if(A){A.ms=null;A.cur=null}};
  reset();S.selx={};S.selx2={v:1,days:3};deal();r.days=has();
  reset();S.selx2={v:1,ban:1};deal();r.ban=has();
  reset();S.selx={done:1,tier:1,kept:true};S.selx2={v:1,done:1,days:0};deal();r.after=has();
  r.ok=!r.start&&!r.days&&!r.ban&&r.after;return r}))}
 res.selection={ok:sel.every(x=>x.ok),sel};
 /* 1: enemy move */
 const em=[];for(const o of ['tt','td','muoi']){for(const motive of [0,1])for(const pick of [0,1]){if(!motive&&pick)continue;await fresh(o);em.push(await p.evaluate(([motive,pick])=>{
  S.selx={done:1,tier:1,kept:true};S.selx2={v:1,done:1,days:0};Q=[];const A=S.st.M;A.ms=null;A.cur=null;A.due=0;A.ssEm=A.i;A.ssEmDone=0;
  const R=liveRivals(false);for(const v of R){v.ghen=0;try{if(typeof oanSet==='function')oanSet(v,S,0)}catch(e){}}
  if(motive&&pick){/* a life that holds a costly road too (Thái y): the set may show its Nặng */S.doctor=S.doctor||1;S.bac=Math.max(S.bac||0,999)}
  if(motive){const v=(typeof rv67==='function'&&(rv67(A,'v')||rv67(A,'v2')))||R.find(x=>!x.queen)||R[0];v.ghen=90}
  const ok0=ssOpen(A);const ms=A.ms||{};const card=Q.find(m=>m.pid==='vuoan');const r={motive,em:!!ms.em,card:!!card,acts:(storyActs67()||[]).length};
  r.ok=motive?(r.em&&r.card&&r.acts===0):(!r.em||r.card);
  if(motive&&card){/* STORY-SPINE-D (RV-D-11 items 1+2, law 2/3): the spine's Minh oan card = ONE flat set ≤3 in tier order nhẹ · vừa (· nặng),
    every face prints its Tốn («không» or a number) and real numbers in Được/Mất; the «Việc tháng» chip in this month reads the card's Vừa odds
    (or none) and names «kẻ thù ra tay»; kitGoalDetail's «Kế tiếp» never points to the hidden «Mệnh truyện» card */
   const T=card.opts||[];const TW=['nhẹ','vừa','nặng'];r.n=T.length;r.tsw=T.map(c=>c.tsw||'-').join(',');
   r.faces=T.map(c=>{const l=String(c.j67||'').replace(/<[^>]+>/g,'');const ton=(l.match(/tốn:([^·]*)/)||[])[1]||'';const rest=l.replace(/tốn:[^·]*/,'');
    return {n:String(c.n).slice(0,40),ton:/\d|không/.test(ton),gl:/(thành|được|hỏng|kèm):/.test(rest)&&/\d/.test(l)&&(c.p==null||/hỏng:[^]*\d/.test(rest))}/* a sure road (Nhận tội) pays its loss as Tốn; a rolled road names its gain and its loss with numbers */});
   r.set=T.length<=3&&T.length>=2&&T.every((c,j)=>c.tsw===TW[j])&&r.faces.every(f=>f.ton&&f.gl);
   const vw=T.find(c=>c.tsw==='vừa');const want=vw&&vw.p!=null&&vw.p<100?word(vw.p):'';const chip=window.__ssChip?window.__ssChip():'';r.chip=chip;
   const KW=KIT_ODDS.filter(w=>chip.indexOf(w)>=0);r.chipOk=/kẻ thù ra tay/.test(chip)&&(want?KW.length===1&&KW[0]===want:KW.length===0);
   const nx=plain(hint67(A));r.next=nx.slice(0,90);r.nextOk=!/Mệnh truyện/.test(nx)&&/Bị vu oan/.test(nx);
   r.ok=r.ok&&r.set&&r.chipOk&&r.nextOk}
  if(motive&&card){/* play one defence: move the card to the front and take option `pick` the way a tap does (chooseM) */
   const T=card.opts||[];Q=Q.filter(m=>m!==card);Q.unshift(card);const c0=window.__framesMeClear||0;let i=-1;
   /* pick 0 = a proving road (the first that is not «Nhận tội»), pick 1 = «Nhận tội» (STORY-SPINE-D: order-free, the flat set puts Nhận tội first as Nhẹ) */
   const gi=T.findIndex(c=>/^Nhận tội/.test(String(c.n||'')));i=pick?gi:T.findIndex((c,j)=>j!==gi&&!c.off);
   /* pick 0: the first defence with the dice her way (Math.random 0 → the roll succeeds) = the CLEARED outcome; pick 1: the last road (nhận tội) = guilty */const mr=Math.random;if(!pick)Math.random=()=>0;try{chooseM(i)}catch(e){r.err=e.message}finally{Math.random=mr}
   const L=(S.st.f14.ss.log||[]).filter(x=>x.o==='done'||x.o==='miss');const last=L[L.length-1]||{};r.res=last.o+':'+(last.ti||'');r.cleared=(window.__framesMeClear||0)>c0;
   r.ok=r.ok&&(pick?!r.cleared:r.cleared)&&last.o==='done'&&/^minh oan: (thành|hỏng)$/.test(last.ti||'')&&(r.cleared?last.ti==='minh oan: thành':last.ti==='minh oan: hỏng')}
  return r},[motive,pick]))}}
 res.enemy={ok:em.every(x=>x.ok),em};
 /* 3: the night Vừa of a gia mission (own tier slot of the one flat set) */
 const ng=[];for(const o of ['tt','td']){await fresh(o);ng.push(await p.evaluate(()=>{S.selx={done:1,tier:1,kept:true};S.selx2={v:1,done:1,days:0};Q=[];const A=S.st.M;A.ms=null;A.cur=null;A.due=0;
  /* find a hồi of any road whose Vừa member costs: put the running chapter on it */
  let found=null;const ids=Object.keys(ARC67).filter(id=>ARC67[id]&&ARC67[id].B&&/^(tt|td)/.test(ARC67[id].o||''));
  for(const id of ids){const a=ARC67[id];for(const bk in a.B){const X={a:id,act:A.act,f:A.f||{},sc:0,used:[],hist:[],seq:A.seq,i:A.i};let O=[];try{O=opts67(X,beatDef67(X,bk)||a.B[bk])}catch(e){continue}
   const base=O.map((o,i)=>o.alt67?-1:i).filter(i=>i>=0);const T0=ssTiers(X,a.B[bk],base.map(i=>O[i]));const P=(T0['vừa']||[]).map(x=>base[x]);if(P.length&&P.every(i=>O[i].c&&Object.keys(O[i].c).length&&!(O[i].c.bac<0))){found={id,bk};break}}if(found)break}
  if(!found)return{ok:false,why:'no costly vừa found'};
  A.a=found.id;A.nb=found.bk;A.cur=null;S.bac=999;ssOpen(A);if(!A.ms)return{ok:false,why:'no mission opened',found};A.ms.k='gia';
  const b=beatDef67(A,A.ms.b);const O=opts67(A,b);
  /* the card first (as the deal would show it), then the night */
  A.cur=A.ms.b;const pp={t:thKey67(A),a:A.a,b:A.ms.b,o:O.map(o=>oOf67(A,o,b))};const card=PEND.j67(pp);A.cur=null;
  const cn=card&&card.o.find(c=>c.tsw==='vừa');const d=PEND.night2({s:60});const opt=d&&d.o.find(x=>/Việc tháng/.test(String(x.x||'')));
  /* E2-NIGHT-SUBLINK: the K-CARD-SUBLINK option «Đổi người» ({sub, subOf}, KIT §101.14) is a link on the Nặng card, not a card of the set */
  const C=(d&&d.o||[]).filter(x=>x&&x.subOf==null);const tiers=C.map(x=>x.tier);const r={found,card:cn&&cn.n,night:opt&&String(opt.x).slice(0,120),set:C.map(x=>x.n)};if(!opt)return Object.assign(r,{ok:false,why:'night has no mission line'});
  r.flat=C.length<=3&&new Set(tiers).size===tiers.length&&tiers.every(t=>['nhẹ','vừa','nặng'].includes(t));r.slot=opt.tier==='vừa'&&/^Xin ân · vừa$/.test(opt.n)&&d.o.filter(x=>/Việc tháng/.test(String(x.x||''))).length===1;
  const i=(A.ms.sst||pp.sst||{})['vừa'];const o=O[i];const want=o?o.n:null;r.same=!!(cn&&want&&String(cn.n).startsWith(require67n(o.n,A)));
  r.ton=/tốn:/.test(opt.x);const c=o.c||{};
  /* the cost goes through the card pipeline: chooseM applies the option's fx (= the member's Tốn) with the one stat writer apply() */
  const ap0=window.apply;const got=[];window.apply=function(x){try{got.push(JSON.stringify(x))}catch(e){}return ap0.apply(this,arguments)};
  const q={t:'Đêm',h:'',opts:d.o,pid:'night2',pp:{s:60}};Q.unshift(q);const L0=(S.st.f14.ss.log||[]).length;try{chooseM(d.o.indexOf(opt))}catch(e){r.err=e.message}finally{window.apply=ap0}
  r.cost=JSON.stringify(c);r.paid=got.some(g=>{try{const x=JSON.parse(g);return Object.keys(c).every(k=>x[k]===c[k])}catch(e){return false}});
  const L=(S.st.f14.ss.log||[]).slice(L0);r.done=L.some(x=>x.o==='done'&&x.ti==='vừa');
  r.ok=r.flat&&r.slot&&r.same&&r.ton&&r.paid&&r.done;return r;
  function require67n(n,A){try{return fill67(n,A)}catch(e){return n}}}))}
 res.night={ok:ng.every(x=>x.ok),ng};
 await b.close();
 const bad=Object.keys(res).filter(k=>!res[k].ok);
 for(const k in res)console.log(k.toUpperCase(),res[k].ok?'PASS':'FAIL',JSON.stringify(res[k]).slice(0,1200));
 console.log(`STORY-SPINE FIX ${bad.length||errs.length?'FAIL '+bad.join(',')+(errs.length?' pageerrors '+errs.length:''):'PASS'} (${Object.keys(res).length} checks)`);if(errs.length)console.log(errs.slice(0,5));
 process.exit(bad.length||errs.length?1:0)})().catch(e=>{console.error(e);process.exit(1)});
