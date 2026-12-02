/* short-names-family-scan.js — law 11 family, STRICT rule (RV-E2-77): for every option whose full text starts Nhờ/Xin/Cầu xin/Cầu/Mời/Sai/Thỉnh the short name must keep the ASKED PERSON (or an alias: same title/name; bà/ông/y/nàng only when the full text's person is that pronoun). Exempt: Hoàng thượng/ngài/bệ hạ/vua and leads cho/được/để. «Nhờ X xin/mời/tâu Y …» must keep X (the intermediary): dropping it = FLIP.
 usage: node dev/test/short-names-family-scan.js [--list]; exit 1 while hits+flips > 0 */
const fs=require('fs'),path=require('path');
const D=path.join(__dirname,'..','build','sn');
const V=/^(Nhờ|Xin|Cầu xin|Cầu|Mời|Sai|Thỉnh)\s+/;
// person lexicon (longest first); each entry = [canonical, ...aliases that count as the same person]
const L=[['phủ lương châu','lương châu'],['thận hình ty','thận hình'],['kính sự phòng','kính sự'],['thượng cung cục','thượng cung'],['ngự thiện phòng','ngự thiện'],['ngự giá','ngự giá'],['quan trấn thủ','trấn thủ'],['đoàn hộ tống','hộ tống'],['tiên đế','tiên đế'],['đại tướng','tướng'],['bà mối','mối'],['thái y','thái y'],['thái hậu','thái hậu'],['hoàng hậu','hoàng hậu'],['thái y viện','thái y'],['thái y','thái y'],['tổng quản','tổng quản'],['ngự sử','ngự sử'],['phụ thân','cha','phụ thân'],['cha','cha','phụ thân'],['ma ma','ma ma'],['nhà ngoại','nhà ngoại'],['cung nữ','cung nữ','tì','tỳ','tỳ nữ'],['tỳ nữ','tì','tỳ','cung nữ'],['tiểu thái giám','thái giám','giám'],['thái giám','thái giám','giám'],['nhũ mẫu','nhũ mẫu'],['tổ mẫu','tổ mẫu'],['lễ bộ','lễ bộ'],['lại bộ','lại bộ'],['hộ bộ','hộ bộ'],['binh bộ','binh bộ'],['đại lý tự khanh','đại lý','tự khanh'],['đại lý','đại lý'],['đô hộ','đô hộ'],['bạc đồ','bạc đồ'],['cô mẫu','cô mẫu'],['lương y','lương y','thầy thuốc'],['đại nho','đại nho'],['tân đế','tân đế','vua'],['sứ đoàn','sứ'],['đồng liêu','đồng liêu','bạn cũ'],['thứ sử','thứ sử'],['thái bộc','thái bộc'],['nội vụ phủ','nội vụ'],['nội vụ','nội vụ'],['khâm thiên giám','khâm thiên'],['khâm thiên','khâm thiên'],['học sĩ','học sĩ'],['hàn lâm','hàn lâm'],['thị giảng','thị giảng'],['phó tướng','phó tướng'],['lái buôn','lái buôn'],['trạm dịch','trạm dịch'],['sĩ lâm','sĩ lâm'],['quản gia','quản gia'],['quản sự','quản sự'],['bề trên','bề trên'],['tố nga','tố nga'],['thầy kiện','thầy kiện'],['thầy','thầy'],['lão','lão'],['huynh','huynh'],['mẹ','mẹ'],['chánh sứ','chánh sứ','sứ'],['đại sứ','đại sứ','sứ'],['sứ quán','sứ'],['triều đình','triều đình'],['nham lão','nham lão'],['quan','quan'],['người','người'],['họ','họ'],['bà','bà'],['ông','ông'],['nàng','nàng'],['hắn','hắn'],['em','em'],['y','y']];
const EXEMPT=/^(hoàng thượng|ngài|bệ hạ|vua|ngự giá|cho|được|để)(\s|$)/i;
const PRON=['bà','ông','nàng','hắn','họ','em','y'];
const ASK2=/\s(xin|mời|tâu xin|tâu|cầu|cho hỏi|dò|thỉnh)\s/;
function lead(rest){return rest.replace(/^(một|các|vị)\s+/,'')}
function person(rest){let r=lead(rest).toLowerCase();
 // «người trong/ở X», «người X», «lão X», «thái giám X»: the asked person is the specific title X when X is a known title
 const nm=/^\p{Lu}\p{L}*\s+(ma ma|cô cô)(?=\s|$)/u.exec(lead(rest));if(nm)return {k:nm[1],al:[nm[1]]};
 const m=/^(người trong|người ở|người|lão|thái giám|quan)\s+(.+)$/.exec(r);if(m&&L.some(e=>e[0]!=='người'&&m[2].startsWith(e[0])&&e[0].length>2))r=m[2];
 const ph=/^[{$]/.test(r)?r.match(/^\$?\{[^}]*\}/):null;if(ph)return {ph:ph[0]};
 for(const e of L){const k=e[0];if(r.startsWith(k)&&(r.length===k.length||/[\s,.]/.test(r[k.length]))){return {k,al:e.slice(1).length?e.slice(1):[k]}}}
 return {k:r.split(/\s+/)[0],al:[r.split(/\s+/)[0]],unk:true}}
const out=[];let tot=0;const seen=new Set();
for(const f of fs.readdirSync(D).sort()){const m=/SNADD\((\{[\s\S]*\})\)\s*;?\s*$/.exec(fs.readFileSync(path.join(D,f),'utf8'));const o=JSON.parse(m[1]);
 for(const k in o){const mm=V.exec(k);if(!mm)continue;const rest=k.slice(mm[0].length);const n=o[k];const nl=n.toLowerCase();tot++;
  if(EXEMPT.test(rest))continue;
  const p=person(rest);let bad=false,kind='HIDE';
  if(p.ph){}// placeholder person resolved at runtime: not checkable here
  else if(p.unk&&!/^\p{Lu}/u.test(lead(rest))){}// lowercase non-title word = a self-act («Xin về thăm»), nobody named
  else{const has=al=>al.some(a=>new RegExp('(^|[^\\p{L}])'+a+'($|[^\\p{L}])','iu').test(nl));
   let ok=has(p.al);
   bad=!ok;
   // intermediary check «Nhờ X xin/mời Y»: X must stay
   if(mm[1]==='Nhờ'&&ASK2.test(' '+rest)&&bad){kind='FLIP'}}
  if(bad)out.push([f,k,n,kind])}}
const fl=out.filter(r=>r[3]==='FLIP').length;
console.log('ask-verb lines',tot,'· hide-WHO',out.length-fl,'· flips',fl);
if(process.argv.includes('--list'))for(const r of out)console.log(r.join('\t'));
process.exit(out.length?1:0);
