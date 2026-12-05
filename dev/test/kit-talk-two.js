/* kit-talk-two.js — B-KIT-ROWS-23 r11 TWO-BOX OLD LAYOUT (owner OD 02/12 ~13:10Z verbatim + OD:L2289; KIT §95.6 kitTalk.two / kitTalk.half).
   Law 11 whole group: EVERY host of the two-box dialogue — (a) the §102 event stage talk card (ktalkSample = Lời nhờ, kstgTalkPlace), (b) the kitScene talk + the
   Bàn bài hand held in the same scene (ktalkSceneSample, kitTalk.play + kitTalk.hold), (c) the jdlgs dialogue scene (dlgsPlay → kitDialogue.play log → kitTalk.room) —
   Fold 755x1000 + iPad 1180x820. Every line tapped through (both boxes on screen), then measured:
     T1 a speech box ∩ the painted box of a standing figure = 0 (the visible part, clipped to the host)         («a box never covers a figure»)
     T2 box R top − box L bottom ∈ [0, KIT_TALK.gap + 2]                                                      («ngay dưới luôn»)
     T3 box L lies right of the LEFT figure and its top is in the top quarter of the host                      (left person full body left + her box top-right)
     T4 Fold: the RIGHT figure is the SAME scale as the left one (a bust, lower part faded); iPad: both full body
     T5 the LEFT figure is FULL BODY: its painted bottom is inside the host
     T8 (Fold) the RIGHT person's head top is level with box R's top (|Δ| ≤ KIT_TALK.gap+2): she stands directly under box L, no empty gap (RV-E2-90 F1)
     T6 box R lies left of the RIGHT figure (box R right ≤ right figure painted left + 2)
   usage: node dev/test/kit-talk-two.js <index.html> [out.json]   (SHOTS=<dir outside git>, DSF=2, SCAN_ONLY=1 = counts only) */
const {chromium}=require('./lib/dlgs-off').pw('off');const fs=require('fs');const [,,SRC,OUT]=process.argv;const SZ=process.env.SZ?JSON.parse(process.env.SZ):[[755,1000],[1180,820]];
const MEAS=()=>{const H=document.querySelector('#modal:not([hidden]) .dlg.kstage.kstalk')||document.querySelector('.kscn');if(!H)return null;const R=H.getBoundingClientRect();
 const cl=r=>({l:Math.max(r.l,R.left),t:Math.max(r.t,R.top),r:Math.min(r.r,R.right),b:Math.min(r.b,R.bottom)});
 const paint=(img,ob)=>{const r=img.getBoundingClientRect();ob=ob||{l:.1,r:.9,t:0,b:1};return{l:r.left+ob.l*r.width,r:r.left+ob.r*r.width,t:r.top+ob.t*r.height,b:r.top+ob.b*r.height,raw:r}};
 let figs=[];if(H.classList.contains('kstage')){const sp=H.querySelector('#mb>.kstg-sp img'),me=H.querySelector('#mb>.kstg-me img');[sp,me].forEach(im=>{if(im&&im.getClientRects().length){let ob=null;try{ob=kscnOpaque(im)}catch(e){}figs.push(paint(im,ob))}else figs.push(null)})}
 else figs=(H.figs||[]).slice(0,2).map(f=>f&&f.getClientRects().length?paint(f,f.ob):null);
 const bx=[...H.querySelectorAll('.ktalk-sb')].filter(b=>!b.hidden&&b.getClientRects().length).map(b=>{const r=b.getBoundingClientRect();return{k:b.classList.contains('ktk-r')?'R':'L',l:r.left,t:r.top,r:r.right,b:r.bottom}});
 let hand=null;{const g=document.querySelector('#modal:not([hidden]) .opts.khand');const rf=figs[1];const dealt=g&&g.getClientRects().length&&(H.classList.contains('ktalk-ask')||H.classList.contains('kscn'));if(dealt&&rf){const cs=[...g.querySelectorAll(':scope>button.kopt')].map(c=>{const r=c.getBoundingClientRect();return{l:r.left,t:g.getBoundingClientRect().top+c.offsetTop,r:r.right,b:r.bottom}});const el=H.classList.contains('kstage')?H.querySelector('#mb>.kstg-me'):(H.figs||[])[1];const fb=el?el.getBoundingClientRect():null;const mk=el?getComputedStyle(el).maskImage||getComputedStyle(el).webkitMaskImage:'none';const fmb=el?parseFloat(el.style.getPropertyValue('--fmb')):NaN;hand={cards:cs,top:cs.length?Math.min(...cs.map(c=>c.t)):0,mask:!!mk&&mk!=='none',fadeEnd:fb&&!isNaN(fmb)?fb.top+fmb:1e9}}}
 return{hand,R:{l:R.left,t:R.top,r:R.right,b:R.bottom},figs:figs.map(f=>f&&{l:f.l,t:f.t,r:f.r,b:f.b,vis:cl(f)}),bx,gap:KIT_TALK.gap}};
(async()=>{const px=process.env.HTTPS_PROXY;const b=await chromium.launch(px?{proxy:{server:px,bypass:'127.0.0.1,localhost'}}:{});const html=fs.readFileSync(SRC);const ALL=[];
 for(const [W,H] of SZ){const dev=W<H?'fold':'ipad';const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:+(process.env.DSF||1),hasTouch:true,isMobile:W<1100,serviceWorkers:'block',ignoreHTTPSErrors:true});await ctx.addInitScript(()=>{window.__bot=1;let s=12345;Math.random=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296}});
  await ctx.route('http://ctm.test/**',r=>/\/index\.html([?#].*)?$/.test(r.request().url())?r.fulfill({status:200,body:html,contentType:'text/html; charset=utf-8'}):r.continue().catch(()=>r.fulfill({status:404,body:''})));
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,160)));if(process.env.DBG){p.on('requestfailed',r=>{if(/\.(webp|png|jpg)/.test(r.url()))console.log('REQFAIL',r.url().slice(-70),r.failure()&&r.failure().errorText)});p.on('response',r=>{if(r.status()>=400&&/\.(webp|png|jpg)/.test(r.url()))console.log('HTTP',r.status(),r.url().slice(-70))})}await p.goto('http://ctm.test/index.html',{waitUntil:'domcontentloaded',timeout:120000});
  await p.waitForFunction(()=>typeof start==='function'&&typeof ktalkSample==='function',null,{timeout:120000});
  await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;for(const e of [...document.body.querySelectorAll('*')]){const cs=getComputedStyle(e);if(cs.position==='fixed'&&/Luân hồi/.test(e.textContent||''))e.remove()}document.getElementById('modal').hidden=true});
  await p.waitForFunction(()=>!/Sửa soạn nhập cung/.test(document.body.innerText),null,{timeout:90000}).catch(()=>{});await p.waitForTimeout(2000);
  await p.addStyleTag({content:'#dawn,.kroul,.kmbox,.kne,[class*=kmrew],#kxcatch{display:none!important}'});for(let k=0;k<6;k++){const ok=await p.evaluate(()=>{try{return !!figFor(S)&&liveRivals().some(r=>r.alive&&!r.out&&figFor(r))}catch(e){return false}});if(ok)break;/* a life whose player has no figure picture yet (a fresh start mid-selection): start another */
   await p.evaluate(()=>{try{localStorage.clear()}catch(e){}window.__nlInner=1;start();window.__nlInner=0;Q.length=0;document.getElementById('modal').hidden=true});await p.waitForTimeout(4000)}
  const tapThrough=async(get)=>{for(let k=0;k<30;k++){const st=await p.evaluate(get);if(!st)break;await p.touchscreen.tap(st[0],st[1]);await p.waitForTimeout(380)}};
  const judge=async(name)=>{await p.waitForFunction(()=>[...document.images].filter(i=>i.getClientRects().length).every(i=>i.complete),null,{timeout:5000}).catch(()=>{});await p.waitForTimeout(700);
   if(process.env.DBG)console.log('DBG',name,await p.evaluate(()=>{const mb=document.querySelector('#modal .dlg #mb');return mb?[...mb.querySelectorAll(':scope>.kstg-fig')].map(e=>e.className+' '+(e.querySelector('img')?String(e.querySelector('img').src).slice(-30):'noimg')).join(' || ')+' S:'+String(figFor(S)).slice(-30):'nomb'}));
   const m=await p.evaluate(MEAS);const o={name,dev,bad:[],T1:0,T2:0,T3:0,T4:0,T5:0,T6:0,T7:0,T8:0};if(!m){o.bad.push('no host');o.T1=1;ALL.push(o);return}
   const L=m.bx.find(x=>x.k==='L'),Rb=m.bx.find(x=>x.k==='R'),[fl,fr]=m.figs;o.box={L:L&&[L.l,L.t,L.r,L.b].map(Math.round),R:Rb&&[Rb.l,Rb.t,Rb.r,Rb.b].map(Math.round)};
   if(!L||!Rb){o.bad.push('both boxes not shown '+m.bx.map(x=>x.k));o.T2=1}
   for(const x of m.bx)for(const [i,f] of [fl,fr].entries()){if(!f)continue;const v=f.vis,w=Math.min(x.r,v.r)-Math.max(x.l,v.l),h=Math.min(x.b,v.b)-Math.max(x.t,v.t);if(w>4&&h>4){o.T1++;o.bad.push(`T1 box ${x.k} over figure ${i?'R':'L'} by ${Math.round(w)}x${Math.round(h)}`)}}
   if(L&&Rb){const d=Rb.t-L.b;o.gapLR=Math.round(d);if(d<-1||d>m.gap+2){o.T2=1;o.bad.push(`T2 box R top − box L bottom = ${Math.round(d)} (want 0…${m.gap+2})`)}}
   if(L&&fl&&(L.l<fl.r-2||L.t>m.R.t+(m.R.b-m.R.t)*.25)){o.T3=1;o.bad.push(`T3 box L ${Math.round(L.l)},${Math.round(L.t)} vs left fig right ${Math.round(fl.r)}`)}
   if(dev==='fold'){/* T4 (r12 fix, RV-E2-90 F1): Fold = the right person is the SAME-SCALE figure (a bust: her lower part fades, her head stands under box L) — one scale in one frame */const hl=fl&&fl.b-fl.t,hr=fr&&fr.b-fr.t;if(!fr||!hl||Math.abs(hr/hl-1)>.06){o.T4=1;o.bad.push(`T4 Fold right figure not at the left one's scale (${hr&&Math.round(hr)} vs ${hl&&Math.round(hl)})`)}}
   if(dev==='fold'&&L&&Rb&&fr){const hg=fr.t-Rb.t;o.headGap=Math.round(hg);/* T8 (RV-E2-90 F1, OD 03/12 ruling 2 Fold): the right person stands directly under box L = her head top level with box R's top (no empty gap) */if(Math.abs(hg)>m.gap+2){o.T8=1;o.bad.push(`T8 right head top − box R top = ${Math.round(hg)} (want ±${m.gap+2})`)}}
   else{/* OD 03/12 ~03:05Z: iPad = BOTH people FULL BODY, one each side, the same scale (the layout she approved) */const hl=fl&&fl.b-fl.t,hr=fr&&fr.b-fr.t;if(!fr||fr.b>m.R.b+2||!hl||Math.abs(hr/hl-1)>.06||Math.abs(fr.t-fl.t)>.06*hl){o.T4=1;o.bad.push(`T4 iPad right figure not full body at the left one's scale (bottom ${fr&&Math.round(fr.b)} host ${Math.round(m.R.b)}, h ${hr&&Math.round(hr)} vs ${hl&&Math.round(hl)}, head ${fr&&Math.round(fr.t)} vs ${fl&&Math.round(fl.t)})`)}}
   /* T7 OD 2977 (sếp re-LOOK r11): a DEALT hand never lies over the right person's chest — Fold: her half body fades out above the cards (mask on, its end at/above the card tops); iPad: the cards miss her painted box */
   if(m.hand&&fr){const h=m.hand;if(dev==='fold'){if(!h.mask||h.fadeEnd>h.top+6){o.T7=1;o.bad.push(`T7 Fold dealt hand over her chest (mask ${h.mask}, fade ends ${Math.round(h.fadeEnd)} vs cards top ${Math.round(h.top)})`)}}else if(h.cards.some(c=>Math.min(c.r,fr.r)-Math.max(c.l,fr.l)>4&&Math.min(c.b,fr.b)-Math.max(c.t,fr.t)>4)){o.T7=1;o.bad.push('T7 iPad dealt hand over her figure')}}
   if(dev==='ipad'&&Rb&&L&&fr&&Math.max(Rb.r,L.r)>fr.l+2){o.T6=1;o.bad.push(`T6 iPad boxes run into the right figure (${Math.round(Math.max(Rb.r,L.r))} > ${Math.round(fr.l)})`)}
   if(!fl||fl.b>m.R.b+2){o.T5=1;o.bad.push('T5 left figure not full body')}
   if(Rb&&fr&&Rb.r>fr.l+2){o.T6=1;o.bad.push(`T6 box R right ${Math.round(Rb.r)} > right fig left ${Math.round(fr.l)}`)}
   if(Rb)o.rw=Math.round(Rb.r-Rb.l);ALL.push(o);
   if(process.env.SHOTS){fs.mkdirSync(process.env.SHOTS,{recursive:true});await p.screenshot({path:process.env.SHOTS+'/'+dev+'-'+name+'.png'})}};
  const reset=()=>p.evaluate(()=>{try{kitScene.cur&&kitScene.cur.close()}catch(e){}document.querySelectorAll('.kscn').forEach(x=>x.remove());Q.length=0;document.getElementById("modal").hidden=true;document.body.classList.remove("ktalk-held")});
  /* (a) the stage talk card */
  await reset();await p.evaluate(()=>ktalkSample());await p.waitForTimeout(1500);
  await tapThrough(()=>{const d=document.querySelector('#modal:not([hidden]) .dlg.kstage');const K=d&&d.__kstK;if(!K||K.ended)return null;const r=d.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height*.5]});await judge('stage-loinho');
  /* (b) the scene talk, then held under its hand */
  await reset();await p.evaluate(()=>ktalkSceneSample());await p.waitForTimeout(2600);
  await tapThrough(()=>{const L=document.querySelector('.kscn');if(!L||!L.__ktalk||L.__ktalk.i>=L.__ktalk.lines.length-1&&L.__ktalk.ended)return null;const r=L.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height*.12]});await judge('scene-talk');
  {const mid=await p.evaluate(()=>{const L=document.querySelector('.kscn');if(!L)return null;const r=L.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height*.12]});if(mid){await p.touchscreen.tap(mid[0],mid[1]);await p.waitForTimeout(2600);await judge('talk-held')}}
  /* (c) the jdlgs dialogue scene (dlgsPlay) */
  await reset();await p.evaluate(()=>{const v=liveRivals().find(r=>r.alive&&!r.out);const U=typeof IMG_U==='function'?IMG_U:(x=>x);const a=dlgsPer(v,v.name),me=dlgsMe();a.src=U(a.src);me.src=U(me.src);window.__dl=0;
   setTimeout(()=>dlgsPlay({bg:"",figs:[a,me],names:[v.name,S.name],lines:[{fig:0,who:v.name,text:"Muội muội, đêm qua ta mất ngủ cả đêm, lòng cứ bồn chồn chẳng yên."},{fig:1,who:S.name,text:"Tỷ tỷ đừng lo lắng quá. Tỷ cứ nói rõ, muội giúp được gì thì giúp."},{fig:0,who:v.name,text:"Nếu muội chịu giúp, ta xin ghi ơn muội suốt đời."}]},()=>{window.__dl=1}),0)});await p.waitForTimeout(2600);
  await tapThrough(()=>{const L=document.querySelector('.kscn');if(!L||!L.__ktalk&&!L.querySelector('.ktalk'))return null;const T=L.__ktalk||null;const sb=[...L.querySelectorAll('.ktalk-sb')].filter(x=>!x.hidden);if(sb.length>=2&&(!T||T.ended))return null;const r=L.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height*.12]});await judge('dlgs-scene');
  await reset();if(errs.length)ALL.push({name:'pageerrors',dev,bad:errs,T1:errs.length});
  await ctx.close()}
 await b.close();const T={};for(const o of ALL){const t=T[o.dev]||(T[o.dev]={hosts:0,T1:0,T2:0,T3:0,T4:0,T5:0,T6:0,T7:0,T8:0});t.hosts++;for(const k of ['T1','T2','T3','T4','T5','T6','T7','T8'])t[k]+=o[k]?1:0}
 for(const o of ALL){console.log(o.dev.padEnd(5),o.name.padEnd(14),'gap',o.gapLR,'rw',o.rw,JSON.stringify(o.box||''));for(const x of o.bad)console.log('   ',x)}
 for(const [k,t] of Object.entries(T))console.log('SUMMARY',k,JSON.stringify(t));if(OUT)fs.writeFileSync(OUT,JSON.stringify(ALL,null,1));
 const fail=!ALL.length||Object.values(T).some(t=>t.T1||t.T2||t.T3||t.T4||t.T5||t.T6||t.T7||t.T8);console.log(fail?'FAIL':'ALL PASS');process.exit(fail&&!process.env.SCAN_ONLY?1:0)})();
