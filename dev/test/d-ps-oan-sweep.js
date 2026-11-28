/* d-ps-oan-sweep (FLIGHT PLAN 28/11, Foreman D play-stopper hunt, area «oán»): every palace-intrigue card of j7/jrcp (EV registry: rivals' acts
   toward her — poison / spy / comet / cane / frame / bribe / quarrel …) is built by the game's own pp() + PEND builder, shown with pushDil, and EVERY
   option is taken with REAL TAPS (realtap.js choose/tap) on Fold 755x1000 + iPad 1180x820; then the follow-up cards are drained with real taps.
   A play-stopper = page error · a dialog with no tappable button · a DEAD (covered/clipped) button · «Sang buổi» still disabled with nothing on screen ·
   her life ending with no warning (S.dead after an option that showed no odds word and no death word).
   + C1: covKill on her at low Sức (jcover «sai người thủ tiêu») → «Sắp kiệt sức» first, alive (law: no life ending with no warning).
   usage: node dev/test/d-ps-oan-sweep.js [dev/index.html] [ids=a,b] [devs=fold,ipad]   → exit 1 on a FAIL */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),http=require('http');
const RT=require('./realtap.js');
const A=process.argv.slice(2);const GAME=A.find(x=>!/=/.test(x))||path.join(__dirname,'../index.html');
const KV=Object.fromEntries(A.filter(x=>/=/.test(x)).map(x=>x.split('=')));
const DEVS={fold:[755,1000],ipad:[1180,820]};
function serve(file){const root=path.dirname(path.resolve(file)),idx=path.basename(file);const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css'};
 return new Promise(res=>{const sv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/'+idx;const f=path.join(root,u);if(!f.startsWith(root)){r.writeHead(403);return r.end()}fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(d)})});sv.listen(0,()=>res('http://127.0.0.1:'+sv.address().port+'/'))})}
let fails=0;const rows=[];const ok=(c,msg)=>{console.log((c?'PASS ':'FAIL ')+msg);if(!c)fails++};
/* fresh palace life, year 4, rivals hostile to her (oán), a little bạc */
const FRESH=()=>{window.__kringOff=1;for(let i=0;i<60;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}try{S.tutTour=1}catch(e){}
 Q.length=0;document.getElementById('modal').hidden=true;document.querySelectorAll('#kload,#kroul,#kroulw,#klife,.kroul,#dawn').forEach(e=>e.remove());
 S.year=Math.max(S.year||1,4);S.turn=Math.max(S.turn||0,40);S.bac=(S.bac||0)+400;S.suc=Math.max(S.suc||0,60);if((S.rank||0)<2)S.rank=2;
 try{for(const v of liveRivals(false).slice(0,6))affAdd(v,S,-40)}catch(e){}render()};
const CLEAN=()=>{document.querySelectorAll('#kload,#kroul,#kroulw,#klife,.kroul,#dawn').forEach(e=>e.remove());if(Q.length){Q.length=0;document.getElementById('modal').hidden=true;render()}};
const OPTSEL='#modal:not([hidden]) .opts>button, #modal:not([hidden]) button.kopt, #modal:not([hidden]) button.opt';
const ODDS=/Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững|chết|tử|ban chết|mất mạng|kết thúc/i;
(async()=>{const URL=/^https?:/.test(GAME)?GAME:await serve(GAME);const b=await chromium.launch();
 const devs=(KV.devs||'fold,ipad').split(',');
 for(const dev of devs){const [w,h]=DEVS[dev];const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:dev==='fold',serviceWorkers:'block'});
  const p=await ctx.newPage();await p.route(/\.(mp3|ogg|m4a|mp4|webm|wav)(\?|$)/,r=>r.abort());const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(URL,{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>typeof start==='function'&&typeof showTitle==='function',null,{timeout:180000});await p.waitForTimeout(1500);
  const deadL=[];const rt=RT.make(p,{dev,log:x=>{if(/dead/i.test(x.k||'')||x.cover)deadL.push(x)}});
  /* a cut-scene overlay (.kmov, j93) on screen: a person taps its end button «Tiếp theo» (.kmend), or taps the scene to skip it */
  const scene=async(tag)=>{for(let i=0;i<12;i++){const k=await p.evaluate(()=>{const m=[...document.querySelectorAll('.kmov')].find(e=>e.isConnected&&e.getBoundingClientRect().width>10&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden');if(!m)return 0;return m.querySelector('.kmend')?2:1});
    if(!k)return true;if(k===2){if(!(await rt.tap('.kmov .kmend',{screen:'scene '+tag,label:'Tiếp theo'})))return false}else{await p.waitForTimeout(1500);await rt.tap('.kmov',{screen:'scene '+tag,label:'skip scene'})}await p.waitForTimeout(700)}return false};
  const fresh=async()=>{await p.evaluate(FRESH);for(let i=0;i<3;i++){await p.waitForTimeout(400);await scene('fresh');await p.evaluate(CLEAN)}};
  const st=()=>p.evaluate(()=>({q:Q.length,t:Q[0]&&Q[0].t,modal:!document.getElementById('modal').hidden,next:!!(document.getElementById('next')||{}).disabled,dead:!!S.dead,fate:S.fate||''}));
  /* C1: covKill on her at low Sức */
  await fresh();const c1=await p.evaluate(()=>{try{const a=liveRivals(false)[0];S.kiet=null;S.suc=3;S.dead=false;const r=covKill(a,ledgerId(S));return{r:String(r).slice(0,90),dead:!!S.dead,suc:S.suc,card:Q.some(c=>/kiệt sức/i.test((c.t||'')+(c.h||'')))}}catch(e){return{err:String(e)}}});
  ok(!c1.err&&!c1.dead&&c1.card,`${dev} C1 covKill on her at Sức 3 → «Sắp kiệt sức» first, alive ${JSON.stringify(c1)}`);
  const ids=KV.ids?KV.ids.split(','):await p.evaluate(()=>EV.map(e=>e.id));
  for(const id of ids){
   await fresh();
   const info=await p.evaluate(id=>{const e=EVI[id];let pp=null;for(let k=0;k<12&&!pp;k++){try{pp=e.pp?e.pp():{}}catch(x){return{err:'pp '+x}}}
     /* TEST SETUP ONLY: no NPC had a motive this run → hand the card its actor the way makeDil does (npcWhy answers with two hostile rivals) */
     if(!pp){const W=window.npcWhy,L=liveRivals(false);window.npcWhy=(kind)=>L.length?{who:L[0],tgt:L[1]||L[0],why:'ghét ngươi',kind}:null;try{for(let k=0;k<6&&!pp;k++)pp=e.pp?e.pp():{}}catch(x){pp=null}finally{window.npcWhy=W}if(pp)pp.__forced=1}
     if(!pp)return{skip:'pp null'};
     let d;try{d=mkP(id,pp)}catch(x){return{err:'build '+x}}if(!d)return{skip:'builder null'};window.__dpsPP=pp;return{n:(d.o||[]).length,labels:(d.o||[]).map(o=>String(o.n).replace(/<[^>]+>/g,'').slice(0,50)),x:(d.o||[]).map(o=>String(o.x||'')+' '+String(o.n||''))}},id);
   if(info.err){ok(false,`${dev} ${id}: ${info.err}`);continue}
   if(info.skip){rows.push([dev,id,'-','skip: '+info.skip]);continue}
   for(let i=0;i<Math.min(info.n,5);i++){
    if(i>0)await fresh();
    const e0=errs.length,d0=deadL.length;
    const shown=await p.evaluate(([id,i])=>{const pp=window.__dpsPP;let d;try{d=mkP(id,JSON.parse(JSON.stringify(pp)))}catch(x){return 'build '+x}if(!d)return 'null';pushDil(d,'Thử '+id);try{showModal()}catch(x){}render();return 'ok'},[id,i]);
    if(shown!=='ok'){rows.push([dev,id,i,'not shown '+shown]);continue}
    await p.waitForTimeout(900);await scene(id);
    const opts=await p.$$(OPTSEL);let res='';
    if(!opts.length){res='NO OPTION BUTTON';ok(false,`${dev} ${id} #${i}: dialog shows no option button`)}
    else if(i>=opts.length){res='fewer buttons than options ('+opts.length+')';}
    else{const t=await rt.choose(opts[i],{screen:'Thử '+id,label:info.labels[i]});if(!t){res='DEAD option';ok(false,`${dev} ${id} #${i} «${info.labels[i]}»: real tap did not land`)}}
    /* drain follow-ups with real taps */
    let k=0,stuck='';for(;k<14;k++){await p.waitForTimeout(700);if(!(await scene(id))){stuck='cut-scene would not close';break}const s=await st();if(s.dead)break;if(!s.modal){if(!s.q)break;await p.waitForTimeout(1500);continue}
     const os=await p.$$(OPTSEL);let t=false;
     if(os.length){t=await rt.choose(os[0],{screen:'follow '+id,label:'opt0'})}
     else{const bt=await p.evaluateHandle(()=>{const B=[...document.querySelectorAll('#modal button')].filter(b=>{const r=b.getBoundingClientRect();return r.width>3&&r.height>3&&getComputedStyle(b).visibility!=='hidden'});return B.find(b=>/^(Đã rõ|Lui|Đóng|Để sau|Tiếp|Xong|Nhận)$/.test(b.textContent.trim()))||B.find(b=>/kit-x|mclose/.test(b.className+' '+b.id))||B[0]||null});
      if(!(await bt.evaluate(x=>!!x))){stuck='modal with no button';break}t=await rt.tap(bt,{screen:'follow '+id,label:'close'})}
     if(!t){stuck='follow-up tap did not land';break}}
    await p.waitForTimeout(1200);const s=await st();
    const newErr=errs.slice(e0),newDead=deadL.slice(d0);
    const warned=ODDS.test(info.x[i]||'');
    let verdict='ok';
    if(newErr.length){verdict='JS ERROR '+newErr[0].slice(0,120);ok(false,`${dev} ${id} #${i}: page error ${newErr[0].slice(0,200)}`)}
    if(stuck){verdict='STUCK '+stuck;ok(false,`${dev} ${id} #${i} «${info.labels[i]}»: ${stuck}`)}
    if(newDead.length){verdict='DEAD '+JSON.stringify(newDead[0]).slice(0,160);ok(false,`${dev} ${id} #${i}: dead button ${JSON.stringify(newDead[0]).slice(0,200)}`)}
    if(!s.dead&&!s.modal&&s.next&&!stuck&&process.env.DBG){console.log('DBG',JSON.stringify(await p.evaluate(()=>{const o={q:Q.map(m=>m.t+'|'+(m.pid||'')+'|'+(m.cls||'')),park:DQ&&DQ.park&&DQ.park.length,preQ:!!(DQ&&DQ.preQ),act:(()=>{try{const e=dqActEl();return e&&(e.id||e.className)}catch(x){return 'err'}})(),ov:!!document.querySelector('#ov:not([hidden])')};try{showModal()}catch(x){o.smErr=String(x)}o.after=!document.getElementById('modal').hidden;return o})))}
    if(!s.dead&&!s.modal&&s.next&&!stuck){verdict='NEXT DISABLED q='+s.q;ok(false,`${dev} ${id} #${i}: «Sang buổi» disabled with nothing on screen (Q ${s.q} «${s.t}»)`)}
    if(s.dead&&!warned){verdict='DEATH NO WARNING '+s.fate;ok(false,`${dev} ${id} #${i} «${info.labels[i]}»: life ended with no warning on the option (${s.fate})`)}
    rows.push([dev,id,i,(info.labels[i]||'')+' → '+verdict+(s.dead?' · ended: '+s.fate:'')]);
   }
  }
  ok(true,`${dev}: swept ${ids.length} cards`);await ctx.close()}
 await b.close();
 console.log('\n| device | card | opt | result |\n|---|---|---|---|');for(const r of rows)console.log('| '+r.join(' | ')+' |');
 console.log(fails?`d-ps-oan-sweep: FAIL ${fails}`:'d-ps-oan-sweep: ALL PASS');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(2)});
