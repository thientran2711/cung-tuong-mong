/* K-HINT-CUT census (MAIN 219 01/12 06:25Z; laws 3 / 11; OD 29/11 ~19:48Z exact amounts): the kit hint row (jk2b kitHint) names EVERY real piece
   of each kind — no «2 per kind» cut, no «lv 0 = first failure only» cut. Whole group: every door kind × every person × every place (DOOR.T, PEND.door)
   + every PEND card that builds with no params + every option kitHint is asked about during that walk; each at Tâm cơ levels 0 / 1 / 2.
   A real piece = an item of the option's own model (kitOptModel) that kitHint keeps (not «tốn:», a sign, a phrase): a gain (Được / kèm gain), a loss
   (nhưng …), a failure (hỏng thì …; a deadly one at lv 0 reads «mất mạng»), a gain the failure still brings (hỏng thì vẫn …, rolled only).
   HIDDEN = such a piece whose words (at that level) are not in the hint. PASS = 0 hidden. LIVE 0a9925ca must FAIL.
   The Tâm cơ gate on WHO / names (kitHintWho at lv 2 only) is checked unchanged: at lv 0 / 1 no live person's name may enter a piece through kitHintWho.
   BOOT (job 5, B-KIT-PK): lib/boot-life.js bootLife — the life exists before the walk (bare start() raced Luân hồi: LIVE e3831aa9 read 27 options); a boot with no world FAILS.
   usage: node dev/test/kit-hint-all.js [http url of the BUILT root index.html] [WxH]     KMUT=cut → kitHintCut back to 2 → must FAIL · KMUT=bare → the old bare start() boot → must FAIL */
const {chromium}=require('./lib/dlgs-off').pw('off');const {bootLife}=require('./lib/boot-life');let bootBad=0;const worlds=[];const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const FLOOR=50;const URL=process.argv[2]||'http://127.0.0.1:8765/index.html';const [W,H]=(process.argv[3]||'755x1000').split('x').map(Number);const KCUT=process.env.KMUT==="cut";
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:W,height:H}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded'});for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
 const BOOT=async()=>{
  if(process.env.KMUT==="bare"){await p.evaluate(()=>{window.__bot=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;start();quiet=false});const ok=await p.evaluate(()=>typeof S==="object"&&!!S);if(!ok){console.log("BOOT FAIL: S undefined (bare start, KMUT=bare)");bootBad++}return}/* KMUT=bare: the old bare start() → must FAIL */
  const B=await bootLife(p);if(!B||!B.ok){console.log(`BOOT FAIL: ${B&&B.why}`);bootBad++;return}worlds.push(B);/* job 5: a census on no world is a FAIL, never a silent 27 */
  for(let k=0;k<12;k++){const n=await p.evaluate(()=>{const M=document.getElementById('modal');if(M.hidden||!Q.length)return 0;const B=[...M.querySelectorAll('button')].filter(b=>/Nhận thân phận|Vào cung ngay|Tiếp|Đóng|Thôi|Được/.test(b.textContent));if(B[0]){B[0].click();return 1}return 2});if(!n)break;await sleep(700)}
  if(KCUT)await p.evaluate(()=>{kitHintCut=()=>2});};
 const tot={opts:0,rows:0,pieces:0,hidden:0,who:0};const ex=[];
 for(let life=0;life<3;life++){await BOOT();
  const R=await p.evaluate(()=>{const seen=new Set(),O=[];const add=(src,o,m)=>{if(!o||typeof o!=="object"||seen.has(o))return;seen.add(o);O.push([src,o,m||null])};
   const k0=kitHint;kitHint=function(o,m,lv){try{add("call",o,m)}catch(e){}return k0.apply(this,arguments)};
   const scan=(src,d)=>{if(d&&Array.isArray(d.o))d.o.forEach(o=>add(src,o,null))};
   try{Q.length=0;document.getElementById('modal').hidden=true}catch(e){}
   let PL=[];try{PL=(places()||[]).map(x=>x.k)}catch(e){}
   for(const pl of ["home"].concat(PL)){try{goTo(pl);render()}catch(e){continue}const P=(typeof curPeople==="function"&&curPeople())||[];
    for(let i=0;i<P.length;i++)for(const r of (DOOR.T||[])){let d=null;try{d=PEND.door({i,k:r.k})}catch(e){}scan(`door ${r.k} @${pl}`,d)}}
   try{goTo("home");render()}catch(e){}
   for(const k of Object.keys(PEND)){if(k==="door")continue;let d=null;try{d=PEND[k]({})}catch(e){}scan(`PEND.${k}`,d)}
   kitHint=k0;
   const uniq=a=>[...new Set(a.filter(Boolean))];let names=[];try{names=(liveRivals(true)||[]).concat(S.men||[],S.staff||[]).map(v=>v&&v.name).filter(n=>n&&n.length>3)}catch(e){}
   const out={opts:0,rows:0,pieces:0,hidden:0,who:0,ex:[]};
   for(const [src,o,m] of O){let M;try{if(o.hint)continue;M=kitOptModel(o)}catch(e){continue}if(!M||!M.items||!M.items.length)continue;out.opts++;
    for(const lv of [0,1,2]){let h="";try{h=String(kitHint(o,m,lv).hint||"")}catch(e){continue}if(!h)continue;out.rows++;
     const want=[];let deadF=false;const od=M.odds||"";
     for(const it of M.items){if(it.l==="tốn")continue;let sg,ph;try{sg=kitHintSign(it.p,it.l);if(!sg)continue;ph=kitHintPhrase(it.p,sg,lv===2?kitHintWho(it.p,m):"",lv,it.l)}catch(e){continue}if(!ph)continue;const w=ph[lv];if(!w)continue;
      const isFail=it.l==="hỏng";
      if(it.l==="kèm"){want.push(w);continue}
      if(isFail&&!od){if(sg<0)want.push(w);continue}
      if(isFail){if(sg<0||M.pre){if(lv===0&&KIT_DEADLY.test(it.p)&&!KIT_RUNNER_DIE.test(it.p)&&!(typeof KIT_HINT_ROAD!=="undefined"&&KIT_HINT_ROAD.test(it.p))&&!kitHintNamed(it.p)){deadF=true;continue}want.push(w)}else if(KIT_FAIL_GAIN.test(it.p)||/\+\s?\d|\s\+{1,3}$/.test(it.p))want.push(w);continue}
      if(sg>0||!od||M.pre)want.push(w)}
     const W2=uniq(want);if(deadF)W2.push("mất mạng");out.pieces+=W2.length;
     const miss=W2.filter(w=>!h.includes(w));out.hidden+=miss.length;if(miss.length&&out.ex.length<40)out.ex.push(`HIDDEN lv${lv} ${src} | ${String(o.n||"").replace(/<[^>]*>/g,"").slice(0,40)} | missing ${miss.length}/${W2.length}: ${miss.join(" / ").slice(0,140)} | hint: ${h.slice(0,160)}`);
     if(lv<2){for(const n of names)if(h.includes(n)&&!String(o.x||o.j67||"").includes(n)&&!String(o.n||"").includes(n)){out.who++;if(out.ex.length<40)out.ex.push(`WHO lv${lv} ${src} | ${n} | ${h.slice(0,120)}`)}}}}
   return out});
  for(const k of ["opts","rows","pieces","hidden","who"])tot[k]+=R[k];ex.push(...R.ex);if(tot.opts>FLOOR)break}/* job 5: a thin world (≤ FLOOR options) draws the next life instead of stopping at the first one */
 for(const e of ex.slice(0,40))console.log(e);
 console.log(`CENSUS ${W}x${H}: options ${tot.opts} · hint rows ${tot.rows} (lv 0/1/2) · real pieces ${tot.pieces} · HIDDEN ${tot.hidden} · name leaks below lv 2 ${tot.who} · page errors ${errs.length}`);
 console.log(`WORLDS ${worlds.map(w=>`rank ${w.rank} · places ${w.places} · people ${w.people}`).join(" | ")||"none"} · boot failures ${bootBad}`);const ok=tot.opts>FLOOR&&tot.hidden===0&&tot.who===0&&!bootBad;console.log(ok?"ALL PASS":"FAIL");await b.close();process.exit(ok?0:1)})();
