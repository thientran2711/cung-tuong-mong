/* short-names-scan.js — EVENT-SHORT-NAMES (OD 01/12 ~22:00Z «tên ngắn» on the card FRONT; law 11 whole family).
   Lists EVERY option literal in dev/build/j*.js (event options {n:"…"} + j72 O("…") calls) and counts the ones that NEED a short name
   (full line longer than SN.maxWords words) and have none: no inline `sn:"…"` and no entry in the table dev/build/jsn.js (SN={"<full line>":"<short>"}).
   Also checks every authored short name: 2–4 words, no digit / %, not equal to the full line.
   usage: node dev/test/short-names-scan.js [--list] [--by-file]   exit 1 while missing > 0 or an authored name is bad. */
const fs=require('fs'),path=require('path');const B=path.join(__dirname,'..','build');const MAXW=4;
const LIST=process.argv.includes('--list'),BYF=process.argv.includes('--by-file');
const SN={},SHARD={};/* dev/build/sn/<src>.js = SNADD({...JSON...}); one table per source file */
try{for(const f of fs.readdirSync(path.join(B,'sn')).filter(f=>/\.js$/.test(f))){const s=fs.readFileSync(path.join(B,'sn',f),'utf8');const m=/SNADD\((\{[\s\S]*\})\)\s*;?\s*$/.exec(s);if(!m){console.log('BAD SHARD FORMAT',f);process.exitCode=1;continue}let o;try{o=JSON.parse(m[1])}catch(e){console.log('BAD SHARD JSON',f,e.message);process.exitCode=1;continue}SHARD[f]=Object.keys(o).length;for(const k in o){if(k in SN&&SN[k]!==o[k])console.log('CONFLICT',k,'|',SN[k],'|',o[k]);else SN[k]=o[k]}}}catch(e){}
/* PARTS: the four authoring parts (by the source file a line is first seen in; reports/e2-event-short-names.md § SPLIT) */
const PARTS={"P1": ["jrd_ch.js", "jrd_muoi.js", "jrd_bd.js", "jreign.js", "jkc3a.js", "jorigins.js", "jkc3b.js", "j72.js", "j4.js", "j71.js", "jkitpage.js", "j70.js", "jstory.js", "jrcv.js", "j77.js", "jact.js", "jmcwarn.js", "j22.js", "j34.js", "jhtseek.js", "j13.js", "jaccw.js", "jcoopworld.js", "jexam.js", "jht.js", "jmood.js", "jrash.js"], "P2": ["jrd_dtq.js", "jrd_td.js", "jrd_pt.js", "jrd_tt.js", "j2.js", "j31.js", "j42.js", "j54.js", "jmoment.js", "jts.js", "j92.js", "jcard.js", "jeitem.js", "jpet.js", "j24.js", "j75.js", "jil.js", "j14.js", "jagent.js", "jcui.js", "jfamg.js", "jkc.js", "jnotefix.js", "jthaiy.js"], "P3": ["j67.js", "jrd_cnv.js", "jrd_pt2.js", "jrd_bd2.js", "jworld2.js", "jkc3.js", "jworld.js", "jcmaid.js", "jroute.js", "j83.js", "jcycle.js", "jkcco.js", "jgthai.js", "jtruth.js", "j3.js", "jagacts3.js", "jkitsel.js", "j76.js", "jagknow.js", "jdh.js", "jfcond.js", "jmaidacc.js", "jopic.js", "jtsb.js"], "P4": ["jrd_nc.js", "jrd_thd.js", "jrd_cn.js", "j96.js", "j7.js", "jend14.js", "j95b.js", "j99succ.js", "jcardv.js", "jnroad.js", "j8.js", "jstip.js", "jcardv2.js", "jrcp.js", "j53.js", "j95.js", "jkcg.js", "jtwoway.js", "jbal2.js", "jveil.js", "j9.js", "jamove.js", "jemoact.js", "jhouse.js", "jmem.js", "jpromsv.js", "jty.js"]};const partOf=f=>{for(const k in PARTS)if(PARTS[k].includes(f))return k;return 'P1'};
const PART=(process.argv.find(a=>/^--part=/.test(a))||'').slice(7);
const unesc=t=>t.replace(/\\(["\\`])/g,'$1').replace(/\\n/g,'\n');
const rx=/(?<=[{,]\s*)n:(`(?:[^`\\]|\\.)*`|"(?:[^"\\]|\\.)*")(?=\s*[,}])(,sn:("(?:[^"\\]|\\.)*"))?/g,rxO=/\bO\((`(?:[^`\\]|\\.)*`|"(?:[^"\\]|\\.)*")/g;
const words=t=>t.replace(/<[^>]*>|\$\{[^}]*\}|\{[A-Za-z]+\}/g,' ').split(/[\s,;:·—-]+/).filter(Boolean);
/* not option cards: j70 context phrases of the night plot (a place/time clause, no act) */
const EXEMPT=new Set(['ngày hội đông người, ai cũng lơ là','lúc nàng đang đau ốm, thuốc thang lẫn lộn','khi nàng đang mang thai','sau cơn mưa, bậc đá trơn','lúc nàng vắng ân sủng, ít người qua lại']);
/* QUALITY (FOREMAN E2 rules a–e): no comma inside; no dangling bare verb at the end (the object was dropped) */
const DANGLE=/(?<!không|kết|xã)\s(che|ngã|tha|bắt|đòi|xin|nhờ|cho|để|theo|chờ|sai|trả|dẫn|dâng|đưa|gửi|báo|hoàn|lấy|mang|mời|tìm|viết|chuyển|tặng|mua|gọi|đổi|trình|cầu|hứa|giao|đem|rút|thả|đón|nộp|chia|gác)$/i;/* + bare «Hậu» (Hoàng hậu is written in full) */const BAREHAU=/(^|\s)Hậu(\s|$)/;
const seen=new Map();let total=0;
for(const f of fs.readdirSync(B).filter(f=>/^j.*\.js$/.test(f)&&f!=='jsn.js')){const s=fs.readFileSync(path.join(B,f),'utf8');
 for(const re of [rx,rxO]){re.lastIndex=0;let m;while((m=re.exec(s))){total++;const t=unesc(m[1].slice(1,-1));const e=seen.get(t)||{f,n:0,sn:null};e.n++;if(m[3])e.sn=m[3].slice(1,-1);seen.set(t,e)}}}
let need=0,missing=0,bad=[];const byf={};
for(const [t,e] of seen){const w=words(t).length;const sn=e.sn||SN[t]||null;if(sn){const sw=sn.split(/\s+/).length;if(sw<2||sw>MAXW||/[0-9%,;:]/.test(sn)||sn===t||DANGLE.test(sn)||BAREHAU.test(sn))bad.push([t,sn])}
 if(w>MAXW&&!EXEMPT.has(t)){if(PART&&partOf(e.f)!==PART)continue;need++;byf[e.f]=byf[e.f]||{need:0,miss:0};byf[e.f].need++;if(!sn){if(PART&&partOf(e.f)!==PART)continue;missing++;byf[e.f].miss++;if(LIST)console.log(e.f+'\t'+t)}}}
console.log(`options ${total} (distinct ${seen.size}) · need a short name (>${MAXW} words) ${need} · MISSING ${missing} · authored ${Object.keys(SN).length} · BAD ${bad.length}`);
if(BYF)for(const f of Object.keys(byf).sort((a,b)=>byf[b].miss-byf[a].miss))console.log(f.padEnd(16),String(byf[f].need).padStart(5),String(byf[f].miss).padStart(5));
bad.slice(0,+(process.env.BADMAX||20)).forEach(b=>console.log('BAD',b[0],'->',b[1]));
process.exit(missing||bad.length?1:0);
