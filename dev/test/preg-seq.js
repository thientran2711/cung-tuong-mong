/* review/preg-card — PREG-SEQ (owner bug OD 30/11 ~01:44Z «trình tự thông báo có thai lộn xộn»): ONE order for every pregnancy notice.
   (1) conception silent (night / tryst → j75 pregConceive / pregHush): no log line, no chip, no bloom, no «Báo tin» act, no tryst / book card;
   (2) the thái y confirms (j75 pregFind): «Báo hay giấu thai» card (+ the book mismatch line for a tryst);
   (3) only then the bloom (j93 kmDiff) and the chip; a loss before the confirm names the pregnancy in the same line;
   NPC: silent conception; her announcement is a log line «X báo tin có thai (Mang thai N/T tuần)» (j8 → pregNews).
   usage: node dev/test/preg-seq.js <index.html>   (Fold 755x1000 + iPad 1180x820) */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const IDX=path.resolve(process.argv[2]||'dev/index.html');const fails=[];
(async()=>{const b=await chromium.launch();
 for(const [w,h,tag] of [[755,1000,'fold'],[1180,820,'ipad']]){
  const p=await (await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
  const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));let ok=false;
  for(let t=0;t<8&&!ok;t++){await p.goto('file://'+IDX,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function');await p.waitForTimeout(2000);
   ok=await p.evaluate(()=>{try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;start();Q.length=0;render();return !isSrv()&&!S.out})}
  if(!ok){fails.push(tag+': no consort start');continue}
  const r=await p.evaluate(()=>{const f=[];const pl=x=>String(x||'').replace(/<[^>]*>/g,'');
   const blooms=[];const kb0=kitBloom;kitBloom=function(o){blooms.push(o&&o.title);return kb0.apply(this,arguments)};window.kitBloom=kitBloom;
   const newLogs=n0=>S.logs.slice(0,Math.max(0,(S.logSeq||0)-n0)).map(pl);
   /* (1) her conception by night(): silent */
   S.preg=0;S.fake=0;S.hidden=false;S.pregUnk=0;S.pregMismatch=false;const r0=roll;roll=()=>true;let n0=S.logSeq||0;night(S);roll=r0;
   if(!S.preg||!S.pregUnk||!S.hidden)f.push(`conception state preg ${S.preg} unk ${S.pregUnk} hidden ${S.hidden}`);
   if(newLogs(n0).some(x=>/thai|hỉ mạch/.test(x)))f.push('conception wrote a line: '+newLogs(n0).join(' | '));
   Q.length=0;render();renderHud2();
   if(document.querySelector('#hud2 .hc[data-hx="preg"]')||document.querySelector('#k3tt [data-k3="preg"]'))f.push('chip before the thái y');
   if(blooms.length)f.push('bloom before the thái y: '+blooms.join(','));
   if(pregCanHide(S))f.push('«Báo tin» act / card open before the thái y');
   /* tryst: silent too, and no book / tryst card before the confirm */
   S.preg=0;S.pregUnk=0;pregConceive(S,null);S.pregMismatch=true;deal();
   if(deck.some(c=>/phá thai|Thú tội|Kính sự phòng sửa sổ|Khai lùi/.test(c.n)))f.push('tryst / book card before the thái y: '+deck.filter(c=>/phá thai|Thú tội|Kính sự phòng|Khai lùi/.test(c.n)).map(c=>c.n).join(','));
   /* (2) the thái y confirms: the card, with the book mismatch line */
   S.preg=2;S.tuan=0;S.pregDisc=0;n0=S.logSeq||0;Q.length=0;pregFind();
   if(!(Q[0]&&Q[0].t==='Có tin vui · báo hay giấu thai'))f.push('confirm card: '+(Q[0]&&Q[0].t));
   if(!/không khớp đêm thị tẩm nào trong sổ Kính sự phòng/.test(pl(Q[0]&&Q[0].h)))f.push('confirm card: no book mismatch line');
   if(!newLogs(n0).some(x=>/Thái y bắt mạch: ngươi đã có thai/.test(x)))f.push('confirm: no log line');
   /* (3) only now the bloom and the chip */
   Q.length=0;render();renderHud2();/* E2-PREG-TAPS (CA-E3): the bloom words are the confirm card's header — no separate «Có tin vui» scene the week the thái y finds it */if(blooms.includes('Có tin vui'))f.push('a separate bloom after the confirm card: '+blooms.join(','));
   if(!document.querySelector('#hud2 .hc[data-hx="preg"]'))f.push('no chip after the confirm');
   deal();if(!deck.some(c=>/phá thai/.test(c.n)))f.push('tryst card missing after the confirm');
   /* a loss before the confirm names the pregnancy in the same line */
   S.preg=2;S.pregUnk=1;S.fake=0;S.hidden=true;n0=S.logSeq||0;roll=()=>true;const lr=pregMonthP(S);roll=r0;
   if(!/Thái y đến bắt mạch mới biết ngươi đã có thai/.test(pl(lr)))f.push('loss before confirm: '+pl(lr));if(S.pregUnk)f.push('loss: still «unknown»');
   /* NPC: silent conception, her announcement is news */
   const v=liveRivals(true).find(x=>!x.male&&!x.queen&&x.alive!==false);Object.assign(v,{preg:0,fake:0,hidden:false,tamco:10});
   n0=S.logSeq||0;roll=()=>true;night(v);roll=r0;if(!v.preg||!v.hidden)f.push(`NPC conception: preg ${v.preg} hidden ${v.hidden}`);
   if(newLogs(n0).some(x=>/thai|hỉ mạch/.test(x)))f.push('NPC conception wrote a pregnancy line: '+newLogs(n0).join(' | '));
   v.preg=3;n0=S.logSeq||0;roll=()=>true;const t=TW.announce.run(v,null,true);/* the deed itself (jagent mutes twDo outside its tick; the tick calls the same run) */roll=r0;
   if(v.hidden)f.push('NPC announce: still hidden');if(!newLogs(n0).some(x=>/báo tin có thai \(Mang thai \d+\/\d+ tuần\)/.test(x)))f.push('NPC announce line: '+newLogs(n0).join(' | ')+' / '+t);
   kitBloom=kb0;window.kitBloom=kb0;return f});
  fails.push(...r.map(x=>tag+': '+x));if(errs.length)fails.push(tag+': page errors '+errs.join(' / '));await p.close()}
 {const js=fs.readFileSync(path.join(path.dirname(IDX),'build/all.js'),'utf8');
  for(const re of [/S\.pregWk=wk\(\);S\.trueFather=m\.id;const ok=\(S\.nightLog\|\|\[\]\)\.some\(\w=>Math\.abs\(\w-wk\(\)\)<=1\);S\.pregMismatch=!ok;r\+=ok\?" Mấy hôm sau/,/S\.pregDisc=wk\(\)\+3\+R\(4\)/,/Thái y nói chưa thấy hỉ mạch\./,/function kmSnap\(\)\{[^}]*preg:!!S\.preg,/,/if\(!p\.hidden\)ap\(p,\{sung:/])if(re.test(js))fails.push('old line still in the build: '+re);
  if((js.match(/if\(a!==S&&typeof pregNews==="function"\)pregNews\(a,r\)/g)||[]).length!==2)fails.push('jtwoway announce / fakePreg do not write pregNews');
  if(!/else if\(!S\.preg\)P\.push\(`<p class="past">Chưa có hỉ mạch/.test(js))fails.push('jthaiy «Chưa có hỉ mạch» no longer guarded by !S.preg')}
 await b.close();if(fails.length){console.log('FAIL\n'+fails.join('\n'));process.exit(1)}console.log('PASS preg-seq (Fold + iPad): silent conception → thái y confirm card (bloom words = its header, no separate scene) + chip; tryst/book cards wait; loss names it; NPC announce is news')})();
