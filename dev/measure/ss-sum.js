/* STORY-SPINE-B robot summary: node dev/measure/ss-sum.js <story_*.json …>
   Gates (Phụ lục B step 8): every life × month 1..12 has ≥1 mission opened (month = turn after the first mission), every daily kind moved ≥1 mission,
   0 chains, 0 cost-only tiers, 0 bad sets. Exit 1 on a miss. */
const fs=require('fs');const files=process.argv.slice(2);let L=[];for(const f of files){try{L=L.concat(JSON.parse(fs.readFileSync(f,'utf8')))}catch(e){console.error('skip',f,e.message)}}
const KINDS=['dem','trang','nghe','do','muu','giao','an','qua','thai'];
const way={},byO={};let vo=0,chain=0,co=0,bad=0,sets=0,gapLives=0,lives=0,opened=0,done=0,miss=0,em=0,first={noticed:0,night:0},letter=0;const tiers={};const gaps=[];const preSel={n:0,bad:0,L:[]};const kinds={};
for(const x of L){if(!x.ss)continue;lives++;const o=x.origin;byO[o]=byO[o]||{n:0,open:0,gap:0};byO[o].n++;
 const lg=x.ss.log||[];const op=lg.filter(r=>r.o==='open');opened+=op.length;byO[o].open+=op.length;done+=lg.filter(r=>r.o==='done').length;miss+=lg.filter(r=>r.o==='miss').length;em+=op.filter(r=>r.em).length;
 for(const r of lg.filter(r=>r.o==='done'))tiers[r.ti||'?']=(tiers[r.ti||'?']||0)+1;for(const r of op)kinds[r.k]=(kinds[r.k]||0)+1;
 for(const k in x.ss.way)way[k]=(way[k]||0)+x.ss.way[k];
 if(x.ss.first.noticed!=null)first.noticed++;if(x.ss.first.night!=null)first.night++;if(x.ss.letter!=null)letter++;
 if(op.length&&/ban hoa/i.test(x.fate||'')){preSel.bad++;if(preSel.L.length<8)preSel.L.push(`${o}: ${op.length} missions before the selection result (fate ${x.fate})`)}
 if(op.length){const t0=op[0].t,T=new Set(op.map(r=>r.t));const end=Math.min(x.turns,t0+12);const M=[];for(let t=t0;t<end;t++)if(!T.has(t))M.push(t-t0+1);if(M.length){gapLives++;byO[o].gap++;if(gaps.length<12)gaps.push(`${o} t0=${t0} turns=${x.turns} missing months ${M.join(',')}`)}}else if(/ban hoa/i.test(x.fate||'')){/* STORY-SPINE-C (RV-D-8 item 2): a life sent home by the selection never lived in the palace → it must open NO mission */preSel.n++}else{gapLives++;byO[o].gap++;gaps.push(`${o}: no mission at all (turns ${x.turns}, fate ${x.fate})`)}
 const c=x.ssC||{};chain+=c.chain||0;co+=c.costOnly||0;bad+=c.badSet||0;sets+=c.sets||0;vo+=c.vo||0;if((c.costOnly||0)>0)console.log('COST-ONLY',o,c.co);if((c.badSet||0)>0)console.log('BADSET',o,JSON.stringify(c.bad))}
const miss_k=KINDS.filter(k=>!way[k]);
console.log(`lives ${lives} · missions opened ${opened} · done ${done} · Lỡ dịp ${miss} · enemy moves ${em} · rendered sets ${sets} (Minh oan sets ${vo})`);
console.log('per origin',JSON.stringify(byO));console.log('tiers picked',JSON.stringify(tiers));console.log('mission kinds',JSON.stringify(kinds));
console.log('ways that moved a mission',JSON.stringify(way));console.log('firsts',JSON.stringify(first),'letters',letter);
console.log(`GATE ≥1 mission/month: ${gapLives?'FAIL':'PASS'} (${gapLives} lives with a gap)`);gaps.forEach(g=>console.log('  ',g));
console.log(`GATE no mission before the selection result (ban hoa lives): ${preSel.bad?'FAIL '+preSel.bad:'PASS'} (${preSel.n} ban hoa lives, 0 missions)`);preSel.L.forEach(g=>console.log('  ',g));
console.log(`GATE every daily kind moves ≥1 mission: ${miss_k.length?'FAIL '+miss_k.join(','):'PASS'}`);
console.log(`GATE chains 0: ${chain?'FAIL '+chain:'PASS'} · cost-only tiers 0: ${co?'FAIL '+co:'PASS'} · bad sets 0: ${bad?'FAIL '+bad:'PASS'}`);
process.exit(preSel.bad||gapLives||miss_k.length||chain||co||bad?1:0);
