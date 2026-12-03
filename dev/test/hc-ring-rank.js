/* HC-RING r4 test (owner OD 30/11 ~02:15Z «… phi tần hiện theo vòng nhóm theo phẩm bậc …»): Hậu cung · Phi tần ring, REAL taps, Fold 755x1000 + iPad 1180x820.
   PASS = (1) first level = one slot per phẩm bậc that has people, highest first, plate = rank word, line = real count «N người»; (2) empty ranks never stand;
   (3) her own rank's line says «bậc của ngươi»; (4) tap the front rank (focus) + «Xem từng người» → a ring of ONLY that rank's people, ≤ kitWheelMax per view
   (a rank bigger than the cap = groups of that rank first); (5) «Tất cả bậc» tab → back to the ranks; ✕ on a rank's ring → back to the ranks; no page error.
   usage: node dev/test/hc-ring-rank.js <url> [shotdir]   (HCMUT=1 → the rank level is switched off → must FAIL) */
const {chromium}=require('playwright');const boot=require('./kit-ring-boot.js');const [,,URL,OUT]=process.argv;if(OUT)require('fs').mkdirSync(OUT,{recursive:true});
const tapOK=async p=>{const c=await p.evaluate(()=>{const b=[...document.querySelectorAll('.kpk-gob')].find(b=>b.offsetParent);if(!b)return null;const r=b.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}});if(c){await p.mouse.click(c.x,c.y);await p.waitForTimeout(2500)}return !!c};/* kit «Chọn» ✓ (KIT §98 confirm v2): plaque tap lifts, ✓ runs */
(async()=>{const b=await chromium.launch();let fail=0;
for(const wh of (process.env.SIZES||"755x1000,1180x820").split(",")){const [W,H]=wh.split("x").map(Number);
 const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 const ck=(ok,msg)=>{console.log(`${wh} ${ok?"ok  ":"FAIL"} ${msg}`);if(!ok)fail++};
 await boot(p,{url:URL,hold:1});
 /* fixture: real consorts, ranks set so that one rank is empty, one rank is bigger than the Fold cap when there are enough people, her own rank has company */
 const fx=await p.evaluate(([mut,big])=>{if(mut)window.__hcRankOff=1;const L=rivals.filter(v=>v.alive&&!v.out);const plan=big?[1]:[7,5,4,4,3,1,1,1,1,1,1,1,1,1];/* no 6 / 2 / 0; HCBIG=1: one big Thường tại rank (> the Fold cap) */
  L.forEach((v,i)=>{v.queen=false;v.rank=Math.min(6,plan[i%plan.length])});if(L[0]){L[0].rank=6;L[0].queen=true}if(L[2]&&S.rank<6)L[2].rank=S.rank;/* her rank has company; S.rank itself is NOT changed (a rank change plays the promotion scroll) */if(!big&&L.length>6)L[L.length-1].out=true;/* one in lãnh cung → her own slot after the ranks */
  window.__kringOff=0;try{kitRing.close(true)}catch(e){}tab='rv';render();return {n:L.length,cap:kitWheelMax()}},[!!process.env.HCMUT,!!process.env.HCBIG]);
 await p.waitForTimeout(2500);
 const lv1=await p.evaluate(()=>{const R=kitRing.cur;if(!R||!R.o.groups)return null;const want={};(window.__kringPG.rv.items||[]).forEach(t=>{const v=t.p;if(!rivals.includes(v))return;const k=!v.alive?-3:v.out?-2:(v.queen?RANKS.length-1:v.rank);want[k]=(want[k]||0)+1});
  return {g:R.o.groups.map(G=>({name:G.name,line:G.line,shown:G.people.length})),want,names:Object.assign({'-2':'Lãnh cung','-3':'Đã khuất'},RANKS.map(r=>r.n)),my:RANKS[S.rank].n,show:BAL.hcring.rankShow,
   plates:R.slots.map(s=>[...s.querySelectorAll(':scope>.kring-tg')].map(t=>t.textContent.trim()).join("|"))}});
 ck(!!lv1,`rank level opens on the Phi tần tab (${fx.n} consorts, cap ${fx.cap})`);if(!lv1){await ctx.close();continue}
 const wantRanks=Object.keys(lv1.want).map(Number).sort((a,b)=>b-a);
 const exp=wantRanks.map(k=>lv1.names[k]);const got=lv1.g.map(g=>g.name);
 const merged=got.length<exp.length;ck(merged?got.length===fx.cap:JSON.stringify(got)===JSON.stringify(exp),`one slot per rank with people, high → low: ${got.join(" · ")}${merged?" (merged to the cap)":""}`);
 ck(Object.keys(lv1.names).filter(k=>!lv1.want[k]).every(k=>!got.includes(lv1.names[k])),`empty ranks hidden (${Object.keys(lv1.names).filter(k=>!lv1.want[k]).map(k=>lv1.names[k]).join(", ")})`);
 ck(lv1.g.every(g=>{const ks=Object.keys(lv1.names).filter(k=>g.name.split(" – ").includes(lv1.names[k]));const sum=ks.reduce((a,k)=>a+(lv1.want[k]||0),0);return new RegExp("^"+sum+" người").test(g.line)}),`counts = real people per rank: ${lv1.g.map(g=>g.name+" "+g.line).join(" / ")}`);
 ck(lv1.g.filter(g=>/bậc của ngươi/.test(g.line)).map(g=>g.name).join()===lv1.my,`her rank marked (${lv1.my})`);
 ck(lv1.g.every(g=>g.shown<=lv1.show),`≤ ${lv1.show} figures per rank slot`);
 ck(lv1.plates.every((t,i)=>lv1.g[i].shown===1||t===lv1.g[i].name),`rank plate = the rank word`);
 if(OUT)await p.screenshot({path:`${OUT}/${wh}-1-ranks.jpg`,type:'jpeg',quality:70});
 /* real taps: turn to the biggest rank, tap the front figure, tap «Xem từng people» */
 const big=lv1.g.reduce((m,g,i)=>parseInt(g.line)>parseInt(lv1.g[m].line)?i:m,0);
 for(const gi of [big,lv1.g.findIndex(g=>/bậc của ngươi/.test(g.line))]){
  if(gi<0)continue;
  await p.evaluate(gi=>kitRing.turnTo(gi),gi);await p.waitForTimeout(900);
  const fr=await p.evaluate(()=>{const R=kitRing.cur;const N=R.slots.length;const k=kitRing.front();const s=R.slots[k];const m=s.__g.members[0];const r=m.el.getBoundingClientRect();return {k,x:r.left+r.width/2,y:r.top+r.height*.55,name:R.o.groups[s.__g.gi].name,gi:s.__g.gi}});
  await p.mouse.click(fr.x,fr.y);await p.waitForTimeout(1800);
  const pl=await p.evaluate(()=>{const b=[...document.querySelectorAll('.kpk .kpk-b,.kpk button')].find(b=>/Xem từng người/.test(b.textContent)&&b.offsetParent);if(!b)return null;const r=b.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}});
  ck(!!pl,`focus on «${fr.name}» shows «Xem từng người»`);if(!pl)continue;
  if(OUT)await p.screenshot({path:`${OUT}/${wh}-2-focus-${fr.gi}.jpg`,type:'jpeg',quality:70});
  await p.mouse.click(pl.x,pl.y);await p.waitForTimeout(700);ck(await tapOK(p),`«Xem từng người» lifts → ✓ runs`);
  let lv2=await p.evaluate(()=>{const R=kitRing.cur;if(!R)return null;return {groups:!!R.o.groups,ppl:R.list.map(x=>{const v=x.p.hcRef||x.p.ref||x.p;return rivals.includes(v)?(!v.alive?-3:v.out?-2:(v.queen?RANKS.length-1:v.rank)):-9}),tabs:[...R.L.querySelectorAll('.kring-tabs .pct')].map(b=>b.textContent),
   gn:R.o.groups?R.o.groups.map(g=>g.name+" "+g.line):[]}});
  const rk=Object.keys(lv1.names).filter(k=>fr.name.split(" – ").includes(lv1.names[k])).map(Number);
  if(lv2&&lv2.groups){ck(lv2.gn.length>1&&lv2.ppl.every(k=>rk.includes(k)),`rank bigger than the cap → its own groups: ${lv2.gn.join(" / ")}`);if(OUT)await p.screenshot({path:`${OUT}/${wh}-3-rankgroups.jpg`,type:'jpeg',quality:70});
   await p.evaluate(()=>{const R=kitRing.cur;R.rot=0});const f2=await p.evaluate(()=>{const R=kitRing.cur;const s=R.slots[0];const r=s.__g.members[0].el.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height*.55}});
   await p.evaluate(()=>kitRing.focus());await p.waitForTimeout(1800);const pl2=await p.evaluate(()=>{const b=[...document.querySelectorAll('.kpk .kpk-b,.kpk button')].find(b=>/Xem từng người/.test(b.textContent)&&b.offsetParent);if(!b)return null;const r=b.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}});
   if(pl2){await p.mouse.click(pl2.x,pl2.y);await p.waitForTimeout(700);await tapOK(p)}
   lv2=await p.evaluate(()=>{const R=kitRing.cur;if(!R)return null;return {groups:!!R.o.groups,ppl:R.list.map(x=>{const v=x.p.hcRef||x.p.ref||x.p;return rivals.includes(v)?(!v.alive?-3:v.out?-2:(v.queen?RANKS.length-1:v.rank)):-9}),tabs:[...R.L.querySelectorAll('.kring-tabs .pct')].map(b=>b.textContent)}})}
  ck(lv2&&!lv2.groups&&lv2.ppl.length>0&&lv2.ppl.every(k=>rk.includes(k))&&lv2.ppl.length<=fx.cap,`«${fr.name}» ring = only that rank: ${lv2?lv2.ppl.length:0} people (cap ${fx.cap})`);
  if(OUT)await p.screenshot({path:`${OUT}/${wh}-4-rank-${fr.gi}.jpg`,type:'jpeg',quality:70});
  ck(lv2&&lv2.tabs.includes("Tất cả bậc"),`«Tất cả bậc» tab shown (${lv2?lv2.tabs.join(" · "):""})`);
  const tb=await p.evaluate(()=>{const b=[...document.querySelectorAll('.kring-tabs .pct')].find(b=>b.textContent==="Tất cả bậc"&&b.offsetParent);if(!b)return null;const r=b.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,fit:r.right<=innerWidth+.5&&r.left>=-.5}});
  ck(tb&&tb.fit,`«Tất cả bậc» tab inside the screen`);
  if(tb){await p.mouse.click(tb.x,tb.y);await p.waitForTimeout(2500)}
  const back=await p.evaluate(()=>{const R=kitRing.cur;return !!(R&&R.o.groups&&R.o.groups.some(g=>/người/.test(g.line)&&RANKS.some(r=>g.name.split(" – ").includes(r.n))))});ck(back,`«Tất cả bậc» → back to the ranks`)}
 /* ✕ on a rank's ring → the ranks again */
 if(!(await p.evaluate(()=>!!(HCR.rankSet&&HCR.rankSet.length)))){ck(false,`rank set missing`);await ctx.close();continue}
 await p.evaluate(()=>{HCR.rk.rv=HCR.rankSet.slice().sort((a,b)=>a.L.length-b.L.length)[0].id;HCR.chunk.rv=null;kitRing.close(true);render()});await p.waitForTimeout(2500);
 const x=await p.evaluate(()=>{const b=kitRing.cur&&kitRing.cur.x.querySelector('button');if(!b)return null;const r=b.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,g:!!kitRing.cur.o.groups}});
 ck(x&&!x.g,`smallest rank's ring opens`);if(x){await p.mouse.click(x.x,x.y);await p.waitForTimeout(2500)}
 ck(await p.evaluate(()=>!!(kitRing.cur&&kitRing.cur.o.groups&&HCR.rk.rv==null)),`✕ → back to the ranks`);
 /* the other Hậu cung tabs keep their own ring (no rank level): Chí tôn · Cung nhân */
 for(const k of ['court','staff']){await p.evaluate(k=>{kitRing.close(true);tab=k;render()},k);await p.waitForTimeout(2500);const o=await p.evaluate(()=>{const R=kitRing.cur;return R?{hc:R.hc,rank:!!(R.o.groups&&R.o.groups.some(g=>/bậc của ngươi/.test(g.line||'')))}:null});ck(o&&o.hc===k&&!o.rank,`${k} tab → its own ring, no rank level`)}
 ck(!errs.length,`page errors ${JSON.stringify(errs)}`);await ctx.close()}
await b.close();console.log(fail?`FAIL ${fail}`:"PASS");process.exit(fail?1:0)})();
