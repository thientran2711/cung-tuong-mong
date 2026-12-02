/* EVENT-BUDGET measure (owner OD 30/11 ~01:28Z «Các sự kiện hàng ngày vẫn còn rất nhiều, sự kiện thi thố có khi 1 ngày 2 3 cái liên tục»).
   Robot play (dev/measure harness inpage6 + inbal, the same bots as spread_hist.js) of N lives x WEEKS game days (wk() = one tuần = one game
   day, the unit of the D2 cap BAL.evc; 36 a year → 2 years = 72). Records EVERY card (popup) she is SHOWN (Q[0] painted in #modal), with its
   day, title, pid, the D2 kind (jevc evcKind: fest / harm / visit / ky / opt, null = not under the D2 cap) and whether it is a CONTEST.
   CONTEST = any card that asks her to enter or runs a contest (thi thố): j71 festival invitation / day card / tribute sign-up (j71i / j71x /
   title «Lời mời» / «Hội thi» / «thi»), j82 mini-game contests, j34 Tranh ghế rounds.
   usage: node dev/measure/evbudget-measure.js <lives> <out.json> [weeks=72]   env GAME=<path to index.html> VP=755x1000 MODE=sens PROBE=1 (row 20 = body text)
   rows: 16 world-stamped · 17 kit panel · 18 onClose · 19 evcHasGL (a Được / Mất row) · 20 body (PROBE)
   Output: raw per-day rows; dev/measure/evbudget-table.js prints the table. Read-only on the game (only wraps showModal to log). */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const LIVES=+process.argv[2]||3,OUT=process.argv[3]||'/dev/stdout',WEEKS=+process.argv[4]||72,mode=process.env.MODE||'sens',SH=+process.env.SH||0;
const M=__dirname,GAME=process.env.GAME||path.join(__dirname,'..','index.html');
const ORIG=(process.env.ORIG||'tt,dtq,muoi,cn,nc,td,ch,thd,cnv').split(',').map(x=>`'${x}'`).join(',');/* ORIG env (E2-REPEAT repeat-scan): the origins to cycle */
const PRE=`(function(){const O=[${ORIG}];window.__hOi=${SH};const s0=start;start=function(){window.__forceOrigin=O[(window.__hOi++)%O.length];return s0.apply(this,arguments)}})();`;
const HOOK=`(function(){
 const H=window.__EB={lives:[],cur:null,errs:[]};
 const HD=Object.getOwnPropertyDescriptor(HTMLElement.prototype,"hidden");const realHid=()=>HD.get.call($("modal"));
 const strip=x=>String(x||"").replace(/<[^>]+>/g," ").replace(/\\s+/g," ").trim();
 function begin(){H.cur={o:S.origin&&S.origin.k,d0:wk(),d1:wk(),cards:[]}}
 function flush(){const c=H.cur;if(!c)return;H.lives.push(c);H.cur=null}
 const stamp=src=>{try{for(const m of Q)if(m&&typeof m==="object"&&!m.__ebSrc)m.__ebSrc=src}catch(e){}};
 const sm0=showModal;showModal=function(){try{stamp(H.inNB?"ev":"act")}catch(e){}const r=sm0.apply(this,arguments);try{stamp(H.inNB?"ev":"act");if(S&&!S.dead&&H.cur){const m=Q[0];if(m&&typeof m==="object"&&!m.__ebS&&!realHid()){m.__ebS=1;
   let k=null;try{k=typeof evcKind==="function"?evcKind(m):null}catch(e){}
   let opt=null;try{opt=typeof evOptional==="function"?!!evOptional(m):null}catch(e){}
   H.cur.d1=Math.max(H.cur.d1,wk());
   H.cur.cards.push([wk(),S.buoi||0,strip(m.t).slice(0,60),String(m.pid||""),k,m.opts&&m.opts.length?m.opts.length:0,m.must?1:0,opt?1:0,String(m.cls||"").slice(0,20),m.kind||"",strip(m.h).slice(0,70),m.__ebSrc||"?",m.evcN?1:0,String(m.rk||""),m.ctk?String(m.ctk):"",m.evcCont?1:0,m.__evcW?1:0,m.kit?1:0,m.onClose?1:0,(typeof evcHasGL==="function"&&evcHasGL(m))?1:0,${process.env.PROBE?1:0}?strip(m.h||(m.kit&&JSON.stringify(m.kit.facts||m.kit.rows||""))).slice(0,300):""])}}}catch(e){if(H.errs.length<20)H.errs.push(String(e).slice(0,120))}return r};
 const nb0=nextBuoi;nextBuoi=function(){H.inNB=(H.inNB||0)+1;let r;try{r=nb0.apply(this,arguments)}finally{H.inNB--}stamp("ev");return r};
 const st0=start;start=function(){try{if(H.cur&&!H.cur.end&&S)H.cur.stuck={wk:wk(),buoi:S.buoi,Q:Q.map(m=>String(m.t||'').slice(0,30)),W:(typeof EVCW!=='undefined'?EVCW:[]).map(w=>w.k+':'+String(w.m.t||'').slice(0,30)+':'+w.at+':'+(w.m.must?1:0)),hid:$('modal').hidden,mg:!!S.mg}}catch(e){}flush();const r=st0.apply(this,arguments);try{begin()}catch(e){}return r};
 const ov0=over;over=function(){try{if(H.cur)H.cur.d1=Math.max(H.cur.d1,wk());H.cur.end="over"}catch(e){}flush();return ov0.apply(this,arguments)};
 window.__EBend=function(){try{if(S&&!S.dead&&H.cur){const R=H.cur.rk=H.cur.rk||{};const r=S.rank||0;if(R[r]==null)R[r]=wk()-H.cur.d0}}catch(e){}if(S&&!S.dead&&H.cur&&wk()-H.cur.d0>=${WEEKS}){H.cur.d1=wk();H.cur.end="cap";flush();Q=[];try{if(typeof SP13!=="undefined")SP13.reset()}catch(e){}start()}};
})();`;
(async()=>{const b=await chromium.launch({args:['--disable-dev-shm-usage','--disable-gpu']});const VPX=(process.env.VP||'755x1000').split('x').map(Number);const ctx=await b.newContext({viewport:{width:VPX[0],height:VPX[1]}});const page=await ctx.newPage();
 await page.route(u=>!/^file:/.test(String(u)),r=>r.abort());await page.route(/\.(webp|png|jpg|mp3|ogg|webm|mp4)$/,r=>r.abort());
 const errs=[];page.on('pageerror',e=>errs.push(e.message.slice(0,200)));const cerr=[];page.on('console',m=>{if(m.type()==='error'&&cerr.length<30)cerr.push(m.text().slice(0,300))});
 await page.goto('file://'+GAME,{waitUntil:'domcontentloaded'});await page.waitForTimeout(500);
 await page.evaluate(()=>localStorage.clear());await page.reload({waitUntil:'domcontentloaded'});await page.waitForTimeout(500);
 await page.evaluate(PRE);await page.evaluate(()=>document.querySelector('#slots button[data-new="1"]').click());await page.waitForTimeout(800);
 await page.evaluate(`window.__servPolicy='';window.__aff=0;window.__balO=null;window.__fairO=null;window.__q72O=null;window.__xO=null;window.__q72off=1`);
 for(const f of ['inpage6.js','inbal.js'])await page.evaluate(fs.readFileSync(path.join(M,f),'utf8'));
 await page.evaluate(HOOK);await page.evaluate(()=>start());
 const t0=Date.now();
 while(true){const n=await page.evaluate(([m])=>{for(let i=0;i<10;i++){window.__bot.step(m,20);window.__EBend()}return window.__EB.lives.length},[mode]);if(n>=LIVES)break;if(Date.now()-t0>(+process.env.CAP||2400)*1e3){console.log('time cap');break}}
 const out=await page.evaluate(()=>{try{if(window.__EB.cur){window.__EB.cur.end="open";window.__EB.lives.push(window.__EB.cur);window.__EB.cur=null}}catch(e){}return{lives:window.__EB.lives,errs:window.__EB.errs,evc:typeof BAL!=="undefined"?BAL.evc:null,eb:typeof BAL!=="undefined"?BAL.evb||null:null}});
 out.pageErrors=errs.slice(0,20);out.consoleErr=cerr;try{out.state=await page.evaluate(()=>({wk:wk(),buoi:S.buoi,dead:S.dead,mg:!!S.mg,Q:Q.map(m=>String(m.t||'').slice(0,30)),W:EVCW.map(w=>w.k+':'+String(w.m.t||'').slice(0,30)+':'+w.at+':'+(w.m.must?1:0)),hid:$('modal').hidden,ew:EVCW.length}))}catch(e){out.state=String(e)}out.pageErrorN=errs.length;out.vp=process.env.VP||'755x1000';out.weeks=WEEKS;
 fs.writeFileSync(OUT,JSON.stringify(out));
 console.log('lives',out.lives.length,'days',out.lives.map(l=>l.d1-l.d0).join(','),'cards',out.lives.map(l=>l.cards.length).join(','),'pageErr',errs.length,'s',Math.round((Date.now()-t0)/1000));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
