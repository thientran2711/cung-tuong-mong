/* EVENT-CULL static audit (owner 30/11 ~02:50Z «mấy cái sự kiện vô dụng chả được gì»; law 3 + law 11 whole family).
   Loads the built game (index.html) and walks EVERY seed event pool that carries choices in data:
     J7SEEDS (j7c), J68SEEDS (j68c), J71SEEDS (j71c), J72SEEDS (j72c việc nhờ, picks normalised by the engine j72cOpt), JWSEEDS (jw),
     RDCSD (jroadc road seeds), SELX_SEEDS yard/dorm/kept + SELX_TESTS (selection), T72 hand-made templates (j72), DLGS_DATA (no choices).
   Per event: every choice · its real fx in data (gain / loss keys, after the engine's own normalisation where there is one) ·
   hook kinds (person / item / evidence / later chance) · flags:
     NOFX   a choice with no gain and no loss (and not a Thôi / decline road)
     TASTE  the «chọn trâm / vải / màu» family: the choice is WHICH colour / pin / cloth / pattern / flower to take, and the picks differ only by
            symmetric token numbers (Σgain == Σloss of plain stats) with nothing that follows from being right or wrong
   Verdict: CUT (every choice NOFX, or TASTE with no real hook) · FIX (TASTE with a real hook, or some NOFX choices) · KEEP.
   usage: node dev/tools/event-cull-audit.js <out.json> [index.html]  → JSON rows; dev/tools/event-cull-report.js writes the markdown. */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const OUT=process.argv[2]||'/dev/stdout',GAME=process.argv[3]||path.join(__dirname,'..','..','index.html');
const IN=String.raw`(()=>{
const STAT=new Set(["sung","danh","suc","bac","duc","sac","tai","tamco","mat","an","sc","face","time","tin"]);
const PERS=/^(rel|relb|friend|aff|oan|ghen|th|hh|emp|maid|loyal|kid|A|B|rv|man|sv|plotter|target|tool|victim|bully|dad|mom|fam)\b|\.(A|B|plotter|target|tool)$/;
const ITEM=/^(it|item|items|gift|inv|obj|object)\b/;const EVID=/^(proof|clue|ev|evid|chung|know|secret|tell)\b/;const LATER=/^(flag|next|later|hook|twist|arc|chance|odds|tok|lt)\b/;
const TASTE_T=/(màu|sắc|trâm|vải|lụa|gấm|hoa văn|kiểu|mẫu|quạt|son|phấn|hương liệu|xiêm|áo|chỉ thêu|phối)/i;
const TASTE_O=/(^màu |màu (hồng|xanh|đỏ|trắng|vàng|ngà|tím|lam|biếc|trầm|tươi|nhạt|thiên thanh)|^chọn (màu|cây trâm|cây |chiếc trâm|bộ áo|bộ |tấm vải|tấm lụa|cuộn|kiểu|mẫu|hoa|lụa|vải|trâm)|^phối |ba màu|cho đúng (màu|sắc)|cho hợp màu|cho màu|đậm xanh|kiểu (áo|tóc|của))/i;
const DECL=/^(thôi|từ chối|không (nhận|dự|giúp|đi)|để sau|im lặng|bỏ qua|mặc kệ|lánh)/i;
const sum=o=>Object.values(o||{}).reduce((a,b)=>a+(+b||0),0);
const fxOf=(g,l)=>{const k=[...Object.keys(g||{}),...Object.keys(l||{})].filter(x=>x!=="time");return k};
const hooks=(keys,extra)=>{const h=new Set();for(const k of keys){if(PERS.test(k))h.add("person");else if(ITEM.test(k))h.add("item");else if(EVID.test(k))h.add("evidence");else if(LATER.test(k))h.add("later");else if(STAT.has(k))h.add("stat");else h.add("other:"+k)}for(const e of extra||[])h.add(e);return [...h]};
const choice=(text,g,l,extra)=>{const k=fxOf(g,l);return{text:String(text||"").slice(0,90),gain:g||{},loss:l||{},keys:k,hooks:hooks(k,extra),sg:sum(g),sl:sum(l),decl:DECL.test(String(text||"").trim())}};
const rows=[];
const judge=(r)=>{const ch=r.choices;const nofx=ch.filter(c=>!c.keys.length&&!c.decl);r.nofx=nofx.length;
 const tasteHead=TASTE_T.test(r.title+" "+(r.prompt||""));const tasteOpts=ch.filter(c=>TASTE_O.test(c.text)).length;
 const tokenOnly=ch.every(c=>c.hooks.every(h=>h==="stat"||h==="person"&&false));
 const realHook=ch.some(c=>c.hooks.some(h=>h==="item"||h==="evidence"||h==="later"))||(r.object&&r.object.real);
 r.tasteN=tasteOpts;r.taste=tasteOpts>=2&&ch.length>=2;
 r.tokenOnly=tokenOnly;
 if(ch.length&&nofx.length===ch.filter(c=>!c.decl).length&&nofx.length)r.verdict="CUT";
 else if(r.taste&&!realHook)r.verdict="CUT";
 else if(r.taste)r.verdict="FIX";
 else if(nofx.length)r.verdict="FIX";
 else r.verdict="KEEP";
 r.why=[nofx.length?nofx.length+" choice(s) with no fx":"",r.taste?"taste pick ("+tasteOpts+" colour/pin/cloth picks"+(tokenOnly?", token stats only":"")+")":""].filter(Boolean).join("; ");
 rows.push(r)};
const stances=(o)=>Object.entries(o||{}).map(([k,v])=>choice(v&&v.text||k,v&&v.gain,v&&v.loss));
// j7 / j68 / j71 / jw : stance seeds
for(const [pool,L] of [["J7SEEDS",typeof J7SEEDS!=="undefined"?J7SEEDS:[]],["J68SEEDS",typeof J68SEEDS!=="undefined"?J68SEEDS:[]],["J71SEEDS",typeof J71SEEDS!=="undefined"?J71SEEDS:[]],["JWSEEDS",typeof JWSEEDS!=="undefined"?JWSEEDS:[]]]){
 for(const e of L){if(!e||!e.stances)continue;const obj=e.incident&&e.incident.object||e.object;
  judge({pool,id:e.id,title:(e.title||e.slug||e.incident&&e.incident.text||e.text||"").slice(0,90),prompt:(e.incident&&e.incident.text||e.text||"").slice(0,160),choices:stances(e.stances),object:obj?{name:obj.name||obj,real:!!(obj.owner&&obj.trace)}:null})}}
// j72 việc nhờ seeds: offer (accept / decline) + every pick step, normalised by the engine
if(typeof J72SEEDS!=="undefined")for(const e of J72SEEDS){const picks=(e.steps||[]).filter(s=>s.t==="pick");
 const base={pool:"J72SEEDS",title:(e.title||"").slice(0,90),object:e.object?{name:e.object.name,real:false}:null};
 if(!picks.length){judge(Object.assign({id:e.id,prompt:(e.ask||"").slice(0,160),choices:[choice("Nhận việc",(e.ok||{}).gain,(e.ok||{}).loss),choice("Từ chối",{}, (e.no||{}).loss)]},base));continue}
 picks.forEach((s,si)=>{let opts=s.opts;try{if(typeof j72cOpt==="function")opts=s.opts.map(o=>Object.assign({},o,j72cOpt(o,e.tier)||{}))}catch(x){}
  judge(Object.assign({id:e.id+"#pick"+si,prompt:(s.n||"")+" — "+(e.ask||"").slice(0,120),choices:opts.map(o=>choice(o.n,o.gain||(o.fx&&Object.fromEntries(Object.entries(o.fx).filter(([k,v])=>v>0))),o.loss||(o.fx&&Object.fromEntries(Object.entries(o.fx).filter(([k,v])=>v<0).map(([k,v])=>[k,-v])))))},base))})}
// road seeds
if(typeof RDCSD!=="undefined")for(const e of RDCSD){const lists=[];if(e.opts)lists.push([e.t||e.h||e.title,e.opts]);for(const k of ["c","s"])for(const x of (e[k]||[]))if(x&&x.opts)lists.push([x.h||x.t,x.opts]);
 lists.forEach(([t,op],li)=>judge({pool:"RDCSD",id:e.id+(lists.length>1?"#"+li:""),title:String(e.title||e.h||t||"").slice(0,90),prompt:String(t||"").slice(0,160),choices:op.map(o=>choice(o.n,o.gain,o.loss))}))}
// selection
if(typeof SELX_SEEDS!=="undefined")for(const k in SELX_SEEDS)for(const e of SELX_SEEDS[k])if(e.stances)judge({pool:"SELX_SEEDS."+k,id:e.id,title:(e.slug||"").slice(0,90),prompt:(e.incident&&e.incident.text||"").slice(0,160),choices:stances(e.stances),object:e.incident&&e.incident.object?{name:e.incident.object,real:!!e.incident.trace}:null});
if(typeof SELX_TESTS!=="undefined")for(const e of SELX_TESTS)if(e.options)judge({pool:"SELX_TESTS",id:e.id,title:(e.prompt||e.cue||"").slice(0,90),prompt:(e.incident||e.prompt||"").slice(0,160),choices:e.options.map(o=>choice(o.text,o.gain,o.loss))});
// j72 hand-made templates (code effects: r / rb rewards + ok.fx)
if(typeof T72!=="undefined"){const seeded=new Set((typeof J72SEEDS!=="undefined"?J72SEEDS:[]).map(x=>x.id));for(const e of T72){if(!e||seeded.has(e.id)||/^j72c/.test(e.id||""))continue;(e.s||[]).forEach((s,si)=>{if(!s.ch||s.ch.length<2)return;
 judge({pool:"T72(hand)",id:e.id+"#s"+si,title:String(e.t||e.id).slice(0,90),prompt:String(s.n||"").slice(0,160),choices:s.ch.map(c=>{const g={},l={};for(const [k,v] of Object.entries(c.c||{}))if(v<0)l[k]=-v;else g[k]=v;for(const [k,v] of Object.entries(c.w||{}))g[k]=(g[k]||0)+v;const x=[];if(c.fn)x.push("code");if(c.p!=null)x.push("odds");if(c.r||c.rb)x.push("reward");const ch=choice(c.n,g,l,x);if(c.p!=null||c.r||c.rb)ch.keys.push("odds");if(c.fn)ch.keys.push("code");return ch})})})}}
// dialogue scenes: no choices of their own
const dl=typeof DLGS_DATA!=="undefined"?DLGS_DATA.length:0;
return {rows,dlgs:dl}})()`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.route(u=>!/^file:/.test(String(u)),r=>r.abort());
 await p.goto('file://'+GAME,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});
 const r=await p.evaluate(IN);r.pageErrors=errs;fs.writeFileSync(OUT,JSON.stringify(r));
 const c={};for(const x of r.rows){const k=x.pool;c[k]=c[k]||{CUT:0,FIX:0,KEEP:0};c[k][x.verdict]++}
 console.log(JSON.stringify(c),'dlgs',r.dlgs,'pageErr',errs.length);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
