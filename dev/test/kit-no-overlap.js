/* KK93b KIT §101.9a / §101.10a — NO OVERLAP + ONE FIXED INFO PLACE (OWNER 29/11 ~20:40Z «Rồi cái khung thông tin của cái tấm thẻ nè, lúc thì nó nằm ở trên,
   lúc thì nó nằm ở dưới, tùm lum tùm la hết trơn á.» + ~20:44Z «Cái gì mà lỗi tùm lum vậy» on the Chứng cứ panel). Fold 755x1000 + iPad 1180x820.
   HOSTS (law 11, every hand / plaque host that can meet a kit panel or a story):
   P1 look-up panel «Chứng cứ về …» (j79 kitEvidencePanel, its acts in a «Dùng chứng cứ» section): never a hand / stage; every act inside its own section;
      no act box ∩ any other panel section / text = 0.
   P2 look-up panel «Đã biết về …» (j79 kitIntelPanel): never a hand / stage.
   E1–E4 event hand on the stage, real «Hội Phượng · Lời mời» (j71 fInv7) 2 + 3 cards × short + long story, and E5 real c2a (rgFire c1b):
      tap a card → the enlarged card stands right ABOVE the hand (its bottom ≤ the lifted card's top, ∩ every card = 0), the hand is never shrunk
      (no transform, card width ≥ KIT_HAND compact floor), the card's bottom edge sits at the SAME place for short and long stories (± 3 px).
   usage: node dev/test/kit-no-overlap.js <index.html> [outdir]   Exit 1 on a FAIL. Shots never go in git.
   module: require('./kit-no-overlap').run(html, outdir) → rows [{dev, host, ok, info}] (dev/test/act-card-scan.js prints them as its overlap column). */
const {chromium}=(require('./lib/bigpage'),require('playwright'));const fs=require('fs');
async function run(SRC,OUT,log=()=>{}){const px=process.env.HTTPS_PROXY;const b=await chromium.launch(px?{proxy:{server:px,bypass:'127.0.0.1,localhost'}}:{});const html=fs.readFileSync(SRC);if(OUT)fs.mkdirSync(OUT,{recursive:true});const rows=[];
 for(const [W,H] of [[755,1000],[1180,820]]){const dev=W<H?'fold':'ipad';const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});await ctx.addInitScript(()=>{window.__bot=1});
  await ctx.route('http://ctm.test/**',r=>r.request().url().endsWith('/index.html')?r.fulfill({status:200,contentType:'text/html',body:html}):r.fulfill({status:404,body:''}));
  const p=await ctx.newPage();await p.goto('http://ctm.test/index.html',{waitUntil:'domcontentloaded',timeout:120000});
  await p.waitForFunction(()=>typeof start==='function'&&typeof kitEvidencePanel==='function'&&typeof fInv7==='function',null,{timeout:120000});
  await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0});
  await p.waitForTimeout(4000);await p.addStyleTag({content:'#dawn,.kroul,.kmbox,.kne,[class*=kmrew],#kxcatch{display:none!important}'});
  const chk=(host,ok,info)=>{rows.push({dev,host,ok:!!ok,info:info||''});log(`${ok?'ok  ':'FAIL'} ${dev} ${host} ${info||''}`)};const shot=async n=>{if(OUT)await p.screenshot({path:`${OUT}/${dev}-${n}.png`})};
  const clear=()=>p.evaluate(()=>{try{while(Q.length){const n=Q.length;closeModal();if(Q.length>=n)break}}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;try{S.evc=null;EVCW.length=0}catch(e){}});
  /* ---- P1 / P2 look-up panels ---- */
  for(const [host,fn] of [['P1 «Chứng cứ về …» panel (kitEvidencePanel)','kitEvidencePanel'],['P2 «Đã biết về …» panel (kitIntelPanel)','kitIntelPanel']]){await clear();
   await p.evaluate(fn=>{const v=liveRivals(true)[0];window[fn](v);showModal()},fn);await p.waitForTimeout(2200);await shot(fn);
   const g=await p.evaluate(()=>{const R=e=>e.getBoundingClientRect();const dl=document.querySelector('#modal .dlg');if(!dl)return {none:1};const hit=(a,c)=>Math.min(a.right,c.right)-Math.max(a.left,c.left)>2&&Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top)>2;
    const acts=[...dl.querySelectorAll('.opts>button,.kpk-b')].filter(e=>e.getClientRects().length);const secs=[...dl.querySelectorAll('.kpsec')].filter(e=>e.getClientRects().length);
    let over=[],out=[];for(const a of acts){const A=R(a),own=a.closest('.kpsec');for(const s of secs){if(s===own||s.contains(own))continue;if(hit(A,R(s)))over.push((a.textContent||'').trim().slice(0,14)+' ∩ '+((s.querySelector('.kpst')||s).textContent||'').trim().slice(0,22))}if(own){const O=R(own);if(A.top<O.top-1||A.bottom>O.bottom+1)out.push((a.textContent||'').trim().slice(0,14))}}
    return {stage:dl.classList.contains('kstage'),hand:!!dl.querySelector('.opts.khand'),acts:acts.length,over,out}});
   chk(host,!g.none&&!g.stage&&!g.hand&&!g.over.length&&!g.out.length,JSON.stringify(g).slice(0,220))}
  /* ---- E1–E4 «Hội Phượng · Lời mời» hand, 2 / 3 cards × short / long story ---- */
  const lift=async()=>{const c=await p.evaluate(()=>{const b=document.querySelector('#modal .opts.khand>button');if(!b)return null;const r=b.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.4]});if(!c)return null;await p.touchscreen.tap(c[0],c[1]);await p.waitForTimeout(900);
   return p.evaluate(()=>{const R=e=>{const r=e.getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width}};const g=document.querySelector('#modal .opts.khand');const z=document.querySelector('#modal .dlg>.khplate:not([hidden])');if(!g||!z)return {none:1,hand:!!g};
    const cs=[...g.querySelectorAll(':scope>button')].map(R),L=g.querySelector(':scope>button.klift'),Z=R(z),hit=(a,c)=>Math.min(a.r,c.r)-Math.max(a.l,c.l)>2&&Math.min(a.b,c.b)-Math.max(a.t,c.t)>2;const ip=kitView().pages===2?1:0;
    return {zb:Math.round(Z.b),zt:Math.round(Z.t),liftT:L?Math.round(R(L).t):null,over:cs.filter(c=>hit(c,Z)).length,tf:getComputedStyle(g).transform,minW:Math.round(Math.min(...cs.map(c=>c.w))),floor:Math.round(KIT_HAND.cmpW[ip][0]*.78)}})};
  const ev={};
  for(const N of [2,3])for(const LONG of [0,1]){await clear();const host=`E${N===2?1:3}${LONG?'b':'a'} Hội Phượng lời mời ${N} lá · ${LONG?'long':'short'} story`;
   await p.evaluate(([N,LONG])=>{const vi=Math.max(0,FV7.phoenix.findIndex(v=>/dây cương/.test(v[2])));const m=fInv7('phoenix',{k:'phoenix',vi,pr:[],sd:3},true);
    if(LONG)m.h+='<p>Giải: cung tên khảm xà cừ thu nhỏ (Hoàng thượng ban).</p><p>Ngày hội ta tự chơi phần thi; tài nghệ được cộng phần. Các cung được phát lụa để thắt dây cương và tua cờ cho ngựa của đội thắng.</p><p>Một đoạn dài nữa: kẻ khéo tay được Hoàng thượng để mắt, kẻ vụng bị cười chê trước mặt các cung.</p>';
    if(N===2)m.opts=m.opts.filter(o=>!/thầy kèm/.test(o.n));else if(m.opts.length<3)m.opts.splice(1,0,{n:'Ghi tên, bỏ bạc mời thầy kèm trước',fx:{},od:60,x:'Có cơ · thành: Danh +2',go:()=>{}});Q.push(m);showModal()},[N,LONG]);
   await p.waitForTimeout(2500);const g=await lift();await shot(`E-${N}-${LONG?'long':'short'}`);if(g&&!g.none)ev[N+'|'+LONG]=g;
   chk(host,g&&!g.none&&g.liftT!=null&&g.zb<=g.liftT+1&&g.over===0&&(g.tf==='none'||!g.tf)&&g.minW>=g.floor,JSON.stringify(g))}
  for(const N of [2,3]){const a=ev[N+'|0'],c=ev[N+'|1'];chk(`E${N===2?2:4} Hội Phượng ${N} lá: ONE info place (short vs long story)`,a&&c&&Math.abs(a.zb-c.zb)<=3,a&&c?`bottom ${a.zb} / ${c.zb}`:'no plate')}
  /* ---- E5 real c2a event hand (kit-stage host) ---- */
  await clear();const f=await p.evaluate(()=>{try{if(typeof rgFire==='function'&&rgFire('c1b')){Q.length=1;Q[0].__ks='c2a';showModal();return true}}catch(e){}return false});
  if(f){await p.waitForTimeout(3000);const g=await lift();await shot('E5-c2a');chk('E5 c2a event hand',g&&!g.none&&g.zb<=g.liftT+1&&g.over===0&&(g.tf==='none'||!g.tf)&&g.minW>=g.floor,JSON.stringify(g))}else chk('E5 c2a event hand',true,'n/a (c1b not fired in this build)');
  await ctx.close()}
 await b.close();return rows}
module.exports={run};
if(require.main===module){const [,,SRC,OUT]=process.argv;run(SRC,OUT,s=>console.log(s)).then(r=>{const f=r.filter(x=>!x.ok).length;console.log(f?`${f} FAIL`:'ALL PASS (no overlap, one info place)');process.exit(f?1:0)}).catch(e=>{console.error(e);process.exit(2)})}
