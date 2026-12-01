/* kit-know-who (K-KNOW-WHO, FOREMAN E2 KIT REQUEST 01/12 04:12Z from RV-E2-36; law 3 + 7 + 11): a row piece where a THIRD person LEARNS something
   («kẻ ác biết ngươi có thai» on «Báo tin có thai», «có người dò ra nguồn quà», «họ biết việc ngươi làm») moves no stat. The kit hint (jk2b kitHintPhrase)
   only took a knowing VERB at the start of the piece (KK78), so «… biết ngươi có thai» fell to the no-number stat labels and the face read «Có thai −».
   Family = every row piece (thành / được / mất / kèm / hỏng / bại) in dev/build/j*.js with «<subject> biết|hay tin|dò ra|đoán ra|nhận ra|tìm ra …», no digit,
   + the real «Báo tin có thai» rows (pregAnnRoad, act and event form) through kitHint at hint levels 0–2. BAD = such a piece shown as a stat mark (… + / … −).
   Kept as marks (not this family): attitudes («biết ơn / sợ / điều / phận / lỗi»), a labelled piece («…: thiện cảm»), a piece with a + / − of its own.
   usage: node dev/test/kit-know-who.js [root]    MUTATE=1 = the LIVE KK78 regex (start-only) → must FAIL. */
const {chromium}=require('./lib/dlgs-off').pw('off');const fs=require('fs'),path=require('path');
const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'../..'));const {serve,BASE}=require('./coop-serve.js');
const WHO=/\S\s(biết|hay tin|dò ra|đoán ra|nhận ra|tìm ra)\s(?!ơn|sợ|điều|phận|lỗi)/i,LEAD=/^(rõ|biết|thấy|hiểu|dò ra|đoán ra|nhận ra|tìm ra)\s/i;
const P=new Set(),PK=new Set();/* PK: the pieces written on a Kèm / Mất line (a risk) */for(const f of fs.readdirSync(path.join(ROOT,'dev/build')).filter(f=>/^j.*\.js$/.test(f))){const s=fs.readFileSync(path.join(ROOT,'dev/build',f),'utf8');
 for(const m of s.matchAll(/(?:thành|được|mất|kèm|hỏng|bại):\s*([^`"'<>]{3,240})/g))for(const piece of m[1].split(/\s·\s|,\s|;\s/)){const t=piece.replace(/\$\{[^}]*\}?/g,'').replace(/^(thành|được|mất|kèm|hỏng|bại):\s*/,'').replace(/[:\s]+$/,'').replace(/\s+/g,' ').trim();
  if(t&&WHO.test(t)&&!LEAD.test(t)&&!/\d/.test(t)&&!/[:+−]/.test(t)){P.add(t);if(/^(mất|kèm)/.test(m[0])&&!/^(ngươi|ta|bổn cung|nàng ta)\s/i.test(t))PK.add(t)}}}
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1180,height:820}});await serve(ctx,ROOT);const p=await ctx.newPage();
 await p.goto(BASE,{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>typeof kitHintPhrase==='function'&&typeof kitHint==='function'&&typeof pregAnnRoad==='function',null,{timeout:180000});
 await p.waitForTimeout(2500);await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;start();Q.length=0;document.getElementById('modal').hidden=true});
 if(process.env.MUTATE)await p.evaluate(()=>{window.KIT_HINT_KNOW=/^(rõ|biết|thấy|hiểu|dò ra|đoán ra|nhận ra|tìm ra)\s|hay chưa|hay không/i;window.KIT_HINT_WHO=/^\b$/});
 const mk=x=>x&&/[+−]\s*$/.test(String(x).trim());
 const R=await p.evaluate(L=>L.map(t=>({t,out:[0,1,2].map(lv=>{try{const r=kitHintPhrase(t,1,"",lv);return r?r[lv]:null}catch(e){return 'ERR '+e}})})),[...P]);
 /* the real rows: «Báo tin có thai» (act «kèm:» and event «mất:» form) through the face hint */
 const real=await p.evaluate(()=>[true,false].map(act=>{const r=pregAnnRoad(act);return {x:r.x,h:[0,1,2].map(l=>{try{return kitHint({n:"Báo tin có thai",x:r.x},null,l).hint}catch(e){return 'ERR '+e}})}}));
 /* the ACT CARD rows (j63 kaRows through optLine, B-RV-7 REVIEW 12 ticket): a Kèm piece where a third person learns never sits in the green Thành / Được row */
 const cardR=await p.evaluate(L=>{const rows=o=>{const d=document.createElement('div');d.innerHTML=optLine(o);const g=[...d.querySelectorAll('.kr-thanh,.kr-duoc')].map(r=>r.textContent).join(' | '),k=[...d.querySelectorAll('.kr-kem,.kr-mat,.kr-bai')].map(r=>r.textContent).join(' | ');return {g,k}};
  const out=L.map(t=>{const o={n:'thử',c:{},o:100,w:{sung:2},x:'kèm: '+t};const r=rows(o);return {t,g:r.g,k:r.k,bad:r.g.includes(t)||!r.k.includes(t)}});
  const a=pregAnnRoad(1);const r=rows({n:'Báo tin có thai',c:{},o:100,fix:1,w:a.fx,x:a.x});const key='kẻ ác biết ngươi có thai';out.push({t:'«Báo tin có thai» act card',g:r.g,k:r.k,bad:r.g.includes(key)||!r.k.includes(key)});return out},[...PK]);
 let bad=0;const rows=R.map(r=>{const B=r.out.some(mk);if(B)bad++;return `| ${r.t.slice(0,60)} | ${String(r.out[1]).slice(0,50)} | ${B?'BAD (stat mark)':'ok (own words)'} |`});
 const rb=real.filter(r=>r.h.some(h=>/Có thai\s*[+−]/.test(String(h))));bad+=rb.length;
 console.log('| piece (a third person learns) | hint lv1 | verdict |\n|---|---|---|\n'+rows.join('\n'));
 console.log('\nreal «Báo tin có thai» rows:');for(const r of real)console.log(' ',r.x.slice(0,90),'\n    →',r.h.map(h=>String(h).slice(0,120)).join(' ‖ '));
 bad+=cardR.filter(r=>r.bad).length;console.log('\nact card rows (Kèm piece where a third person learns):');for(const r of cardR)console.log(`  ${r.bad?'BAD':'ok '} ${r.t.slice(0,50)} → Thành «${r.g.slice(0,70)}» · Kèm/Mất «${r.k.slice(0,70)}»`);
 console.log(`\n${P.size} third-person knowing pieces, ${R.filter(r=>r.out.some(mk)).length} read as a stat; «Báo tin có thai» rows with «Có thai ±»: ${rb.length}; act cards with the piece in Thành: ${cardR.filter(r=>r.bad).length} of ${cardR.length}`);
 await b.close();console.log(bad?`FAIL ${bad}`:'KIT-KNOW-WHO PASS');process.exit(bad?1:0)})();
