/* n22-endcard-shots (N22 unit (1) A, review/e2-n22-endcard): REAL TAPS on Fold 755x1000 + iPad 1180x820 — opens 6 end cards and taps their button like a player:
   a grand ending that closes the life in the palace (nắm quyền, «Về sau» endc) · a leave closure (Xuất cung, jleave «Về sau») · a death after a grand stay ending («Hậu thế»)
   · theo Hoàng thượng · Thái phi (giữ phận) · the Hồi kết nhánh result of a stay ending (direction screen picture). Checks: 2 title plates, epilogue, the card picture and the
   full-screen picture = the direction's (BAL.endc.dir), no overflow / page error, the button acts. Shots go to OUTDIR (never in git).
   usage: node dev/test/n22-endcard-shots.js OUTDIR [url] */
const path=require('path');const fs=require('fs');const {chromium}=require('playwright');
const OUT=process.argv[2];const URL=process.argv[3]||'file://'+path.resolve(__dirname,'../index.html');if(OUT)fs.mkdirSync(OUT,{recursive:true});
const pickGE=`(()=>{for(const b in GE_CAT){const i=GE_CAT[b].e.findIndex(e=>e[3]===1&&BAL.ge.exitSum.includes(e[5]));if(i>=0)return [b,i]}})()`;
const pickStay=`(()=>{for(const b in GE_CAT){const i=GE_CAT[b].e.findIndex(e=>e[3]===0&&!BAL.ge.exitSum.includes(e[5]));if(i>=0)return [b,i]}})()`;
const CASES=[
 {k:'ge-quyen',dir:'quyen',btn:'Chuyển kiếp',go:`(()=>{const [b,i]=${pickGE};const e=GE_CAT[b].e[i];S.ge={b,st:['o','o','o','o'],res:{ok:1,i,sh:'t',ti:e[6],life:1}};kitEndNext('grand');over('Đại kết cục · '+e[6],'Thiên hạ quy về một mối.','Đại kết cục: '+e[6],true)})()`},
 {k:'xuat-cung',dir:'roi',btn:'Chuyển kiếp',go:`over('Xuất cung','Ngươi rời cung theo lệ.','Xuất cung',true)`},
 {k:'death-after-ge',dir:'tu',dead:1,btn:'Chuyển kiếp',go:`(()=>{const [b,i]=${pickStay};const e=GE_CAT[b].e[i];S.ge={b,st:['o','o','o','o'],res:{ok:1,i,sh:'a',ti:e[7],life:1}};die('Bệnh nặng')})()`},
 {k:'theo-ht',dir:'ht',btn:'Chuyển kiếp',go:`over('Cùng người du ngoạn thiên hạ','Hoàng thượng nhường ngôi cho Thái tử, cùng ngươi rời kinh.','Theo Hoàng thượng du ngoạn thiên hạ',true)`},
 {k:'thai-phi',dir:'giu',btn:'Chuyển kiếp',go:`over('Thái phi','Tiên đế băng hà; ngươi thành Thái phi, ở lại cung cũ.','Thành Thái phi',true)`},
 /* fix round (review/e2-n22-endcard-2, rv67 #1–#3): a ruling empress (j99succ) · a home life that never entered (kc2End) · lãnh cung for life (alive heading) */
 {k:'nhi-thanh',dir:'quyen',btn:'Chuyển kiếp',go:`(()=>{S.succ={p:'b',ch:2,y0:S.year};succEnd('b_rare')})()`},
 {k:'home-que',dir:'giu',btn:'Chuyển kiếp',home:1,go:`(()=>{S.origin=Object.assign({},ORIGINS.find(x=>x.k==='cnv')||S.origin);S.kcPick='nha';S.kc=null;window.__bot=1;try{kc2Init('dan')}catch(e){}delete window.__bot;S.kc=S.kc||{kd:'dan',vil:'làng Hạ Trang'};S.kc.inPal=0;Q.length=0;kc2End('Ở lại quê nhà','Nàng ở lại làng. Hai năm sau nàng lấy một anh thợ mộc làng bên.')})()`},
 {k:'lanh-cung',dir:'tu',btn:'Chuyển kiếp',go:`over('Lãnh cung','Ngươi u uất thành điên dại, sống nốt quãng đời trong lãnh cung.','Phát điên trong lãnh cung',true)`},
 {k:'geR-stay',dir:'giu',btn:'Tạ ơn',geR:1,go:`(()=>{const [b,i]=${pickStay};S.ge={b,st:['o','o','o','o'],res:{ok:1,i,sh:'t',ti:GE_CAT[b].e[i][6],life:1,fx:{}}};Q.length=0;pushDil(mkP('geR',{}),'Hồi kết nhánh');showModal()})()`}];
const ok=[];const chk=(n,c,x)=>{ok.push([n,!!c]);if(!c)console.error('FAIL',n,x===undefined?'':JSON.stringify(x).slice(0,400))};
(async()=>{const b=await chromium.launch();
 for(const z of [{w:755,h:1000},{w:1180,h:820}]){const tag=`${z.w}x${z.h}`;
  for(const C of CASES){const ctx=await b.newContext({viewport:{width:z.w,height:z.h},deviceScaleFactor:1,serviceWorkers:'block'});const p=await ctx.newPage();p.setDefaultTimeout(0);
   const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
   await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof endDirOf==='function',null,{timeout:0});await p.waitForTimeout(2500);
   await p.evaluate(async()=>{quiet=true;document.getElementById('title').hidden=true;const kl=document.getElementById('kload');if(kl)kl.remove();window.__nlInner=1;start();window.__nlInner=0;quiet=false;
    await new Promise(r=>{let n=0;const t=()=>{if((typeof S!=='undefined'&&S&&S.origin&&S.st)||++n>150)r();else setTimeout(t,100)};t()});await new Promise(r=>setTimeout(r,2000));try{kmReset()}catch(e){}Q.length=0;showModal();
    S.kids=(S.kids||[]);S.age=34;S.duc=82});
   await p.evaluate(g=>{try{(0,eval)(g)}catch(e){window.__e=String(e)}},C.go);
   /* the mourning ink entrance is tapped through like a player */
   for(let i=0;i<12;i++){const on=await p.evaluate(()=>!!(window.KLIFE&&KLIFE.on));if(!on)break;await p.mouse.click(z.w/2,z.h/2);await p.waitForTimeout(700)}
   await p.waitForTimeout(2600);try{await p.evaluate(()=>{try{kmReset()}catch(e){}})}catch(e){}await p.waitForTimeout(300);
   const R=await p.evaluate(D=>{const M=document.getElementById('modal');const bg=M.querySelector(':scope>.kes-bg img');const d=M.querySelector('.dlg');
    const art=[...M.querySelectorAll('.dlg img')].map(i=>i.getAttribute('src')||'').find(s=>/ev-|ge-/.test(s))||'';const W=BAL.endc.dir[D];
    return {e:window.__e||'',cls:M.className,hid:M.hidden,plates:M.querySelectorAll('.kend-ti .kdh').length,epi:(M.querySelector('.kend-after')||{}).textContent||'',bg:bg?bg.getAttribute('src'):'',art,wantBg:W.bg,wantArt:W.art,
     ov:document.documentElement.scrollWidth>innerWidth+1,txt:(d||M).textContent,clip:d?d.scrollHeight>d.clientHeight+2:false}},C.dir);
   const N=`${tag} ${C.k}`;chk(`${N}: opened, no error`,!R.e&&!R.hid&&/\bkes\b/.test(R.cls),R);
   if(!C.geR){chk(`${N}: 2 title plates`,R.plates===2,R.plates);chk(`${N}: epilogue`,R.epi.length>40,R.epi.slice(0,80))}
   chk(`${N}: full-screen picture = direction ${C.dir} (${R.wantBg})`,R.bg.endsWith(R.wantBg.replace(/^img\//,''))||R.bg===R.wantBg,R.bg);
   if(!C.geR)chk(`${N}: card picture = direction ${C.dir}`,!R.art||R.art.endsWith(R.wantArt.replace(/^img\//,'')),R.art);
   chk(`${N}: no horizontal overflow`,!R.ov);
   if(!C.geR&&!C.dead)chk(`${N}: alive card never says «Mệnh tận»`,!/Mệnh tận/.test(R.txt),R.epi.slice(0,80));
   if(C.home)chk(`${N}: home epilogue has no palace word`,!/(^|[^\p{L}])(cung|lục cung|Hoàng thượng|tường son|phi tần)([^\p{L}]|$)/u.test(R.epi.replace(/^[^.]*\.\s*/,'')),R.epi);
   if(OUT){await p.waitForTimeout(800);await p.screenshot({path:path.join(OUT,`${tag}-${C.k}.png`)})}
   console.log(N,'|',R.epi.replace(/\s+/g,' ').slice(0,260));
   const bt=p.locator('#modal button',{hasText:C.btn}).first();let tapped=false;try{await bt.click({timeout:5000});tapped=true}catch(e){}
   chk(`${N}: tap «${C.btn}»`,tapped);await p.waitForTimeout(2500);
   const after=await p.evaluate(()=>({dead:!!(S&&S.dead),kes:/\bkes\b/.test(document.getElementById('modal').className),q:Q.map(m=>m.pid||m.t).slice(0,4),hid:document.getElementById('modal').hidden}));
   chk(`${N}: after the tap ${C.geR?'the card closes':'a new life starts'}`,C.geR?(after.hid||!after.kes):!after.dead,after);
   chk(`${N}: no page errors`,!errs.length,errs);await ctx.close()}}
 await b.close();const f=ok.filter(x=>!x[1]).length;console.log(`${ok.length-f}/${ok.length} PASS`);process.exit(f?1:0)})();
