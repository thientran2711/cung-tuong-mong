/* short-names-family-scan.js — law 11 family: a short name for a «Nhờ/Xin/Cầu/Mời/Sai + person + act» line must keep WHO is asked (starts with an ask verb or names the person) — 0 subject flips. usage: node dev/test/short-names-family-scan.js [--list]; exit 1 while flips > 0 */
const fs=require('fs'),path=require('path');
const D=path.join(__dirname,'..','build','sn');const V=/^(Nhờ|Xin|Cầu xin|Cầu|Mời|Sai)\s+/;
const NOUNS=['hoàng thượng','vua','hoàng hậu','thái hậu','thái y','tổng quản','ngự sử','lão','cha','phụ thân','huynh','ma ma','nhà ngoại','người nhà','nhà','cung nữ','thái giám','giám','tỳ nữ','tì','nhũ mẫu','tổ mẫu','lễ bộ','hộ bộ','binh bộ','đại lý','đô hộ','bạc đồ','ngài','bà','cô mẫu','lương y','đại nho','tân đế','sứ đoàn','sứ','đồng liêu','bạn cũ','quản gia','nội vụ','khâm thiên','học sĩ','hàn lâm','thị giảng','mẹ','phó tướng','lái buôn','trạm dịch','sĩ lâm','bề trên','ông','tố nga','thứ sử','tự khanh','thái bộc','thủy sư','tam ty','kính sự','thân tín','nhũ','quan','chánh sứ','hộ','tiểu','thầy','nàng','hắn','họ','em','con'];
const PERSON_LEAD=/^(?:cho\s+|để\s+|một\s+)?(hoàng thượng|hoàng hậu|thái hậu|thái y|tổng quản|ngự sử|lão|cha|phụ thân|huynh|ma ma|nhà ngoại|người|cung nữ|thái giám|tỳ nữ|nhũ mẫu|tổ mẫu|lễ bộ|hộ bộ|binh bộ|đại lý|đô hộ|bạc đồ|ngài|bà|cô mẫu|lương y|đại nho|tân đế|sứ đoàn|đồng liêu|tự khanh|thứ sử|đại sứ|thái bộc|nội vụ|khâm thiên|học sĩ|hàn lâm|thị giảng|các mẹ|phó tướng|lái buôn|trạm dịch|sĩ lâm|quản gia|bề trên|tố nga|triều đình|thái y viện|nham lão|sứ quán|họ|hắn|em|nàng|ông|một ngự sử|chánh sứ|\{|\$\{)/i;
const ASK=/^(nhờ|xin|cầu|mời|sai|thỉnh)\s/i;
const out=[];let tot=0;
for(const f of fs.readdirSync(D)){const m=/SNADD\((\{[\s\S]*\})\)\s*;?\s*$/.exec(fs.readFileSync(path.join(D,f),'utf8'));const o=JSON.parse(m[1]);
 for(const k in o){const mm=V.exec(k);if(!mm)continue;const rest=k.slice(mm[0].length);if(!PERSON_LEAD.test(rest))continue;tot++;const n=o[k];
  if(ASK.test(n))continue;const rl=rest.toLowerCase().split(/\s+/).slice(0,5).join(' ');const nl=n.toLowerCase();
  const share=NOUNS.some(x=>rl.includes(x)&&nl.includes(x)&&!['nàng','hắn','họ','em','con','nhà','hộ'].includes(x));
  if(!share)out.push([f,k,n])}}
console.log('person-led lines',tot,'· subject-flip (name has no ask verb and no named person)',out.length);
if(process.argv.includes('--list'))for(const r of out)console.log(r.join('\t'));
process.exit(out.length?1:0);
