/* short-names-scan.js — EVENT-SHORT-NAMES (OD 01/12 ~22:00Z «tên ngắn» on the card FRONT; law 11 whole family).
   Lists EVERY option literal in dev/build/j*.js (event options {n:"…"} + j72 O("…") calls) and counts the ones that NEED a short name
   (full line longer than SN.maxWords words) and have none: no inline `sn:"…"` and no entry in the table dev/build/jsn.js (SN={"<full line>":"<short>"}).
   Also checks every authored short name: 2–4 words, no digit / %, not equal to the full line.
   usage: node dev/test/short-names-scan.js [--list] [--by-file]   exit 1 while missing > 0 or an authored name is bad. */
const fs=require('fs'),path=require('path');const B=path.join(__dirname,'..','build');const MAXW=4;
const LIST=process.argv.includes('--list'),BYF=process.argv.includes('--by-file');
let SN={};try{const s=fs.readFileSync(path.join(B,'jsn.js'),'utf8');const m=/SN\s*=\s*(\{[\s\S]*?\n\})\s*;?\s*(?:\/\*|\n|$)/.exec(s);if(m)SN=JSON.parse(m[1])}catch(e){}
const rx=/\{n:(`(?:[^`\\]|\\.)*`|"(?:[^"\\]|\\.)*")(,sn:("(?:[^"\\]|\\.)*"))?/g,rxO=/\bO\((`(?:[^`\\]|\\.)*`|"(?:[^"\\]|\\.)*")/g;
const words=t=>t.replace(/<[^>]*>|\$\{[^}]*\}|\{[A-Za-z]+\}/g,' ').split(/[\s,;:·—-]+/).filter(Boolean);
const seen=new Map();let total=0;
for(const f of fs.readdirSync(B).filter(f=>/^j.*\.js$/.test(f)&&f!=='jsn.js')){const s=fs.readFileSync(path.join(B,f),'utf8');
 for(const re of [rx,rxO]){re.lastIndex=0;let m;while((m=re.exec(s))){total++;const t=m[1].slice(1,-1);const e=seen.get(t)||{f,n:0,sn:null};e.n++;if(m[3])e.sn=m[3].slice(1,-1);seen.set(t,e)}}}
let need=0,missing=0,bad=[];const byf={};
for(const [t,e] of seen){const w=words(t).length;const sn=e.sn||SN[t]||null;if(sn){const sw=sn.split(/\s+/).length;if(sw<2||sw>MAXW||/[0-9%]/.test(sn)||sn===t)bad.push([t,sn])}
 if(w>MAXW){need++;byf[e.f]=byf[e.f]||{need:0,miss:0};byf[e.f].need++;if(!sn){missing++;byf[e.f].miss++;if(LIST)console.log(e.f+'\t'+t)}}}
console.log(`options ${total} (distinct ${seen.size}) · need a short name (>${MAXW} words) ${need} · MISSING ${missing} · authored ${Object.keys(SN).length} · BAD ${bad.length}`);
if(BYF)for(const f of Object.keys(byf).sort((a,b)=>byf[b].miss-byf[a].miss))console.log(f.padEnd(16),String(byf[f].need).padStart(5),String(byf[f].miss).padStart(5));
bad.slice(0,20).forEach(b=>console.log('BAD',b[0],'->',b[1]));
process.exit(missing||bad.length?1:0);
