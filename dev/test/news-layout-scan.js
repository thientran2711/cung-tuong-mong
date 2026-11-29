/* news-layout-scan.js (review/news-layout, owner 29/11 ~18:20Z «giao diện tùm lum», LAW 11 family scan):
   every kit dialog kind that can carry a figure / scene picture (the «Tin báo» list, one notice, a status view panel, a notice with a named person,
   a result, a choice hand, a news panel) × tabs (Hành sự, Dư đồ, Hậu cung) × the two devices (iPad 1180x820, Fold 755x1000, HOST mode = the real
   device path), with today's weather forced to mist («sương sớm» fog banks) and the season layer on. Per case it measures:
     out   the dialog leaves the screen (top < 0 or bottom > innerHeight)
     hud   the dialog top lies over the top bar's stat row (only XL, the kit's full-height frame, may cover the bar: reported, not failed)
     scrl  a text block inside the dialog scrolls (law 10: text + cards visible at once)
     guess a VIEW panel (the «Tin báo» list / status panel) stands a person figure that no spec named
     fx    weather / season / effect particles drawn (alpha > 0) over the open dialog box
   usage: node dev/test/news-layout-scan.js [builtRoot] [shotDir]   (builtRoot default = repo root; run bash dev/site/build_site.sh first). exit 1 on FAIL. */
const {chromium}=require('./lib/dlgs-off').pw('off')/* side-line + road dialogue scenes off: this test checks the card (lib/dlgs-off; LC44 restack of road-dialogue r1, law 11) */;const path=require('path');const D=require('./lib/device');
const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'../..'));const SHOT=process.argv[3]||'';
const DEVS=(process.env.DEVS||'ipadAir,fold').split(',');
const CASES=['list','one','status','person','result','choice','news'];
(async()=>{const srv=await D.serveRoot(ROOT);const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1'}}:{});let fails=0;const rows=[];
for(const dev of DEVS){const ctx=await D.newDeviceContext(b,dev,{deviceScaleFactor:1});
 await ctx.addInitScript(()=>{let s=7;Math.random=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,140)));
 const g=await D.openHost(p,srv.url);await g.waitForFunction(()=>typeof start==='function',null,{timeout:240000});await p.waitForTimeout(1500);
 await g.evaluate(async()=>{quiet=true;window.__forceOrigin='tt';document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;await new Promise(r=>{let n=0;const t=()=>{if((typeof S!=='undefined'&&S&&S.origin&&S.st)||++n>150)r();else setTimeout(t,100)};t()});Q.length=0;try{kmReset()}catch(e){}document.getElementById('modal').hidden=true;['kload','kboot','klife','kdaytc'].forEach(i=>{const k=document.getElementById(i);if(k)k.remove()});
  S.wx=Object.assign({},S.wx||{},{k:'mist',n:'sương sớm'});try{kfAmbient()}catch(e){}});
 const tabs=await g.evaluate(()=>[...document.querySelectorAll('#tabs [data-tab]')].map(t=>t.dataset.tab).filter(t=>['act','go','rv','court','rel'].includes(t)).slice(0,3));
 for(const tab of tabs){for(const cs of CASES){
  await g.evaluate(tab=>{try{Q.length=0;document.getElementById('modal').hidden=true;document.body.classList.remove('kdlg-on')}catch(e){}const t=document.querySelector(`#tabs [data-tab="${tab}"]`);if(t)t.click()},tab);await p.waitForTimeout(1200);
  const ok=await g.evaluate(cs=>{try{NT.list&&(NT.list.length=0)}catch(e){}
   const pic=()=>{try{return 'img/'+Object.values(SCIMG)[3]+'.webp'}catch(e){return ''}};
   kitNotice({id:'nl:pc',line:'Đã quá giờ, mời tiểu chủ rời đi',text:'Sang buổi trưa, ta vẫn ở Càn Ninh cung. Cửa đã đóng, còn 2 khắc ân hạn. Danh −8.',sticky:1,hold:1,tone:'red',go:()=>{},goLabel:'Về phòng · 2 khắc',chipGo:1,pic:pic()});
   kitNotice({id:'nl:n2',line:'Tai mắt báo: Ngự hoa viên có chuyện',text:'Tai mắt báo: Ngự hoa viên có chuyện lạ.',kind:'tin'});
   kitNotice({id:'nl:n3',line:'Ngươi biết thêm 2 điều',items:['Đức phi nương nương sai người mang lễ vật sang các cung.','Hoàng hậu nương nương mời các cung thưởng hoa.'],kind:'know'});
   const me=typeof pMe==='function'?pMe():S;const sec=[{h:'',rows:[['Tin','Sang buổi trưa, ta vẫn ở Càn Ninh cung, cửa đã đóng.'],['Vì sao','Ở lại quá giờ là lỗi nhẹ.']]}];
   if(cs==='list')return !!kitNoticeOpen(null);
   if(cs==='one')return !!kitNoticeOpen('nl:pc');
   if(cs==='status'){const ids=window.kitStatusIcon?kitStatusIcon.items():[];if(ids.length){kitStatusIcon.open(ids[0]);if(!document.getElementById('modal').hidden)return true}
    kitPanel({kind:'info',view:1,title:'Tin chờ',sections:[{h:'',html:'<ul class="kbl"><li>Ta đã sai người đi Nội vụ phủ.</li><li>Ta chờ tin từ Ngự thiện phòng.</li></ul>'}],opts:[{n:'Đóng',fx:{},go:()=>{}}]},true);showModal();return true}
   if(cs==='person'){kitPanel({kind:'notice',title:'Rời lãnh cung',subject:me,btn:'Tạ ơn',sections:sec},true);showModal();return true}
   if(cs==='result'){kitPanel({kind:'result',title:'Kết quả',sections:sec,btn:'Đã rõ'},true);showModal();return true}
   if(cs==='choice'){kitPanel({kind:'choice',title:'Ở lại hay về',sections:sec,opts:[{n:'Về phòng · 2 khắc',fx:{},go:()=>{}},{n:'Ở lại',fx:{},go:()=>{}},{n:'Nhờ người báo',fx:{},go:()=>{}}]},true);showModal();return true}
   if(cs==='news'){kitPanel({kind:'news',title:'Tin trong cung',pic:pic(),sections:[{h:'',html:'<ul class="kbl"><li>Đức phi được lật thẻ đêm qua.</li><li>Hoàng hậu thưởng hoa ở Ngự hoa viên.</li></ul>'}]},true);showModal();return true}
   return false},cs);
  await p.waitForTimeout(2500);
  const m=await g.evaluate(cs=>{const M=document.getElementById('modal'),d=M&&!M.hidden&&M.querySelector('.dlg');if(!d)return {none:1};const r=d.getBoundingClientRect();
   const hud=document.querySelector('.k3hud,#hud,.hud');const stat=hud&&[...hud.querySelectorAll('*')].filter(e=>/^(Tâm cơ|Đức|Danh|Sủng)$/.test(e.textContent.trim())).map(e=>e.getBoundingClientRect()).filter(x=>x.width)[0];
   const scr=[...d.querySelectorAll('*')].filter(e=>{const cs=getComputedStyle(e);return /(auto|scroll)/.test(cs.overflowY)&&e.scrollHeight>e.clientHeight+2&&e.clientHeight>20&&!e.closest('.opts')}).map(e=>e.className.slice(0,30));
   const dlgScroll=d.scrollHeight>d.clientHeight+2;
   const fig=!!d.querySelector('.kszfig .kszfs img, .kszfs img');
   let fx=0;try{for(const s of KFX.parts){if(!(s.alpha>0.01)||!s.visible)continue;const hw=Math.abs(s.width||0)/2,hh=Math.abs(s.height||0)/2;if(s.x+hw>r.left&&s.x-hw<r.right&&s.y+hh>r.top&&s.y-hh<r.bottom)fx++}}catch(e){}
   return {k:d.dataset.ksz||'',top:Math.round(r.top),bot:Math.round(r.bottom),H:innerHeight,statMid:stat?Math.round((stat.top+stat.bottom)/2):null,scr:scr.concat(dlgScroll?['dlg']:[]),fig,fx,parts:(window.KFX&&KFX.parts.length)||0}},cs);
  const view=cs==='list'||cs==='one'||cs==='status';
  const f={out:!m.none&&(m.top<0||m.bot>m.H+1),hud:!m.none&&m.statMid!=null&&m.top<m.statMid&&m.k!=='XL',scrl:!m.none&&m.scr.length>0,guess:view&&m.fig,fx:m.fx>0,none:!!m.none};
  const bad=Object.keys(f).filter(k=>f[k]);if(bad.length)fails++;
  rows.push([dev,tab,cs,m.k||'-',bad.join(',')||'ok',JSON.stringify(m)]);console.log((bad.length?'FAIL':'ok  ')+` ${dev} ${tab} ${cs} ${m.k||'-'} ${bad.join(',')} ${JSON.stringify(m)}`);
  if(SHOT)await p.screenshot({path:`${SHOT}/${dev}-${tab}-${cs}.png`});
  await g.evaluate(()=>{try{const x=document.querySelector('#modal .kx,#modal [data-kx],#modal .kclose');if(x)x.click();Q.length=0;document.getElementById('modal').hidden=true;document.body.classList.remove('kdlg-on')}catch(e){}});await p.waitForTimeout(300)}}
 if(errs.length)console.log('pageerrors',dev,errs.slice(0,5));await ctx.close()}
await b.close();srv.close();console.log(`\n${rows.length} cases, ${fails} FAIL`);process.exit(fails?1:0)})();
