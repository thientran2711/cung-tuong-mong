/* E2-ROLL-PCT (RV-E2-54 nit, law 11): the name mask «một vị <tước>» is lower case mid-sentence, also right after «(» («… máu Thử nhi (một vị Quý phi sai)»);
   capital only at a line / sentence start, including a bracket that opens the line. Checks the log path (log → k61Scrub) and the DOM path (observer → k61Node).
   usage: node dev/test/mask-paren-cap.js <root with built index.html>   exit 1 on any FAIL */
require('./lib/bigpage');const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const ROOT=process.argv[2]||path.join(__dirname,'../..');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext();
 await ctx.route('http://ts.local/**',r=>{const f=path.join(ROOT,decodeURIComponent(new URL(r.request().url()).pathname));if(!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});r.fulfill({status:200,contentType:/\.html$/.test(f)?'text/html; charset=utf-8':'application/octet-stream',body:fs.readFileSync(f)})});
 await ctx.route(/^https?:\/\/(?!ts\.local)/,r=>r.abort());const page=await ctx.newPage();const errs=[];page.on('pageerror',e=>errs.push(e.message));
 await page.goto('http://ts.local/index.html',{waitUntil:'domcontentloaded',timeout:180000});await page.waitForFunction(()=>typeof start==='function'&&typeof k61Scrub==='function',null,{timeout:180000});await page.waitForTimeout(1500);
 const R=await page.evaluate(async()=>{start();Q.length=0;const v=liveRivals(false).find(x=>{try{return !k61Named(k61Ent(K61MAP[x.name]))}catch(e){return false}})||null;if(!v)return{err:'no unknown rival'};
  const N=v.name;const C=[
   ["mid-sentence (",`Người của Lan bị bắt lúc đổi bát nghiệm máu Thử nhi (${N} sai): bát giữ nguyên.`,/\(một vị /],
   ["line-start (",`(${N} sai người đến hỏi thăm.)`,/^\(Một vị /],
   ["after sentence (",`Bát giữ nguyên. (${N} sai người đổi bát.)`,/\. \(Một vị /],
   ["line start",`${N} sai người đến hỏi thăm.`,/^Một vị /],
   ["mid-sentence",`Nghe nói ${N} sai người đến hỏi thăm.`,/nói một vị /],
   /* RV-E2-56: string path (log / dlgsVeil) with tags — a <br> or a tag after a sentence end keeps «(Một vị»; a dash mid-sentence stays lower */
   ["<br> then (",`Nàng lấy trộm thư từ của ngươi.<br>(${N} hứa trả bạc.)`,/<br>\(Một vị /,1],
   ["tag after . then (",`Bát giữ nguyên. <span class="r">(${N} sai người.)</span>`,/">\(Một vị /,1],
   ["dash (",`Thử nhi — (${N} sai) — bị bắt.`,/— \(một vị /]];
  const out=[];for(const [k,s,re,logOnly] of C){const a=k61Scrub(s,true,"",s,true);if(logOnly){out.push({k,log:a,dom:"(log path only)",ok:re.test(a)});continue}const el=document.createElement('p');el.textContent=s;document.body.appendChild(el);await new Promise(r=>setTimeout(r,60));const d=el.textContent;el.remove();
   out.push({k,log:a,dom:d,ok:re.test(a)&&re.test(d)})}return{out}});
 if(R.err){console.log('ERR',R.err);process.exit(2)}let bad=0;for(const x of R.out){if(!x.ok)bad++;console.log(x.ok?'PASS':'FAIL',x.k,'| log:',x.log,'| dom:',x.dom)}
 console.log(`mask-paren-cap: ${R.out.length-bad}/${R.out.length} pass, page errors ${errs.length}`);await b.close();process.exit(bad?1:0)})();
