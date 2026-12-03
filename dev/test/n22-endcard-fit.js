/* n22-endcard-fit (E2-N22-ENDCARD-3, F-RV12 FAIL 1–2 on review/e2-n22-rebirth, law 10 + law 11): the LIFE END CARD fits with NO scroll on
   K-AUDIT1-XL: also FAILS a card whose frame runs past the screen bottom (law 10 «never taller than the screen»; MAIN-AUDIT-1 row 10).
   Fold 755x1000 + iPad 1180x820 for every direction × alive / dead × the rebirth lines (min · max · dở dang), and «Chuyển kiếp» keeps the kit size.
   Cases: the 5 grand-ending forks alive («Về sau») and dead after them («Hậu thế»), lãnh cung alive, a plain death, a leave closure (jleave), a ruling
   empress (j99succ), two home lives (kc2End: giữ phận / theo người). Variants: min = Vừa, an easy origin, no milestone; max = Khó, «rất khó» origin (cnv),
   a milestone reached, Truy phong on a death (the real jpromob path, pbTp answer forced; a servant life gets none, as in play), Bảng vàng; dd = a kiếp dở dang (jkiep −30 row).
   Per card: scrollers in the frame (none allowed), «Kéo xuống» cue, card picture height (0 = dropped), the button's height, the extra lines are kit rows
   of «Một kiếp nhìn lại» (no p.pdend / own Bảng vàng / Truy phong section), no horizontal overflow, no page error.
   usage: [DEV=Fold|iPad] node dev/test/n22-endcard-fit.js [url] [outdir-for-shots] [--report-only] (run DEV=Fold and DEV=iPad in parallel to halve the time)  → prints a table, exit 1 on FAIL (unless --report-only) */
const path=require('path');const fs=require('fs');const {chromium}=require('playwright');
const A=process.argv.slice(2).filter(x=>!x.startsWith('--'));const RO=process.argv.includes('--report-only');
const URL=A[0]||'file://'+path.resolve(__dirname,'../../index.html');const OUT=A[1]||'';if(OUT)fs.mkdirSync(OUT,{recursive:true});
const ge=(f,dead)=>`(()=>{let b0,i0;for(const b in GE_CAT){const i=GE_CAT[b].e.findIndex(e=>e[3]===${f});if(i>=0){b0=b;i0=i;break}}if(b0==null){window.__skip=1;return}const e=GE_CAT[b0].e[i0];`+
 (dead?`S.ge={b:b0,st:['o','o','o','o'],res:{ok:1,i:i0,sh:'a',ti:e[7]||e[6],life:1}};die('Bệnh nặng không qua khỏi')})()`
      :`S.ge={b:b0,st:['o','o','o','o'],res:{ok:1,i:i0,sh:'t',ti:e[6],life:1}};kitEndNext('grand');over('Đại kết cục · '+e[6],'Thiên hạ quy về một mối.','Đại kết cục: '+e[6],true)})()`);
const home=(h,t)=>`(()=>{S.kcPick='nha';S.kc=null;window.__bot=1;try{kc2Init('dan')}catch(e){}delete window.__bot;S.kc=S.kc||{kd:'dan',vil:'làng Hạ Trang'};S.kc.inPal=0;Q.length=0;kc2End(${JSON.stringify(h)},${JSON.stringify(t)})})()`;
const CASES=[
 ...['giu','quyen','roi','theo','ht'].map((d,f)=>({k:`ge-${d}`,dir:d,go:ge(f,0)})),
 ...['giu','quyen','roi','theo','ht'].map((d,f)=>({k:`ge-${d}-dead`,dir:d,dead:1,go:ge(f,1)})),
 {k:'lanh-cung',dir:'tu',go:`over('Lãnh cung','Ngươi u uất thành điên dại, sống nốt quãng đời trong lãnh cung.','Phát điên trong lãnh cung',true)`},
 {k:'death',dir:'tu',dead:1,go:`die('Bệnh nặng không qua khỏi')`},
 {k:'xuat-cung',dir:'roi',go:`over('Xuất cung','Ngươi rời cung theo lệ.','Xuất cung',true)`},
 {k:'nhi-thanh',dir:'quyen',go:`(()=>{S.succ={p:'b',ch:2,y0:S.year};succEnd('b_rare')})()`},
 {k:'home-que',dir:'giu',home:1,go:home('Ở lại quê nhà','Nàng ở lại làng. Hai năm sau nàng lấy một anh thợ mộc làng bên.')},
 {k:'home-thiep',dir:'theo',home:1,go:home('Làm thiếp nhà phú hộ','Nàng về làm thiếp một nhà phú hộ trong huyện.')}];
const VARS={min:{diff:'vua',origin:'tt0',tron:1,ms:0,tp:0},max:{diff:'kho',origin:'cnv',tron:1,ms:1,tp:1},dd:{diff:'kho',origin:'cnv',tron:0,ms:1,tp:1}};
const rows=[];let bad=0;
(async()=>{const b=await chromium.launch();
 const DV=process.env.DEV||'Fold,iPad';
 for(const z of [{n:'Fold',w:755,h:1000},{n:'iPad',w:1180,h:820}].filter(z=>DV.split(',').includes(z.n))){
  const ctx=await b.newContext({viewport:{width:z.w,height:z.h},deviceScaleFactor:1,serviceWorkers:'block'});await ctx.route(/\.(mp3|mp4|webm)(\?|$)/,r=>r.abort());
  const p=await ctx.newPage();p.setDefaultTimeout(0);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof over==='function'&&typeof GE_CAT==='object',null,{timeout:0});await p.waitForTimeout(2500);
  for(const C of CASES)for(const vk of Object.keys(VARS)){const V=VARS[vk];const e0=errs.length;
   await p.evaluate(async V=>{try{Q.length=0;const M=document.getElementById('modal');M.hidden=true}catch(e){}
    localStorage.setItem('ctm-phucduyen','40');quiet=true;document.getElementById('title').hidden=true;const kl=document.getElementById('kload');if(kl)kl.remove();
    const o=V.origin==='tt0'?(ORIGINS.find(x=>!({cnv:1,tt:1,td:1})[x.k])||ORIGINS[0]).k:V.origin;window.__forceOrigin=o;window.__nlInner=1;start();window.__nlInner=0;quiet=false;
    await new Promise(r=>{let n=0;const t=()=>{if((typeof S!=='undefined'&&S&&S.origin&&S.st&&!S.dead)||++n>150)r();else setTimeout(t,100)};t()});await new Promise(r=>setTimeout(r,1500));
    try{if(typeof NLP!=='undefined'&&NLP)nlAccept(false)}catch(e){}await new Promise(r=>setTimeout(r,500));
    try{kmReset()}catch(e){}Q.length=0;showModal();window.__forceOrigin=null;
    S.kids=(S.kids||[]);S.age=34;S.duc=82;S.diff=V.diff;S.kpTron=V.tron?1:0;if(!V.tron){S.turn=0}
    if(typeof rbGet==='function'){const T=rbGet();T.t=V.ms?4:0;T.ms=V.ms?{}:T.ms;store.set('ctm-rbtally',T)}
    if(!window.__pbTp0&&typeof pbTp==='function')window.__pbTp0=pbTp;if(window.__pbTp0)pbTp=V.tp?(x=>x===S?{ok:0,miss:['công đức lúc sinh thời chưa đủ','phẩm chưa tới']}:null):window.__pbTp0},V);
   await p.evaluate(g=>{window.__e='';window.__skip=0;try{(0,eval)(g)}catch(e){window.__e=String(e)}},C.go);
   for(let i=0;i<10;i++){const bt=p.locator('#modal button',{hasText:'Tiếp theo'}).first();if(await bt.isVisible().catch(()=>false)){await bt.click().catch(()=>{});await p.waitForTimeout(800)}else{const on=await p.evaluate(()=>!!(window.KLIFE&&KLIFE.on));if(!on)break;await p.mouse.click(z.w/2,z.h/2);await p.waitForTimeout(700)}}
   await p.waitForTimeout(3200);
   const R=await p.evaluate(()=>{if(window.__skip)return{skip:1};const M=document.getElementById('modal');const d=M.querySelector('.dlg');if(!d||M.hidden)return{none:1,e:window.__e};
    const sc=[...d.querySelectorAll('*')].filter(e=>e.tagName!=='FIGURE'&&!e.closest('figure')&&e.clientHeight>0&&e.scrollHeight>e.clientHeight+2&&/auto|scroll/.test(getComputedStyle(e).overflowY)).map(e=>`${e.className.split(' ')[0]}:${e.scrollHeight}/${e.clientHeight}`);
    const cue=[...M.querySelectorAll('.kscue.on')].filter(x=>x.getClientRects().length).length;const ev=d.querySelector('.k3ev,figure.ksart');const bt=[...M.querySelectorAll('button')].find(x=>/Chuyển kiếp/.test(x.textContent));
    const L=[...d.querySelectorAll('.kend-life .krl')].map(x=>x.textContent.trim());const m=Q[0]||{};
    return{e:window.__e,srv:!!(typeof isSrv==='function'&&isSrv()),dir:S.endDir||'',pic:ev?Math.round(ev.getBoundingClientRect().height):0,artOff:!!m.artOff,sc,cue,btn:bt?Math.round(bt.getBoundingClientRect().height):-1,
     pd:L.includes('Phúc duyên'),dd:L.includes('Kiếp dở dang'),ms:L.includes('Mốc luân hồi'),rk:L.includes('Bảng vàng'),tp:L.includes('Truy phong'),
     loose:d.querySelectorAll('p.pdend,.krk-end.kpsec,.kend-tp.kpsec,.kfacts .kft').length?[...d.querySelectorAll('p.pdend,.krk-end.kpsec,.kend-tp.kpsec,.kfacts .kft')].map(x=>x.textContent.slice(0,40)).filter(t=>/Phúc duyên|Bảng vàng|Truy phong|dở dang|Mốc/.test(t)):[],
     ov:document.documentElement.scrollWidth>innerWidth+1,fb:Math.round(d.getBoundingClientRect().bottom),ih:innerHeight}});
   const er=errs.slice(e0);if(R.skip){rows.push([z.n,C.k,vk,'-','-','','-','-','-','no such ending on this build','-','SKIP','']);console.log(rows[rows.length-1].join(' | '));continue}
   const ok=!R.none&&R.sc&&!R.e&&!R.sc.length&&!R.cue&&R.btn>0&&R.btn<=56&&(V.tron?R.pd:R.dd)&&(!V.ms||!V.tron||R.ms)&&(!V.tp||!C.dead||R.tp||R.srv)&&!R.loose.length&&!R.ov&&!er.length&&!(R.fb>R.ih+1)/* K-AUDIT1-XL (MAIN-AUDIT-1 row 10, law 10): the end card's frame lies inside the screen */;
   if(!ok)bad++;
   rows.push([z.n,C.k,vk,R.dir,R.pic,R.artOff?'drop':'',(R.sc||[]).join(' ')||'-',R.cue,R.btn,[R.pd&&'pd',R.dd&&'dd',R.ms&&'ms',R.tp&&'tp',R.rk&&'rk'].filter(Boolean).join('+'),(R.loose||[]).length,ok?'PASS':'FAIL',(R.fb>R.ih+1?`frame bottom ${R.fb}/${R.ih} `:'')+(R.e||'')+(er.join(' | ')).slice(0,160)]);
   console.log(rows[rows.length-1].join(' | '));
   if(OUT&&(vk==='max'||!ok))await p.screenshot({path:path.join(OUT,`${z.n}-${C.k}-${vk}.png`)});
   await p.evaluate(()=>{try{Q.length=0;document.getElementById('modal').hidden=true}catch(e){}})}
  await ctx.close()}
 await b.close();
 console.log('\n| device | case | var | dir | pic px | pic | scrollers | cue | btn px | rows | loose lines | verdict |');console.log('|---|---|---|---|---|---|---|---|---|---|---|---|');
 rows.forEach(r=>console.log('| '+r.slice(0,12).join(' | ')+' |'));
 console.log(bad?`N22 ENDCARD FIT FAIL · ${bad} of ${rows.length}`:`N22 ENDCARD FIT PASS · ${rows.length} cards`);process.exit(bad&&!RO?1:0)})().catch(e=>{console.error(e);process.exit(2)});
