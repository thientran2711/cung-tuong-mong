/* b-chain-taps (MAIN 217 chain-audit CA-B1/B2/B3): REAL-TAP screen walker, the audit's own rule — the bot taps what a player taps (the first card,
   ✓ when the kit asks, then Tiếp / Nhận / ✕; a scene line = 1 tap); a «screen» = one thing that fills the view (a new title / buttons / scene).
   FLOW=walk (default): a fresh Tần walks from her palace to K (default «vuon»), a kỳ ngộ forced sure (BAL.kyngo.p0) → the walk's screens / taps.
   FLOW=morning: tối of the last tuần of a month → «Sang ngày mới» → every screen until the board is free; MORNING = from the first screen of the
   new day (the day turned) to the free board.
   usage: node dev/test/b-chain-taps.js <index.html url> [shotDir]   env VP=755x1000 (default) | 1180x820, FLOW, K. Prints each screen + TAPS line. */
const {chromium}=require('playwright');const URL=process.argv[2];const OUT=process.argv[3]||'';const [W,H]=(process.env.VP||'755x1000').split('x').map(Number);const fs=require('fs');if(OUT)fs.mkdirSync(OUT,{recursive:true});
const sleep=t=>new Promise(r=>setTimeout(r,t));const K=process.env.K||'vuon';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:W<1100,serviceWorkers:'block',reducedMotion:'reduce'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(0);
 await p.route(/\.(mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&window.KY&&typeof nfOn==='function',null,{timeout:0});await sleep(2500);
 await p.addStyleTag({content:'#kload,#klife{display:none!important}'});
 await p.evaluate(()=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;window.__nlInner=1;
  for(let i=0;i<60;i++){start();if(!isSrv()&&!(typeof isKc==="function"&&isKc())&&!(window.cycOn&&cycOn(S)))break}window.__nlInner=0;quiet=false;Q.length=0;S.rank=3;palFix();S.palCer=0;Q.length=0;document.getElementById('title').hidden=true;
  const B=BAL.kyngo;B.p0=100;B.pMax=100;S.buoi=0;used=0;S.place="home";render()});
  let day0=null;const walkS=async(rec,max)=>{const L=[];let taps=0,screens=0,last="";let idle=0;let mornAt=null,freeAt=null;
 for(let i=0;i<max;i++){await sleep(1200);
  const s=await p.evaluate(()=>{const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return r.width>4&&r.height>4&&cs.visibility!=="hidden"&&cs.display!=="none"&&+cs.opacity>0.05};
   const M=document.getElementById('modal');const top=document.elementFromPoint(innerWidth/2,innerHeight/2);
   const d={modal:!M.hidden&&vis(M),title:M&&!M.hidden?(document.getElementById('mt').textContent||""):"",q:Q.map(m=>m&&m.t).join("|"),top:top?String(top.id||top.className||top.tagName).slice(0,60):""};
   const opts=[...document.querySelectorAll('#modal .opts button, #modal .kpk-b')].filter(vis);d.opts=opts.map(o=>o.innerText.split("\n")[0].slice(0,40));
   const btns=[...document.querySelectorAll('button')].filter(vis).filter(b=>/^(Tiếp|Nhận|Đã hiểu|Đã rõ|Ta biết rồi|✕|×|Đóng|Xong|✓|Chọn)/.test((b.innerText||b.getAttribute('aria-label')||"").trim()));d.btns=btns.map(b=>(b.innerText||b.getAttribute('aria-label')||"").trim().slice(0,20));
   const say=[...document.querySelectorAll('.kdlgbox,.kscn,.ksay,.kdlg')].filter(vis);d.say=say.length?say[0].innerText.slice(0,60):"";
   const toast=[...document.querySelectorAll('#rtoast')].filter(vis);d.toast=toast.length?toast[0].innerText.slice(0,80):"";
   const bk=[...document.querySelectorAll('#dawn,.dawn')].filter(vis);d.book=bk.length?String(bk[0].className||bk[0].id).slice(0,30)+':'+bk[0].innerText.slice(0,50):'';const panel=[...document.querySelectorAll('.kpanel')].filter(vis);d.panel=panel.length?panel[0].innerText.slice(0,80):"";
   const km=[...document.querySelectorAll('.kmov:not(.km-out),#kmrew')].filter(vis);d.km=km.length?String(km[0].className).slice(0,40)+':'+km[0].innerText.slice(0,40):'';d.kmq=typeof KMQ!=='undefined'?KMQ.length:-1;d.place=S.place;d.clock=[wk(),S.buoi,S.tuan,S.month].join('.');d.next=$('next').disabled+':'+$('next').textContent;return d});
  const sig=JSON.stringify([s.km,s.title,s.opts,s.btns,s.say,s.toast,s.panel,s.book]);
  if(!mornAt&&String(s.clock).split('.')[0]!==String(day0))mornAt={taps,screens};if(sig!==last){screens++;if(rec)L.push(`#${screens} ${JSON.stringify(s)}`);last=sig;if(OUT&&rec)await p.screenshot({path:`${OUT}/${W}x${H}-${String(screens).padStart(2,'0')}.png`})}
  if(rec&&mornAt&&!s.modal&&!s.km&&!s.say&&!s.toast&&!s.book&&!s.panel&&!s.btns.length&&!s.q){freeAt={taps,screens};break}
  let did=false;
  if(s.km&&!s.modal){const kb=await p.$('.kmov:not(.km-out) button, #kmrew button');if(kb&&await kb.isVisible()){await kb.click({force:true})}else await p.mouse.click(W/2,H/2);taps++;did=true}
  else if(s.book&&!s.modal){const bs=await p.$$('#dawn button:not(:disabled)');let kb=null;for(const x of bs){const t=((await x.innerText().catch(()=>''))||(await x.getAttribute('aria-label'))||'').trim();if(/^(✕|Đóng|Gấp)/.test(t)&&await x.isVisible()){kb=x;break}}if(!kb)for(const x of bs){if(await x.isVisible()){kb=x;break}}if(kb){await kb.click({force:true})}else await p.mouse.click(W/2,H*0.7);taps++;did=true}
  else if(s.say){await p.mouse.click(W/2,H*0.6);taps++;did=true}
  else if(s.modal&&s.opts.length){let h=await p.$('#modal .opts button:not(:disabled), #modal .kpk-b');/* NIGHT=off (default in FLOW=morning): she lets the night pass (Thôi / Cáo bệnh) so every run reaches the same lonely-night morning */if(process.env.FLOW==='morning'&&process.env.NIGHT!=='on'&&/^Kính sự phòng/.test(s.title)){const all=await p.$$('#modal .opts button:not(:disabled)');for(const x of all){const t=(await x.innerText().catch(()=>''))||'';if(/Thôi|Cáo bệnh|Không/.test(t)){h=x;break}}}if(h){await h.click({force:true});taps++;await sleep(500);const ok=await p.$('#modal button.khok, #modal .kh-ok, #modal button[aria-label="Chọn"], #modal .khand .kok');if(ok&&await ok.isVisible()){await ok.click({force:true});taps++}did=true}}
  if(!did&&s.btns.length){const bs=await p.$$('button');for(const bt of bs){const t=((await bt.innerText().catch(()=>""))||"").trim();if(/^(Tiếp|Nhận|Đã hiểu|Đã rõ|Ta biết rồi|✕|×|Đóng|Xong)/.test(t)&&await bt.isVisible()){await bt.click({force:true});taps++;did=true;break}}}
  if(!did&&s.toast){await p.click('#rtoast',{force:true}).catch(()=>{});taps++;did=true}
  if(!did){idle++;if(idle>5)break}else idle=0}
 return {L,taps,screens,mornAt,freeAt}};


 await sleep(1500);
 await walkS(false,30);
 for(let i=0;i<12;i++){const n=await p.evaluate(()=>{const v=[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&/^(Đã hiểu|Nhận|✕|Tiếp|Đã rõ)/.test((b.innerText||'').trim()));if(v[0]){v[0].click();return 1}return Q.length?(Q.length=0,showModal(),1):0});if(!n)break;await sleep(900)}
 await p.evaluate(()=>{S.buoi=0;used=0;S.place='home';render()});await sleep(800);
 if(process.env.FLOW==='morning'){await p.evaluate(()=>{S.tuan=2;S.buoi=B4L;used=4;S.cyb=Object.assign(S.cyb||{},{lie:wk(),rk:wk(),rv:"lui"});render()});await sleep(800);const nx=await p.evaluate(()=>{const b=document.getElementById('next');const r=b.getBoundingClientRect();const t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);b.click();return {top:t&&(t.id||t.className),clock:[wk(),S.buoi].join('.')}});day0=String(nx.clock).split('.')[0];console.log('morning: pressed',JSON.stringify(nx));await sleep(2500);console.log('after',await p.evaluate(()=>JSON.stringify({c:[wk(),S.buoi,used,S.toMorning],old:dqOldPending(),dawn:dqDawn(),kmBusy:typeof kmBusy!=='undefined'&&kmBusy,Q:Q.length,dq:DQ.stat,held:DQ.held||DQ.hold||null,nf:typeof nfParked==='function'&&nfParked(),mg:S.mg})))}
 else{const pre=await p.evaluate(k=>{const q0=Q.length;goTo(k);return {q0,place:S.place,Q:Q.map(m=>m&&m.t)}},K);console.log('goTo',JSON.stringify(pre))}
 const RR=await walkS(true,60);console.log(RR.L.join('\n'));console.log(`TAPS ${RR.taps} SCREENS ${RR.screens}`+(RR.mornAt?` · MORNING (from the first screen of the new day) TAPS ${RR.taps-RR.mornAt.taps} SCREENS ${RR.screens-RR.mornAt.screens}`:''));console.log('errs',errs.slice(0,3));await b.close()})();
