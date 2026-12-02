/* F-ODB-SWEEP: dev/test/npc-purpose-rows.json fingerprints (fp) / done texts quote code lines; after odb-roll-lit-move.js a quoted
   roll(<n>) reads roll(BAL.odb.<file>.<key>) (same value). Rewrites each such string to the new code text: the match must exist in the
   module and every key must hold the old literal. usage: node dev/measure/odb-roll-lit-rows.js */
const fs=require('fs');const P='dev/test/npc-purpose-rows.json';const J=JSON.parse(fs.readFileSync(P,'utf8'));
const jb=fs.readFileSync('dev/build/jbal2.js','utf8');const i0=jb.indexOf('Object.assign(BAL,{odb:{');const odb=Function('const BAL={};'+jb.slice(i0,jb.indexOf('\n}});',i0)+5)+';return BAL.odb')();
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');let n=0,bad=0;const EDIT=[];
for(const r of J.rows)for(const k of ['fp','done']){const s=r[k];if(typeof s!=='string')continue;const src=fs.readFileSync('dev/build/'+r.f,'utf8');if(src.includes(s)||!/\broll\((\d+(\.\d+)?)(\)|\*)/.test(s))continue;
 const mod=r.f.replace(/\.js$/,'');const lits=[];const re=new RegExp(esc(s).replace(/roll\\\((\d+(?:\\\.\d+)?)(\\\)|\\\*)/g,(m,v,e)=>{lits.push(+v.replace('\\',''));return 'roll\\(BAL\\.odb\\.'+esc(mod)+'\\.(\\w+)'+e}));
 const m=[...src.matchAll(new RegExp(re.source,'g'))].find(m=>lits.every((v,i)=>odb[mod][m[i+1]]===v));/* the match whose keys hold the old literals */if(!m){bad++;console.log('NO MATCH',r.f,r.line0,k);continue}EDIT.push([s,m[0]]);r[k]=m[0];n++}
let raw=fs.readFileSync(P,'utf8');for(const [a,b] of EDIT){const A=JSON.stringify(a);if(raw.split(A).length!==2)throw new Error('not unique '+a);raw=raw.replace(A,()=>JSON.stringify(b))}fs.writeFileSync(P,raw);/* text edit: the file keeps its own layout */console.log('rewritten',n,'unmatched',bad);
