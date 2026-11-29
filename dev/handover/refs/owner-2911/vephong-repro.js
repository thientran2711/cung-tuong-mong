/* VEPHONG-SPILL repro (owner 29/11 iPad: Càn Ninh «kn», 1 khắc left in buổi sáng, top-bar «Về phòng · hết khắc» greyed: the walk home must spill into the next buổi like every other walk, j9 walkGo).
   usage: node vephong-repro.js <index.html> [outdir]. PASS per device = label ≠ «hết khắc», button enabled, a real click → she is home (buổi may turn). */
const {chromium}=require('playwright');const path=require('path');const OUT=process.argv[3];
(async()=>{const b=await chromium.launch();let bad=0;
for(const [nm,W,H] of [["fold",755,1000],["ipad",1180,820]]){const p=await b.newPage({viewport:{width:W,height:H}});
await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForFunction(()=>typeof start==='function');await p.waitForTimeout(1500);
await p.evaluate(()=>{try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();Q.length=0;});
await p.waitForTimeout(9000);
const pre=await p.evaluate(()=>{Q.length=0;const md=document.getElementById('modal');if(md)md.hidden=true;S.place="kn";const need=BAL.time.khac-1-used;if(need>0)spend(need);try{render()}catch(e){}
 const w=homeWay();const rb=document.getElementById('k3room');return {used,khac:BAL.time.khac,buoi:S.buoi,tc:travel("kn","home"),w,btn:rb?{dis:!!(rb.disabled||rb.getAttribute('aria-disabled')==='true'||rb.classList.contains('dis')),txt:rb.textContent.trim()}:null}});
await p.waitForTimeout(800);if(OUT)await p.screenshot({path:OUT+'/vephong-'+nm+'-before.png'});
await p.evaluate(()=>{const rb=document.getElementById('k3room');if(rb)rb.click()});await p.waitForTimeout(6000);
const post=await p.evaluate(()=>({place:S.place,buoi:S.buoi,used,spill:!!window.__walkSpill,q:Q.length}));if(OUT)await p.screenshot({path:OUT+'/vephong-'+nm+'-after.png'});
const ok=pre.btn&&!/hết khắc/.test(pre.btn.txt)&&!pre.btn.dis&&post.place==="home";if(!ok)bad++;
console.log(nm,ok?"PASS":"FAIL",JSON.stringify({pre,post}).slice(0,600));await p.close()}
await b.close();console.log(bad?"FAIL":"PASS");process.exit(bad?1:0)})();
