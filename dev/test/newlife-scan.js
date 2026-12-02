/* newlife-scan: law 11 scan of the stale new-life start pattern («Nhận thân phận» own copy) across dev/test.
   Classes: ONE (calls lib/roulette newLife) · COOP (boots via co-op lobby, own harness) · OWN-LOOP (own start + own click loop on «Nhận thân phận»)
            · OWN-START (own start(), no loop) · LIB (lib helper) · STATIC (mentions the text only).
   usage: node dev/test/newlife-scan.js → table + counts */
const fs=require('fs'),path=require('path');const root=__dirname;const out=[];
(function walk(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f);if(fs.statSync(p).isDirectory())walk(p);else if(/\.js$/.test(f))out.push(p)}})(root);
const rows=[];
for(const p of out){const s=fs.readFileSync(p,'utf8');if(!/Nhận thân phận/.test(s))continue;const rel=path.relative(root,p);
 let c;if(/lib\//.test(rel))c='LIB';
 else if(/\bnewLife\(/.test(s))c='ONE';
 else if(/8787|coop-real|coop-clear|\/coop\//.test(s))c='COOP';
 else if(/\bstart\(\)|\bstart\(/.test(s)&&/(for\s*\(|while\s*\().*Nhận thân phận|Nhận thân phận[\s\S]{0,400}\.click\(\)|click\(\)[\s\S]{0,400}Nhận thân phận/.test(s))c='OWN-LOOP';
 else if(/\bstart\(/.test(s))c='OWN-START';else c='STATIC';
 rows.push([rel,c,s.split('\n').filter(l=>/Nhận thân phận/.test(l)).length])}
const cnt={};rows.forEach(r=>cnt[r[1]]=(cnt[r[1]]||0)+1);
if(process.argv[2]!=='-q')rows.sort((a,b)=>a[1].localeCompare(b[1])||a[0].localeCompare(b[0])).forEach(r=>console.log(r[1].padEnd(10),String(r[2]).padStart(2),r[0]));
console.log(JSON.stringify(cnt));
