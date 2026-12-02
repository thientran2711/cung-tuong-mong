/* PIC-SCROLL-SCAN (B-KIT-PK-5 JOB 5, law 10 + 11: a framed dialog shows a scene picture while its text scrolls, or a picture bigger than the kit strip (kszEvStrip3) while its options scroll; built on END-FIT-SCAN (B-KIT-PK-3, K-END-FIT, law 10 + law 11 whole group): the dialog cases of kit-conform (every panel-size case, place cards, chapter detail, every PEND dialog); per open v3 live frame WITH a figure: does the info column (.k3right or a block in it, not the option list, not the picture) or #mb still scroll? usage: node dev/test/end-fit-scan.js <url> <out.json> [WxH,...]  (REPORT_ONLY=1 exit 0; EF_V=1 print every frame). Below: the kit-conform case driver it reuses.
   KIT CONFORMANCE SCAN (owner 16/11 "Má nó, kit chung đâu", review/kit-sweep; KIT §8.2 frame templates).
   Opens every dialog kind (the panel-size case list + place cards + chapter detail + every PEND event dialog) and checks that each one
   is built from ONE of the approved frame templates, nothing composed by hand:
     T1 PANEL (§8)            .dlg.kpanel > .kph + #mb > .kpb > [.kpsubj] + .kpmain (kit blocks) + .opts.kpopts
     T2 EVENT FRAME (§8.2)    T1 with ONE picture left (.kpsubj.kpiart / .kpev) and kit rows right; no band on top
     T3 PERSON EVENT (§32.7/§50) T1 with the figure column (.kpsubj.kes) [+ ONE banner .kdlgart.kesband/.kdpban in the right column]
     T4 PERSON INFO (RETIRED 16/11 07:35Z, OD:L448) T1 with a 3:4 portrait (.kpsubj > .pfwrap/.pcp) — now a FAIL: every pop-up with a person uses T3 (full-body figure left)
     T6 PERSON DIALOG OUTSIDE #modal (jpdlg kitPersonDlg: tutorial coach, tips) .dlg.kpdlg — checked by the 'multi-page' block below
     T5 IDENTITY (§28.11)     .kpb.kpid
   It also checks the stage + tab bar for loose floating chips (anything position:fixed over #tabs that is not a kit layer).
   Verdict per case: CONFORMS · MIXED (template frame, but hand-made blocks inside: .kpraw with non-kit classes, inline grid/flex/absolute
   layouts, a second picture) · CUSTOM (not a kit panel at all). Exit 1 when any case is MIXED / CUSTOM, or a float sits over the tabs.
   usage: node dev/test/kit-conform.js <url> <out.json> [WxH,...] [maxPend]   (default 755x1000; maxPend 0 = all) */
const EF=[];const {chromium}=require('./lib/dlgs-off').pw('off');/* checks cards / screens: side-line dialogue scenes off (lib/dlgs-off.js) */const fs=require('fs');const [,,URL,OUT,SIZES,MAXP]=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));const PO=require('./lib/pend-open');const COV={},COVBAD=[];/* JOB 7 (B-KIT-PK-5 TICKET): main-life PEND cards opened the real way + counted (lib/pend-open.js) */
/* kit block classes allowed inside .kpmain (KIT §9 / §51 / §46 / §49 / §52 / §58 / §70 / §72) */
const KIT_BLOCK=/^(kfacts|kfact|kb|kpkb|kpsec|kpst|kpnote|ktiers|kchips|kchip|kpfaces|faces|kpl|kmlist|krel3|krelt|kreltab|kitrows|kidet|kchecks|kchk|kpidn|kpidt|kstgrid|kpick|kmc|kmc-[a-z]+|kinv[a-z]*|kshg|kshop|kgift[a-z]*|kip[a-z]*|kev[a-z]*|kintel|kevid|kthreat|kwhy|kodm|ktile[s]?|kexam[a-z]*|kpromo[a-z]*|kflip[a-z]*|ksub|kpkf|kbullets|kpicks|kslot[a-z]*|ksl[a-z]*|kpets?|kpet[a-z]*)$/;
const VPS=(SIZES||'755x1000').split(',');
(async()=>{const b=await chromium.launch();const R={};let bad=0;
 for(const sz of VPS){try{const [W,H]=sz.split('x').map(Number);const errs=[];
  const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:W<1100,serviceWorkers:'block',reducedMotion:'reduce'});
  const p=await ctx.newPage();p.setDefaultTimeout(60000);p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.addStyleTag({content:'#kroul,#kroulw,.kroul,.kcf{display:none!important}'});
  await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function'&&window.__ctmBuilt===1,null,{timeout:180000});/* real condition: the game script ran to its end (was a 2.5 s timer) */
  /* SIDE-LINE DIALOGUE SCENES (jdlgs.js) play BEFORE a card and wait for the player's taps; this gate checks the CARD frames, so it turns the scenes off (BAL.dlgs.on, the one switch). The scenes themselves are kit (kitScene / kitDialogue, KIT §93/§95) and are played tap by tap on both devices by dev/test/dlgs-play.js. */
  /* (turned off by the one switch lib/dlgs-off.js pw('off') at the top: every context of this run) */
  await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<60;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}});
  /* start() hands S over asynchronously (measured 1.2-2 s; the 'S undefined' crash of emotion-acts): wait for S itself, then re-roll a servant life (was 15 x 400 ms timers) */
  for(let i=0;i<15;i++){await p.waitForFunction(()=>typeof S!=='undefined'&&!!S&&!!S.name,null,{timeout:30000});const srv=await p.evaluate(()=>{const s=isSrv();if(s)try{nlNew()}catch(e){}start();return s});if(!srv)break}
  /* JOB 7: a main life opens on its new-day host #dawn (+ life cover, first cards); while it is on screen jdayq holds EVERY card (dqDawn) → #modal stays hidden and
     every case below read «nothing». A player taps the opening away first (lib/pend-open clearOpen), never a host removed by hand */
  const co=await PO.clearOpen(p);COV[sz]={open:co};if(co.left)errs.push('main-life opening not cleared: '+co.left);
  await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true;try{S.inv.push({k:"tramngoc",from:"me"})}catch(e){}tab='act';render()});await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));/* render is synchronous; 2 frames instead of 1.2 s */
  const res={};
  const efCheck=async(name)=>{await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));await p.waitForTimeout(450);
   const r=await p.evaluate(()=>{const M=document.getElementById('modal');const d=M&&!M.hidden&&M.querySelector('.dlg');if(!d)return null;
    const vis=e=>e&&e.getClientRects().length&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden';
    /* scene pictures of a framed dialog (not a person figure): the v3 event picture, the person-dialog banner, the T2 event picture, the result picture */
    const pics=[...d.querySelectorAll('.k3ev,.kdpban,.kdlgart,.kpev,.kpiart,.kgr-ev')].filter(e=>vis(e)&&e.offsetHeight>4&&!e.closest('.kszfig,.k3left'));
    const scr=e=>e.scrollHeight>e.clientHeight+2&&(/auto|scroll/.test(getComputedStyle(e).overflowY)||e.id==='mb');
    const txt=[...d.querySelectorAll('.kpmain,.kpdt,.k3right,.kpb')].filter(e=>vis(e)&&scr(e)&&!e.closest('.opts'));const mb=document.getElementById('mb');if(mb&&vis(mb)&&scr(mb))txt.push(mb);
    const opt=[...d.querySelectorAll('.opts')].filter(e=>vis(e)&&scr(e));const ph=pics.reduce((a,e)=>Math.max(a,e.offsetHeight),0);
    /* K-PIC-LADDER (keeper 24, law 4): «big» = taller than THE STRIP of its box (kszEvStrip3, KIT §56.6 / §56.6c), never a typed px — over a list that alone scrolls the kit keeps the strip (56.6: never dropped) */const big=pics.some(e=>{let st=0;try{st=typeof kszEvStrip3==='function'?kszEvStrip3(e):0}catch(x){}return e.offsetHeight>st+1});const f=pics.length&&(txt.length||opt.length&&big);
    return {kind:d.dataset.kind||'',lay:d.dataset.lay||d.dataset.ksz||'',cls:d.className.split(' ').slice(0,3).join('.'),pic:ph,txt:txt.map(e=>(e.id||e.className.split(' ')[0])+':'+e.scrollHeight+'/'+e.clientHeight),opt:opt.length,f:!!f,sc:f?['x']:[],sh:1,cap:''}});
   if(r){EF.push([name,r]);if(process.env.EF_V||r.sc.length||r.sh<1)console.log((r.f?'PICSCROLL ':'ok        ')+name+' '+r.kind+' '+r.lay+' '+r.cls+' pic '+r.pic+' text '+r.txt.join(' ')+' opts-scroll '+r.opt)}
   await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true;try{kitItemCardClose&&kitItemCardClose()}catch(e){}})};
  const check=async(name)=>{if(process.env.EF!=='0')return efCheck(name);if(process.env.KC_V)console.log('..',name,await p.evaluate(()=>{const w=window.__kcwhy;window.__kcwhy='';return w||''}));await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));/* dialogs are written synchronously (reducedMotion); 2 frames instead of 450 ms */const r=await p.evaluate(KB=>{const KIT_BLOCK=new RegExp(KB);const kf=document.getElementById('kidfl');const M=kf||document.getElementById('modal');if(!M||(!kf&&M.hidden))return null;const d=M.querySelector('.dlg');if(!d)return{v:'CUSTOM',why:['no .dlg']};
    const why=[];if(!d.classList.contains('kpanel'))return{v:/pcm/.test(M.className+d.className)?'EXEMPT':'CUSTOM',why:['not .kpanel'],cls:d.className};
    if(!d.querySelector(':scope > .kph'))why.push('no kit header .kph');
    const mb=d.querySelector('#mb')||d.querySelector(':scope > .body');if(!mb)return{v:'CUSTOM',why:['no #mb']};
    const kids=[...mb.children].filter(e=>e.getClientRects().length);
    kids.forEach(e=>{if(e.matches('.k3body,.kpb,.opts,.kpscopts,.kdlgart.kesband,.kdlgart.kdpban,.kpnote,.kpsec,.kscue,.kwarnl'))return;/* .kwarnl = the kit warning line §6.2k (jopic kitWarnLine, KK44), placed above .opts on any choice with a life option (F-TIER-B5: the j4 tt3 card now has one) */if(e.matches('.kdlgart'))return;if(d.classList.contains('kstage')&&e.matches('.kstg-fig'))return;/* KIT §102 kitStage: the speaker / her full-body figures of the frameless stage are kit parts (jkstage kstgFig) */why.push('#mb child '+(e.className||e.tagName))});
    const body=mb.querySelector(':scope > .kpb');let tpl='T1';
    /* T7 KIT SIZE FRAME (§84 live, kitFrameLive3): .ksz3 > #mb > .k3body (figure / portrait / event picture left + .k3right[event picture, .kpmain]) + .opts.k3btns */
    const k3=mb.querySelector(':scope > .k3body');if(k3){tpl='T7';if(!d.classList.contains('ksz3')||!d.dataset.ksz)why.push('k3body without the kit size frame');if(!k3.querySelector(':scope > .k3right > .kpmain'))why.push('T7 without .kpmain');
     if(!k3.querySelector(':scope > .kszfig,:scope > .k3mpor,:scope > .k3mpic'))why.push('T7 without its main picture');const P7=[...k3.querySelectorAll('.k3ev,.k3mpic')];if(P7.length!==1)why.push('T7 event pictures: '+P7.length);
     /* KIT 84c person-less frame in a fig size: its main picture FILLS the left column (cover-crop, no empty band above/below) */
     const F7=k3.querySelector(':scope > .k3mpic.k3fill');if(F7&&d.dataset.pres==='fig'){const R7=k3.querySelector(':scope > .k3right');if(R7&&F7.offsetHeight<R7.offsetHeight-3)why.push('person-less main picture does not fill its column ('+F7.offsetHeight+' < '+R7.offsetHeight+')')}}
    if(body&&!k3){if(body.classList.contains('kpid'))tpl='T5';else{const sj=body.querySelector(':scope > .kpsubj');if(sj){if(sj.matches('.kes'))tpl='T3';else if(sj.matches('.kpiart,.kpev'))tpl='T2';else tpl='T4'}}}
    if(tpl==='T4'&&body&&body.querySelector(':scope > .kpsubj .pframe,:scope > .kpsubj .pfwrap,:scope > .kpsubj .pcp,:scope > .kpsubj .pfr'))why.push('small framed portrait on a person pop-up (OD:L448): use the full-body figure column (T3)');
    /* pictures outside the options: T2 = 1, T3 = figure + ≤ 1 banner, T4 = portrait + ≤ 1 band, T1 = ≤ 1 band */
    const pics=[...mb.querySelectorAll('.ksart')].filter(e=>!e.closest('.opts,.kpscopts,.kaart,.kpkgrid,.kshg,.kinv,.kip,.kmc,.kmlist,.kfacts,.kpl')&&e.getClientRects().length);
    const bands=mb.querySelectorAll(':scope > .kdlgart').length;
    const seal0=(d.querySelector('.kpseal')||{}).textContent||'';/* (16/11 07:35Z, OD:L448: an ĐIỀU / LUẬT panel about a person now HAS the figure column — the old 'loose figure column on an info panel' rule is retired) */
    if(tpl==='T2'&&pics.length>1)why.push('two pictures: band + left picture');
    if(tpl==='T1'&&bands&&body&&body.querySelector(':scope > .kpsubj'))why.push('band + subject picture');
    if(tpl!=='T5'&&tpl!=='T3'&&tpl!=='T4'&&bands>1)why.push('two bands');
    /* hand-made blocks inside the main column */
    const main=(body&&body.querySelector(':scope > .kpmain'))||mb.querySelector(':scope > .k3body > .k3right > .kpmain');
    if(main){[...main.children].forEach(e=>{const cl=[...e.classList].filter(c=>c!=='kpraw');const raw=e.classList.contains('kpraw');
      if(raw&&!cl.some(c=>KIT_BLOCK.test(c)))why.push('hand-made block .'+(cl.join('.')||e.tagName.toLowerCase()))});
     main.querySelectorAll('[style]').forEach(e=>{const s=e.getAttribute('style')||'';if(/display\s*:\s*(grid|flex)|position\s*:\s*absolute|grid-template/.test(s))why.push('inline layout on .'+(e.className||e.tagName))})}
    /* (b) an option that names a person must show THAT person's portrait (pcPort / kit face), never a generic act / event picture */
    try{const P=(typeof liveRivals==='function'?liveRivals(true):[]).filter(v=>v&&v.name&&v.name.length>3);
     [...d.querySelectorAll('.opts > button.ka, .kpscopts > button.ka')].forEach(bt=>{const t=((bt.querySelector('.kan')||bt).textContent||'');const who=P.find(v=>t.includes(v.name));if(!who)return;
      const art=bt.querySelector(':scope > .kaart');if(art&&tpl!=='T3'&&!art.querySelector('.pcp,.md,.pframe,.pfwrap,[class*="kpor"],.kopface,img[src*="/por-"],img[src*="/fig"],img[src*="face"],img[src*="unknown"]'))why.push('generic picture on a person option: '+t.trim().slice(0,40))})}catch(e){}
    return{v:why.length?(d.classList.contains('kpanel')?'MIXED':'CUSTOM'):'CONFORMS',tpl,why:[...new Set(why)].slice(0,6),seal:(d.querySelector('.kpseal')||{}).textContent||'',title:((d.querySelector('.kptitle')||{}).textContent||'').slice(0,50)}},KIT_BLOCK.source);
   res[name]=r||{v:'MISSING'};
   await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true;try{kitItemCardClose&&kitItemCardClose()}catch(e){}})};
  const run=async(name,fn,arg)=>{try{await p.evaluate(fn,arg)}catch(e){errs.push(name+': '+String(e.message).slice(0,120))}await check(name)};
  /* the panel family (panel-size cases) */
  await run('info',()=>kitModal({kind:"info",title:"Điều ngắn",facts:["Một câu ngắn."]}));
  await run('rule',()=>kitModal({kind:"rule",title:"Luật nhỏ",sections:[{h:"Thang",tiers:[{k:"1–3",n:"nhỏ",d:"một",c:"g"}]}]}));
  await run('news',()=>{Q.push({t:"Tin trong cung",h:"<p>Một tin ngắn.</p>"});showModal()});
  await run('notice',()=>{Q.push({t:"Một báo",h:"<p>Ngắn.</p>"});showModal()});
  await run('result',()=>{Q.push({t:"Kết quả: thử",h:"<p>Thành công.</p>"});showModal()});
  await run('night',()=>{Q.push({t:"Đêm",cls:"night",h:"<p>Đêm xuống.</p>"});showModal()});
  await run('choice',()=>{Q.push({t:"Việc khó",h:"<p>Chọn.</p>",opts:[{n:"Một",fx:{}},{n:"Hai",fx:{}}]});showModal()});
  await run('headart-notice',()=>{Q.push({t:"Hỏa hoạn",h:"<p>Lửa bén.</p>",headArt:{src:"img/ev-hoa-hoan.webp",label:"Hỏa hoạn"}});showModal()});
  await run('headart-choice',()=>{Q.push({t:"Điềm lạ quanh cung",h:"<p>Có điềm lạ.</p>",headArt:{src:"img/ev-chuyen-la.webp",label:"Điềm lạ"},opts:[{n:"Xem",fx:{}},{n:"Bỏ qua",fx:{}}]});showModal()});
  await run('info-person',()=>kitModal({kind:"info",title:"Một người",subject:liveRivals(true)[0],facts:["Một câu ngắn."]}));
  await run('news-person',()=>{Q.push({t:"Tin trong cung",who:liveRivals(true)[0],h:"<p>Một tin ngắn.</p>"});showModal()});
  await run('intel',()=>kitIntelPanel(liveRivals(true)[0]));
  await run('evidence',()=>kitEvidencePanel(liveRivals(true)[0]));
  await run('item',()=>kinvOpen(kinvItems()[0]));
  await run('item-card',()=>{const e=S.inv.find(x=>x&&IT[x.k]);kitItemCard({e})});
  await p.evaluate(()=>{try{kitItemCardClose()}catch(e){}});
  await run('calendar',()=>kitMonthCalOpen());
  await run('goal-detail',()=>{if(typeof kitGoalDetail==="function")kitGoalDetail()});
  /* place cards (KIT 32.8 → §8.2): every place on the map */
  const places=await p.evaluate(()=>places().map(x=>x.k).filter(k=>k!=="home"));
  for(const k of places.slice(0,+(process.env.KC_PLACES||40)))await run('place:'+k,k=>{document.querySelectorAll(".kroul").forEach(e=>e.remove());S.place="home";S.visit={k:"home",people:homePeople(),talked:false,tk:{}};S.out=0;S.confined=0;window.__walkSpill=null;S.wx=S.wx||{};tab="go";S.buoi=0;used=0;Q.length=0;render();j77Tap(k);/* kit-size #8: an OPEN place walks there instead of a card (stale MISSING 16/15): scan the real card builder for it */if(!Q.length){S.place='home';S.out=0;S.confined=0;try{j77Card(k)}catch(e){}}if(!Q.length)window.__kcwhy=('noQ '+S.place+' dead='+S.dead+' srv='+isSrv()+' out='+S.out)},k);
  await run('place:etq',()=>{document.querySelectorAll(".kroul").forEach(e=>e.remove());S.place="home";S.visit={k:"home",people:homePeople(),talked:false,tk:{}};S.out=0;S.confined=0;window.__walkSpill=null;S.wx=S.wx||{};tab="go";S.buoi=0;used=0;S.wx=S.wx||{};S.wx.f=0;Q.length=0;let pl=places().map(x=>x.k).find(x=>{try{return accEtq(S,x)&&accessOf(S,x).ok}catch(e){return false}});
   if(!pl){const R=liveRivals(false).filter(v=>v.alive&&!v.out&&rkOf(v)>rkOf(S)+1);const h=R[0];if(h){pl=palaceOf(h);S.where[h.id]=pl}}render();j77Tap(pl);if(!Q.length&&pl&&typeof accEtqCard==='function'){accEtqCard(pl,function(){})}});
  await run('place:night',()=>{document.querySelectorAll(".kroul").forEach(e=>e.remove());S.place="home";S.visit={k:"home",people:homePeople(),talked:false,tk:{}};S.out=0;S.confined=0;window.__walkSpill=null;S.wx=S.wx||{};tab="go";S.buoi=2;used=3;S.wx.f=1;Q.length=0;render();j77Tap('r5');if(!Q.length&&typeof j77LastWalk==='function')j77LastWalk('r5')});
  /* less-visited dialogs (coordinator 16/11 batch 2): outer court, contest, cold palace, co-op lobby */
  await run('outer-court',()=>{Q.length=0;document.getElementById('modal').hidden=true;S.buoi=0;used=0;menNtCard()});
  await run('contest',()=>{Q.length=0;const R=typeof RANKS!=='undefined'?Math.min(RANKS.length-1,(S.rank||0)+1):1;const h=contestOpen(R);if(h&&!Q.length){Q.push({t:'Tranh ghế',h:typeof h==='string'?h:'',opts:[]});showModal()}});
  await run('cold-palace',()=>{Q.length=0;const o=S.out;S.out=1;S.place='home';render();try{j77Tap('lc')}catch(e){}S.out=o});
  await run('coop-lobby',()=>{Q.length=0;document.getElementById('modal').hidden=true;showTitle();setTimeout(()=>{const b=document.querySelector('#modal .kco,#modal [data-coop],#modal [data-tgo=coop]');if(b)b.click()},300)});
  await p.evaluate(()=>{try{document.getElementById('title').hidden=true}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;render()});
  /* every PEND event dialog */
  {const c=await PO.clearOpen(p,30000);if(c.left)errs.push('before PEND: screen not cleared: '+c.left)}/* JOB 7: the panel cases leave layers (a kit reveal «Nhận» …): a player taps them away */
  const ids=await p.evaluate(()=>Object.keys(PEND));let n=0;const PL=[];
  for(const id of ids){if(+MAXP&&n>=+MAXP)break;
   const r=await PO.openShown(p,id=>{const v=liveRivals(true)[0];const iix=S.inv.findIndex(e=>e&&e.k==="tramngoc");for(const pp of [{v:v&&v.id,ix:iix},{ix:iix},{v:v&&v.id},{}]){let d=null;try{d=PEND[id](Object.assign({},pp))}catch(e){d=null}if(!d||!(d.o||d.t))continue;try{Q.length=0;pushDil(mkP(id,pp),id);showModal();const M=document.getElementById('modal');if(Q.length||M&&!M.hidden&&M.querySelector('.dlg'))return true}catch(e){}}return false},id);PL.push([id,r]);
   if(r==='shown'){n++;await check('PEND:'+id)}else if(r!=='none')await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true})}
  {const t=PO.tally(PL);COV[sz].main=t;console.log(sz,`MAIN-LIFE PEND: shown ${t.shown} · held ${t.held} · encounter scene ${t.scene} · ring ${t.ring} · dropped ${t.dropped} · not buildable ${t.none}`+(t.otherIds.length?' · not a frame: '+t.otherIds.join(' | '):'')+(t.held?' · HELD (harness did not reach them): '+t.heldIds.slice(0,8).join(' | '):''))}
  /* servant road: a servant life, its PEND dialogs */
  const srvOk=await p.evaluate(()=>{for(let i=0;i<120;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(typeof isSrv==='function'&&isSrv())return true}return false});
  if(srvOk){await PO.clearOpen(p,30000);await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true;render()});let m=0;const SL=[];
   for(const id of ids){if(m>=+(process.env.KC_SRV||25))break;const r=await PO.openShown(p,id=>{for(const pp of [{},{v:(liveRivals(true)[0]||{}).id}]){let d=null;try{d=PEND[id](Object.assign({},pp))}catch(e){d=null}if(!d||!(d.o||d.t))continue;try{Q.length=0;pushDil(mkP(id,pp),id);showModal();const M=document.getElementById('modal');if(Q.length||M&&!M.hidden&&M.querySelector('.dlg'))return true}catch(e){}}return false},id);SL.push([id,r]);
    if(r==='shown'){m++;await check('SRV:'+id)}else if(r!=='none')await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true})}
   {const t=PO.tally(SL);COV[sz].srv=t;console.log(sz,`SERVANT PEND: shown ${t.shown} · held ${t.held}`)}}
  /* MULTI-PAGE EVENTS (owner 16/11 07:37Z, OD:L963): ONE event = ONE frame size for all its pages / steps; a person pop-up outside #modal (tutorial coach, tip) is the
     kitPersonDlg template (full-body figure left, picture right top, buttons bottom). Fails when the 4 intro pages (or the spotlight steps) differ in size. */
  const tourFails=[];
  try{await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true;window.kitTour()});const pg=[],st=[];
   /* wait for the real condition (the coach card is on screen; kitTour parks itself while busy() and resumes on its own), never a fixed timer */
   const TUT_SIG=()=>{const d=document.querySelector('#ktut .kpdlg');return d?(((d.querySelector('.kpsub')||{}).textContent||'')+'|'+((d.querySelector('.kph')||{}).textContent||'')+'|'+((d.querySelector('.kpdt,.kpmain')||{}).textContent||'').slice(0,80)):null};
   /* the tour parks itself (KTUT.paused) while any game dialog is up (jtut busy()); the gate clears such blockers, then waits for the card */
   const TUT_READY=()=>{if(document.querySelector('#ktut .kpdlg')||!(window.KTUT&&window.KTUT.on))return true;if(window.KTUT.paused){try{Q.length=0}catch(e){}for(const id of ['modal','dawn']){const e=document.getElementById(id);if(e)e.hidden=true}for(const id of ['kload','kupd','kpodov','coopfz']){const e=document.getElementById(id);if(e)e.remove()}}return false};
   await p.waitForFunction(TUT_READY,null,{timeout:30000,polling:100}).catch(()=>{});
   for(let i=0;i<30;i++){const o=await p.evaluate(()=>{const d=document.querySelector('#ktut .kpdlg');if(!d)return null;const r=d.getBoundingClientRect();const s=(d.querySelector('.kpsub')||{}).textContent||'';
     return{w:Math.round(r.width),h:Math.round(r.height),pg:/trang \d+\/4/.test(s),fig:!!d.querySelector('.kpsubj.kes .kesimg'),small:!!d.querySelector('.pframe,.pfwrap,.pcp'),next:!!d.querySelector('[data-ktut=next]')}});
    if(!o)break;(o.pg?pg:st).push([o.w,o.h]);if(!o.fig||o.small)tourFails.push('tutorial card without a full-body figure / with a small portrait: '+JSON.stringify(o));if(!o.next)break;
    const sig0=await p.evaluate(TUT_SIG);await p.evaluate(()=>document.querySelector('#ktut [data-ktut=next]').click());
    await p.waitForFunction(([f,s0])=>{const g=(new Function('return ('+f+')()'))();if((g!==null&&g!==s0)||!(window.KTUT&&window.KTUT.on))return true;if(window.KTUT.paused){try{Q.length=0}catch(e){}for(const id of ['modal','dawn']){const e=document.getElementById(id);if(e)e.hidden=true}}return false},[TUT_SIG.toString(),sig0],{timeout:20000,polling:100}).catch(()=>{})}
   const same=L=>L.every(x=>x[0]===L[0][0]&&x[1]===L[0][1]);if(pg.length<4)tourFails.push('tutorial: '+pg.length+' intro pages (want 4)'+(pg.length?'':' '+JSON.stringify(await p.evaluate(()=>({on:!!(window.KTUT&&window.KTUT.on),paused:!!(window.KTUT&&window.KTUT.paused),step:window.KTUT&&window.KTUT.step,card:!!document.querySelector('#ktut .kpdlg'),queue:(typeof Q!=='undefined'&&Q||[]).length,vis:['modal','ov','dawn','kload','coopfz','kpodov','kupd'].filter(id=>{const e=document.getElementById(id);return e&&!e.hidden&&e.getClientRects().length})})))));
   if(!same(pg))tourFails.push('tutorial intro pages differ in frame size '+JSON.stringify(pg));if(st.length&&pg.length&&(st[0][0]!==pg[0][0]||st[0][1]!==pg[0][1]))tourFails.push('tutorial steps '+JSON.stringify(st[0])+' differ from the intro pages '+JSON.stringify(pg[0]));if(st.length&&!same(st))tourFails.push('tutorial steps differ in frame size '+JSON.stringify(st));
   await p.evaluate(()=>{try{kitCoachOff()}catch(e){}})}catch(e){errs.push('tour: '+String(e.message).slice(0,100))}
  /* loose floats over the tab bar (owner shot faa95830: co-op wait chips) */
  const floats=await p.evaluate(()=>{const t=document.getElementById('tabs');if(!t)return[];const T=t.getBoundingClientRect();
   return [...document.body.querySelectorAll('*')].filter(e=>{const cs=getComputedStyle(e);if(cs.position!=='fixed'||cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<.05||cs.pointerEvents==='none'&&!e.textContent.trim())return false;if(e.matches('#modal,#modal *,#tabs,#tabs *,.modal,.kpscene,#rtoast,#kpop,#ov,.kbd,.kmov,.kmov *,#kpodov,#kpodov *,.kline,#kline,header.hud,header.hud *'))return false;
    const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&r.left<T.right&&r.right>T.left&&r.top<T.bottom&&r.bottom>T.top}).map(e=>e.id||e.className)});
  tourFails.forEach(x=>floats.push(x));
  let retired=[];try{const h=await (await p.request.get(URL)).text();retired=['EL.id="kctm"','el.id="kgoalst"'].filter(x=>h.includes(x))}catch(e){errs.push('retired check: '+String(e.message).slice(0,80))}
  retired.forEach(x=>floats.push('retired float in code: '+x));
  const cnt={};Object.values(res).forEach(r=>cnt[r.v]=(cnt[r.v]||0)+1);
  {const t=(COV[sz]||{}).main;if(!t||t.held||!t.shown){COVBAD.push(sz+': main-life PEND '+(t?`shown ${t.shown} held ${t.held}`:'not run'));console.log(sz,'COVERAGE FAIL: main-life PEND cards not measured (held / none shown) — never a silent PASS')}}
  R[sz]={count:cnt,floats,res,errs,cov:COV[sz]};if((cnt.MIXED||0)+(cnt.CUSTOM||0)+floats.length)bad++;
  console.log(sz,JSON.stringify(cnt),'floats:',floats.join(',')||'none');
  Object.entries(res).filter(([k,r])=>/MIXED|CUSTOM/.test(r.v)).forEach(([k,r])=>console.log('  ',r.v,k,r.tpl||'',r.why.join(' | ')));
  await ctx.close()}catch(e){console.log(sz,'CRASH',String(e.message).slice(0,80));R[sz]={crash:String(e.message).slice(0,200)};bad++}}
 const efBad=EF.filter(x=>x[1].sc.length),fgBad=EF.filter(x=>x[1].sh<0.99);if(COVBAD.length)console.log('PIC-SCROLL-SCAN COVERAGE FAIL · '+COVBAD.join(' · '));console.log(`PIC-SCROLL-SCAN framed dialogs ${EF.length} · picture over scrolling content ${efBad.length}`);fs.writeFileSync(OUT,JSON.stringify({EF},null,0));await b.close();process.exit((efBad.length||fgBad.length||COVBAD.length)&&!process.env.REPORT_ONLY?1:0)})().catch(e=>{console.error(e);process.exit(1)});
