/* no-btn-scan.js — NO-BTN (owner 29/11 ~20:00Z iPad «không có nút gì vậy», MAIN 205; law 11 whole family).
   EVERY person on EVERY place stage (home + every Dư đồ place, buổi sáng + chiều), tapped the way she taps (dfOpen = the stage figure tap):
   the screen she gets must never be a person view with NO act (big figure + bare signpost + only ✕).
   OK = a focus / ring with >= 1 plaque, or the kit result card «Lúc này không có việc gì để làm với người này.», or the old stage card (figure folded «+N»).
   FAIL «EMPTY» = a focus view (kitFocus) or ring focus open with 0 plaques and no result card.
   usage (HOST mode, built root): [DEV=ipadAir|fold] [KNOW=1 = every consort already met] node dev/test/no-btn-scan.js [rootDir]  → table + exit 1 on a FAIL. Shots never go in git. */
const {chromium}=require('playwright');const D=require('./lib/device');const path=require('path');
const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const root=process.argv[2]||path.resolve(__dirname,'../..');const DEV=process.env.DEV||'ipadAir';const srv=await D.serveRoot(root);const b=await chromium.launch();const ctx=await D.newDeviceContext(b,DEV);const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(900000);
 await p.addInitScript(()=>{let a=987654321;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
 const g=await D.openHost(p,srv.url);await g.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function');await sleep(1500);
 await g.evaluate(()=>{window.__forceOrigin='thd';SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;document.getElementById('modal').hidden=true;S.rank=3;render();
  const s=document.createElement('style');s.textContent='#kroul,#kload,.kmov,.kmfls,#kpodov,#dawn,.krbox,.kne,[class*=kmrew]{display:none!important}';document.head.appendChild(s)});
 await sleep(12000);
 const rows=await g.evaluate(async KNOW=>{const W=t=>new Promise(r=>setTimeout(r,t));try{dlgsOn=()=>false;window.dlgsOn=dlgsOn}catch(e){}if(KNOW)for(const v of rivals)try{k61Know([v],"",true,3)}catch(e){}/* KNOW=1: mid-game, every consort already met (j61 name lock open) */
  const reset=()=>{Q.length=0;const M=document.getElementById('modal');M.hidden=true;try{if(window.kitRing&&kitRing.cur)kitRing.close(true)}catch(e){}try{const F=typeof kitFocus==='object'&&kitFocus.current&&kitFocus.current();if(F){try{F.destroy()}catch(e){}}}catch(e){}
   try{const t=document.getElementById('rtoast');if(t)t.classList.remove('on')}catch(e){}popIdx=null;popMsg=""};
  const out=[];const pls=['home',...places().map(x=>x.k)];
  for(const buoi of [0,2])for(const k of pls){reset();S.out=0;S.dead=false;S.confined=0;S.buoi=buoi;used=0;S.suc=100;S.bac=9999;S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};
   if(k!=='home'){try{accGrant(S,k)}catch(e){}for(let a=0;a<4&&S.place!==k;a++){Q.length=0;try{S.ent={d:j95sDay(),ids:[],at:k}}catch(e){}window.__kringOff=1;try{goTo(k)}catch(e){}window.__kringOff=0}}
   if(S.place!==k){out.push({k,buoi,who:'-',v:'not reached'});continue}
   reset();try{render()}catch(e){}await W(80);
   const n=curPeople().length;
   for(let i=0;i<n;i++){reset();try{render()}catch(e){}const P=curPeople();const x=P[i];if(!x)continue;let acts=-1;try{acts=(dfData(i)||[]).reduce((s,gg)=>s+gg.acts.length,0)}catch(e){}
    const fig=dfHasFig(i);try{dfOpen(i)}catch(e){out.push({k,buoi,who:x.name||x.kind,kind:x.kind,acts,v:'ERR '+e.message});continue}
    /* poll up to 3 s: the plaques drop after the figure walks in; the ring auto-focuses after 700 ms */
    let F=null,R=null,plaq=0,tOn=false,view=false;for(let w=0;w<15;w++){await W(200);F=typeof kitFocus==='object'&&kitFocus.current?kitFocus.current():null;if(F&&(F.gone||F.open===false))F=null;R=window.kitRing&&kitRing.cur;
     plaq=[...document.querySelectorAll('.kpk')].filter(e=>e.getClientRects().length).reduce((s,e)=>s+e.querySelectorAll('button').length,0);
     const toast=document.getElementById('rtoast');tOn=!!(toast&&toast.classList.contains('on')&&/không có việc gì/.test(toast.textContent));view=!!(F||(R&&R.sel>=0));if(tOn||plaq>0||(!view&&w>=4))break}
    let v='ok';if(view&&plaq===0&&!tOn&&!(Q.length&&!document.getElementById('modal').hidden))v='EMPTY';
    out.push({k,buoi,who:x.name||x.kind,kind:x.kind,acts,fig,view,plaq,note:tOn,v})}}
  reset();return out},!!process.env.KNOW);
 const fails=rows.filter(r=>r.v==='EMPTY'||/^ERR/.test(r.v));
 console.log(`DEV ${DEV}: ${rows.length} rows · zero-act people ${rows.filter(r=>r.acts===0).length} · EMPTY views ${rows.filter(r=>r.v==='EMPTY').length} · errors ${rows.filter(r=>/^ERR/.test(r.v)).length} · not reached ${rows.filter(r=>r.v==='not reached').length}`);
 rows.filter(r=>r.acts===0||r.v!=='ok').forEach(r=>console.log(JSON.stringify(r)));
 console.log('page errors',errs.slice(0,5));
 await b.close();srv.close();process.exit(fails.length?1:0)})();
