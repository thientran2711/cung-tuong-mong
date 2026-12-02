/* E2-REPEAT B65 past-deed gate — FIX r2 (RV-E2-61 items 1 + 2). Scan of EVERY candidate line of the random-cast dialogue families
   (ky, j68, j72, j7, j70, wc) that a word search would call «a past» (the old PAST_RE list + a wider list: ngày trước, tình xưa, tạ ơn …
   = the 78 candidates). Only the lines flagged BY HAND in jrepeat PAST_LN are real shared-past claims; every other candidate (a question,
   a promise, the speaker's own past, a third person, this very scene) must come out of dlgsMk WORD FOR WORD with no memory at all.
   Each flagged line, with a real person (a live rival):
     no memory          → its written alt line (same line count, the partner still answered) or no scene (premise) — never a lone cut;
     hostile memory only (she humiliated / vented on the speaker) → the same as no memory for kinds help / warm (a thank-you needs a good deed);
     fitting memory     → the line as written.  emp kind: S.nights 0 → gone, 1 → kept.
   Also: every flag's text guard matches its line (PASTG.miss 0); the premise events (PAST_EV) are not cast without the past; the kỳ ngộ
   card sentence of kyc-sv-016 is left out without a memory. usage: node dev/test/past-deed.js [index.html] → tables + PASS/FAIL (exit 1). */
const {chromium}=require('playwright');const path=require('path');const G=process.argv[2]||path.resolve(__dirname,'../index.html');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1180,height:820}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.route(u=>!/^file:/.test(String(u)),r=>r.abort());await p.goto('file://'+G,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof pastOk==='function'&&typeof start==='function',null,{timeout:120000});await p.waitForTimeout(800);
const R=await p.evaluate(()=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;start();Q.length=0;
 const OLD=/(hôm trước|hôm nọ|bữa trước|bữa nọ|lần trước|dạo trước|mấy (hôm|bữa|tháng|năm) trước|(tháng|năm) trước|năm ngoái|ngày ấy|hôm ấy|còn nhớ|vẫn nhớ|nhớ ơn|ghi ơn|ơn (cũ|xưa)|từng (giúp|cứu|che|đỡ|bênh|cho|tặng|mượn|hứa|bị|không bỏ|quở))/i;
 const HER=/(ngươi|\{goi\}|\{Goi\}|\{xung\}|\{Xung\}|nô tỳ|nàng)/;
 const WIDE=/(ngày trước|hồi ấy|hồi đó|lần ấy|lần đó|trước kia|năm xưa|tình xưa|tình cũ|người cũ|đã giúp|đã cứu|ơn cứu|tạ ơn|báo đáp|đền ơn|trả ơn|ơn (của|ấy|này|nghĩa)|đã (cho|tặng|che|bênh|đỡ) (ta|\{xung\}|nô tỳ))/i;
 const FAM=['ky','j68','j72','j7','j70','wc'];const fam=id=>id.split(':')[0];
 const v=liveRivals(true).find(x=>x&&!x.coop);const clear=()=>{if(v.mem)delete v.mem.me;if(S.mem)delete S.mem['me|'+v.id]};
 const dr0=dlgsResolve;dlgsResolve=sp=>({lines:sp.lines.map(l=>({text:l.text}))});
 const mk=(id,sp)=>{const oth=sp.L==='me'?sp.R:sp.L;const act={};act[oth]={k:'rv',o:v,n:v.name,f:null};return dlgsMk(id,act,t=>t,null)};
 const out={rows:[],bad:[],n:{cand:0,claim:0,nonClaim:0}};const n0=S.nights;
 for(const r of DLGS_DATA){const sp=r.dlg;if(!sp||!Array.isArray(sp.lines)||!FAM.includes(fam(r.id)))continue;const F=PAST_LN[r.id]||[];
  sp.lines.forEach((l,i)=>{const t=String(l.text||'');const cand=(OLD.test(t)&&HER.test(t))||(l.who!=='nar'&&WIDE.test(t)&&/(\{goi\}|\{Goi\}|ngươi|nàng)/.test(t));const f=F.find(x=>x.i===i);if(!cand&&!f)return;out.n.cand++;
   const say=d=>!d?'no scene':d.lines.length!==sp.lines.length?'LINE LOST':d.lines[i].text===t?'kept':(f&&f.alt&&d.lines[i].text===f.alt)?'alt line':'CHANGED';
   clear();S.nights=0;const a0=say(mk(r.id,sp));let a0x='';
   const prem=F.some(x=>x.scene);/* a line of a scene whose premise line is flagged goes WITH that scene (no orphan), never alone */
   if(!f){out.n.nonClaim++;if(a0!=='kept'&&!(prem&&a0==='no scene'))out.bad.push(`${r.id}#${i} not a claim but ${a0}`);if(prem&&a0==='no scene')a0x='no scene (with its premise line)';out.rows.push([r.id,i,t.slice(0,70),'no',a0x||a0,'-','-']);return}
   out.n.claim++;
   /* hostile only: she humiliated / vented on the speaker, the speaker threatened her */
   clear();S.nights=0;memAdd(v,S,'humiliate');memAdd(v,S,'vent');memAdd(S,v,'threat');const a1=say(mk(r.id,sp));
   clear();const out0=v.out;if(f.k==='emp')S.nights=1;else if(f.k==='cold'){v.out=1;memAdd(v,S,'care')}/* an old friend really in lãnh cung */else memAdd(v,S,f.k==='help'?'help':f.k==='warm'?'care':'provoke');const a2=say(mk(r.id,sp));v.out=out0;clear();S.nights=n0;
   const want0=f.alt?'alt line':'no scene';if(a0!==want0)out.bad.push(`${r.id}#${i} no memory → ${a0} (want ${want0})`);
   if((f.k==='help'||f.k==='warm'||f.k==='emp'||f.k==='cold')&&a1!==want0)out.bad.push(`${r.id}#${i} hostile memory → ${a1} (want ${want0})`);
   if(f.k==='know'&&a1!=='kept')out.bad.push(`${r.id}#${i} any memory (know) → ${a1}`);
   if(a2!=='kept')out.bad.push(`${r.id}#${i} fitting memory → ${a2}`);
   out.rows.push([r.id,i,t.slice(0,70),f.k,a0,a1,a2])})}
 /* flags that point at no line (guard) */
 for(const id in PAST_LN){const r=DLGS_DATA.find(x=>x.id===id);if(!r){out.bad.push('flag on missing scene '+id);continue}for(const f of PAST_LN[id]){const l=r.dlg.lines[f.i];if(!l||String(l.text).indexOf(f.t)!==0)out.bad.push(`flag guard ${id}#${f.i}`)}}
 if(PASTG.miss)out.bad.push('PASTG.miss '+PASTG.miss);
 dlgsResolve=dr0;
 /* premise events: not cast without the past */
 out.ev=[];const sd=id=>(typeof J68SEEDS!=='undefined'?J68SEEDS:[]).find(x=>x.id===id);
 for(const id in PAST_EV){const k=PAST_EV[id];let res='';
  if(id.startsWith('j68:')){const s=sd(id.slice(4));if(!s){out.ev.push([id,k,'seed missing']);continue}clear();S.nights=0;const c0=j68cCast(s);
   res='no past: '+(c0?'CAST':'not cast');if(c0)out.bad.push('premise cast without past '+id);
   /* with the past: every live rival / servant remembers her help, she has served a night */
   S.nights=1;const W=liveRivals(true).concat(S.staff||[]);for(const x of W)try{memAdd(x,S,'help')}catch(e){}let c1=null;for(let t=0;t<30&&!c1;t++)c1=j68cCast(s);res+=' · with past: '+(c1?'cast':'not cast (no fitting person / other rule)');
   for(const x of W)try{if(x.mem)delete x.mem.me;if(x.sid!=null&&x.mem)delete x.mem.me}catch(e){}}
  else{const T=T72I[id.slice(4)];if(!T){out.ev.push([id,k,'favour missing']);out.bad.push('favour missing '+id);continue}clear();S.nights=0;const ok=T.rf?T.rf(v,{o:v}):true;res='no past: '+(ok?'FITS':'refused');if(ok)out.bad.push('favour fits without past '+id);
   if(k!=='cold'){if(k==='emp')S.nights=1;else memAdd(v,S,'help');let ok2=false;try{ok2=T.rf(v,{o:v})}catch(e){}res+=' · with past: '+(ok2?'fits':'refused (other rule)')}}
  clear();S.nights=n0;out.ev.push([id,k,res])}
 /* the kỳ ngộ card sentence */
 out.ky=[];for(const id in PAST_KY){const D=KY.DEF[id];if(!D){out.bad.push('ky missing '+id);continue}const c={W:{kind:'sv',ref:v},wn:v.name,id,F:S,X:{}};
  clear();let h0='';try{h0=D.t(c)}catch(e){h0='ERR '+e}memAdd(v,S,'vent');let hv='';try{hv=D.t(c)}catch(e){}clear();memAdd(v,S,'help');let h1='';try{h1=D.t(c)}catch(e){}clear();
  /* RV-E2-64: the sentence is the scene line 2's claim (kind help) → a hostile memory (vent) does not back it; a good deed does */
  for(const f of PAST_KY[id]){const g0=String(h0).includes(f.t),gv=String(hv).includes(f.t),g1=String(h1).includes(f.t);out.ky.push([id,f.t.slice(0,50),g0?'KEPT':'gone',(f.k==='know'?gv:!gv)?(gv?'kept':'gone'):(gv?'KEPT':'GONE'),g1?'kept':'GONE']);if(g0)out.bad.push('ky sentence kept without memory '+id);if(f.k!=='know'&&gv)out.bad.push('ky sentence kept on a hostile memory '+id);if(!g1)out.bad.push('ky sentence gone with memory '+id)}}
 return out});
console.log(`candidates ${R.n.cand} · real claims (flagged) ${R.n.claim} · not claims ${R.n.nonClaim}`);
console.log('| scene · line | text | claim kind | no memory | hostile memory only | fitting memory |\n|---|---|---|---|---|---|');
for(const r of R.rows)console.log(`| ${r[0]} #${r[1]} | ${r[2].replace(/\|/g,'/')} | ${r[3]} | ${r[4]} | ${r[5]} | ${r[6]} |`);
console.log('\n| premise event | kind | result |\n|---|---|---|');for(const e of R.ev)console.log(`| ${e[0]} | ${e[1]} | ${e[2]} |`);
console.log('\n| kỳ ngộ card | sentence | no memory | hostile memory only | with memory |\n|---|---|---|---|---|');for(const e of R.ky)console.log(`| ${e.join(' | ')} |`);
console.log(`past-deed: ${R.bad.length?'FAIL '+R.bad.slice(0,12).join(' ; '):'PASS'} · page errors: ${errs.length?errs.join(' / '):'none'}`);await b.close();process.exit(R.bad.length||errs.length?1:0)})();
