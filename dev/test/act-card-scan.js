/* KK93 ACT CARD — CONSISTENCY SCAN (law 11, OWNER 29/11 ~20:37Z «Kit chung layout chung đâu»): every act-choice host of the game, does its act object carry a ROW SOURCE
   (src = the act's own card button / html, line = its raw option line, duoc/mat read from the kit core) so the ONE kit act card (kitFocus.btn → kitActCore) can show
   odds · Tốn · Được · Mất AT REST? And does the plaque CSS show the rows at rest? Static scan of dev/build at a git ref (default: the work tree).
   usage: node dev/test/act-card-scan.js [gitref]     e.g. origin/main (before) vs HEAD / work tree (after). Exit 1 when a host is MISSING.
   HTML=<index.html> adds the runtime OVERLAP column (KK93b, kit-no-overlap.js). */
const {execSync}=require('child_process');const fs=require('fs');const ref=process.argv[2]||'';
const rd=f=>ref?execSync(`git show ${ref}:dev/build/${f}`,{encoding:'utf8',maxBuffer:1<<26}):fs.readFileSync(`${__dirname}/../build/${f}`,'utf8');
/* [host, file, anchor regex of the act-object literal, what the player sees] — every kitPick / kitFocus act builder (grep kitPick.open|pickOpen|kitFocus.open|F.choices in dev/build) */
const H=[
 ['Dư đồ focus / ring — person card acts','jdf.js',/acts\.push\(\{id:"g"\+dfSig\(b\)[^]*?pic:dfPic\(n\)\}\)/,'Trò chuyện, Giao hảo, Khiêu khích …'],
 ['Dư đồ focus / ring — in-person Hậu cung acts','jdf.js',/G\.acts\.push\(\{id:"a"\+x\.k[^]*?\}\)\}/,'Dò la, Tung tin đồn, Vu oan …'],
 ['Dư đồ data → focus / ring (dfData)','jdfv.js',/function dfData\(i\)[^\n]*/,'(pass-through)'],
 ['kitFocus plaques (fillPick pass-through)','jfocus.js',/const acts=list\.map\(\(a,i\)=>\(\{[^\n]*?\}\)\)/,'(pass-through)'],
 ['Dư đồ / ring NPC-initiated answers (dfEnc F.choices)','jdfv.js',/F\.choices\(m\.opts\.map\(\(o,k\)=>\(\{[^\n]*?\}\)\),/,'answers of an encounter'],
 ['ring adapter F.choices (event / NPC answers in the ring)','jkring.js',/choices\(list,cb\)\{[^\n]*?acts:\(list\|\|\[\]\)\.map\(a=>\(\{[^\n]*?\}\)\)/,'event answers'],
 ['ring modal person-pick (event frame «Chọn»)','jkring.js',/acts:x=>\{const b=P\.list\[x\.i\]\.b;[^\n]*/,'Chọn (jkring modalRing wiring A: every #modal person picker — night whisper, Xin cho con, Thái y viện child, evpick, itarget, plantsv)'],
 ['ring Hậu cung person card groups','jkring.js',/const G=\[\.\.\.d\.querySelectorAll\("\.pcg"\)\][^\n]*/,'her card acts'],
 ['ring faction acts (Lập phe / Mời …)','jkring.js',/open\(\{people:PP,[^\n]*/,'Lập phe cùng …'],
 ['ring faction group acts (Các phe)','jkring.js',/gacts:gi=>[^\n]*/,'Hợp mưu, Gạch tên …'],
 ['kitStage dialogue answers (event / talk cards)','jkstage.js',/const acts=bs\.map\(\(b,i\)=>[^]*?\}\}\);/,'answers of a talk card'],
 ['Hậu cung ring — reach plaques away from her (HC-RING)','jhcring.js',/return \{id:mode\+":a:"\+k,[^\n]*/,'Tung tin đồn, Dò la, Tố giác … (XA / QUA live, GẦN / CUNG route)'],
 ['kitPcard place card / entry plaques','jkpcard.js',/const acts=B\.map\(\(b,i\)=>[^\n]*/,'Đi …, place acts'],
];
const SRC=/\b(src|line|duoc|mat):/;let miss=0;const rows=[];
for(const [h,f,re,see] of H){let t='';try{t=rd(f)}catch(e){rows.push([h,f,'n/a (file absent)']);continue}const m=t.match(re);if(!m){rows.push([h,f,'n/a (builder not found)']);continue}
 const ok=SRC.test(m[0]);if(!ok)miss++;rows.push([h,f,ok?'ROWS (row source passed)':'MISSING (name / Tốn only)'])}
/* the kit itself: rows at rest (jkpick CSS) and Được / Mất in the kit function (jfocus) */
let kp='',kf='';try{kp=rd('jkpick.js');kf=rd('jfocus.js')}catch(e){}
const rest=!/\.kpk \.kfoc-b\.kpk-b \.kfoc-t small\{display:none!important/.test(kp);const core=/function kitActCore\(a\)/.test(kf)&&/Được/.test((kf.match(/function subHTML[^\n]*\n[^]*?\n\}/)||[''])[0]+kf.slice(kf.indexOf('function subParts'),kf.indexOf('function subParts')+400));
if(!rest)miss++;if(!core)miss++;
rows.push(['KIT plaque CSS: rows shown at rest','jkpick.js',rest?'ROWS AT REST':'HIDDEN until lifted']);
rows.push(['KIT act card: Được / Mất from the Hành sự row core (kitActCore → kaRows)','jfocus.js',core?'YES':'NO (odds + Tốn only)']);
console.log(`ACT-CARD SCAN @ ${ref||'work tree'}`);console.log('| host | file | rows on the plaque |');console.log('|---|---|---|');for(const r of rows)console.log(`| ${r.join(' | ')} |`);
/* KK93b OVERLAP COLUMN (KIT §101.9a / §101.10a, OWNER 29/11 ~20:40Z + ~20:44Z): HTML=<index.html> node dev/test/act-card-scan.js [ref] → also runs the runtime
   no-overlap check (dev/test/kit-no-overlap.js) on Fold 755x1000 + iPad 1180x820: act cards ∩ kit panel sections = 0, the enlarged card's ONE place above the hand. */
(async()=>{console.log(miss?`MISSING ${miss}`:'ALL HOSTS CARRY THE ROWS');let ov=0;
 if(process.env.HTML){const R=await require('./kit-no-overlap').run(process.env.HTML,process.env.OUT||'');const hosts=[...new Set(R.map(r=>r.host))];
  console.log('\n| host (runtime) | Fold 755x1000 overlap | iPad 1180x820 overlap |');console.log('|---|---|---|');
  for(const h of hosts){const c=d=>{const r=R.find(x=>x.host===h&&x.dev===d);return r?(r.ok?'0 (ok)':'OVERLAP / MOVED'):'n/a'};console.log(`| ${h} | ${c('fold')} | ${c('ipad')} |`)}
  ov=R.filter(r=>!r.ok).length;console.log(ov?`OVERLAP ${ov}`:'NO OVERLAP, ONE INFO PLACE')}
 process.exit(miss||ov?1:0)})();
