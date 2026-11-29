/* FAC-GAIN (law 3 gain-and-loss, law 11 whole family): every Phe phái card facHTML can draw (her outside a faction / a plain member / the leader;
   rival factions; a cold member to strike off; a consort to scheme against) is read through the SAME kit parser the game uses (kitParse → kaRows),
   and must show a gain row (Được / Được ngay / Thành) that is not the empty «Không được gì thêm».
   usage: node dev/test/fac-gain-scan.js <url> [out.json]  → prints one row per card (Tốn | Được/Thành | Bại/Mất), exit 1 when any card is cost-only. */
const {chromium}=require('playwright');const fs=require('fs');
const [,,URL,OUT]=process.argv;
const src=fs.readFileSync(__dirname+'/act-audit.js','utf8');const LIB=src.slice(src.indexOf('String.raw`')+11,src.indexOf('})();`;')+5);
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'})).newPage();
 const perr=[];p.on('pageerror',e=>perr.push(e.message.slice(0,200)));
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:0});await p.waitForTimeout(1500);
 await p.evaluate(LIB);
 const rows=await p.evaluate(()=>{AA.scen('cao');window.__kringOff=true;const out=[];const T=e=>(e&&e.textContent||"").replace(/\s+/g," ").trim();
  const live=()=>rivals.filter(v=>v.alive&&!v.out&&v!==S);
  const read=(state)=>{const d=document.createElement('div');d.innerHTML=facHTML();
   d.querySelectorAll('button[data-fa]').forEach(bt=>{const sm=bt.querySelector('small');const name=T(bt.firstChild&&bt.firstChild.nodeType===3?bt.firstChild:bt).replace(/\s+/g," ").slice(0,40)||T(bt).slice(0,40);
    const k=document.createElement('div');k.innerHTML=kitParse(sm?sm.innerHTML:"");
    const R=c=>[...k.querySelectorAll(c)].filter(r=>!r.classList.contains('kr-none')).map(r=>T(r.querySelector('.krv'))).filter(Boolean);
    const gain=[...R('.kr-duoc'),...R('.kr-thanh')],none=[...k.querySelectorAll('.kr-none')].map(T);
    out.push({state,fa:bt.dataset.fa,name:T(bt).split(/\s{0,1}(?=\d+ khắc|Danh|Tùy|Mong|Hiểm|Khó|Có cơ|Vững|Rất)/)[0].slice(0,34),ton:R('.kr-ton').join(' · '),gain:gain.join(' · '),loss:[...R('.kr-mat'),...R('.kr-bai'),...R('.kr-kem')].join(' · '),none:none.join(' · '),costOnly:!gain.length})})};
  const L=live();const [a,b2,c,d,e,f2]=L;
  /* 1: she is outside every faction; two rival factions */
  S.facs=[{id:"fA",name:"Phe A",m:[key(a),key(b2)]},{id:"fB",name:"Phe B",m:[key(c),key(d)]}];read('outside');
  /* 2: she is a plain member (not the leader) */
  S.rank=1;S.facs=[{id:"fA",name:"Phe A",m:[key(a),key(b2),key(S)]},{id:"fB",name:"Phe B",m:[key(c),key(d)]}];read('member');
  /* 3: she leads; a member in lãnh cung (Gạch tên); consorts outside (Hợp mưu, Mời) */
  S.rank=7;const cold=e;try{cold.out="lc";cold.cold=true}catch(x){}
  S.facs=[{id:"fM",name:"Phe ta",m:[key(S),key(a),key(cold)]},{id:"fB",name:"Phe B",m:[key(c),key(d)]}];read('leader');
  return out});
 const bad=rows.filter(r=>r.costOnly);
 console.log('| state | card | Tốn | Được / Thành | Bại / Mất | cost-only |');console.log('|---|---|---|---|---|---|');
 const seen=new Set();for(const r of rows){const k=r.state+r.fa;if(seen.has(k))continue;seen.add(k);console.log(`| ${r.state} | ${r.fa}: ${r.name} | ${r.ton} | ${r.gain||'—'} | ${r.loss||r.none||''} | ${r.costOnly?'**YES**':'no'} |`)}
 console.log(`cards ${rows.length} | cost-only ${bad.length} | page errors ${perr.length}`);perr.slice(0,3).forEach(x=>console.log('  ERR '+x));
 if(OUT)fs.writeFileSync(OUT,JSON.stringify({rows,bad,perr},null,1));await b.close();process.exit(bad.length?1:0)})();
