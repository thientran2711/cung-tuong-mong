/* WHISPER-TGT (owner 29/11 ~20:22Z, OD L2843): pillow talk picks its target. usage: node dev/test/whisper-tgt.js <url> [outdir] [WxH,...]
   checks: (1) the whisper card lists only rivals she REALLY knows (face + name, j61), never a stranger; none known → no card;
   (2) tap → night2 picker (pp.pick «tw»), one card per known rival with its kgt portrait + odds word, «Thôi» back to the talk;
   (3) a pick pays the night ONCE (nights +1) and slanders THAT rival (pillowDo target); (4) Thôi pays nothing and returns to the talk;
   (5) 2+ sons → «Xin cho con…» picker, the pick raises THAT son's fond on success; (6) odds per target: higher Sủng target → lower odds
   (BAL.tw.g.pillow.o[4]), the same pillowO an NPC uses (law 1); (7) no page errors. Shots of the ring at each viewport. */
const {chromium}=require('playwright');const fs=require('fs');
const [,,BASE,OUT,VPS]=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));if(OUT)fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});let fail=0;
for(const v of (VPS||'755x1000,1180x820').split(',')){const [W,H]=v.split('x').map(Number);const c=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,serviceWorkers:'block'});const p=await c.newPage();const errs=[];
 p.on('pageerror',e=>errs.push(e.message));
 await p.goto(BASE,{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>typeof start==='function');await sleep(2500);
 await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;start()});
 for(let i=0;i<40;i++){await p.waitForFunction(()=>typeof S!=="undefined"&&S&&S.name,null,{timeout:90000});if(!(await p.evaluate(()=>isSrv())))break;await p.evaluate(()=>{S=null;try{nlNew()}catch(e){}start()})}
 await sleep(3000);
 const r=await p.evaluate(async()=>{const W=t=>new Promise(r=>setTimeout(r,t));const R={};const ok=(k,c,info)=>{R[k]=c?'PASS':'FAIL '+(info||'')};
  const clean=()=>{if(typeof kmReset==='function')kmReset();Q.length=0;document.getElementById('modal').hidden=true;document.querySelectorAll('[id^=kroul],.kroul,#dawn,#kload,.kmov').forEach(e=>e.remove());try{kitRing.close(true)}catch(e){}};
  clean();window.__kringOff=1;S.tonight='me';S.known=S.known||{};
  /* (1) nobody known → no whisper card */
  const L=liveRivals(false);const saveK=JSON.stringify(S.known),saveM=JSON.stringify(S.met||{});L.forEach(v=>{delete S.known[kOf61(v)]});S.met={};const eyes0=typeof eyes==='function';
  const known0=n2Known();const o0=PEND.night2({s:7,ex:''}).o.map(o=>o.n);
  ok('noKnownNoCard',known0.length>0||!o0.some(n=>/nói xấu/.test(n)),JSON.stringify({k:known0.map(v=>v.name),o0}));
  /* mark 3 rivals known (face + name), one stranger */
  L.slice(0,3).forEach(v=>{S.known[kOf61(v)]=2;S.met[v.id]=1});const T=n2Known();
  ok('onlyKnown',T.every(v=>kitKnownName(v)&&kitKnown(v))&&T.length>=3,T.map(v=>v.name).join(','));
  const stranger=L.find(v=>!n2Knows(v));
  pushFront(mkP('night2',{s:7,ex:''}),'Đêm thị tẩm');showModal();await W(600);
  const card=Q[0].opts.find(o=>/^Thì thầm nói xấu…$/.test(o.n));ok('card',!!card&&/^(Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững) ·/.test(card.x)&&!/%/.test(card.x),card&&card.x);
  /* (2) tap → picker */
  const n0=S.nights;chooseM(Q[0].opts.indexOf(card));await W(400);showModal();await W(600);
  const pk=Q[0];const P=(pk.opts||[]);const ppl=P.filter(o=>o.kgt);
  ok('picker',pk.pid==='night2'&&pk.pp.pick==='tw'&&ppl.length===T.length&&ppl.every(o=>T.includes(o.kgt))&&(!stranger||!ppl.some(o=>o.kgt===stranger))&&P[P.length-1].n==='Thôi',JSON.stringify(P.map(o=>o.n)));
  ok('pickerOdds',ppl.every(o=>/^(Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững) ·/.test(o.x)),ppl.map(o=>o.x).join('|'));
  ok('noNightYet',S.nights===n0,S.nights+' vs '+n0);
  const faces=[...document.querySelectorAll('#modal .opts button')].filter(b=>/^face/.test(b.dataset.kopic||'')||b.querySelector('.kopface')).length;ok('portraits',faces>=ppl.length,faces+'/'+ppl.length);
  /* (4) Thôi → back to the talk, nothing paid */
  chooseM(P.length-1);await W(400);ok('thoiBack',Q[0]&&Q[0].pid==='night2'&&!Q[0].pp.pick&&S.nights===n0,Q[0]&&Q[0].pid+' '+JSON.stringify(Q[0]&&Q[0].pp));
  /* (3) pick the 2nd person → night once, pillowDo on THAT one */
  chooseM(Q[0].opts.findIndex(o=>/^Thì thầm nói xấu…$/.test(o.n)));await W(300);const tgt=Q[0].opts.filter(o=>o.kgt)[1].kgt;let hit=null;const pd=pillowDo;pillowDo=function(a,t){hit=t;return pd.apply(this,arguments)};
  const s0=tgt.sung;chooseM(Q[0].opts.findIndex(o=>o.kgt===tgt));pillowDo=pd;await W(300);
  ok('pickPays',S.nights===n0+1&&hit===tgt,`nights ${n0}->${S.nights} hit ${hit&&hit.name} want ${tgt.name}`);
  /* (6) odds per target + one rule both sides */
  const a={name:'x',sung:5},z={name:'y',sung:80};ok('oddsByTarget',pillowO(S,5,a)>pillowO(S,5,z)&&BAL.tw.g.pillow.o.length===6,pillowO(S,5,a)+' '+pillowO(S,5,z));
  ok('npcSameRule',/pillowO\(v,sc,t\)/.test(String(pillowNpc)),'');
  /* (5) sons */
  clean();const mk=n=>({name:n,sex:'m',alive:true,fond:40,age:3,hp:80});const ks=[mk('Hoàng tử A'),mk('Hoàng tử B')];const kids0=S.kids;S.kids=kids0.concat(ks);
  pushFront(mkP('night2',{s:7,ex:''}),'Đêm thị tẩm');const so=Q[0].opts.find(o=>o.n==='Xin cho con…');ok('sonCard',!!so,Q[0].opts.map(o=>o.n).join('|'));
  if(so){chooseM(Q[0].opts.indexOf(so));await W(300);const sp=Q[0].opts;ok('sonPicker',Q[0].pp.pick==='son'&&sp.filter(o=>o.kgp).length===2&&sp[sp.length-1].n==='Thôi',sp.map(o=>o.n).join('|'));
   const f0=ks[1].fond,a0=S.an;const rl=roll;roll=()=>true;chooseM(sp.findIndex(o=>o.kgp===ks[1]));roll=rl;ok('sonPick',ks[1].fond>f0&&ks[0].fond===40,ks.map(k=>k.fond).join(','))}
  /* (8) law 11: Thái y viện child picker (bạc road + Sủng road), the weakest first, cost paid on the pick */
  {const mkk=(n,hp)=>({name:n,sex:'f',alive:true,fond:40,age:3,hp});const K2=[mkk('Công chúa X',30),mkk('Công chúa Y',20)];S.kids=kids0.concat(K2);clean();
   const A=talkOpts({kind:'ty'}).map(a=>a.n);ok('tyCards',A.includes('Xin thuốc cho con…')&&A.includes('Cầu xin ngự y cho con…'),A.join('|'));
   S.bac=Math.max(S.bac,200);const b0=S.bac;pushDil(mkP('kidmedpick',{how:'vien'}),'x');const o=Q[0].opts;ok('kidPicker',o[0].kgp===K2[1]&&o[1].kgp===K2[0]&&o[o.length-1].n==='Thôi',o.map(x=>x.n).join('|'));
   const h0=K2[0].hp;chooseM(1);ok('kidPick',K2[0].hp>h0&&K2[1].hp===20&&S.bac<b0,`hp ${h0}->${K2[0].hp} bac ${b0}->${S.bac}`);clean()}
  S.kids=kids0;clean();
  /* ring look: picker frame through the kit ring */
  window.__kringOff=0;pushFront(mkP('night2',{s:7,ex:'',pick:'tw'}),'Đêm thị tẩm');showModal();await W(3000);R.ring=!!(window.kitRing&&kitRing.cur);ok('ringNightBg',!R.ring||/ev-night2/.test(JSON.stringify(kitRing.cur.o.bg||'')),String(kitRing.cur&&kitRing.cur.o.bg));
  /* (9) RV-198 §18: the «Chọn» plaque has a real picture (no .kfoc-ph) and, lifted by her tap (kit rule owner 27/11 ~01:35Z: the line shows on lift), its odds word is ON SCREEN */
  if(R.ring){kitRing.focus();await W(2500);const pb=document.querySelector('.kscn .kpk-b');const ph=pb&&pb.querySelector('.kfoc-ph');const im=pb&&pb.querySelector('img.kfoc-pic');
   ok('plaquePic',!!pb&&!ph&&!!im&&/act-thi-tham-noi-xau-h/.test(im.src),pb?(im?im.src:'ph'):'no plaque');
   if(pb){pb.click();await W(1500);const od=pb.querySelector('.kfoc-od .kodm');const r=od&&od.getBoundingClientRect();const cs=od&&getComputedStyle(od);
    ok('plaqueOddsOnScreen',!!r&&r.width>8&&r.height>6&&r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight&&cs.visibility!=='hidden'&&/(Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững)/.test(od.textContent),r?JSON.stringify([r.left,r.top,r.width,r.height]):'none')}}
  return R});
 if(OUT){await p.screenshot({path:`${OUT}/ring-lift-${v}.jpg`,type:'jpeg',quality:60})}
 const bad=Object.entries(r).filter(([k,x])=>typeof x==='string'&&x.startsWith('FAIL'));if(errs.length)bad.push(['pageerror',errs.slice(0,3).join(' | ')]);fail+=bad.length;
 console.log(v,JSON.stringify(r),bad.length?'\nBAD '+JSON.stringify(bad):'');await c.close()}
await b.close();console.log(fail?`FAIL ${fail}`:'ALL PASS');process.exit(fail?1:0)})();
