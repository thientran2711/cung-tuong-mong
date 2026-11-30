/* playstop-q2 (PLAYSTOP-DAYQ-2, MAIN 194 flight order 29/11): end-to-end proof, with REAL taps (realtap.js), that the robot «hidden queue»
   stoppers d-ps-maid «Cung nữ mang áo tới» and «Hàng chợ đen → Mua» are a card HELD BY DESIGN behind a layer she can see and tap, not a softlock:
   A  the night «Lật thẻ bài» flip scene (.kmov, jflip cfDemo) is ON SCREEN; a servant card is posted → held (gate (c), dqActEl = the scene;
      the old robot check «#modal hidden + Sang buổi disabled» fires here) → a person taps the scene through and its kit button → the card
      shows → she answers → «Sang buổi» live, Q 0.
   B  «Hàng chợ đen» (j29 svMarketCard, the game's own builder) → «Mua» by real tap → follow-ups drained like a person → «Sang buổi» live, Q 0.
   usage: node dev/test/playstop-q2.js [index.html] [devs=fold,ipad]   → exit 1 on a FAIL */
const {chromium}=require('./lib/dlgs-off').pw('tap')/* play bot: a side-line / road dialogue scene is tapped through like a player (lib/dlgs-off; LC44 restack of road-dialogue r1, law 11) */;const fs=require('fs'),path=require('path'),http=require('http');const RT=require('./realtap.js');
const A=process.argv.slice(2);const GAME=A.find(x=>!/=/.test(x))||path.join(__dirname,'../../index.html');
const KV=Object.fromEntries(A.filter(x=>/=/.test(x)).map(x=>x.split('=')));const DEVS={fold:[755,1000],ipad:[1180,820]};
function serve(file){const root=path.dirname(path.resolve(file)),idx=path.basename(file);const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css'};
 return new Promise(res=>{const sv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/'+idx;const f=path.join(root,u);if(!f.startsWith(root)){r.writeHead(403);return r.end()}fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(d)})});sv.listen(0,()=>res('http://127.0.0.1:'+sv.address().port+'/'))})}
let fails=0;const CATCH=[];const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
const FRESH=()=>{window.__kringOff=1;window.kitRoulette=()=>{};window.showTitle=()=>{};window.evGate=()=>{};for(let i=0;i<60;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}try{S.tutTour=1}catch(e){}
 Q.length=0;document.getElementById('modal').hidden=true;document.querySelectorAll('#kload,#kroul,#kroulw,#klife,.kroul,#dawn.on').forEach(e=>e.id==='dawn'?e.classList.remove('on'):e.remove());
 S.bac=(S.bac||0)+900;S.suc=Math.max(S.suc||0,60);if(!(S.rank>=1))S.rank=1;try{document.getElementById('title').hidden=true}catch(e){}render()};
const ST=()=>{let act=null,dawn=false;try{const a=dqActEl();act=a&&((a.id?'#'+a.id:'')+'.'+String(a.className).split(' ').slice(0,2).join('.'));dawn=dqDawn()}catch(e){}
 const n=document.getElementById('next');return{q:Q.length,t:Q.map(m=>m.t).join('/'),modal:!document.getElementById('modal').hidden,mt:(document.getElementById('mt')||{}).textContent||'',next:n?!n.disabled:null,act,dawn}};
(async()=>{const URL=/^https?:/.test(GAME)?GAME:await serve(GAME);const b=await chromium.launch();
 for(const dev of (KV.devs||'fold,ipad').split(',')){const [w,h]=DEVS[dev];
  const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:dev==='fold',serviceWorkers:'block'});const p=await ctx.newPage();
  await p.route(/\.(mp3|ogg|m4a|mp4|webm|wav)(\?|$)/,r=>r.abort());const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(URL,{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>typeof start==='function'&&typeof cfDemo==='function',null,{timeout:180000});await p.waitForTimeout(1500);
  const rt=RT.make(p,{dev,log:()=>{}});const st=()=>p.evaluate(ST);
  /* a person plays whatever is on top: an option card (first live one), a scene's button / the scene, a layer ✕ / «Tiếp»; returns the taps made */
  const step=async()=>{const k=await p.evaluate(()=>{const vis=b=>{const r=b.getBoundingClientRect();if(r.width<4||r.height<4||b.disabled||getComputedStyle(b).pointerEvents==='none')return false;const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return t&&(t===b||b.contains(t))};
    /* the act result card (#rtoast) floats over the kit tap catcher #kxcatch (KIT 32.10): a person taps outside the card once, it closes */
    const c=document.getElementById('kxcatch');if(c&&!c.hidden){const W=innerWidth,H=innerHeight;for(const [fx,fy] of [[.5,.85],[.1,.5],[.9,.5],[.5,.6],[.1,.9]]){const t=document.elementFromPoint(W*fx,H*fy);if(t===c){window.__q2={x:W*fx,y:H*fy};return 'catcher'}}}
    const M=document.getElementById('modal');if(!M.hidden){const o=[...M.querySelectorAll('.opts>button,button.kopt,button.opt')].filter(b=>vis(b)&&!b.matches('.kitoff,.kfoc-off'));if(o.length){window.__q2=o[0];return 'opt'}const B=[...M.querySelectorAll('button')].filter(vis);window.__q2=B.find(b=>/^(Đã rõ|Đã hiểu|Tiếp|Xong|Nhận|Lui|Đóng)$/.test(b.textContent.trim()))||B[0];return window.__q2?'btn':null}
    const m=[...document.querySelectorAll('.kmov')].find(e=>e.isConnected&&e.getBoundingClientRect().width>10&&getComputedStyle(e).display!=='none');if(m){const B=[...m.querySelectorAll('button')].filter(vis);window.__q2=B.find(b=>b.matches('.kmend'))||B[B.length-1]||m;return B.length?'scene-btn':'scene'}
    const x=[...document.querySelectorAll('button')].find(b=>vis(b)&&!b.closest('#tabs,.tabs')&&b.id!=='next'&&(/^[✕×]$/.test(b.textContent.trim())||/^(Tiếp ?▸?|Đã rõ|Đã hiểu)$/.test(b.textContent.trim())));if(x){window.__q2=x;return 'layer'}return null});
   if(!k)return null;if(k==='catcher'){const xy=await p.evaluate(()=>window.__q2);if(dev==='fold')await p.touchscreen.tap(xy.x,xy.y);else await p.mouse.click(xy.x,xy.y);await p.waitForTimeout(900);CATCH.push(await p.evaluate(()=>{const c=document.getElementById('kxcatch');return !(c&&!c.hidden)}));return 'catcher'}const hd=await p.evaluateHandle(()=>window.__q2);const t=k==='opt'?await rt.choose(hd,{screen:'q2',label:k}):await rt.tap(hd,{screen:'q2',label:k});await p.waitForTimeout(k==='scene'?1200:800);return t?k:'miss '+k};
  const play=async(n=24)=>{const L=[];for(let i=0;i<n;i++){const s=await st();const cu=await p.evaluate(()=>{const c=document.getElementById('kxcatch');return !!(c&&!c.hidden)});if(!s.q&&!s.modal&&!s.act&&!s.dawn&&!cu)break;const k=await step();if(!k){await p.waitForTimeout(600);continue}L.push(k)}return L};

  /* A: a card posted while the night flip scene is on screen */
  await p.evaluate(FRESH);await p.waitForTimeout(1200);await play(10);
  await p.evaluate(()=>{window.__cf=cfDemo(3,1,'me')});await p.waitForTimeout(2500);
  await p.evaluate(()=>{const s=(S.staff&&S.staff[0])||null;Q.push({t:'Cung nữ mang áo tới',who:s?pServ(s):undefined,h:'<p>Cung nữ mang áo tới (thử của robot).</p>',opts:[{n:'Nhận',fx:{},x:'thử'},{n:'Không nhận',fx:{},x:'thử'}]});try{showModal()}catch(e){}render()});await p.waitForTimeout(1200);
  const a0=await st();
  ok(a0.q===1&&!a0.modal&&/kmov/.test(a0.act||'')&&a0.next===false,`${dev} A held behind the flip scene (the old robot «hidden queue» check fires here): ${JSON.stringify(a0)}`);
  let seen=false;const LA=[];for(let i=0;i<20&&!seen;i++){const k=await step();if(k)LA.push(k);else await p.waitForTimeout(600);const s=await st();if(s.modal&&s.mt==='Cung nữ mang áo tới')seen=true}
  ok(seen,`${dev} A after a person plays the scene (${LA.join(' → ')}) the card is ON SCREEN`);
  const LA2=await play();const a1=await st();
  ok(a1.q===0&&a1.next===true,`${dev} A answered (${LA2.join(' → ')}) → «Sang buổi» live, Q 0: ${JSON.stringify(a1)}`);

  /* B: «Hàng chợ đen» → «Mua» */
  const bi=await p.evaluate(()=>{if(!S.staff)S.staff=[];let s=S.staff[0];if(!s){s=mkServ('maid');S.staff.push(s)}const L=Object.keys(IT).filter(k=>itm(k).il);const k=L[0];S.bac=Math.max(S.bac,999);const c=svMarketCard(s,k);try{showModal()}catch(e){}render();return{k,c:!!c,inv0:(S.inv||[]).length,bac:S.bac}});
  await p.waitForTimeout(1500);let b0=await st();for(let i=0;i<10&&!(b0.modal&&b0.mt==='Hàng chợ đen');i++){if(!(await step()))await p.waitForTimeout(500);b0=await st()}
  ok(b0.modal&&b0.mt==='Hàng chợ đen',`${dev} B «Hàng chợ đen» on screen (${bi.k}): ${JSON.stringify(b0)}`);
  const mua=await p.evaluateHandle(()=>[...document.querySelectorAll('#modal .opts>button,#modal button.kopt,#modal button.opt')].find(b=>/^Mua/.test(b.textContent.replace(/\s+/g,' ').trim())&&b.getBoundingClientRect().width>3)||null);
  const tm=await mua.evaluate(x=>!!x)&&await rt.choose(mua,{screen:'chợ đen',label:'Mua'});ok(!!tm,`${dev} B real tap on «Mua» landed`);await p.waitForTimeout(1000);
  const LB=await play();const b1=await st();const bo=await p.evaluate(x=>({inv:(S.inv||[]).length,bac:S.bac}),0);
  ok(b1.q===0&&b1.next===true&&bo.inv>bi.inv0,`${dev} B after «Mua» (${LB.join(' → ')||'nothing on top'}) → «Sang buổi» live, Q 0, piece in her chest (${bi.inv0}→${bo.inv}, bạc ${bi.bac}→${bo.bac}): ${JSON.stringify(b1)}`);
  /* the buổi really turns */
  const CLK=()=>{const o={};for(const k in S)if(typeof S[k]==='number'&&/^(turn|year|day|buoi|ph|tuan|t|d|kh|wk|b)$/i.test(k))o[k]=S[k];try{o.wk=wk()}catch(e){}return JSON.stringify(o)};await p.evaluate(`window.__clk=${CLK.toString()}`);const t0=await p.evaluate(()=>window.__clk());const LY=()=>p.evaluate(()=>{const n=document.getElementById('next').getBoundingClientRect();const t=document.elementFromPoint(n.left+n.width/2,n.top+n.height/2);const c=document.getElementById('kxcatch');const r=document.getElementById('rtoast');return{top:t&&((t.id?'#'+t.id:'')+'.'+String(t.className).slice(0,30)),catch:!!(c&&!c.hidden),toast:!!(r&&r.getBoundingClientRect().height>0&&getComputedStyle(r).visibility!=='hidden'),b:S.buoi}});if(process.env.Q2DBG)console.log('PRE-TAP',JSON.stringify(await LY()));const nx=await rt.tap('#next',{screen:'q2',label:'Sang buổi'});if(process.env.Q2DBG){await p.waitForTimeout(800);console.log('POST-TAP',JSON.stringify(await LY()))}await p.waitForTimeout(1500);const s9=await st();if(process.env.Q2DBG)console.log('AFTER-NEXT',JSON.stringify(s9),await p.evaluate(()=>{const n=document.getElementById('next');return n.outerHTML.slice(0,300)}));if(process.env.Q2DBG)console.log('PROBE',JSON.stringify(await p.evaluate(()=>{const o={b0:S.buoi,mg:!!S.mg,dead:!!S.dead,q:Q.length,srv:typeof isSrv==='function'&&isSrv(),out:!!S.out,tut:S.tutTour,sel:!!(S.selx2&&S.selx2.on),selx:S.selx2?Object.keys(S.selx2).slice(0,8):null,succ:!!(S.succ&&S.succ.on)};document.getElementById('next').click();o.b1=S.buoi;o.q1=Q.length;try{nextBuoi()}catch(e){o.err=e.message}o.b2=S.buoi;o.q2=Q.length;o.t2=Q.map(m=>m.t);return o})));await play(12);const t1=await p.evaluate(()=>window.__clk());
  ok(nx&&t0!==t1,`${dev} «Sang buổi» tapped → the buổi turns ${t0}→${t1}`);
  ok(CATCH.every(x=>x),`${dev} every result card closed with ONE tap outside it (${CATCH.length} cards)`);CATCH.length=0;
  ok(!errs.length,`${dev} page errors ${errs.length} ${errs.slice(0,2).join(' | ')}`);await ctx.close()}
 await b.close();console.log(fails?`playstop-q2: FAIL ${fails}`:'playstop-q2: ALL PASS');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(2)});
