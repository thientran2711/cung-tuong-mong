/* kit-named-rel (K-NAMED-REL-MARK, FOREMAN D relay 01/12 ~04:40Z from EV-FACE-NUM review/ev-face-num; OD L2678 «outcome rows show marks only», law 3 + 7 + 11):
   a NAMED person's thiện cảm on an outcome row printed its amount in words («Lưu Nhạn Hồi thiện cảm +bốn mươi», j7 fire) — KIT_NAMED_ST had no «thiện cảm».
   Family = every named person kind kitHintNamed knows (rival consorts, her men, her staff / servants, a rival's staff) × thiện cảm + / − (small, mid, big amount, + the j70 «Nhờ <Tần> để ý giúp» Kèm form «… thiện cảm -3 (ngươi mắc nợ ân)» and its poor form «thiện cảm 0» = dropped, RV-D-13),
   through jk2b kitHintPhrase at hint lv 0–2 + kitHintSign. BAD = a digit or the number in words on the face; no + / − mark; the sign not «her gain» for + (a rival's
   liking her is good for her too) and «her loss» for −.   usage: node dev/test/kit-named-rel.js [root]   (run on the LIVE build = the before table). */
const {chromium}=require('./lib/dlgs-off').pw('off');const path=require('path');
const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'../..'));const {serve,BASE}=require('./coop-serve.js');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1180,height:820}});await ctx.addInitScript(()=>{let s=4242;Math.random=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296}});
 await serve(ctx,ROOT);const p=await ctx.newPage();p.on('pageerror',()=>{});
 await p.goto(BASE,{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>typeof kitHintPhrase==='function'&&typeof start==='function',null,{timeout:180000});
 await p.waitForTimeout(2500);const R=await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;start();Q.length=0;document.getElementById('modal').hidden=true;
  const ppl=[];const add=(kind,x)=>{if(x&&x.name&&!ppl.some(q=>q.n===x.name))ppl.push({kind,n:x.name})};
  (rivals||[]).slice(0,2).forEach(x=>add('rival',x));(S.men||[]).slice(0,2).forEach(x=>add('man',x));(S.staff||[]).slice(0,1).forEach(x=>add('staff',x));(S.srvs||[]).slice(0,1).forEach(x=>add('servant',x));
  (rivals||[]).forEach(v=>(v.staff||[]).slice(0,1).forEach(x=>add('rival staff',x)));
  const out=[];for(const q of ppl.slice(0,8))for(const [op,a,tail] of [['+',4,''],['+',40,''],['−',15,''],['-',25,''],['-',3,' (ngươi mắc nợ ân)'],['',0,' (ngươi mắc nợ ân)']]){const ph=`${q.n} thiện cảm ${op}${a}${tail}`;
   const f=[0,1,2].map(lv=>{try{const r=kitHintPhrase(ph,1,"thành",lv);return r?r[lv]:null}catch(e){return 'ERR '+e}});const sg=kitHintSign(ph,"thành");
   const words=typeof kitNumVi==='function'?kitNumVi(String(a)):'';out.push({kind:q.kind,ph,f,sg,want:op==='+'?1:-1,words,zero:a===0})}return out});
 let bad=0;console.log('| person | phrase | face lv0 ‖ lv1 ‖ lv2 | sign | verdict |\n|---|---|---|---|---|');
 for(const r of R){const why=[];if(r.zero){/* j70 «Nhờ <Tần> để ý giúp» poor: thiện cảm 0 = no result → the piece goes (RV-D-13 «thiện cảm không») */if(r.f.some(t=>t))why.push('a 0 move shown: '+r.f.find(t=>t));if(why.length)bad++;console.log(`| ${r.kind} | ${r.ph} | ${r.f.join(' ‖ ')} | - | ${why.length?'BAD '+why[0]:'ok (dropped)'} |`);continue}for(const t of r.f){const s=String(t||'');if(/\d/.test(s))why.push('digit');if(r.words&&s.includes(r.words))why.push('number words');if(!/[+−]/.test(s))why.push('no mark')}if(r.sg!==r.want)why.push('sign '+r.sg);
  if(why.length)bad++;console.log(`| ${r.kind} | ${r.ph} | ${r.f.join(' ‖ ')} | ${r.sg} | ${why.length?'BAD '+[...new Set(why)].join(', '):'ok'} |`)}
 await b.close();console.log(`${R.length} named thiện cảm phrases`);console.log(bad?`KIT-NAMED-REL FAIL ${bad}`:`KIT-NAMED-REL PASS ${R.length}`);process.exit(bad||!R.length?1:0)})();
