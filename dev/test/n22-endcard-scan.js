/* n22-endcard-scan (N22 unit (1) A, review/e2-n22-endcard; law 11 whole family): EVERY ending reachable in the catalogue → its life end card (j32 over()) gets
   2 titles (kit plates in «Danh hiệu») + an epilogue («Về sau» time-skip, or «Hậu thế» when she died after a grand / rare ending) + the picture of its DIRECTION (BAL.endc.dir).
   Families: 176 grand endings (GE_CAT: an ending that closes the life → its own exit; a stay ending → the life later ends by death) · every rare ending (j97 R97L: 47 road + bd_/pt_ + «_11» = 103; nc_vuong exit) ·
   every alive closure head (over() callers) · plain deaths (titles + tu picture; no epilogue needed).
   usage: node dev/test/n22-endcard-scan.js [url] [--md]   (url default dev/index.html; run it on the live build for the BEFORE column). Exit 1 on any miss (after build). */
const path=require('path');const {chromium}=require('playwright');
const A=process.argv.slice(2).filter(x=>!x.startsWith('--'));const URL=A[0]||'file://'+path.resolve(__dirname,'../index.html');
/* rv67 #4 (law 11): the closure list is BUILT FROM THE CODE — every literal head of over() / kcEndDo() / kc2End() in dev/build/*.js, kcMarry's h="…", kcEnd's table
   (jkc KCRARE + «tu»), every SUCC_END head (j99succ, read in the page) — and each one runs through its REAL caller (kcEndDo / kc2End / kcEnd / succEnd) with the
   home road's S.kc set (inPal 0) for home heads. EXPECT = the direction each head must show (the spec); a code head missing from EXPECT = MISS. */
const fs=require('fs');const BD=path.resolve(__dirname,'../build');
function callArgs(src,i){let dep=0,q=null,cur='',out=[];for(let j=i;j<src.length;j++){const c=src[j];
 if(q){cur+=c;if(c==='\\'){cur+=src[++j];continue}if(q==='`'&&c==='$'&&src[j+1]==='{'){let d=0;for(;j<src.length;j++){const cc=src[j+1];cur+=cc;if(cc==='{')d++;if(cc==='}'){d--;if(d===0){j++;break}}}continue}if(c===q)q=null;continue}
 if(c==='"'||c==="'"||c==='`'){q=c;cur+=c;continue}if('([{'.includes(c)){dep++;cur+=c;continue}
 if(')]}'.includes(c)){if(dep===0){out.push(cur.trim());return out}dep--;cur+=c;continue}if(c===','&&dep===0){out.push(cur.trim());cur='';continue}cur+=c}return out}
const CODE=[];/* {src, fn, h, fate, alive} */
for(const f of fs.readdirSync(BD).filter(x=>/^j.*\.js$/.test(x))){const s=fs.readFileSync(path.join(BD,f),'utf8');const re=/(?<![\w.])(over|kcEndDo|kc2End)\(/g;let m;
 while((m=re.exec(s))){const a=callArgs(s,m.index+m[0].length);if(!a.length||!/^["\w]/.test(a[0])||/^(h|e\.h|d\.exit)\b/.test(a[0]))continue;
  const hs=[...a[0].matchAll(/"([^"]+)"/g)].map(x=>x[1]);const f2=a[2]||'';const fl=/^"([^"]*)"$/.exec(f2)||/^`([^`]*)`$/.exec(f2);/* a template fate: ${…} → «X» (j42 «Xuất cung thành thân với ${b.name}») */
  for(const h of hs)CODE.push({src:f,fn:m[1],h,fate:fl?fl[1].replace(/\$\{[^}]*\}/g,'X'):h,alive:a[3]==='true'?true:a[3]==='false'?false:undefined})}
 if(f==='jkc.js'){const km=s.slice(s.indexOf('function kcMarry('),s.indexOf('function kcElopeLive'));for(const x of km.matchAll(/h="([^"]+)"/g))CODE.push({src:f,fn:'kcMarry',h:x[1],fate:x[1]});
  const ke=s.slice(s.indexOf('function kcEnd(id)'),s.indexOf('function kcEndDo('));for(const x of ke.matchAll(/(\w+):\["([^"]+)",/g))CODE.push({src:f,fn:'kcEnd',id:x[1],h:x[2]})}}
const EXPECT={/* palace closures */"Xuất gia":"roi","Lãnh cung":"tu","Được Vương gia che chở":"theo","Thái phi":"giu","Hoàng thái hậu":"quyen","Mẫu hậu Hoàng thái hậu":"quyen",
 "Ma ma":"giu","Xuất cung":"roi","Xuất giá":"theo","Bị đuổi khỏi cung":"tu","Được ban hôn":"theo","Vào vương phủ":"theo","Thành thân":"theo","Cao chạy xa bay":"theo",
 "Trốn khỏi cung":"roi","Cải trang theo quân":"roi","Tân đế đăng cơ":"quyen","Dâng biểu xuất gia":"roi","Xuất cung về quê":"roi","Phế làm thứ dân":"tu","Một đời an nhiên":"giu","Ban hoa":"roi",
 /* j99succ (13) */"Thái hậu bị giam lỏng":"tu","Thái hoàng thái hậu":"quyen","Nhiếp chính Thái hậu":"quyen","Thái hậu chấp chính":"quyen","Bị ép trả rèm":"tu","Nhị thánh lâm triều":"quyen",
 "Nữ đế":"quyen","Nữ đế thoái vị":"giu","Nữ đế bị phế":"tu","Thiên cổ nhất đế":"quyen","Mưu nghịch bất thành":"tu",
 /* home road (jkc / jkc2) */"Bỏ trốn":"tu"/* the drowning: a death */,"Nữ phu tử":"giu","Làm thiếp nhà phú hộ":"theo","Làm người ở nhà lý trưởng":"giu","Công chúa ở lại cố quốc":"giu","Ở lại quê nhà":"giu",
 "Chính thất hầu phủ":"theo","Gả xa":"theo","Làm thiếp nhà quyền quý":"theo","Vợ quan thanh liêm":"theo","Bỏ trốn cùng người thương":"theo","Vợ Trạng nguyên":"theo","Vương phi":"theo",
 "Nữ tướng Nhạn Môn":"roi","Hòa thân thay công chúa":"theo","Nữ thương Giang Nam":"quyen",
 /* deaths named by a closure head */"Hồng nhan bạc mệnh":"tu","Tư thông bị phát giác":"tu","Ban chết":"tu",
 /* E2-N22-CLOSURES (merge-time) */"Một đời nơi lãnh cung":"giu","Xin dời ra biệt cung":"giu"};
/* heads no literal caller passes today (other seats / dynamic callers) — kept as spec rows */
const SPEC=[['Tuổi xuân tàn trong lãnh cung','Tuổi xuân qua đi trong lãnh cung',true,'tu'],['Thái phi theo con ra phủ','Thái phi theo con ra phủ',true,'roi'],
 ['Cùng người du ngoạn thiên hạ','Theo Hoàng thượng du ngoạn thiên hạ',true,'ht'],
 /* E2-N22-CLOSURES unit (2) heads (review/e2-n22-closures, not on this base yet): lãnh cung for life + biệt cung at the reign change */
 ['Một đời nơi lãnh cung','Sống trọn đời nơi lãnh cung',true,'giu'],['Xin dời ra biệt cung','Dời ra biệt cung sau quốc tang',true,'giu'],['Xin dời ra biệt cung','Dưỡng thai nơi biệt cung',true,'giu'],
 /* review/e2-n22-theo-ht GE_HT (44 roads): head «Theo Hoàng thượng · <title>», fate «Cùng Thái thượng hoàng du ngoạn: <title>» */
 ['Theo Hoàng thượng · Song phi tiêu dao','Cùng Thái thượng hoàng du ngoạn: Song phi tiêu dao',true,'ht']];
const DEATHS=[['Hồng nhan bạc mệnh','bệnh nặng','Bệnh nặng'],['Hồng nhan bạc mệnh','bị đầu độc','Trúng độc'],['Ban chết','Bị ban chết.','Ban chết'],['Tư thông bị phát giác','x','Tư thông bị phát giác'],['Hồng nhan bạc mệnh','khó sinh','Khó sinh']];
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});const p=await ctx.newPage();p.setDefaultTimeout(0);
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof GE_CAT==='object',null,{timeout:0});await p.waitForTimeout(2500);
 await p.evaluate(async()=>{quiet=true;document.getElementById('title').hidden=true;const kl=document.getElementById('kload');if(kl)kl.remove();window.__nlInner=1;start();window.__nlInner=0;
  await new Promise(r=>{let n=0;const t=()=>{if((typeof S!=='undefined'&&S&&S.origin&&S.st)||++n>150)r();else setTimeout(t,100)};t()});await new Promise(r=>setTimeout(r,1500));try{kmReset()}catch(e){}Q.length=0;
  window.__base=JSON.stringify(ser())});
 const res=await p.evaluate(({CODE,EXPECT,SPEC,DEATHS})=>{const out=[];const has=typeof endDirOf==='function';
  const reset=()=>{try{deser(JSON.parse(window.__base))}catch(e){}S.dead=false;['ecEp','lvEp','endDir','kesT','fate','kend'].forEach(k=>delete S[k]);S.ge=null;S.r97=[];Q.length=0;try{KIT_END.next=''}catch(e){}};
  const card=()=>{const m=Q.find(x=>x&&x.kend);if(!m)return {ok:0};const d=document.createElement('div');d.innerHTML=m.h;
   return {ok:1,plates:d.querySelectorAll('.kend-ti .kdh').length,epi:!!d.querySelector('.kend-after'),epiTxt:(d.querySelector('.kend-after')||{}).textContent||'',art:m.art,dir:S.endDir||'',all:d.textContent}};
  const want=d=>has&&BAL.endc&&BAL.endc.dir[d]?BAL.endc.dir[d].art:null;
  const PAL=/(^|[^\p{L}])(cung|lục cung|Hoàng thượng|tường son|phi tần)([^\p{L}]|$)/u;
  const run=(fam,id,go,expDir,needEpi,o={})=>{reset();let e='';try{go()}catch(x){e=String(x).slice(0,120)}const c=card();
   const sents=(c.epiTxt.match(/[.!?…](\s|$)/g)||[]).length-1;/* minus the heading «Về sau · X.» */
   const bad=[];if(expDir==='NO-SPEC')bad.push('head not in EXPECT');
   if(!o.dead&&/Mệnh tận/.test(c.all||''))bad.push('alive card says «Mệnh tận»');if(o.dead&&!/Mệnh tận/.test(c.all||''))bad.push('death card lacks «Mệnh tận»');
   const body=String(c.epiTxt||'').replace(/^[^.]*\.\s*/,'');/* minus the heading «Về sau · X.» (jleave's Trả thẻ bài kind name «Làm vợ ngoài cung»: she did go to Điện tuyển) */
   if(o.home&&body&&PAL.test(body))bad.push('home epilogue has a palace word: '+(body.match(PAL)||[''])[0].trim());
   out.push({fam,id,e,ok:c.ok,plates:c.plates||0,epi:!!c.epi,sents,dir:c.dir,expDir:o.dead?'tu':expDir,art:c.art,dirPic:!!(c.art&&c.art===want(o.dead?'tu':expDir)),needEpi,bad,txt:c.epiTxt.slice(0,160)})};
  const fork=f=>has?BAL.endc.fork[f]:'?';
  /* 176 grand endings */
  for(const b in GE_CAT)GE_CAT[b].e.forEach((e,i)=>{const ti=e[6];const exit=(BAL.ge.exitSum||[]).includes(e[5])||(BAL.ge.exitFork||[]).includes(e[3]);
   run('grand',`${b}_${i+1}${exit?' exit':' stay'}`,()=>{S.ge={b,st:['o','o','o','o'],res:{ok:1,i,sh:'t',ti,life:1}};
    if(exit){kitEndNext('grand');if(typeof lpvGe==='function')lpvGe(e,null);over(`Đại kết cục · ${ti}`,'x',`Đại kết cục: ${ti}`,true)}else die('Bệnh nặng')},exit?fork(e[3]):'tu',true,{dead:!exit})});
  /* every rare ending */
  const R=RARE97.defs;for(const a in R){const d=R[a];if(!/^[a-z]/.test(a)||!d.tag)continue;
   run('rare',`${a}${d.exit?' exit':' stay'}`,()=>{S.r97=[{a,tag:d.tag,ti:d.ti,t:S.turn}];if(d.exit){kitEndNext('rare');over(d.exit[2],'x',d.exit[4],true)}else die('Bệnh nặng')},d.exit?(has?endRareDir(a):'?'):'tu',true,{dead:!d.exit})}
  /* closures FROM THE CODE, through their real callers (rv67 #4) */
  const kcLife=(o,two,gate)=>{S.origin=Object.assign({},ORIGINS.find(x=>x.k===o)||S.origin);S.kcPick='nha';S.kc=null;window.__bot=1;
   try{if(two)kc2Init(two);else kcInit()}catch(e){S.kc=S.kc||{kd:two||'',vil:'làng Hạ Trang',fam:[],suit:[],log:[],at:{}}}finally{delete window.__bot}
   S.kc.inPal=0;if(gate){S.kc.lv=1;S.kc.trv=1}else{S.kc.lv=0;S.kc.trv=0}Q.length=0;S.dead=false};
  const seen=new Set();
  for(const c of CODE){const key=`${c.fn}|${c.h}|${c.fate}`;if(seen.has(key))continue;seen.add(key);const exp=EXPECT[c.h]||'NO-SPEC';
   const dead=exp==='tu'&&!/Lãnh cung|giam lỏng|ép trả rèm|đuổi|thứ dân/.test(c.h);
   if(c.fn==='over'){if(c.h==='Hồng nhan bạc mệnh')continue;run('closure',`${c.h} (${c.src})`,()=>over(c.h,'x',c.fate,c.alive),exp,!dead,{dead})}
   else if(c.fn==='kc2End')run('home',`${c.h} (kc2End)`,()=>{kcLife('cnv','dan');kc2End(c.h,'x')},exp,true,{home:1});
   else if(c.fn==='kcEnd')run('home',`${c.h} (kcEnd ${c.id})`,()=>{kcLife('tt',0);kcEnd(c.id)},exp,true,{home:1});
   else{for(const gate of [0,1]){if(gate&&!(typeof LPV_KC==='object'&&LPV_KC[c.h]))continue;
     run('home',`${c.h} (${c.fn}${gate?' · Trả thẻ bài':''})`,()=>{kcLife('tt',0,gate);kcEndDo(c.h,'x',c.fate)},exp,!dead,{home:1,dead})}}}
  if(typeof SUCC_END==='object')for(const k in SUCC_END){const h=SUCC_END[k].h,exp=EXPECT[h]||'NO-SPEC',dead=/^c_(bad|fail)$/.test(k);
   run('closure',`${h} (succEnd ${k})`,()=>{S.succ={p:k[0],ch:2,y0:S.year,dm:k==='a_dm'?1:0};succEnd(k)},exp,!dead,{dead})}
  for(const [h,f,al,exp] of SPEC)run('closure',`${h} (spec)`,()=>over(h,'x',f,al),exp,true,{});
  /* rv67 #5: the rare exit branch of endDirOf is LIVE — a rare exit with a head no table knows still takes its rare direction */
  run('closure','rare exit · neutral head (tt_co)',()=>{S.r97=[{a:'tt_co',tag:'x',ti:'y',t:S.turn}];kitEndNext('rare');over('Kết thử','x','Kết thử',true)},has&&BAL.endc.rare?BAL.endc.rare.tt_co:'quyen',true,{});
  /* plain deaths */
  for(const [h,t,f] of DEATHS)run('death',f,()=>h==='Hồng nhan bạc mệnh'?die(f):over(h,t,f),'tu',false,{dead:true});
  return out},{CODE,EXPECT,SPEC,DEATHS});
 const fams=['grand','rare','closure','home','death'];const T={};for(const f of fams)T[f]={n:0,t2:0,epi:0,s34:0,pic:0,miss:[]};
 for(const r of res){const t=T[r.fam];t.n++;const t2=r.plates>=2,ep=!r.needEpi||r.epi,s34=!r.needEpi||(r.sents>=3&&r.sents<=5),pic=r.dirPic;
  if(t2)t.t2++;if(ep)t.epi++;if(s34)t.s34++;if(pic)t.pic++;if(!(t2&&ep&&pic)||r.e||(r.bad&&r.bad.length))t.miss.push(`${r.id}${r.e?' ERR '+r.e:''}${r.bad&&r.bad.length?' BAD '+r.bad.join('; '):''} [plates ${r.plates}, epi ${r.epi}, dir ${r.dir}/${r.expDir}, art ${String(r.art).replace(/.*\//,'')}]`)}
 const dist={};for(const r of res){if(r.fam==='death')continue;const k=`${r.fam}:${r.dir||'-'}`;dist[k]=(dist[k]||0)+1}
 console.log(`URL ${URL}`);console.log(`closure heads from the code: ${CODE.length} call sites`);console.log('| family | endings | 2 titles | epilogue | 3–4 sentences | direction picture |');console.log('|---|---|---|---|---|---|');
 for(const f of fams){const t=T[f];console.log(`| ${f} | ${t.n} | ${t.t2} | ${t.epi}${f==='death'?' (not needed)':''} | ${t.s34} | ${t.pic} |`)}
 console.log('directions:',JSON.stringify(dist));
 let bad=0;const ALL=process.argv.includes('--all');for(const f of fams)for(const m of T[f].miss.slice(0,ALL?999:12)){bad++;console.log('MISS',f,m)}
 if(!ALL)for(const f of fams)bad+=Math.max(0,T[f].miss.length-12);
 if(process.argv.includes('--rows'))for(const r of res)if(r.fam==='closure'||r.fam==='home')console.log(`ROW | ${r.fam} | ${r.id} | ${r.dir||'-'} | ${r.expDir} | ${r.bad&&r.bad.length?r.bad.join('; '):'ok'} | ${r.txt}`);
 console.log('page errors:',errs.length,errs.slice(0,3).join(' | '));
 console.log(bad||errs.length?`N22 ENDCARD SCAN FAIL · ${bad} misses`:'N22 ENDCARD SCAN PASS');await b.close();process.exit(bad||errs.length?1:0)})();
