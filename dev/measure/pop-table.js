/* CONC-UP4: merge pop-bot.js shard outputs (same build) into one per-year table (markdown). usage: node dev/measure/pop-table.js <label> <a.json> [b.json …] */
const fs=require('fs');const [,,LABEL,...F]=process.argv;const lives=F.flatMap(f=>JSON.parse(fs.readFileSync(f,'utf8')).lives);
const n0=lives.length;const rows=[];
for(let y=0;;y++){const v=lives.filter(x=>x.snap[y]);if(!v.length)break;const n=v.length;const a=f=>v.reduce((t,x)=>t+f(x),0)/n;const Y=x=>x.Y[y]||{say:{},sayHai:{},hai:{},tries:{}};
 rows.push({y:y+1,n,kids:a(x=>x.snap[y].kidsAll),min:Math.min(...v.map(x=>x.snap[y].kidsAll)),max:Math.max(...v.map(x=>x.snap[y].kidsAll)),her:a(x=>x.snap[y].kidsHer),sons:a(x=>x.snap[y].sons),
  births:a(x=>Y(x).birthMe+Y(x).birthNpc),bHer:a(x=>Y(x).birthMe),say:a(x=>(Y(x).say.me||0)+(Y(x).say.npc||0)),sayH:a(x=>(Y(x).sayHai.byMe||0)+(Y(x).sayHai.byNpc||0)),
  benh:a(x=>Y(x).benh||0),yeu:a(x=>Y(x).yeu||0),haiN:a(x=>Y(x).hai.byNpc||0),haiM:a(x=>Y(x).hai.byMe||0),haiHer:a(x=>Y(x).haiOnMe||0),haiS:a(x=>Y(x).haiSon||0),haiD:a(x=>Y(x).haiDau||0),
  tries:a(x=>Y(x).tries.byNpc||0),bd:a(x=>Y(x).birthDeath||0),cons:a(x=>x.snap[y].cons),cin:a(x=>Y(x).consIn||0),cdead:a(x=>Y(x).consDead||0),cout:a(x=>Y(x).consOut||0),cgone:a(x=>Y(x).consGone||0)})}
const f1=x=>x.toFixed(1);
let s=`### ${LABEL} — ${n0} lives (means per life; kids = the Emperor's living children incl. the 3–5 at the start)\n`;
s+=`| year | living children (min–max) | hers | sons | births (hers) | sảy | sảy by harm | bệnh | yểu | HẠI by NPC (on hers · son/dau) | HẠI by her | harm tries | mother died in birth | consorts alive | in | died | lãnh cung | other out |\n|`+"---|".repeat(19)+"\n";
for(const r of rows)s+=`| ${r.y} | ${f1(r.kids)} (${r.min}–${r.max}) | ${f1(r.her)} | ${f1(r.sons)} | ${f1(r.births)} (${f1(r.bHer)}) | ${f1(r.say)} | ${f1(r.sayH)} | ${f1(r.benh)} | ${f1(r.yeu)} | ${f1(r.haiN)} (${f1(r.haiHer)} · ${f1(r.haiS)}/${f1(r.haiD)}) | ${f1(r.haiM)} | ${f1(r.tries)} | ${f1(r.bd)} | ${f1(r.cons)} | ${f1(r.cin)} | ${f1(r.cdead)} | ${f1(r.cout)} | ${f1(r.cgone)} |\n`;
const T=k=>rows.reduce((t,r)=>t+r[k],0);
s+=`\n10-year totals per life: births ${f1(T('births'))} · sảy ${f1(T('say'))} (+ by harm ${f1(T('sayH'))}) · bệnh ${f1(T('benh'))} · yểu ${f1(T('yeu'))} · HẠI ${f1(T('haiN')+T('haiM'))} · consorts in ${f1(T('cin'))} / died ${f1(T('cdead'))} / lãnh cung ${f1(T('cout'))} / other ${f1(T('cgone'))}\n`;
console.log(s);
