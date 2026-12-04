/* T11 family scan (law 11): every prototype-child of a world row / lens in the game code, and every Proxy set trap.
   A child built with Object.create(<lens>) (or __proto__ / setPrototypeOf) and then written must keep its writes on the child; a Proxy set
   trap that ignores its 4th arg (the receiver) sends a child's write into the backing row (T11: jcardv face stand-in renamed a real rival).
   FAILS when a Proxy has a set trap without a receiver guard, or a new Object.create(<not null>) site appears that is not in KNOWN below.
   usage: node dev/test/coop-t11-family-scan.js    (static, node only) */
const fs=require('fs'),path=require('path');
const DIR=path.join(__dirname,'../build');
const KNOWN={/* site → why it is safe after T11 (re-check when one moves) */
 'jcardv.js:Object.create(x)':'face stand-in of a rival; x is a lens on the guest → lens set trap honours the receiver (T11)',
 'jcoopworld.js:Object.create(f)':'giftFrom view of the friend; f may be a staff-entry lens (friendAny fallback) → receiver honoured (T11)',
 'jcoopthinc.js:Object.create(Object.getPrototypeOf(b)':'cow() copy of a RAW object (never a lens child)'};
let bad=0;const rows=[];
for(const f of fs.readdirSync(DIR).filter(f=>/^j.*\.js$/.test(f)).sort()){
 const L=fs.readFileSync(path.join(DIR,f),'utf8').split('\n');
 L.forEach((t,i)=>{
  for(const m of t.matchAll(/Object\.create\(([^)]*)\)?/g)){if(/^null\b/.test(m[1]))continue;const key=`${f}:${m[0].replace(/\)$/,'')}${m[0].endsWith(')')?')':''}`;
   const k2=Object.keys(KNOWN).find(k=>key.startsWith(k)||k.startsWith(key));rows.push([`${f}:${i+1}`,m[0],k2?KNOWN[k2]:'NEW — check it']);if(!k2)bad++}
  if(/setPrototypeOf\(|__proto__\s*:/.test(t)){rows.push([`${f}:${i+1}`,'setPrototypeOf / __proto__','NEW — check it']);bad++}
  if(/new Proxy\(/.test(t)){const seg=t.slice(t.indexOf('new Proxy('))+L.slice(i+1,i+14).join('\n');/* the trap object spans the next lines */
   const set=/\bset\s*\(([^)]*)\)\s*\{/.exec(seg)||/\bset\s*:\s*\(([^)]*)\)\s*=>/.exec(seg);
   if(!set){rows.push([`${f}:${i+1}`,'new Proxy (no set trap)','default [[Set]] forwards the receiver — safe']);return}
   const args=set[1].split(',').map(s=>s.trim()).filter(Boolean);const after=seg.slice(set.index,set.index+900);
   const okR=args.length>=4&&new RegExp(`\\b${args[3]}\\s*!==`).test(after);
   rows.push([`${f}:${i+1}`,`new Proxy set(${args.join(',')})`,okR?'receiver honoured (child write stays on the child)':'FAIL — set trap ignores the receiver']);if(!okR)bad++}})}
console.log('| site | pattern | status |\n|---|---|---|');for(const r of rows)console.log(`| ${r[0]} | \`${r[1]}\` | ${r[2]} |`);
console.log(bad?`FAIL: ${bad} site(s)`:'PASS: every lens/row child keeps its own writes');process.exit(bad?1:0);
