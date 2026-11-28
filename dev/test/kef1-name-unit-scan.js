/* kef1-name-unit-scan (D-PS-gift, law 11 scan for the «Biếu quà làm lành» Fold/iPad overflow ticket): a row item «<person> <stat> N»
   (e.g. «Phùng Dung Âm bớt ghen 8») passes kaUnit (j63, K-EF-UNIT: ≤28 letters → .kef1 = ONE nowrap unit) on the BARE name; jaudit
   kitRankNamePaint then paints the rank title in front («Thường tại Phùng Dung Âm bớt ghen 8», 35+) and the unit stays nowrap → it runs past the
   option card's right edge (the gain hidden). Counts, for every living person × common stat patterns, how many units become longer than the unit
   limit after the title paint.   usage: node dev/test/kef1-name-unit-scan.js [root] [save.json]   exit 1 when any painted unit is too long */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'../..'));
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block',hasTouch:true});
await ctx.route('http://localhost:8818/**',r=>{const u=new URL(r.request().url());const f=path.join(ROOT,decodeURIComponent(u.pathname));if(!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});return r.fulfill({status:200,body:fs.readFileSync(f),contentType:/\.html$/.test(f)?'text/html':'application/octet-stream'})});
const p=await ctx.newPage();await require(ROOT+'/dev/test/lib/kopts').install(p);const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8818/index.html');await p.waitForFunction(()=>typeof mkP==='function',null,{timeout:240000});await p.waitForTimeout(1500);
const t=fs.readFileSync((process.argv[3]||require('path').join(ROOT,'dev/handover/fixtures/save-growth/y05-ncBtuc-035.json')),'utf8');
await p.evaluate(t=>{localStorage.clear();try{REC.tour='done';REC.asked=1;saveRec()}catch(e){}localStorage.setItem(SK(3),t);SLOT=3;const d=loadSlot(3);quiet=true;d.tab='act';deser(d);quiet=false;document.getElementById('title').hidden=true;try{deal()}catch(e){}S.mg=null;Q.length=0;document.getElementById('modal').hidden=true;S.bac=400;render()},t);
await p.waitForTimeout(3000);await p.evaluate(()=>document.querySelectorAll('#kload,.kfgain,#kroul,#klife').forEach(e=>e.remove()));
const X=await p.evaluate(()=>{const pats=['{n} bớt ghen 8','{n} bớt oán 5','{n} thiện cảm +25','{n} thù −6','{n} ghen +10'];const L=rivals.filter(v=>v&&v.name&&v.alive!==false);let unit=0,long=0;const ex=[];
 for(const v of L)for(const p of pats){const bare=p.replace('{n}',v.name);if(!kaUnit(bare))continue;unit++;let painted=bare;try{painted=p.replace('{n}',kitTitled(rkName(v),v.name))}catch(e){painted=rkName(v)+' '+bare}if(painted.length>28){long++;if(ex.length<8)ex.push(painted)}}
 return {people:L.length,unit,paintedLong:long,ex}});console.log(JSON.stringify(X));console.log(X.paintedLong?'FAIL: '+X.paintedLong+' name+stat units longer than the K-EF-UNIT limit after the rank paint (nowrap overflow)':'PASS');process.exitCode=X.paintedLong?1:0;
await b.close()})();
