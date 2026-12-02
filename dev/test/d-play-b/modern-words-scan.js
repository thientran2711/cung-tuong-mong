/* D-PLAY-B law 11 scan (B30 «cô giáo» on the end card): MODERN words in player text (VANPHONG: cổ trang; «Không bao giờ dùng: bạn, tôi, em, anh, chị…»
   + modern trades / things). Static: every string literal of dev/build/j*.js (comments stripped, ids skipped) that holds a Vietnamese letter.
   usage: node dev/test/d-play-b/modern-words-scan.js [buildDir] [--list]  → JSON {hits:n,…}; exit 1 when a hit is not in KNOWN (frozen, may only shrink) */
const fs=require('fs'),path=require('path');const B=path.resolve(process.argv[2]&&!process.argv[2].startsWith('--')?process.argv[2]:path.join(__dirname,'../../build'));
const W=['cô giáo','thầy giáo','giáo viên','sinh viên','bác sĩ','y tá','công ty','nhân viên','giám đốc','cảnh sát','xe máy','ô tô','bố mẹ','ba mẹ','tivi','đồng hồ đeo','khách sạn','nhà hàng(?! xóm)','siêu thị','bạn trai','bạn gái','người yêu cũ'];
/* not listed on purpose: lớp học / trường học (a village class, kept by the drama writers), «học sinh» (Quốc tử giám students: Tang-era term), «điện thoại / máy tính» in the
   Sổ mây device rows and kit sample pages (out-of-world UI) */
const RX=new RegExp('(?<![\\p{L}])('+W.join('|')+')(?![\\p{L}])','iu');
const VN=/[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/i;
const strip=s=>s.replace(/\/\*[\s\S]*?\*\//g,' ').replace(/(^|[^:\\"'`])\/\/[^\n]*/g,'$1');
const hits=[];for(const f of fs.readdirSync(B).filter(f=>/^j.*\.js$/.test(f)).sort()){const s=strip(fs.readFileSync(path.join(B,f),'utf8'));
 const re=/"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`|«([^»\n]*)»/g;let m;while((m=re.exec(s))){const t=m[1]||m[2]||m[3]||m[4]||'';if(!VN.test(t)||/^(drama|documented|K|D|E|H|S|T):/.test(t))continue;/* src notes of the data (not shown) */const k=RX.exec(t);if(k)hits.push({f,w:k[1].toLowerCase(),t:t.slice(Math.max(0,k.index-50),k.index+60)})}}
const KNOWN=[];const bad=hits.filter(h=>!KNOWN.some(k=>h.f===k.f&&h.t.includes(k.t)));
console.log(JSON.stringify({hits:hits.length,bad:bad.length,byWord:hits.reduce((o,h)=>(o[h.w]=(o[h.w]||0)+1,o),{})}));if(process.argv.includes('--list'))hits.forEach(h=>console.log(h.f,'|',h.w,'|',h.t));
process.exit(bad.length?1:0);
