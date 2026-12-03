/* kxcatch-dead (B-COOP-N14-5; co-op hang variant B, P4: the guest's card «quở mắng» on screen with its options, #kxcatch ON TOP of them,
   the bot never pressed it; laws 3 / 11): the kit tap catcher (jk4 KIT 32.10) must never stay on screen while its result card is NOT seen
   (gone, hidden, parked under a dialog, faded) — such a catcher eats EVERY tap = a dead screen.
   Fuzz over the real game: result card shown / held (jverdict hold) / tapped away (pointerup on the catcher), dialogs opened / closed through
   the game's own Q + showModal, waits of 0 ms / 1 frame / 120 ms / 450 ms, in random orders (seeded). After every settle (2 frames):
   INVARIANT: #kxcatch shown ⇒ its __card is on screen (connected, not hidden, display / visibility visible, opacity > 0) and __close is set,
   and, while a dialog is open, the catcher never covers the dialog's option buttons unless the held result card itself is in front.
   usage: node dev/test/kxcatch-dead.js [runs=40] [steps=30]   (env QC_WT = worktree) */
const {chromium}=require('playwright');const path=require('path');
const ROOT=path.resolve(process.env.QC_WT||path.join(__dirname,'../..'));const {serve,BASE}=require('./coop-serve.js');
const RUNS=+process.argv[2]||40,STEPS=+process.argv[3]||30;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000}});await serve(ctx,ROOT);
await ctx.addInitScript(()=>{window.COOP_URL='http://127.0.0.1:9'});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(BASE+'index.html');
await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function'&&typeof resultShow==='function',null,{timeout:120000});
await p.evaluate(()=>{window.__nlInner=1;document.getElementById('title').hidden=true;for(let i=0;i<20&&!(typeof S!=='undefined'&&S&&S.name);i++)start()});
const bad=[];let checks=0;const seen={on:0,dlg:0,onDlg:0,front:0};
for(let run=0;run<RUNS;run++){let seed=run*7919+13;const rnd=()=>(seed=(seed*1103515245+12345)&0x7fffffff)/0x7fffffff;const log=[];
 await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true;const t=document.getElementById('rtoast');if(t)t.classList.remove('on','kres-hold','kres-front');if(typeof kitCatchOff==='function')kitCatchOff()});
 for(let i=0;i<30;i++){const k=await p.evaluate(()=>{if(!document.body.classList.contains('kscn-on'))return 0;const sc=document.querySelector('.kscn');if(sc)sc.click();return 1});if(!k)break;await p.waitForTimeout(350)}
 await p.evaluate(()=>{document.querySelectorAll('#kmrew,.kmrew').forEach(x=>x.hidden=true);Q.length=0;document.getElementById('modal').hidden=true});await p.waitForTimeout(450);
 for(let s=0;s<STEPS;s++){const op=['res','res','hold','hold','tap','open','open','open','close','w0','wf','w120','w450'][Math.floor(rnd()*13)];log.push(op);
  if(op==='w120'||op==='w450'){await p.waitForTimeout(op==='w120'?120:450)}
  else await p.evaluate(op=>{const M=document.getElementById('modal');
   if(op==='res'){const before={};for(const [k] of RKEYS)before[k]=rkVal(k);before.maid=S.maid&&S.maid.loyal;const k=RKEYS[0][0];S[k]=(S[k]||0)+1;resultShow('Thử',before)}
   else if(op==='hold'){const t=document.getElementById('rtoast');if(t&&t.classList.contains('on')){RF.held=true;t.classList.add('kres-hold','kres-front')}}
   else if(op==='tap'){const c=document.getElementById('kxcatch');if(c&&!c.hidden)c.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,cancelable:true}))}
   else if(op==='open'){Q.push({t:'Thử thẻ',h:'Một thẻ thử.',opts:[{t:'Một',f:()=>{}},{t:'Hai',f:()=>{}},{t:'Ba',f:()=>{}}]});showModal()}
   else if(op==='close'){Q.shift();showModal()}
   else if(op==='wf'){return new Promise(r=>requestAnimationFrame(()=>r()))}},op);
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const st=await p.evaluate(()=>{const c=document.getElementById('kxcatch');const M=document.getElementById('modal');const t=document.getElementById('rtoast');
   const vis=e=>{if(!e||!e.isConnected||e.hidden)return false;const cs=getComputedStyle(e);return cs.display!=='none'&&cs.visibility!=='hidden'&&+cs.opacity>0};
   const on=!!(c&&!c.hidden&&getComputedStyle(c).display!=='none');const card=c&&c.__card;const closing=!!(c&&c.__closing);
   const o={on,closing,cardSeen:vis(card),close:!!(c&&c.__close),dlg:vis(M),front:!!(t&&t.classList.contains('kres-front')),body:document.body.className.split(' ').filter(x=>/^k(dlg|scn)/.test(x)).join(' '),cs:card?(()=>{const q=getComputedStyle(card);return [card.id,card.className,card.hidden,q.display,q.visibility,q.opacity,q.zIndex,c.style.zIndex].join(',')})():'',dl:[...document.querySelectorAll('#modal,[role=dialog]')].filter(d=>d.getClientRects().length&&!d.hidden).map(d=>d.id||d.className).join('|').slice(0,120)};
   if(o.dlg){const btn=[...M.querySelectorAll('button')].find(x=>x.offsetParent!==null);if(btn){const r=btn.getBoundingClientRect();const top=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);o.top=top?(top.id||top.className||top.tagName):null;o.covered=top&&top.id==='kxcatch'}}
   return o});
  if(process.env.KXDBG)console.log(op,JSON.stringify(st));checks++;if(st.on)seen.on++;if(st.dlg)seen.dlg++;if(st.on&&st.dlg)seen.onDlg++;if(st.front&&st.dlg)seen.front++;
  let dead=st.on&&!st.closing&&(!st.cardSeen||!st.close);
  /* the card's own fade-in (kmUp, opacity 0 → 1, j93) starts at 0: a real dead catcher STAYS — look again after the fade (700 ms) */
  if(dead){await p.waitForTimeout(700);const s2=await p.evaluate(()=>{const c=document.getElementById('kxcatch');const card=c&&c.__card;
    const vis=e=>{if(!e||!e.isConnected||e.hidden)return false;const cs=getComputedStyle(e);return cs.display!=='none'&&cs.visibility!=='hidden'&&+cs.opacity>0};
    return {on:!!(c&&!c.hidden),closing:!!(c&&c.__closing),cardSeen:vis(card),close:!!(c&&c.__close),op:card?getComputedStyle(card).opacity:'',cls:card?card.className:''}});
   dead=s2.on&&!s2.closing&&(!s2.cardSeen||!s2.close);st.after=s2}const coverDlg=st.covered&&!(st.front&&st.cardSeen);
  if(dead||coverDlg){bad.push({run,step:s,why:dead?'catcher shown, its card not seen / no close':'catcher over the open dialog options',st,ops:log.slice(-8).join(' ')});break}}}
console.log('     coverage '+JSON.stringify(seen));for(const x of bad.slice(0,6))console.log('     '+JSON.stringify(x).slice(0,500));
const ok=(c,m,x)=>{console.log((c?'ok  ':'FAIL')+' '+m+(!c&&x!==undefined?' '+JSON.stringify(x).slice(0,300):''));return c};
const a=ok(!bad.length,'the tap catcher never stays without its card on screen, never covers an open dialog (except the held card in front): '+RUNS+' runs × '+STEPS+' steps, '+checks+' checks',bad.length+' bad runs');
const e=ok(!errs.length,'no page errors',errs.slice(0,3));
console.log((a&&e?'PASS':'FAIL')+' kxcatch-dead');await b.close();process.exit(a&&e?0:1)})().catch(e=>{console.log('FAIL '+e.message);process.exit(1)});
