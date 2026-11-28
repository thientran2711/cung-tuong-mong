/* dev/test/flight-save.js — FLIGHT-OFFLINE A2 (owner flight 29/11): a sổ left by an OLD build (plain JSON ~5.1 M chars, never saved again since the
   packed «CTMZ» save landed) fills the site store; the life she plays in ANOTHER sổ can then never be written (QuotaExceededError → every save lost).
   Fix (j6 slotPut): on a refused write, every other big plain store is packed in place (lossless) and the write is tried once more.
   Checks (Fold profile, direct mode, pictures blocked):
     A  old plain save in Ô 2 (padded so the site store is ~5.235 M chars) → new life in Ô 1 → save(): Ô 1 lands (CTMZ), Ô 2 still gives back the SAME text
     B  old plain save in Ô 1 itself (5.235 M) → «Tiếp tục kiếp này» → save(): Ô 1 lands packed, smaller, loads back
     C  the same as A for an old co-op week copy (ctm-coop-wk) instead of Ô 2
   usage: node dev/test/flight-save.js [plain-save.json]   (default: the 5.13 M-char Ô 1 of robot life flight2-s2h, from the handover branch)
          CTM_ROOT=<built root> to run another build (LIVE: the main checkout) — LIVE is expected to FAIL A and C. exit 1 on a fail. */
const {chromium}=require('playwright');const D=require('./lib/device');const fs=require('fs'),path=require('path'),{execSync}=require('child_process');
let fails=0;const ok=(c,m,x)=>{console.log((c?'PASS ':'FAIL ')+m+(x!==undefined?' · '+JSON.stringify(x):''));if(!c)fails++};
function plainSave(){const f=process.argv[2];if(f){const d=JSON.parse(fs.readFileSync(f,'utf8'));return d.ls?d.ls['hclh-save-v2-1']:JSON.stringify(d)}
 const t=execSync('git -C '+JSON.stringify(__dirname)+' show origin/claude/cung-tuong-mong-handover-hj0h8w:dev/handover/robot/flight2-s2h-final-ckpt/flight2-s2h.ckpt.json',{maxBuffer:64<<20}).toString();
 return JSON.parse(t).ls['hclh-save-v2-1']}
const TOTAL=5235000;
(async()=>{const PLAIN=plainSave();ok(PLAIN[0]==='{'&&PLAIN.length>4e6,'old plain save read',PLAIN.length);
 const srv=await D.serveRoot();const b=await chromium.launch();const ctx=await D.newDeviceContext(b,'fold',{serviceWorkers:'block'});
 await ctx.route(/\.(webp|png|jpg|mp3|mp4|webm|ogg)(\?|$)/,r=>r.abort());await ctx.route(/workers\.dev|googleapis|gstatic/,r=>r.abort());
 const p=await ctx.newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,140)));
 const open=async()=>{await D.openDirect(p,srv.url);await p.waitForFunction(()=>typeof start==='function'&&typeof save==='function'&&typeof slotGet==='function',null,{timeout:120000});await p.waitForTimeout(800)};
 /* put the old store as an old build left it: plain text padded so the whole site store is TOTAL chars */
 const plant=(key,plain,total)=>p.evaluate(([key,plain,total])=>{localStorage.clear();const o=JSON.parse(plain);let used=0;
   const s0=JSON.stringify(o);o.zpad='';const pad=Math.max(0,total-key.length-s0.length-10);o.zpad='Thẩm Lữ Sương · '.repeat(Math.ceil(pad/16)).slice(0,pad);
   const s=JSON.stringify(o);try{localStorage.setItem(key,s)}catch(e){return {err:String(e.name)}}for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);used+=k.length+localStorage.getItem(k).length}return {len:s.length,used}},[key,plain,total]);
 const store=()=>p.evaluate(()=>{const r={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);r[k]=localStorage.getItem(k).length}return r});
 const newLifeSave=()=>p.evaluate(async()=>{SLOT=1;try{start()}catch(e){return {err:'start '+e.message}}for(let i=0;i<100&&!(window.S&&S.name);i++)await new Promise(r=>setTimeout(r,100));
   let err=null;try{save()}catch(e){err=e.name}const v=localStorage.getItem('hclh-save-v2-1');return {err,slot1:v?v.slice(0,4)+':'+v.length:null,name:S&&S.name}});
 for(const [tag,key] of [['A','hclh-save-v2-2'],['C','ctm-coop-wk']]){await open();const pl=await plant(key,PLAIN,TOTAL);await p.reload();await open();
  const before=await p.evaluate(k=>localStorage.getItem(k),key);const r=await newLifeSave();const after=await store();
  ok(!!r.slot1&&r.slot1.startsWith('CTMZ'),tag+' old plain '+key+' ('+pl.len+' chars, store '+pl.used+') → new life in Ô 1 is written',r);
  const back=await p.evaluate(k=>{const v=localStorage.getItem(k);return typeof slotDec==='function'?slotDec(v):v},key);
  ok(back===before,tag+' the old '+key+' gives back the exact same text (nothing lost)',{stored:after[key],plain:before&&before.length})}
 await open();const pl=await plant('hclh-save-v2-1',PLAIN,TOTAL);await p.reload();await open();
 const r2=await p.evaluate(async()=>{const d=loadSlot(1);if(!d)return {err:'loadSlot null'};const bt=document.querySelector('[data-load="1"]');if(!bt)return {err:'no load button'};bt.click();await new Promise(r=>setTimeout(r,1500));
   let err=null;try{save()}catch(e){err=e.name}const v=localStorage.getItem('hclh-save-v2-1');const d2=loadSlot(1);return {err,head:v&&v.slice(0,4),len:v&&v.length,name:S&&S.name,back:d2&&d2.S&&d2.S.name}});
 ok(r2.head==='CTMZ'&&r2.len<pl.len&&r2.back===r2.name,'B old plain Ô 1 ('+pl.len+') loads, re-saves packed and loads back',r2);
 ok(!pe.length,'no page error',pe.slice(0,3));
 await b.close();srv.close();console.log(fails?'FAIL '+fails:'ALL PASS');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(1)});
