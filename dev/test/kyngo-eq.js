/* kyngo-eq: law 2 (tiered choices NHẸ · VỪA, owner OD 27/11 ~00:46Z) + law 3 (gain-and-loss) check of every kỳ ngộ encounter, from BAL.kyngo alone (jbalky.js).
   usage: node dev/test/kyngo-eq.js   → table per encounter × band; exit 1 on any FAIL.  KY_BUILD=<dir> reads jbalky / jbalkyc from another build
   (the old-rule mutant: LIVE's equal-value data must FAIL).
   Tốn of an option = Σ costs × vw; Được = Σ gains × vw + special value sv[s]; both × V[band] (value = Được − Tốn is what the NPCs pick by: jky optVal).
   FAIL: (a) the lighter option (by Tốn) is NHẸ, the other VỪA: VỪA's Tốn AND Được must each be r = tier[1]/tier[0] times NHẸ's, within tierTol
   (cost and result rise together by tier); an option bought at a real piece's price (buy) is priced at runtime → listed, not laddered; (b) an option of a choice with no gain or no real cost (MAIN 19/11 09:00Z (d):
   a loss of only "no X" is not a cost); (c) a «plain» encounter carrying a cost. */
const fs=require('fs'),path=require('path');const BAL={};
const BD=process.env.KY_BUILD||path.join(__dirname,'../build');new Function('BAL',fs.readFileSync(path.join(BD,'jbalky.js'),'utf8'))(BAL);/* ORDER THIN P5: the composed encounters' rows (jbalkyc.js) are checked by the same rule */{const f=path.join(BD,'jbalkyc.js');if(fs.existsSync(f))new Function('BAL',fs.readFileSync(f,'utf8'))(BAL)}const B=BAL.kyngo;
function val(O,b){let v=0;for(const k in O.g||{})v+=O.g[k]*(k==='sucR'?B.sucRest:1)*(B.vw[k]||0);if(O.s)v+=B.sv[O.s]||0;for(const k in O.c||{})v-=O.c[k]*(B.vw[k]||0);return +(v*(B.V[b]||1)).toFixed(1)}
const tc=O=>{let v=0;for(const k in O.c||{})v+=O.c[k]*(B.vw[k]||0);return v},tg=O=>{let v=0;for(const k in O.g||{})v+=O.g[k]*(k==='sucR'?B.sucRest:1)*(B.vw[k]||0);if(O.s)v+=B.sv[O.s]||0;return v};
const TR=B.tier?B.tier[1]/B.tier[0]:1,TT=B.tierTol||1,band=x=>x>=TR/TT-1e-9&&x<=TR*TT+1e-9;
const cost=O=>Object.keys(O.c||{}).some(k=>O.c[k]>0&&(B.vw[k]||0)>0);
const gain=O=>Object.keys(O.g||{}).some(k=>O.g[k]>0)||(O.s&&(B.sv[O.s]||0)>0)||O.buy;
let bad=0;const rows=[];
for(const id in B.E){const E=B.E[id];
 if(E.plain){const ok=!E.plain.c&&gain(E.plain);if(!ok)bad++;rows.push([id,'plain',E.b,val(E.plain,+E.b[0]),'',ok?'ok':'FAIL plain']);continue}
 for(const b of String(E.b).split('').map(Number)){const V=E.o.map(O=>val(O,b));const mx=Math.max(...V),mn=Math.min(...V);const r=mn>0?mx/mn:99;
  const why=[];if(!B.tier)why.push('no BAL.kyngo.tier');else if(!E.o.some(O=>O.buy)){const T=E.o.map(tc),Gn=E.o.map(tg);const l=T[0]<T[1]||T[0]===T[1]&&Gn[0]<=Gn[1]?0:1,h=1-l;
   if(!(T[l]>0&&band(T[h]/T[l])))why.push(`Tốn ${T[l].toFixed(1)}→${T[h].toFixed(1)} not ×${TR} (tier)`);if(!(Gn[l]>0&&band(Gn[h]/Gn[l])))why.push(`Được ${Gn[l].toFixed(1)}→${Gn[h].toFixed(1)} not ×${TR} (tier)`)}E.o.forEach((O,i)=>{if(!gain(O))why.push(`opt${i+1} no gain`);if(!cost(O)&&!O.buy)why.push(`opt${i+1} no real cost`)});
  if(why.length)bad++;rows.push([id,'band '+b,'',V.join(' / '),r.toFixed(2),why.length?'FAIL '+why.join(', '):'ok'])}}
/* (r2 F7) every special priced in sv has a REAL reader: SPEC[s] exists, and every field a special writes is read somewhere else in the game */
{const J=fs.readFileSync(path.join(__dirname,'../build/jky.js'),'utf8');const sp=J.slice(J.indexOf('const SPEC='),J.indexOf('/* ---------- her card'));
 const others=fs.readdirSync(path.join(__dirname,'../build')).filter(f=>/^j.*\.js$/.test(f)&&f!=='jky.js').map(f=>fs.readFileSync(path.join(__dirname,'../build',f),'utf8')).join('\n');
 const used=new Set();for(const id in B.E){const E=B.E[id];for(const O of E.o||[E.plain])if(O&&O.s)used.add(O.s)}
 for(const s of used){const ok=new RegExp('\\b'+s+':\\(?c').test(sp)&&(B.sv[s]!=null);rows.push(['sv.'+s,'special','','','',ok?'ok':'FAIL no SPEC reader']);if(!ok)bad++}
 const W=new Set();for(const m of sp.matchAll(/\b(?:F|s|L|P\.p|r|x)\.([A-Za-z]\w*)\s*=(?!=)/g))W.add(m[1]);
 for(const f of W){const rd=new RegExp('\\.'+f+'\\b(?!\\s*=(?!=))').test(others);rows.push(['field .'+f,'written by a special','','','',rd?'ok':'FAIL write-only (dead gain)']);if(!rd)bad++}}
console.log('id | band | bands | values | max/min | verdict');for(const r of rows)console.log(r.join(' | '));
console.log(bad?`FAIL ${bad}`:'PASS (tier '+JSON.stringify(B.tier)+' ± '+B.tierTol+')');process.exit(bad?1:0);
