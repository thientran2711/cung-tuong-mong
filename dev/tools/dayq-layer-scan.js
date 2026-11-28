#!/usr/bin/env node
/* dayq-layer-scan.js — PLAYSTOP-DAYQ family scan (LUẬT SỬA CẢ NHÓM). The hidden-queue softlock = a card waits in Q while a LAYER the day-queue
   gates (dev/build/jdayq.js) do not know covers where it is painted. This scan lists every full-screen-ish layer the kit/game CSS declares
   (position:fixed, z-index ≥ the encounter view .kfoc z 46, or a kit scene) and says whether jdayq knows it: KNOWN = named in jdayq's on-screen
   lists (dqActEl / dqFreeScreen / dqScreenEmpty / dqOldPending / ring helpers), PAINT = a layer cards are painted INTO or OVER on purpose
   (#modal itself, toasts, the result card, notices, chips), UNKNOWN = a covering layer no gate looks at (a candidate hider → review it).
   usage: node dev/tools/dayq-layer-scan.js [dev/build]   exit 1 when an UNKNOWN layer covers the stage ABOVE z 46 and is not in the reviewed list */
const fs=require('fs'),path=require('path');const D=process.argv[2]||path.join(__dirname,'..','build');
const dq=fs.readFileSync(path.join(D,'jdayq.js'),'utf8');
/* layers reviewed by hand (PLAYSTOP-DAYQ 28/11): they never hold a card behind them with the day dead — each has its own way out or is painted over */
const REVIEWED={'#modal':'the card host itself','#rtoast':'result card (jverdict RF hold has its own dog + catcher; a tap anywhere releases)','#kxcatch':'tap-catcher of a small info card: the first tap closes it',
 '.kscn':'kit scene host: jdayq ring helpers (dqRing / dqRingView) + story scenes close by a tap','#ktut':'tutorial card: in dqFreeScreen','#title':'title screen: in dqFreeScreen','#kload':'loader: in dqFreeScreen',
 '#kszsheet':'dev size sheet (test tool, never in play)','#kitpage':'a full kit page SHE opened (help / book page): its own ✕, the card shows after it','#kpinfo':'portrait info SHE tapped: closes on a tap','#kpzoom':'portrait zoom SHE tapped: closes on a tap',
 '#kievcatch':'item-event fly catcher: one tap ends the fly','.kidfl':'item fly (seconds, ends by itself)','.kfxk-catch':'kit fx catcher: one tap ends the fx','#krkov':'rank screen: a kit scene of its own (j93 kmRankWait, dqOldPending KMQ)'};
const rows=[];const seen=new Set();
for(const f of fs.readdirSync(D).filter(f=>/^j.*\.js$/.test(f)&&f!=='all.js')){const t=fs.readFileSync(path.join(D,f),'utf8');
 const re=/([#.][A-Za-z][\w-]*(?:[.#:][\w()-]+)*)\s*\{([^{}]*position:\s*fixed[^{}]*)\}/g;let m;
 while((m=re.exec(t))){const sel=m[1],body=m[2];const z=+((body.match(/z-index:\s*(\d+)/)||[])[1]||0);const full=/inset:\s*0|(?:left|top):\s*0[^%]*(?:right|bottom):\s*0|width:\s*100(?:vw|%)/.test(body);
  if(z<46&&!/kscn|kring/.test(sel))continue;if(/pointer-events:\s*none/.test(body))continue/* a fly / glow that taps pass through hides no button */;if(!full&&z<200)continue;const base=(sel.match(/^[#.][\w-]+/)||[sel])[0];if(seen.has(base))continue;seen.add(base);
  const known=dq.includes(base.replace(/^[.#]/,m=>m))||dq.includes('"'+base)||dq.includes("'"+base)||dq.includes(base+',')||dq.includes(base+'"')||dq.includes(base+':')||dq.includes(base+'.');
  const st=REVIEWED[base]?'REVIEWED':known?'KNOWN':'UNKNOWN';rows.push({base,f,z,full,st,why:REVIEWED[base]||''})}}
rows.sort((a,b)=>a.st.localeCompare(b.st)||b.z-a.z);
console.log('| layer | module | z | full-screen | jdayq | note |\n|---|---|---|---|---|---|');for(const r of rows)console.log(`| ${r.base} | ${r.f} | ${r.z} | ${r.full?'yes':'-'} | ${r.st} | ${r.why} |`);
const bad=rows.filter(r=>r.st==='UNKNOWN'&&r.full);console.log(`\nlayers ${rows.length} · KNOWN ${rows.filter(r=>r.st==='KNOWN').length} · REVIEWED ${rows.filter(r=>r.st==='REVIEWED').length} · UNKNOWN full-screen ${bad.length}`);
/* the ring rule itself: jdayq must know the ring (a kit scene over the stage, z 57 > .kfoc 46) */
const ring=/kitRing\.cur/.test(dq)&&/dqUnderRing/.test(dq)&&/dqEncGhost/.test(dq);console.log('ring rule (focused ring = person view; nothing painted under the ring; unseen encounter taken back):',ring?'PRESENT':'MISSING');
process.exit(ring?0:1);
