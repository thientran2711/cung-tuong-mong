/* E2-REPEAT (play-test B59 / B61, law 2 «one button, many real results», law 6): repeats of event cards per 12 months of a robot life.
   Input: one or more evbudget-measure.js outputs made with PROBE=1 (row 2 = title, row 20 = body text, row 0 = tuần).
   A year = 36 tuần (3 tuần a month). For every life and every 36-tuần window from the life start, per card TITLE family (names / numbers
   blanked, «Yến Diệu Hoa quở mắng» → «<N> quở mắng»): n = cards shown, same = cards whose BODY is word for word one shown before in the
   window, minGap = the shortest gap in tuần between two cards of that family.
   Rows kept: titles of event cards (not the prompts of her own taps: Học …, «…: dùng vật liệu gì?», Tiền truyện, Thế cờ, «<maid> đi dò la»,
   Chuẩn bị thị tẩm, Quà mừng, Điện tuyển days, «Ra ngoài khi mặc trung y?»).
   usage: node dev/measure/repeat-table.js out1.json [out2.json …]  → markdown table + a JSON line «REPEAT_SUM {...}» */
const fs=require('fs');
const OWN=/^(Học |Khúc «|Thế cờ «|Tiền truyện|Phấn |Họa sư đang vẽ|Khoảnh khắc chân dung|Đeo «|Tuyển chọn|Nhập cung|Danh hiệu mới|Thăng bậc|Khảo hạch|Chuẩn bị thị tẩm|Quà mừng|Ngày (thứ|đầu)|Ra ngoài khi)|dùng vật liệu gì\?$| đi dò la$/;/* her own taps' prompts (the prompt of her own act is the same words by design) */
const files=process.argv.slice(2);const fam={};let lives=0,years=0;
/* family key: title with person names → <N> (words starting upper-case after the first word), digits → # */
function key(t){t=String(t||'').replace(/\d+/g,'#');/* a person's name = a run of ≥2 capitalised words → <N> */return t.replace(/(?:[A-ZÀÁẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬĐÈÉẺẼẸÊẾỀỂỄỆÌÍỈĨỊÒÓỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÙÚỦŨỤƯỨỪỬỮỰỲÝỶỸỴ][^\s«»:·,]*\s+){1,}[A-ZÀÁẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬĐÈÉẺẼẸÊẾỀỂỄỆÌÍỈĨỊÒÓỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÙÚỦŨỤƯỨỪỬỮỰỲÝỶỸỴ][^\s«»:·,]*/g,'<N>').trim()}
const norm=b=>String(b||'').replace(/\s+/g,' ').trim();
for(const f of files){const d=JSON.parse(fs.readFileSync(f,'utf8'));for(const L of d.lives||[]){if(!L.cards||!L.cards.length)continue;const span=(L.d1-L.d0)||1;if(span<30)continue;lives++;years+=span/36;
 const W={};for(const r of L.cards){const t=String(r[2]||'');if(!t||OWN.test(t))continue;const yr=Math.floor((r[0]-L.d0)/36);const k=key(t)+'§'+(L.o||'?');const b=norm(r[20]);
  const z=(W[k+'#'+yr]=W[k+'#'+yr]||{k,n:0,same:0,seen:{},last:null,gap:1e9,ex:''});z.n++;if(b&&z.seen[b]){z.same++;if(!z.ex)z.ex=b.slice(0,110)}if(b)z.seen[b]=1;if(z.last!=null)z.gap=Math.min(z.gap,r[0]-z.last);z.last=r[0]}
 for(const z of Object.values(W)){const F=(fam[z.k]=fam[z.k]||{k:z.k,win:0,n:0,same:0,maxN:0,gap:1e9,ex:''});F.win++;F.n+=z.n;F.same+=z.same;F.maxN=Math.max(F.maxN,z.n);F.gap=Math.min(F.gap,z.gap);if(!F.ex&&z.ex)F.ex=z.ex}}}
const R=Object.values(fam).filter(F=>F.maxN>=2).sort((a,b)=>b.same-a.same||b.maxN-a.maxN);
console.log(`lives ${lives} · robot years ${years.toFixed(1)}`);
console.log('| card family § life | windows | cards | word-for-word repeats | max in one year | min gap (tuần) | example repeated body |\n|---|---|---|---|---|---|---|');
for(const F of R.slice(0,+process.env.TOP||40))console.log(`| ${F.k} | ${F.win} | ${F.n} | ${F.same} | ${F.maxN} | ${F.gap>=1e9?'-':F.gap} | ${F.ex.replace(/\|/g,'/')} |`);
const tot=R.reduce((a,F)=>a+F.same,0);console.log('REPEAT_SUM '+JSON.stringify({lives,years:+years.toFixed(1),families:R.length,wordForWord:tot,perYear:+(tot/Math.max(1,years)).toFixed(1)}));
