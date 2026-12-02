/* night-tray scan (review/night-tray, owner 29/11 iPad: her card was NOT on the «Hoàng thượng lật thẻ bài» tray — her kỳ nguyệt sự just reported —
   yet the notice said «Thẻ bài của ngươi được lật. Hoàng thượng chọn ngươi hầu đêm nay»). LUẬT SỬA CẢ NHÓM: every lật-thẻ tray / notice / night-pick
   text of the 10-night ledger, seeded lives, her kỳ nguyệt tuần included. Per played flip (real days, nextBuoi to the commit):
   A  law 6 (Kính sự phòng book is real): she is never drawn on a day of her own cycle (true report), on ANY night of the tuần
   B  the tray = the PLAYED night: the turned card is on the tray; every woman whose cycle covers the played day is off it; a woman in her
      cycle tuần whose cycle does NOT cover the played day (and who can serve) is ON it
   C  her card turned ⇒ her card is on the tray (the owner's case: tray and notice never disagree)
   D  the notice / caption name the played night ("đêm ngày 21" / "đêm mồng 5"), never a bare «đêm nay» / «tối nay»
   usage: node dev/test/night-tray-scan.js <url> [lives=6] [days=18]   (exit 0 = all pass; prints a per-check count table) */
const {chromium}=require('./lib/boot-life').pw(require('playwright'))/* boot-life: every life starts sync (__lifeStart, lib/boot-life.js) */;const [,,URL,NL,ND]=process.argv;const LIVES=+NL||6,DAYS=+ND||18;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'});
 await ctx.addInitScript(()=>{let a=20261129;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(0);
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof ldRoll==='function',null,{timeout:0});await p.waitForTimeout(1500);
 const R=await p.evaluate(([LIVES,DAYS])=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}window.__bot=1;
  const C={days:0,ldOff:0,noWhy:0,dead:0,flipsAll:0,flips:0,herCyc:0,A:0,B1:0,B2:0,B3:0,C:0,D:0,herPick:0,herPickInCycTuan:0,npcCycOff:0,npcCycOn:0};const bad=[];const ent=w=>w==="me"?S:rivals.find(v=>v.id===w);
  const strip=h=>String(h||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
  const drain=()=>{for(let n=0;n<80&&Q.length;n++){const m=Q[0];const o=m.opts||m.o;if(o&&o.length){let i=m.pid==="nfch"?o.findIndex(x=>x.n==="Thôi"):m.pid==="cyrep"?0:o.findIndex(x=>!/Cáo bệnh|Tiến cử|Thôi/.test(x.n||""));if(i<0)i=0;try{chooseM(i)}catch(e){Q.shift()}if(Q[0]===m)Q.shift()}else Q.shift();S.mg=0}};
  for(let life=0;life<LIVES;life++){for(let i=0;i<60;i++){__lifeStart();if(!isSrv()&&!(typeof isKc==="function"&&isKc()))break}Q.length=0;S.age=20;S.preg=0;S.pregUnk=0;
   /* she is the Emperor's favourite (as on the owner's iPad: her card often turned), so her cycle tuần is tested every month */
   const nc=nightCh;nightCh=function(q){q=q||S;const c=nc.apply(this,arguments);return q===S?(c>0?c*(life%2?50:8):0):c};
   const seen={};const chk=()=>{try{if(!S.nightWhy||seen[S.nightWhy.wk]||S.nightWhy.wk!==wk())return;seen[wk()]=1;C.flipsAll++;const d=S.nightWhy,L=ldNow();if(!ldOn())C.ldOff++;if(!d||d.wk!==wk()){C.noWhy++;return}if(!L||!(L.p>=0))return;const pe=L.days[L.p];if(!pe)return;
     C.flips++;const deck=cfDeckOf(d),cd=cycleDaysOf(S,null,0)||[],lie=S.cyb&&S.cyb.lie===wk(),me=deck.find(c=>c.id==="me");const inT=cd.some(x=>x>wk()%3*0+0&&Math.floor((x-1)/10)===S.tuan);
     if(inT&&!lie)C.herCyc++;
     /* A */ if(!lie&&L.days.some(e=>e.w==="me"&&cd.includes(e.d))){C.A++;bad.push({k:"A",life,wk:wk(),cd,days:L.days.filter(e=>e.w==="me").map(e=>e.d)})}
     const plan=typeof cfPlanOf==="function"?cfPlanOf():{pick:d.pick,turned:d.flip0||d.pick};const tc=deck.find(c=>c.id===plan.turned);
     /* B1 */ if(plan.turned&&(!tc||tc.bar)){C.B1++;bad.push({k:"B1 turned card off the tray",life,wk:wk(),turned:plan.turned,day:pe.d,cd:plan.turned==="me"?cd:null})}
     for(const c of deck){const q=c.p;const qd=cycleDaysOf(q,null,0)||[];const ql=q===S?lie:false;if(ql||!qd.length)continue;const tuanCyc=qd.some(x=>Math.floor((x-1)/10)===S.tuan);if(!tuanCyc)continue;
      if(qd.includes(pe.d)){if(!c.bar){C.B2++;bad.push({k:"B2 cycle-day card on the tray",life,id:c.id,day:pe.d,qd})}}
      else{let w=0;try{const t=S.tuan,u=S.turn;w=(d.rows.find(x=>x.id===c.id)||{}).w}catch(e){}
       if(q!==S)C.npcCycOff++;if(c.bar&&!(q.preg||q.confined||q.ill||q.block||(typeof illOf==="function"&&illOf(q)))&&(q===S?true:w>0||true)){/* barred only by the whole-tuần cycle read */const why=(d.rows.find(x=>x.id===c.id)||{}).reasons||[];if(why.some(x=>x.k==="cyc")||!(w>0)){C.B3++;bad.push({k:"B3 off-cycle night, card off the tray",life,id:c.id,day:pe.d,qd,w})}}}}
     if(plan.turned==="me"){C.herPick++;if(inT)C.herPickInCycTuan++;if(!me||me.bar){C.C++;bad.push({k:"C her card turned, not on the tray",life,wk:wk(),day:pe.d,cd})}}
     /* D */ if(plan.turned){const nm=`${pe.d<=10?"mồng ":"ngày "}${pe.d}`;let t="";try{t=typeof cfResHTML==="function"?strip(cfResHTML(plan,plan)):""}catch(e){}
      if(!t||!t.includes("đêm "+nm)&&!t.includes("Đêm "+nm)||/đêm nay|tối nay/i.test(t)){C.D++;if(bad.filter(x=>x.k==="D").length<3)bad.push({k:"D",day:pe.d,t:t.slice(0,160)})}}
    }catch(e){bad.push({k:"err",e:String(e)})}};
   try{for(let d=0;d<DAYS;d++){const w=wk();for(let g=0;g<14&&wk()===w;g++){drain();chk();S.toMorning=0;used=4;S.buoi=B4L;nextBuoi();chk()}drain();S.preg=0;S.pregUnk=0;C.days++;if(S.dead){C.dead++;break}}}
   finally{nightCh=nc}}
  return{C,bad:bad.slice(0,12)}},[LIVES,DAYS]);
 const C=R.C;const rows=[["A she is drawn on her own cycle day (any night)",C.A],["B1 the turned card is not on the tray",C.B1],["B2 a cycle-day card is on the tray",C.B2],["B3 off-cycle night of a cycle tuần: card wrongly off",C.B3],["C her card turned but not on the tray (owner case)",C.C],["D notice does not name the night / says «đêm nay»",C.D]];
 console.log(JSON.stringify({days:C.days,dead:C.dead,flipsAll:C.flipsAll,ldOff:C.ldOff,noWhy:C.noWhy}));console.log(`flips ${C.flips} · her cycle tuần ${C.herCyc} · her card turned ${C.herPick} (in her cycle tuần ${C.herPickInCycTuan})`);
 for(const [k,v] of rows)console.log(`${v?"FAIL":"PASS"} ${String(v).padStart(4)}  ${k}`);
 if(R.bad.length)console.log("samples:",JSON.stringify(R.bad).slice(0,1500));
 console.log("page errors:",errs.length,errs.slice(0,3).join(" | "));await b.close();process.exit(rows.some(r=>r[1])||errs.length||!C.herPickInCycTuan?1:0)})();
