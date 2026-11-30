/* sung-mark (owner 30/11 via MAIN 212; law 3 + law 4 + law 1 + law 11): every Sủng mark shows the change that REALLY lands.
   For a grid of (Sủng, rank) states it compares the raw BAL rise with what each printer shows (fmt / sgStat / sgOf NPC / sgTxt / kitParse
   hint marks) BEFORE the tap and AFTER it (the result line after apply / ap), and with what apply / ap really added.
   usage: node dev/test/sung-mark.js <index.html> [--table] → ok / FAIL lines (or a markdown table), last line PASS / FAIL n; exit 1 on FAIL */
const {chromium}=require('playwright');const path=require('path');
(async()=>{const T=process.argv.includes('--table');const b=await chromium.launch();const p=await b.newPage();await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
 const R=await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;
  for(let i=0;i<60;i++){start();if(!(typeof isSrv==='function'&&isSrv())&&S.ps)break}Q.length=0;
  const num=t=>{const m=String(t).replace(/<[^>]+>/g,"").match(/Sủng(?:\s| )*([+\-−]?\d+)/);return m?+m[1].replace("−","-"):null};
  const mk=t=>{const m=String(t).replace(/<[^>]+>/g," ").match(/Sủng\s*([+]{1,3}|[−-]{1,3})(?!\d)/);return m?m[1]:""};
  const clr=()=>{if(typeof sgLandClr==="function")sgLandClr()};
  const rows=[];const v=liveRivals(false)[0];
  for(const [sung,rank] of [[10,0],[30,0],[40,0],[60,0],[30,3],[60,3],[90,6]])for(const raw of [2,4,8,15]){
   S.rank=rank;S.sung=sung;S.spc={};clr();
   const r={sung,rank,raw,fmt:num(fmt({sung:raw})),sgStat:num(sgStat(raw)),sgTxt:num(sgTxt(`thành: Sủng +${raw}`)),mark:mk(kitParse(`thành: Sủng +${raw}`))};
   const a=S.sung;apply({sung:raw});r.landed=S.sung-a;r.after=num(sgStat(raw));S.sung=sung;S.spc={};clr();
   v.rank=rank;v.sung=sung;v.spc={};v.queen=0;r.npcSee=num(sgOf(v,raw));const c=v.sung;ap(v,{sung:raw});r.npcLanded=Math.round(v.sung-c);r.npcAfter=num(sgOf(v,raw));clr();
   rows.push(r)}
  return rows});
 let F=0;const out=[];
 if(T){out.push("| Sủng | rank | raw | landed | fmt | sgStat | sgTxt (card text) | hint mark | result after | NPC landed | NPC shown | NPC after |","|---|---|---|---|---|---|---|---|---|---|---|---|");
  for(const r of R)out.push(`| ${r.sung} | ${r.rank} | +${r.raw} | +${r.landed} | ${r.fmt} | ${r.sgStat} | ${r.sgTxt} | ${r.mark} | ${r.after} | +${r.npcLanded} | ${r.npcSee} | ${r.npcAfter} |`)}
 else for(const r of R){const ok=r.fmt===r.landed&&r.sgStat===r.landed&&r.sgTxt===r.landed&&r.after===r.landed&&r.npcSee===r.npcLanded&&r.npcAfter===r.npcLanded;
  if(!ok)F++;out.push(`${ok?"ok":"FAIL"} Sủng ${r.sung} rank ${r.rank} raw +${r.raw}: landed +${r.landed}, shown fmt ${r.fmt} / sgStat ${r.sgStat} / card ${r.sgTxt} (${r.mark}) / after ${r.after}; NPC landed +${r.npcLanded} shown ${r.npcSee} after ${r.npcAfter}`)}
 if(errs.length){F++;out.push("FAIL page errors: "+errs.join(" | "))}
 console.log(out.join("\n"));console.log(F?`FAIL ${F}`:"PASS");await b.close();process.exit(F?1:0)})();
