/* D-PLAY-B B28 (one-off data pass, kept for the record): a tú nữ before her entry edict names herself «thần nữ» in every Điện tuyển answer
   (SELX_TESTS options; VANPHONG 2.2 row «Tú nữ»): «Thần thiếp» (to Hoàng thượng / Hoàng hậu / any) and «Con» (to Thái hậu) → «Thần nữ».
   «con» that is not her self-word (làm con, con ong, con côn trùng) is untouched. usage: node dev/test/d-play-b/selx-self-fix.js [--write] */
const fs=require('fs'),path=require('path');const F=path.join(__dirname,'../../build/jselxd.js');const src=fs.readFileSync(F,'utf8');
const re=/const SELX_TESTS=(\[[\s\S]*?\]);(?=\s*(\n|const|$))/;const m=src.match(re);const T=JSON.parse(m[1]);let n=0;const out=[];
const cap=s=>s.replace(/(^|[.!?…]\s+|«)(thần nữ)/g,(x,a,b)=>a+'Thần nữ');
for(const t of T)for(const o of t.options){const a=o.text;let b=a.replace(/Thần thiếp/g,'Thần nữ').replace(/thần thiếp/g,'thần nữ');
 if(t.asker==='T'){b=b.replace(/chúng con/g,'thần nữ').replace(/(^|[^\p{L}])([Cc])on(?![\p{L}])/gu,(x,p,c)=>p+(c==='C'?'Thần nữ':'thần nữ'));b=cap(b)}
 if(b!==a){n++;out.push([t.id,t.asker,a,b]);o.text=b}}
const left=[];for(const t of T)for(const o of t.options)if(/thần thiếp/i.test(o.text)||(t.asker==='T'&&/(^|[^\p{L}])[Cc]on(?![\p{L}])/u.test(o.text)))left.push(t.id+' '+o.text);
console.log(JSON.stringify({changed:n,left},null,0));if(process.argv.includes('--show'))out.forEach(r=>console.log(r.join(' | ')));
if(process.argv.includes('--write'))fs.writeFileSync(F,src.replace(re,'const SELX_TESTS='+JSON.stringify(T)+';'));
