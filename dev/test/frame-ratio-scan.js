/* frame-ratio-scan — ONE FRAME LAYOUT scan (OWNER ORDER 01/12 22:05Z job 5, OD 01/12 ~22:00Z ruling 5; B-FRAME-1, review/kit-frame-ratio).
   Every framed dialog's FIGURE column vs INFO column: the figure column is only as wide as the figure needs (ONE kit ratio: column = body x BAL.bookFigW,
   the owner-approved book ratio), the info column takes the rest, the figure size comes from the kit (KIT_SIZE.fig), and a frame with no figure has NO
   figure column (never an empty column).
   It walks the UI-tour states (dev/test/ui-tour-states, from review/ui-tour-states-0112: same seeded lives, same frames as the owner's PDF) and, at each
   tour stop, measures every visible framed dialog; optional shots go to <outdir>/<dev>/ (scratch, never git).
   usage: node dev/test/frame-ratio-scan.js <fold|ipad> <outdir> [section,...] [--shots]
     TOUR=<dir> overrides the ui-tour-states folder (default dev/test/ui-tour-states; get it with
     `git show origin/review/ui-tour-states-0112:dev/test/ui-tour-states/<file>` if your branch lacks it).
   Writes <outdir>/<dev>/frames.json (one row per tour stop + frame) and prints a table + FAIL count:
     EMPTY  = a figure column with no figure in it (or a figure under 30 % of the column height)
     WIDE   = column wider than the figure needs: col > body x BAL.bookFigW x 1.25 + 2 x KIT_SIZE.edge (the Lời dặn wide empty column)
     TINY   = figure body (skull top -> feet) under KIT_SIZE.fig.M.h x .9 (the Hôn sự tiny figure)
   REPORT_ONLY=1 → exit 0 even with FAILs (before table). */
const path=require('path');const fs=require('fs');
const TOUR=path.resolve(process.env.TOUR||path.join(__dirname,'ui-tour-states'));
if(!fs.existsSync(path.join(TOUR,'sections.js'))){console.error('frame-ratio-scan: ui-tour-states not found at',TOUR,'(git show origin/review/ui-tour-states-0112:dev/test/ui-tour-states/*)');process.exit(2)}
const {chromium,openPage,gameFrame}=require(path.join(TOUR,'lib'));const seed=require(path.join(TOUR,'seed'));const walk=require(path.join(TOUR,'walk'));const S=require(path.join(TOUR,'sections'));
const args=process.argv.slice(2).filter(a=>!a.startsWith('--'));const SHOTS=process.argv.includes('--shots');
const [DEV,OUT,SECS]=args;const [W,H]=DEV==='fold'?[755,1000]:[1180,820];const DIR=`${OUT}/${DEV}`;fs.mkdirSync(DIR,{recursive:true});
const only=SECS?SECS.split(','):null;

/* in-page measure: every visible framed dialog with (or without) a figure column */
const MEASURE=()=>{const vis=e=>!!(e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).display!=='none');
 const COL='.kszfig,.kpsubj.kes,.kpsubj,.kgfig';const INFO='.k3right,.kszright,.kpdr,.kpmain,.kgbody';
 const R=(typeof BAL==='object'&&BAL.bookFigW)||.343,EDGE=(typeof KIT_SIZE==='object'&&KIT_SIZE.edge)||12,MH=(typeof KIT_SIZE==='object'&&KIT_SIZE.fig&&KIT_SIZE.fig.M.h)||218;
 const frames=[...document.querySelectorAll('.dlg,.kgame')].filter(d=>vis(d)&&!d.parentElement.closest('.dlg,.kgame'));
 return frames.map(d=>{const r=d.getBoundingClientRect();const title=((d.querySelector('.kph,.kptitle,h2,h3,.kgt')||{}).textContent||'').replace(/\s+/g,' ').trim().slice(0,60);
  const cols=[...d.querySelectorAll(COL)].filter(c=>vis(c)&&!c.parentElement.closest(COL));
  const rows=cols.map(c=>{const q=c.getBoundingClientRect();
   const ims=[...c.querySelectorAll('img')].filter(i=>vis(i)&&!/emo-|kfseal|ksart-mark/.test(i.className+' '+i.src)&&!i.closest('.kfseal,.kemo,.knr,.kt3')).map(i=>({i,z:i.getBoundingClientRect()})).filter(x=>x.z.width>8&&x.z.height>20).sort((a,b)=>b.z.height-a.z.height);
   const fig=ims.find(x=>/\/fig-|\/tn\/fig-|fig-/.test(x.i.src))||null;
   let body=0,core=0,paint=0,src='';
   if(fig){src=fig.i.src.split('/').pop();const v=(window.__KITFB&&window.__KITFB[fig.i.src]&&window.__KITFB[fig.i.src].v)||null;
    if(v){const top=typeof kitFigTop==='function'?kitFigTop(v):v.t;const ht=v.ht!=null?v.ht:top;body=fig.z.height*Math.max(.05,v.b-ht);core=fig.z.width*((v.cr!=null?v.cr:v.r)-(v.cl!=null?v.cl:v.l));paint=fig.z.width*(v.r-v.l)}
    else{body=fig.z.height*.85;core=fig.z.width*.5;paint=fig.z.width*.7}}
   const info=[...d.querySelectorAll(INFO)].filter(e=>vis(e)&&!c.contains(e)&&!e.closest(COL))[0];const iw=info?Math.round(info.getBoundingClientRect().width):Math.round(r.width-q.width);
   const need=body*R+2*EDGE;const flags=[];/* the mini-game frame's left plate (.kgfig, KIT §82 KG82_MGBG) is a PICTURE (figure painted on its subject scene, the stage rule §33), not a figure column: reported as PLATE, never flagged */if(c.classList.contains('kgfig'))return {colW:Math.round(q.width),colH:Math.round(q.height),colPct:+(q.width/r.width).toFixed(3),body:Math.round(body),core:Math.round(core),paint:Math.round(paint),need:Math.round(need),colPerBody:body?+(q.width/body).toFixed(3):null,infoW:iw,src,cls:String(c.className).slice(0,40),flags:[],plate:1};
   if(!fig||fig.z.height<.3*q.height)flags.push('EMPTY');
   if(fig&&body>0&&q.width>body*R*1.25+2*EDGE)flags.push('WIDE');
   if(fig&&body>0&&body<MH*.9)flags.push('TINY');
   return {colW:Math.round(q.width),colH:Math.round(q.height),colPct:+(q.width/r.width).toFixed(3),body:Math.round(body),core:Math.round(core),paint:Math.round(paint),need:Math.round(need),
    colPerBody:body?+(q.width/body).toFixed(3):null,infoW:iw,src,cls:String(c.className).slice(0,40),flags}});
  const mb=d.querySelector('#mb');const sc=e=>e&&e.scrollHeight>e.clientHeight+1&&/(auto|scroll)/.test(getComputedStyle(e).overflowY);const optScroll=[...d.querySelectorAll('.opts')].some(o=>vis(o)&&sc(o))||sc(d)||sc(mb)||[...d.querySelectorAll('.k3right,.kpdr,.kpscroll')].some(e=>vis(e)&&sc(e));const dbg={optScroll,ksz:d.dataset.ksz,lay:d.dataset.lay,nar:d.dataset.narrow,shrink:d.__kszShrink,mh:getComputedStyle(d).maxHeight,mbk:mb?[...mb.children].map(c=>String(c.className).slice(0,24)+':'+c.offsetHeight):[]};
  return {dbg,frame:String(d.className).slice(0,70),title,w:Math.round(r.width),h:Math.round(r.height),cols:rows}})};

/* extra stops: one frame of every family the tour may not reach (v3 news / choice with and without a person, long choice, the coach person dialog
   with and without a person, the Nội vụ phủ shop = kitDpFit person column); same seeded life as the tour */
S.list.push({k:'frames',run:async c=>{const {f,shot}=c;await f.evaluate(seed.rich,{});await f.waitForTimeout(1500);await f.evaluate(S.h.DISMISS);
 const long=n=>Array.from({length:n},(_,i)=>'Dòng tin thứ '+(i+1)+' kể việc trong cung cho đủ dài để đo khung.').join(' ');
 const close=()=>f.evaluate(()=>{document.querySelectorAll('#kscanpd').forEach(e=>e.remove());for(let i=0;i<3;i++)document.querySelectorAll('[data-km-close]').forEach(b=>b.click());Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true});
 const who=()=>f.evaluate(()=>{const v=rivals.find(x=>x.alive&&!x.out&&x!==S);return v&&v.name});
 const W=await who();
 const cases=[['TIN có người (news, who)',`Q.push({t:'Tin trong cung',who:rivals.find(x=>x.name===${JSON.stringify(W)}),h:${JSON.stringify(long(3))}});showModal()`],
  ['TIN dài có người',`Q.push({t:'Tin trong cung',who:rivals.find(x=>x.name===${JSON.stringify(W)}),h:${JSON.stringify(long(14))}});showModal()`],
  ['VIỆC có người, 2 lựa chọn',`Q.push({t:'Việc thử',who:rivals.find(x=>x.name===${JSON.stringify(W)}),h:${JSON.stringify(long(4))},opts:[{n:'Một',fx:{}},{n:'Hai',fx:{}}]});showModal()`],
  ['VIỆC có người, 5 lựa chọn',`Q.push({t:'Việc thử',who:rivals.find(x=>x.name===${JSON.stringify(W)}),h:${JSON.stringify(long(5))},opts:[1,2,3,4,5].map(i=>({n:'Lựa chọn '+i,fx:{}}))});showModal()`],
  ['TIN không người',`Q.push({t:'Tin trong cung',h:${JSON.stringify(long(3))}});showModal()`],
  ['Lời dặn có người (kitPersonDlg)',`const v=rivals.find(x=>x.name===${JSON.stringify(W)});const r=document.createElement('div');r.id='kscanpd';r.style.cssText='position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:#0006';r.innerHTML=kitPersonDlg({kind:'guide',title:'Lời dặn',p:v,fig:kitFigOf(v),name:'<b>'+v.name+'</b>',html:${JSON.stringify(long(6))},btns:[{k:'a',t:'Đã rõ'}]});document.body.appendChild(r);[0,300,700,1200].forEach(t=>setTimeout(()=>kitPersonDlgFit(r),t))`],
  ['Lời dặn không người (kitPersonDlg noPerson)',`const r=document.createElement('div');r.id='kscanpd';r.style.cssText='position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:#0006';r.innerHTML=kitPersonDlg({kind:'guide',title:'Lời dặn',noPerson:true,html:${JSON.stringify(long(4))},btns:[{k:'a',t:'Đã rõ'}]});document.body.appendChild(r)`],
  ['Nội vụ phủ (kitDpFit, người bán)',`S.shop=Object.keys(IT).filter(k=>IT[k].pr).slice(0,12);kitShopNvp()`]];
 for(const [t,js] of cases){await close();for(let k=0;k<4&&await f.evaluate(S.h.DISMISS);k++)await f.waitForTimeout(600);await close();try{await f.evaluate(js)}catch(e){console.log('frames',t,e.message);continue}await f.waitForTimeout(2500);await shot('G. Khung (frame-ratio-scan)',t)}
 await close()}});
const ROWS=[];let N=0;
(async()=>{const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1,ctm.local'}}:{});
 for(const sec of S.list){if(only&&!only.includes(sec.k))continue;
  const {ctx,p}=await openPage(b,W,H,{seed:sec.seed||20261121,init:sec.init});const f=await gameFrame(p);await p.waitForTimeout(2500);
  const shot=async(group,title,note,tab)=>{N++;const id=`${sec.k}-${String(N).padStart(3,'0')}`;
   await p.waitForFunction(()=>[...document.images].filter(i=>i.offsetParent&&i.getBoundingClientRect().width>30).every(i=>i.complete),null,{timeout:8000}).catch(()=>{});await p.waitForTimeout(+process.env.FRWAIT||1500);
   if(tab)for(let k=0;k<4&&await f.evaluate(S.h.DISMISS);k++)await p.waitForTimeout(500);
   const m=await f.evaluate(MEASURE).catch(e=>[]);m.forEach(x=>ROWS.push({id,sec:sec.k,stop:title,...x}));
   if(SHOTS&&(m.length||process.env.FRALL))await p.screenshot({path:`${DIR}/${id}.jpg`,type:'jpeg',quality:70});return id};
  try{await sec.run({p,f,shot,walk,seed,W,H,DEV})}catch(e){console.error(sec.k,e.message)}
  console.log(sec.k,'done stops',N,'frames',ROWS.length,'errs',JSON.stringify(p.errs.slice(0,2)));await ctx.close()}
 await b.close();
 fs.writeFileSync(`${DIR}/frames${only?'-'+only.join('_'):''}.json`,JSON.stringify(ROWS,null,0));
 /* table: one line per distinct frame (stop title, first figure column) */
 const seen=new Set();let fails=0,withCol=0,plates=0;const L=['| # | stop | frame W | col W (%) | body | col/body | info W | flags |','|---|---|---|---|---|---|---|---|'];
 for(const x of ROWS){const k=x.sec+'|'+x.stop.replace(/\d+/g,'#').slice(0,50)+'|'+x.title.replace(/\d+/g,'#');if(seen.has(k))continue;seen.add(k);
  if(!x.cols.length)continue;const c=x.cols[0];if(c.plate){plates++;continue}withCol++;if(c.flags.length)fails++;
  L.push(`| ${x.id} | ${(x.stop||'').slice(0,48)} | ${x.w} | ${c.colW} (${Math.round(c.colPct*100)} %) | ${c.body} | ${c.colPerBody??'-'} | ${c.infoW} | ${c.flags.join(' ')||'ok'} |`)}
 fs.writeFileSync(`${DIR}/table.md`,L.join('\n')+'\n');console.log(L.join('\n'));
 console.log(`frame-ratio-scan ${DEV}: ${withCol} distinct frames with a figure column, FAIL ${fails} (mini-game picture plates, not columns: ${plates})`);
 process.exit(fails&&!process.env.REPORT_ONLY?1:0)})();
