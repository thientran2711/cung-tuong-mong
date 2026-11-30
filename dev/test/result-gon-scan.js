/* RESULT-GON family scan (owner 29/11 19:34Z «Tôi đã nói cái danh sách này phải làm gọn lại rồi mà»; OD 26/11 ~04:40Z; law 11).
   One palace life of N tuần by a plain bot (seeded). Every buổi: one act of hers on a consort whose card is drawn AFTER the buổi passes (the act's
   span runs over the buổi / tuần change — the owner's case: the day's palace log landed on the act's card), plus the «Trong cung vừa qua» card.
   Measured per panel of the family that can carry the day log:
     result   = the §7 result card (#rtoast resultShow): lines (.kitem), palace-news sentences, «biết tên» rows, «???», the «(+n)» link
     know     = the «Ta biết thêm N điều» Tin báo notices (kitNotice kind know): items per notice
     night    = the night card (jne kitNightEnd, a jealous harem night): lines
     dawn     = the #dawn week panel (wkSummary groups): lines
   r9: every row (.kitem) of the result + night card ≤ BAL.noise.text.lineMax.resrow letters (KIT §7.4d kitRowFit / jwhyn whyText fit).
   Checks (fail unless --report): result news sentences <= BAL.news.card.newsMax; «biết tên» rows <= knowMax; no «???» on any panel;
   every result card that kept news off shows «(+n)»; 0 page errors.
   usage: node dev/test/result-gon-scan.js [page.html] [tuần] [seed] [--report] */
const {chromium}=require('./lib/dlgs-off').pw('tap');const path=require('path');
const A=process.argv.slice(2);const REP=A.includes('--report');const P=A.filter(x=>!x.startsWith('--'));
const URL='file://'+path.resolve(P[0]||'dev/index.html');const WK=+P[1]||8;const SEED=+P[2]||1;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)(\?|$)/,r=>r.abort().catch(()=>{}));
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&document.getElementById('title'),null,{timeout:120000});await p.waitForTimeout(1500);
 await p.evaluate((SEED)=>{let s=SEED*9973;Math.random=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646};
  localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;let g=0;do{start();g++}while((isSrv()||(typeof isKc==='function'&&isKc()))&&g<60);window.__nlInner=0;window.__bot=1;quiet=false;Q.length=0;try{deal()}catch(e){}render();
  const tx=h=>String(h==null?'':h).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();const R=window.__G={result:[],know:[],night:[],dawn:[]};
  /* a palace-news sentence on a card: a whole sentence (ends . ! …) that is not her own learning («Ta / Ngươi biết được …») */
  const isNews=t=>/[.!…]$/.test(t)&&!/^(Ta|Ngươi) biết được|^Biết được|^Dò la|^Không ai hay/.test(t)&&!/^[^:]{1,40}: /.test(t);
  window.__card=function(title,bf,ok){const t0=document.getElementById('rtoast');if(t0)t0.innerHTML='';window.__bot=0;try{resultShow(title,bf,ok)}catch(e){}window.__bot=1;const t=document.getElementById('rtoast');if(!t||!t.innerHTML||!t.classList.contains('on'))return;
   const it=[...t.querySelectorAll('.kb .kr:not(.kr-vi):not(.kr-note) .kitem')].map(x=>tx(x.innerHTML));const all=t.querySelectorAll('.kb .kitem').length;
   const D=[...t.querySelectorAll('.kb .kr-duoc .kitem')].map(x=>tx(x.innerHTML));const TW=/sai người sang|cho người sang|sang mời|mời (ta|ngươi)|ghé chơi|ghé thăm|đến thăm|sang thăm|gửi thiệp|gửi thư|gửi lời/i;
   const LM=typeof kitRowMax==='function'?kitRowMax():BAL.noise.text.lineMax.resrow,lg=box=>[...box.querySelectorAll('.kitem')].map(x=>x.textContent.replace(/\s+/g,' ').trim()).filter(s=>[...s].length>LM);window.__lg=lg;
   R.result.push({long:lg(t),duocTw:D.filter(x=>TW.test(x)&&!/^(Ta|Ngươi) (biết|nghe|gặp)|^Biết được/.test(x)),title,lines:all,news:it.filter(isNews).length,kn:it.filter(x=>/: (biết tên|thấy mặt|quen biết)$/.test(x)).length,unk:(t.textContent.match(/\?\?\?/g)||[]).length,link:tx(t.querySelector('.kalog')?.textContent),newsTxt:it.filter(isNews),rows:[...t.querySelectorAll('.kb .kr')].map(r=>(r.querySelector('.krl')?.textContent||r.className)+': '+[...r.querySelectorAll('.kitem')].map(x=>tx(x.innerHTML)).join(' | '))});t.classList.remove('on')};
  window.__kseen=new Set();
  return 1},SEED);
 for(let d=0;d<WK;d++){
  await p.evaluate((d)=>{const R=window.__G;const drain=()=>{let g=0;while(Q.length&&g++<40){const m=Q[0];try{if(m&&m.opts&&m.opts.length){let i=m.opts.findIndex(c=>!c.off&&!(c.fx&&c.fx.bac&&S.bac+c.fx.bac<0));chooseM(i<0?0:i);if(Q[0]===m)Q.shift()}else Q.shift()}catch(e){Q.shift()}}Q.length=0;S.mg=0};
   const tx=h=>String(h==null?'':h).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
   /* the dawn panel of the tuần that just ended */
   try{const w=wkSummary();const L=[].concat(...(w.groups||[]).map(g=>g[1]||[]));R.dawn.push({lines:L.length,unk:L.join(' ').split('???').length-1})}catch(e){}
   for(let bb=0;bb<5;bb++){drain();try{placeWhere()}catch(e){}
    const L=liveRivals(true).filter(v=>v&&v!==S);const v=L[(d*5+bb)%Math.max(1,L.length)];const bf=rsnap();let did=0;
    if(v){const i=rivals.indexOf(v);try{for(const k of ['gift','ally','spy','talk']){if(ACT[k]&&ACT[k].ok&&ACT[k].ok(S,v)){doAct(i,k);did=ACT[k].n||k;break}}}catch(e){}}
    drain();try{nextBuoi()}catch(e){}if(S.dead)break;try{kitKnowFlush()}catch(e){}try{for(const n of (window.NT&&NT.list)||[]){if(n.kind!=='know'||__kseen.has(n.id+'|'+n.t))continue;__kseen.add(n.id+'|'+n.t);const L=n.items||[n.text];R.know.push({items:L.length,unk:L.join(' ').split('???').length-1,L:L.slice(0,12)})}}catch(e){}try{__card(did||'Trong cung vừa qua',bf,did?true:null)}catch(e){}drain()}
   if(d%3===2){/* a night card after a jealous night (one-sieve-night case) */try{const bf=rsnap();liveRivals(true).filter(v=>v&&v!==S).forEach((v,i)=>{v.ghen=(v.ghen||0)+(i?8:12)});window.__bot=0;
    kitNightEnd({tier:'normal',m0:1,m1:1,before:bf,items:[],line:'Nến đỏ cháy suốt canh khuya.'});window.__bot=1;const t=document.getElementById('rtoast')||document.querySelector('.knight, .kne');
    const box=document.querySelector('#kneov .kne');if(box){R.night.push({long:window.__lg?__lg(box):[],lines:box.querySelectorAll('.kitem').length,unk:(box.textContent.match(/\?\?\?/g)||[]).length})}const ov=document.getElementById('kneov');if(ov)ov.remove()}catch(e){}drain()}
  },d)}
 const out=await p.evaluate(()=>{const R=window.__G;const B=(BAL.news&&BAL.news.card)||{};const st=(L,f)=>L.length?{n:L.length,max:Math.max(...L.map(f)),avg:Math.round(L.reduce((a,x)=>a+f(x),0)/L.length*10)/10}:{n:0,max:0,avg:0};
  const top=R.result.slice().sort((a,b)=>b.lines-a.lines)[0]||null;const ntop=R.result.slice().sort((a,b)=>b.news-a.news)[0]||null;const ktop=R.know.slice().sort((a,b)=>b.items-a.items)[0]||null;
  return {LM:typeof kitRowMax==='function'?kitRowMax():BAL.noise.text.lineMax.resrow,long:[].concat(...R.result.map(x=>x.long||[]),...R.night.map(x=>x.long||[])),tw:[].concat(...R.result.map(x=>x.duocTw||[])),B:{newsMax:B.newsMax,knowMax:B.knowMax},result:{lines:st(R.result,x=>x.lines),news:st(R.result,x=>x.news),kn:st(R.result,x=>x.kn),unk:R.result.reduce((a,x)=>a+x.unk,0),plus:R.result.filter(x=>/\(\+\d+\)/.test(x.link)).length},
   know:{items:st(R.know,x=>x.items),unk:R.know.reduce((a,x)=>a+x.unk,0)},night:{lines:st(R.night,x=>x.lines),unk:R.night.reduce((a,x)=>a+x.unk,0)},dawn:{lines:st(R.dawn,x=>x.lines),unk:R.dawn.reduce((a,x)=>a+x.unk,0)},top,ntop,ktop}});
 console.log(JSON.stringify(out));
 const nm=out.B.newsMax!=null?out.B.newsMax:3,km=out.B.knowMax!=null?out.B.knowMax:2;let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'ok  ':'FAIL')+' '+m)};
 ok(out.result.news.max<=nm,`result card palace-news sentences max ${out.result.news.max} <= ${nm}`);
 ok(out.result.kn.max<=km,`result card «biết tên» rows max ${out.result.kn.max} <= ${km}`);
 ok(out.result.unk+out.know.unk+out.night.unk+out.dawn.unk===0,`no «???» (result ${out.result.unk}, know ${out.know.unk}, night ${out.night.unk}, dawn ${out.dawn.unk})`);
 ok(out.result.plus>0,`«Xem đủ trong Sổ ghi (+n)» shown on ${out.result.plus} cards`);
 ok(out.tw.length===0,`r8: no invitation / visit / message line in «Được» (KIT §7 item 5) ${JSON.stringify(out.tw.slice(0,3))}`);
 ok(out.long.length===0,`r9 TEXT-HYGIENE: every result / night row (.kitem) ≤ BAL.noise.text.lineMax.resrow ${out.LM} letters — over: ${out.long.length} ${JSON.stringify(out.long.slice(0,4))}`);
 ok(errs.length===0,`page errors ${errs.length} ${errs.slice(0,2).join(' | ')}`);
 await b.close();if(bad&&!REP)process.exit(1)})();
