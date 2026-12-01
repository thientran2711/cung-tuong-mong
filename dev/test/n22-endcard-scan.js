/* n22-endcard-scan (N22 unit (1) A, review/e2-n22-endcard; law 11 whole family): EVERY ending reachable in the catalogue → its life end card (j32 over()) gets
   2 titles (kit plates in «Danh hiệu») + an epilogue («Về sau» time-skip, or «Hậu thế» when she died after a grand / rare ending) + the picture of its DIRECTION (BAL.endc.dir).
   Families: 176 grand endings (GE_CAT: an ending that closes the life → its own exit; a stay ending → the life later ends by death) · every rare ending (j97 R97L: 47 road + bd_/pt_ + «_11» = 103; nc_vuong exit) ·
   every alive closure head (over() callers) · plain deaths (titles + tu picture; no epilogue needed).
   usage: node dev/test/n22-endcard-scan.js [url] [--md]   (url default dev/index.html; run it on the live build for the BEFORE column). Exit 1 on any miss (after build). */
const path=require('path');const {chromium}=require('playwright');
const A=process.argv.slice(2).filter(x=>!x.startsWith('--'));const URL=A[0]||'file://'+path.resolve(__dirname,'../index.html');
const CLOS=[/* [h, t, fate, alive] — the alive closures of the game (ending-scan over() callers) */
 ['Thái phi','Ngươi thành Thái phi.','Thành Thái phi',true],['Hoàng thái hậu','Con ngươi lên ngôi.','Lên ngôi Thái hậu',true],['Mẫu hậu Hoàng thái hậu','Đích tử lên ngôi.','Mẫu hậu Hoàng thái hậu',true],
 ['Tân đế đăng cơ','Tân đế đăng cơ.','Tân đế đăng cơ',true],['Ma ma','Ngươi làm ma ma.','Ma ma',true],['Lãnh cung','Tuổi xuân qua đi trong lãnh cung.','Tuổi xuân qua đi',true],
 ['Xuất cung','Ngươi rời cung theo lệ.','Xuất cung',true],['Xuất cung về quê','Ngươi về quê.','Xuất cung về quê',true],['Xuất gia','Ngươi xuống tóc.','Xuất gia',true],
 ['Dâng biểu xuất gia','Ngươi dâng biểu xuất gia.','Xuất gia',true],['Trốn khỏi cung','Ngươi trốn khỏi cung.','Trốn khỏi cung',true],['Bị đuổi khỏi cung','Ngươi bị đuổi.','Bị đuổi khỏi cung',true],
 ['Phế làm thứ dân','Chiếu phế ngươi làm thứ dân.','Phế làm thứ dân',true],['Một đời an nhiên','Ngươi sống an nhiên.','Một đời an nhiên',true],['Được ban hôn','Ngươi được ban hôn.','Được ban hôn',true],
 ['Xuất giá','Ngươi xuất giá.','Xuất giá',true],['Thành thân','Ngươi thành thân.','Thành thân',true],['Vào vương phủ','Ngươi vào vương phủ.','Vào vương phủ',true],
 ['Được Vương gia che chở','Vương gia che chở ngươi.','Được Vương gia che chở',true],['Cao chạy xa bay','Ngươi cùng người ấy trốn đi.','Trốn khỏi cung cùng người ấy',true],
 ['Ban hoa','Ngươi được ban hoa, về nhà.','Ban hoa',true],['Nhiếp chính Thái hậu','Ngươi buông rèm nhiếp chính.','Nhiếp chính Thái hậu',true],['Thái hoàng thái hậu','Ba đời mẫu nghi.','Thái hoàng thái hậu',true],
 ['Nữ đế thoái vị','Ngươi thoái vị.','Nữ đế thoái vị',true],['Bị ép trả rèm','Ngươi bị ép trả rèm.','Bị ép trả rèm',true],['Thái hậu bị giam lỏng','Ngươi bị giam lỏng.','Thái hậu bị giam lỏng',true],
 ['Nữ đế bị phế','Ngươi bị phế.','Nữ đế bị phế',true],['Thái phi theo con ra phủ','Ngươi theo con ra phủ.','Thái phi theo con ra phủ',true],
 ['Cùng người du ngoạn thiên hạ','Hoàng thượng nhường ngôi, cùng ngươi du ngoạn thiên hạ.','Theo Hoàng thượng du ngoạn thiên hạ',true]];
const DEATHS=[['Hồng nhan bạc mệnh','bệnh nặng','Bệnh nặng'],['Hồng nhan bạc mệnh','bị đầu độc','Trúng độc'],['Ban chết','Bị ban chết.','Ban chết'],['Tư thông bị phát giác','x','Tư thông bị phát giác'],['Hồng nhan bạc mệnh','khó sinh','Khó sinh']];
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});const p=await ctx.newPage();p.setDefaultTimeout(0);
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof GE_CAT==='object',null,{timeout:0});await p.waitForTimeout(2500);
 await p.evaluate(async()=>{quiet=true;document.getElementById('title').hidden=true;const kl=document.getElementById('kload');if(kl)kl.remove();window.__nlInner=1;start();window.__nlInner=0;
  await new Promise(r=>{let n=0;const t=()=>{if((typeof S!=='undefined'&&S&&S.origin&&S.st)||++n>150)r();else setTimeout(t,100)};t()});await new Promise(r=>setTimeout(r,1500));try{kmReset()}catch(e){}Q.length=0;
  window.__base=JSON.stringify(ser())});
 const res=await p.evaluate(({CLOS,DEATHS})=>{const out=[];const has=typeof endDirOf==='function';
  const reset=()=>{try{deser(JSON.parse(window.__base))}catch(e){}S.dead=false;['ecEp','lvEp','endDir','kesT','fate','kend'].forEach(k=>delete S[k]);S.ge=null;S.r97=[];Q.length=0;try{KIT_END.next=''}catch(e){}};
  const card=()=>{const m=Q.find(x=>x&&x.kend);if(!m)return {ok:0};const d=document.createElement('div');d.innerHTML=m.h;
   return {ok:1,plates:d.querySelectorAll('.kend-ti .kdh').length,epi:!!d.querySelector('.kend-after'),epiTxt:(d.querySelector('.kend-after')||{}).textContent||'',art:m.art,dir:S.endDir||''}};
  const want=d=>has&&BAL.endc&&BAL.endc.dir[d]?BAL.endc.dir[d].art:null;
  const run=(fam,id,go,expDir,needEpi)=>{reset();let e='';try{go()}catch(x){e=String(x).slice(0,120)}const c=card();
   const sents=(c.epiTxt.match(/[.!?…](\s|$)/g)||[]).length-1;/* minus the heading «Về sau · X.» */
   out.push({fam,id,e,ok:c.ok,plates:c.plates||0,epi:!!c.epi,sents,dir:c.dir,expDir,art:c.art,dirPic:!!(c.art&&expDir&&c.art===want(expDir)),needEpi})};
  const fork=f=>has?BAL.endc.fork[f]:'?';
  /* 176 grand endings */
  for(const b in GE_CAT)GE_CAT[b].e.forEach((e,i)=>{const ti=e[6];const exit=(BAL.ge.exitSum||[]).includes(e[5])||(BAL.ge.exitFork||[]).includes(e[3]);
   run('grand',`${b}_${i+1}${exit?' exit':' stay'}`,()=>{S.ge={b,st:['o','o','o','o'],res:{ok:1,i,sh:'t',ti,life:1}};
    if(exit){kitEndNext('grand');if(typeof lpvGe==='function')lpvGe(e,null);over(`Đại kết cục · ${ti}`,'x',`Đại kết cục: ${ti}`,true)}else die('Bệnh nặng')},exit?fork(e[3]):'tu',true)});
  /* every rare ending */
  const R=RARE97.defs;for(const a in R){const d=R[a];if(!/^[a-z]/.test(a)||!d.tag)continue;
   run('rare',`${a}${d.exit?' exit':' stay'}`,()=>{S.r97=[{a,tag:d.tag,ti:d.ti,t:S.turn}];if(d.exit){kitEndNext('rare');over(d.exit[2],'x',d.exit[4],true)}else die('Bệnh nặng')},d.exit?(has?endRareDir(a):'?'):'tu',true)}
  /* alive closures */
  for(const [h,t,f,al] of CLOS)run('closure',h,()=>over(h,t,f,al),has?endDirOf(h,t,f,al):'?',true);
  /* plain deaths */
  for(const [h,t,f] of DEATHS)run('death',f,()=>h==='Hồng nhan bạc mệnh'?die(f):over(h,t,f),'tu',false);
  return out},{CLOS,DEATHS});
 const fams=['grand','rare','closure','death'];const T={};for(const f of fams)T[f]={n:0,t2:0,epi:0,s34:0,pic:0,miss:[]};
 for(const r of res){const t=T[r.fam];t.n++;const t2=r.plates>=2,ep=!r.needEpi||r.epi,s34=!r.needEpi||(r.sents>=3&&r.sents<=5),pic=r.dirPic;
  if(t2)t.t2++;if(ep)t.epi++;if(s34)t.s34++;if(pic)t.pic++;if(!(t2&&ep&&pic)||r.e)t.miss.push(`${r.id}${r.e?' ERR '+r.e:''} [plates ${r.plates}, epi ${r.epi}, dir ${r.dir}/${r.expDir}, art ${String(r.art).replace(/.*\//,'')}]`)}
 const dist={};for(const r of res){if(r.fam==='death')continue;const k=`${r.fam}:${r.dir||'-'}`;dist[k]=(dist[k]||0)+1}
 console.log(`URL ${URL}`);console.log('| family | endings | 2 titles | epilogue | 3–4 sentences | direction picture |');console.log('|---|---|---|---|---|---|');
 for(const f of fams){const t=T[f];console.log(`| ${f} | ${t.n} | ${t.t2} | ${t.epi}${f==='death'?' (not needed)':''} | ${t.s34} | ${t.pic} |`)}
 console.log('directions:',JSON.stringify(dist));
 let bad=0;for(const f of fams)for(const m of T[f].miss.slice(0,12)){bad++;console.log('MISS',f,m)}
 for(const f of fams)bad+=Math.max(0,T[f].miss.length-12);
 console.log('page errors:',errs.length,errs.slice(0,3).join(' | '));
 console.log(bad||errs.length?`N22 ENDCARD SCAN FAIL · ${bad} misses`:'N22 ENDCARD SCAN PASS');await b.close();process.exit(bad||errs.length?1:0)})();
