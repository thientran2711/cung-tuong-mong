/* b-oldsave-load (FLIGHT seat B-OLDSAVE-LOAD, Foreman B 28/11): sếp loads her EXISTING saves on the flight build.
   For every OLD build (index.html of an older LIVE sha, written to .tmp/old-<sha>.html) and every B-state case, a save is made mid-life on the
   OLD build (Sổ 1), then the NEWEST build (root index.html, HOST mode = what the device runs) is opened OFFLINE, the title's «Tiếp tục» is tapped,
   and the life plays N buổi (#next taps, every card answered by tapping its first open option), then a TRUE reload + «Tiếp tục» again.
   Play-stopper checks: load fails / blank screen / page error / stuck state (calendar does not move, a card that never closes) / lost progress
   (name, B state, calendar after the reload) / a notice that never shows (cards skipped by the driver are listed).
   Reuses the in-page player helpers of save-boundary-reload.js (__sbr) and the seeded Math.random of that test.
   usage: node dev/test/b-oldsave-load.js --old 5e013076,3211955a [--cases all|lc,ct,...] [--dev fold,ipadAir] [--buoi 50] [--out .tmp/bol] [--new index.html]
   → one line per check, jsonl in <out>/run.jsonl, PNG per case/device; exit 1 on FAIL. */
const {chromium}=require('playwright');const D=require('./lib/device');const fs=require('fs'),path=require('path'),http=require('http');
const ROOT=path.resolve(__dirname,'../..');const A=(k,d)=>{const i=process.argv.indexOf('--'+k);return i>0?process.argv[i+1]:d};
const OLDS=A('old','').split(',').filter(Boolean),DEVS=A('dev','fold,ipadAir').split(','),N=+A('buoi',50),OUT=path.resolve(A('out',path.join(ROOT,'.tmp/bol'))),NEW=path.resolve(ROOT,A('new','index.html'));
const SEED=+A('seed',7);fs.mkdirSync(OUT,{recursive:true});
const SBR=fs.readFileSync(__dirname+'/save-boundary-reload.js','utf8');
/* the driver lists every card it had to drop (a card that stayed after 3 answers = a dead option / stuck card) */
const H=eval(SBR.match(/const H=(`[\s\S]*?`);\n/)[1]).replace('chooseM(j<0?0:j)','{/* REAL TAP: the first open option on screen, then its ✓ (two-tap pick) */const M=document.getElementById("modal");let bt=null;for(let w=0;w<40&&!bt;w++){const V=x=>x.getBoundingClientRect().height>0&&!x.disabled;bt=[...M.querySelectorAll("button.opt:not(.kopinfo):not(.kdis)")].find(V)||[...M.querySelectorAll("button.main,button.kbtn:not(.kpk-gob)")].find(V);if(!bt)await sl(150)}if(bt){bt.click();await sl(120);const g=M.querySelector(".kpk-gob");if(g&&g.getBoundingClientRect().height>0)g.click()}else{(window.__notap=window.__notap||[]).push(String(m.t||"").replace(/<[^>]+>/g,"").slice(0,40)+" ["+this.why().slice(0,160)+"]");chooseM(j<0?0:j)}}').replace('if(m===this.lastM&&++this.sameM>=3){Q.shift();','if(m===this.lastM&&++this.sameM>=3){(window.__stuck=window.__stuck||[]).push(String(m.t||m.pid||"").replace(/<[^>]+>/g,"").slice(0,60));Q.shift();');
const seedInit=eval(SBR.match(/const seedInit=(seed=>\{[\s\S]*?\}\};)\n/)[1].replace(/;$/,''));
/* B-state cases, made on the OLD build after a new life (Sổ 1) + 3 buổi; each returns the facts the NEW build must keep */
const CASES={
 base:`0`,
 lc:`cold('phạm thượng','hh');`,                                   /* lãnh cung */
 ct:`S.confined=Math.max(S.confined||0,12);`,                       /* cấm túc */
 giang:`S.rank=Math.max(S.rank,4);demote(S,'phạm lỗi');`,           /* giáng phẩm */
 phe:`cold('mưu hại hoàng tự','hh','phe');`,                       /* phế (lãnh cung trọn đời) */
 srv:`0`,                                                           /* cung nữ life (origin cnv) */
 srvold:`S.age=Math.max(S.age,29);`,                                /* cung nữ near the xuất cung road */
 tn:`0`,                                                            /* tú nữ: saved on the selection days */
 coop:`S.coopRoom='Q9ZT';localStorage.setItem('ctm-coop-room','Q9ZT');localStorage.setItem('ctm-coop-rooms',JSON.stringify([{room:'Q9ZT',you:'b',name:S.name,at:Date.now()}]));`,
 reb:`0`,                                                           /* after a death → «Chuyển kiếp» → the next life */
 big:`0`                                                            /* ~4.8 M chars save */
};
const CS=A('cases','all')==='all'?Object.keys(CASES):A('cases').split(',');
let CUR=NEW;const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=p==='/index.html'?CUR:path.join(ROOT,p);
 fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':/\.html$/.test(f)?'text/html; charset=utf-8':/\.js$/.test(f)?'text/javascript':/\.json$/.test(f)?'application/json':'application/octet-stream'});r.end(b)})}).listen(0);
const URL=`http://127.0.0.1:${srv.address().port}/index.html`;const J=fs.createWriteStream(path.join(OUT,'run.jsonl'),{flags:'a'});
let fail=0;const ck=(n,c,x)=>{if(!c)fail++;console.log((c?'ok   ':'FAIL ')+n+(x!==undefined?' · '+JSON.stringify(x).slice(0,400):''));J.write(JSON.stringify({n,ok:!!c,x})+'\n')};
const facts=`(()=>({name:S.name,key:__sbr.key(),out:!!S.out,coldLife:!!S.coldLife,confined:S.confined|0,rank:S.rank,srv:!!S.srv,age:S.age,coop:S.coopRoom||'',dead:!!S.dead,rooms:(()=>{try{return CTM_ROOMS.list().map(r=>r.room)}catch(e){try{return JSON.parse(localStorage.getItem('ctm-coop-rooms')||'[]').map(r=>r.room)}catch(x){return[]}}})(),kiep:(()=>{try{return lifeLog().length}catch(e){return -1}})()}))()`;
async function play(g,n){/* n buổi of real taps: the khắc of the buổi is spent, «Sang buổi» (#next) is tapped, every card is answered */
 return g.evaluate(async n=>{const R={steps:0,stuckAt:'',dead:false};for(let i=0;i<n;i++){if(S.dead){R.dead=true;break}const k=__sbr.key();used=BAL.time.khac;const b=document.getElementById('next');
  if(!b){R.stuckAt='no #next '+k;break}b.disabled=false;b.click();const t0=Date.now();const ok=await Promise.race([__sbr.after(k),new Promise(r=>setTimeout(()=>r('slow'),150000))]);if(ok==='slow'||(__sbr.key()===k&&!S.dead)){R.stuckAt=k+(ok==='slow'?' (no free screen in 150 s) ':' ')+__sbr.why()+' modal:'+((document.getElementById('modal').innerText||'').slice(0,200));break}R.steps++}
  R.stuck=window.__stuck||[];R.notap=[...new Set(window.__notap||[])];return R},n)}
(async()=>{const br=await chromium.launch();
 for(const old of OLDS){const OLDF=path.join(ROOT,'.tmp/old-'+old+'.html');if(!fs.existsSync(OLDF)){ck(`${old}: old build file`,false,OLDF);continue}
  for(const dev of DEVS)for(const cs of CS){const tag=`${old} ${dev} ${cs}`;const t0=Date.now();
   const ctx=await D.newDeviceContext(br,dev,{serviceWorkers:'block'});await ctx.addInitScript(seedInit,SEED);await ctx.route(/\.(webp|png|jpg|mp3|mp4|webm)(\?|$)/,r=>r.abort());
   await ctx.route(/^(?!http:\/\/127\.0\.0\.1)/,r=>r.abort());/* offline: no CDN, no co-op server (the plane) */
   const p=await ctx.newPage();p.setDefaultTimeout(300000);const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,160)));
   try{
   /* 1. OLD build: the life + the B state, saved in Sổ 1 */
   CUR=OLDF;await D.openDirect(p,URL);await p.waitForFunction(()=>typeof deser==='function'&&document.querySelector('#slots button'));await p.waitForTimeout(1200);await p.evaluate(H);await p.evaluate(()=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}});
   const made=await p.evaluate(async([cs,code,facts])=>{if(cs==='tn')window.__sbrSelx=1;__sbr.newLife(cs==='srv'||cs==='srvold'?'cnv':undefined);
    if(cs!=='tn')for(let i=0;i<3;i++){const k=__sbr.key();used=BAL.time.khac;const n=document.getElementById('next');n.disabled=false;n.click();await __sbr.after(k)}
    if(cs==='reb'){die('Bệnh nặng không qua khỏi');await new Promise(r=>setTimeout(r,800));const bt=[...document.querySelectorAll('#modal button')].find(x=>/Chuyển kiếp/.test(x.textContent));if(bt)bt.click();else{try{start()}catch(e){}}
     await new Promise(r=>setTimeout(r,2500));const ok=document.querySelector('button[data-nl="ok"]');if(ok)ok.click();await new Promise(r=>setTimeout(r,1500));await __sbr.settle();
     for(let i=0;i<3;i++){const k=__sbr.key();used=BAL.time.khac;const n=document.getElementById('next');n.disabled=false;n.click();await __sbr.after(k)}}
    try{eval(code)}catch(e){return{err:'case: '+e.message}}
    if(cs==='big'){const box=S.il&&Array.isArray(S.il.box)&&S.il.box.length?S.il.box:null;const L=box||(S.hist=S.hist||[]);const one=box?box[0]:{t:'Ghi chép cũ',w:S.year};let i=0;
     while(JSON.stringify(ser()).length<4.8e6&&i<400000){for(let j=0;j<500;j++)L.push(JSON.parse(JSON.stringify(one)));i+=500}}
    try{render()}catch(e){}quiet=false;try{save()}catch(e){return{err:'save: '+e.message}}
    const raw=localStorage.getItem('hclh-save-v2-1');return{f:eval(facts),len:raw?raw.length:0,ser:JSON.stringify(ser()).length}},[cs,CASES[cs],facts]);
   ck(`${tag}: OLD build makes the save`,!made.err&&made.len>0&&!pe.length,{made,pe:pe.slice(0,3)});if(made.err||!made.len){await ctx.close();continue}pe.length=0;
   /* 2. NEWEST build, HOST mode, offline: title → «Tiếp tục» */
   CUR=NEW;const load=async()=>{const g=await D.openHost(p,URL);await g.waitForFunction(()=>typeof deser==='function'&&document.querySelector('#slots button'),null,{timeout:180000});await p.waitForTimeout(1500);await g.evaluate(H);/* the first-run picture download cover (#kload): her device already has the pictures */await g.evaluate(()=>{for(const id of ['kload']){const x=document.getElementById(id);if(x)x.remove()}});
    const btn=g.locator('#modal button',{hasText:'Chơi một mình'}).first();const has=await btn.count();const info=has?await btn.innerText():'';if(!has||!/Tiếp tục/.test(info))return{g,err:'no «Chơi một mình · Tiếp tục» on the title',info,slots:await g.evaluate(()=>document.getElementById('slots').innerText.slice(0,200))};
    try{await btn.click({timeout:30000})}catch(e){return{g,err:'«Tiếp tục» not tappable: '+e.message.split('\n')[0],dom:await g.evaluate(()=>{const b=document.querySelector('#slots [data-load="1"]');const r=b.getBoundingClientRect();const top=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return{r:[r.x,r.y,r.width,r.height],top:top&&(top.id||top.className),vis:[...document.body.children].filter(x=>x.getBoundingClientRect().height>0&&getComputedStyle(x).display!=='none').map(x=>x.id||x.tagName).slice(0,12)}})}}await p.waitForTimeout(1500);/* «Chọn sổ»: the sổ list → Sổ 1's «Tiếp tục» */{const s1=g.locator('[data-load="1"]').first();if(await s1.count()){try{await s1.click({timeout:30000})}catch(e){return{g,err:'Sổ 1 «Tiếp tục» not tappable: '+e.message.split('\n')[0]}}}}await p.waitForTimeout(2000);try{await g.waitForFunction(()=>typeof S!=='undefined'&&S&&S.name&&document.getElementById('title').hidden,null,{timeout:90000})}catch(e){await p.screenshot({path:`${OUT}/${old}-${dev}-${cs}-hang.png`});return{g,err:'tapped «Tiếp tục», the life never opened (90 s)',why:await g.evaluate(()=>({S:typeof S,title:document.getElementById('title').hidden,modal:(document.getElementById('modal').innerText||'').slice(0,160)}))}}await p.waitForTimeout(1500);await g.evaluate(()=>__sbr.settle());return{g}};
   let L=await load();const g=L.g;ck(`${tag}: NEW build offers «Tiếp tục» for the old save`,!L.err,L);if(L.err){await p.screenshot({path:`${OUT}/${old}-${dev}-${cs}-noload.png`});await ctx.close();continue}
   const f1=await g.evaluate(facts);const vis=await g.evaluate(()=>{const t=document.getElementById('title');const n=document.getElementById('next');return{title:!!(t&&!t.hidden&&t.getBoundingClientRect().height>0),next:!!(n&&n.getBoundingClientRect().height>0),txt:(document.body.innerText||'').length}});
   ck(`${tag}: loads (same life, not blank)`,f1.name===made.f.name&&!vis.title&&vis.next&&vis.txt>200,{f1,vis});
   const keep=(a,b)=>a.name===b.name&&a.out===b.out&&a.coldLife===b.coldLife&&a.srv===b.srv&&(b.coop?a.coop===''&&a.rooms.includes(b.coop)/* jslots: a sổ picked from «Chơi một mình» is solo (room tag dropped by design), the room stays in the Phòng hảo hữu list for «Trở lại phòng» */:a.coop===b.coop)&&(b.confined?a.confined>0:true);
   ck(`${tag}: B state kept on load`,keep(f1,made.f),{old:made.f,now:f1});
   await p.screenshot({path:`${OUT}/${old}-${dev}-${cs}-load.png`});
   /* 3. N buổi of play */
   const R=await play(g,N);const f2=await g.evaluate(facts);
   ck(`${tag}: plays ${N} buổi (no stuck state)`,R.steps>=N||R.dead,{steps:R.steps,stuckAt:R.stuckAt,dead:R.dead});
   /* a card the driver dropped after 3 answers: listed, then checked by a real tap (see report) */J.write(JSON.stringify({tag,stuck:R.stuck})+'\n');if(R.stuck.length)console.log('NOTE '+tag+' driver dropped: '+JSON.stringify(R.stuck));J.write(JSON.stringify({tag,info:'cards waited under another layer',notap:R.notap.slice(0,20)})+'\n');
   if(f2.dead){/* the end card / next life may sit under the picture-wait veil (≤ 8 s, #kroulw / «Đang bày tranh…»): look after it */await p.waitForTimeout(10000);const sc=await g.evaluate(()=>({txt:(document.body.innerText||'').replace(/\s+/g,' ').slice(0,160),btn:[...document.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().height>0&&!x.disabled).map(x=>x.textContent.trim().slice(0,24)).slice(0,6)}));ck(`${tag}: after the life ends the screen has a tappable way on`,sc.btn.length>0,sc)}await p.screenshot({path:`${OUT}/${old}-${dev}-${cs}-play.png`});
   ck(`${tag}: no page errors (load + play)`,!pe.length,pe.slice(0,4));pe.length=0;
   /* 4. TRUE reload → «Tiếp tục»: no lost progress */
   if(!f2.dead){const L2=await load();const f3=L2.err?null:await L2.g.evaluate(facts);ck(`${tag}: reload keeps the progress`,f3&&f3.key===f2.key&&f3.name===f2.name,{before:f2.key,after:f3&&f3.key,err:L2.err});
    ck(`${tag}: no page errors (reload)`,!pe.length,pe.slice(0,4))}
   else ck(`${tag}: life ended during play (ending reached, not a load fault)`,true,f2);
   J.write(JSON.stringify({tag,sec:Math.round((Date.now()-t0)/1000),made:made.f,f1,f2,steps:R.steps})+'\n');
   }catch(e){ck(`${tag}: harness/run error`,false,String(e.message||e).slice(0,300));try{await p.screenshot({path:`${OUT}/${old}-${dev}-${cs}-err.png`})}catch(x){}}
   await ctx.close()}}
 await br.close();srv.close();J.end();console.log('FAIL '+fail);process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(2)});
