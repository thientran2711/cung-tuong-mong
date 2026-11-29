/* E-TIER-B14d: write solve.js's options back — composed rows into the writer files dev/handover/content/thin/kyseeds*.md (field o of each JSON
   line, nothing else), hand rows into dev/build/jbalky.js (the o:[…] of each E row; an inline comment inside the old o is kept after the row).
   usage: node apply.js <worktree> <solve.json>   then python3 dev/build/jkysd_build.py */
const fs=require('fs'),path=require('path');const R=process.argv[2],S=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));let n=0;
const js=o=>JSON.stringify(o).replace(/"([A-Za-z_]\w*)":/g,'$1:');
for(const f of fs.readdirSync(path.join(R,'dev/handover/content/thin')).filter(f=>/^kyseeds.*\.md$/.test(f))){const p=path.join(R,'dev/handover/content/thin',f);
 const L=fs.readFileSync(p,'utf8').split('\n').map(l=>{if(!l.trim().startsWith('{'))return l;const r=JSON.parse(l);if(!S[r.id])return l;r.o=S[r.id];n++;return JSON.stringify(r)});fs.writeFileSync(p,L.join('\n'))}
const p=path.join(R,'dev/build/jbalky.js');let s=fs.readFileSync(p,'utf8');
for(const id in S){if(/^kyc-/.test(id))continue;const re=new RegExp('^(  '+id+':\\{[^\\n]*?o:)\\[','m');const m=re.exec(s);if(!m)throw new Error('no row '+id);
 let i=m.index+m[1].length,d=0,j=i;for(;j<s.length;j++){if(s[j]==='[')d++;else if(s[j]===']'){d--;if(!d)break}}
 const old=s.slice(i,j+1);const cm=(old.match(/\/\*[\s\S]*?\*\//g)||[]).join('');s=s.slice(0,i)+js(S[id])+s.slice(j+1).replace(/^\}/,'}'+(cm?cm:''));n++}
fs.writeFileSync(p,s);console.log('rows written',n)
