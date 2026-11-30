/* f-core (seat (c) CORE find-ability, owner OD 30/11 ~08:05Z + START_CORE law 2 «CORE FEATURES FIRST … ≤2 taps from home»; BTN-COUNT v2.2):
   REACH only — the same option objects, same BAL cost / odds / result, dealt as Hành sự cards (1 tap from home):
     1 «Xem sổ thị tẩm» (was Kính sự phòng › Tổng quản only, ≥6 taps) is in the deck; tapping it writes the real book line (each rival's nights + hers)
     2 «Hỏi sở thích Hoàng thượng» is in the deck while a like is unknown; tapping it pays BAL.ag.cx2.likes.c and learns one like (K) or rolls a fail
     3 «Bài thuốc dễ thụ thai» (was Thái y viện only, ≥4 taps) is in the deck while not pregnant; tapping it pays BAL.ag.cx2.fert.c and sets S.fert = BAL.ag.cx2.fert.m
        and the card's lock follows Cầu tự (S.fert>0 → greyed with its reason) — not dealt while pregnant
     4 ACT = A PLACE: the three cards walk her to the place (ksp / tyv), the act price holds the trip
     5 the always-grey Hoàng thượng plaque «Chặn ngự giá» (jnf.js:74 dead) is gone (OD L2914); the night choice stays in the card-flip card (OD L1479)
     6 an old save (no new field) loads and deals the same cards
   usage: node dev/test/f-core.js <url of dev/index.html>   (exit 0 = all pass) */
const {chromium}=require('playwright');const [,,URL]=process.argv;
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(0);
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deal==='function',null,{timeout:0});await p.waitForTimeout(2000);
 const R=await p.evaluate(async()=>{const R={};const ok=(k,c,info)=>{R[k]={pass:!!c,info}};
  for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;window.__bot=1;document.getElementById('title').hidden=true;
  for(let i=0;i<60;i++){start();if(!isSrv()&&!(typeof isKc==="function"&&isKc())&&!S.out)break}Q.length=0;S.preg=0;S.fert=0;S.pray=0;S.bac=500;S.suc=100;S.buoi=0;used=0;
  const cardOf=n=>{deal();return deck.findIndex(a=>a&&a.n===n)};
  /* 1 */let i=cardOf("Xem sổ thị tẩm");let pl0=S.place;
  let __bk=false,bkh="";if(i>=0){act(i);const m=Q.find(m=>m&&m.t==="Xem sổ thị tẩm");bkh=m?String(m.h).replace(/<[^>]+>/g," ").replace(/\s+/g," "):"";Q.length=0;try{render()}catch(e){}Q.length=0;__bk=/Sổ thị tẩm/.test(bkh)&&/Ngươi.{0,40}Sủng \d+/.test(bkh)&&/\d+ đêm tháng này/.test(bkh);Q.length=0}const L=(S.logs||[]).map(x=>String(x).replace(/<[^>]+>/g,"")).join("\n");
  ok("1 Xem sổ thị tẩm dealt + real book panel",i>=0&&__bk,{i,panel:bkh.slice(0,200)});
  ok("4a Xem sổ thị tẩm walks her to Kính sự phòng",S.place==="ksp",{from:pl0,to:S.place});
  /* 2 */goTo("home");used=0;S.buoi=0;const unk=Object.keys(LIKES).filter(k=>!S.emp.known[k]).length;i=cardOf("Hỏi sở thích Hoàng thượng");
  const b0=S.bac,s0=S.suc,k0=Object.keys(LIKES).filter(k=>S.emp.known[k]).length;if(i>=0){act(i);Q.length=0}
  const k1=Object.keys(LIKES).filter(k=>S.emp.known[k]).length,c=BAL.ag.cx2.likes.c;
  ok("2 Hỏi sở thích dealt (likes unknown) + pays its BAL cost",unk>0?i>=0&&(c.bac?S.bac===b0+c.bac:true):i<0,{unk,i,bac:[b0,S.bac],cost:c,known:[k0,k1]});
  /* 3 */goTo("home");used=0;S.buoi=0;S.fert=0;i=cardOf("Bài thuốc dễ thụ thai");const b1=S.bac;if(i>=0){act(i);Q.length=0}const F=BAL.ag.cx2.fert;
  ok("3a Bài thuốc dealt + S.fert = BAL months + bạc paid",i>=0&&S.fert===F.m&&S.bac===b1+(F.c.bac||0),{i,fert:S.fert,m:F.m,bac:[b1,S.bac],cost:F.c});
  ok("4b Bài thuốc walks her to Thái y viện",S.place==="tyv",{to:S.place});
  goTo("home");used=0;S.buoi=0;deal();const a3=deck.find(a=>a&&a.n==="Bài thuốc dễ thụ thai"),src=talkOpts({kind:"ty"}).find(a=>a&&a.n==="Bài thuốc dễ thụ thai");
  ok("3b the card is the SAME option as at Thái y viện (cost, odds, line)",a3&&src&&JSON.stringify(a3.c)===JSON.stringify(src.c)&&a3.o===src.o&&a3.x===src.x,{card:a3&&[a3.c,a3.o,a3.x],src:src&&[src.c,src.o,src.x]});
  S.preg=2;S.hidden=false;deal();ok("3c not dealt while pregnant",!deck.some(a=>a&&a.n==="Bài thuốc dễ thụ thai"),{});S.preg=0;
  /* 5 */let A=[];try{A=talkOpts({kind:"emp"})}catch(e){}const names=A.map(a=>a&&a.n);
  ok("5 no dead «Chặn ngự giá» on the Hoàng thượng pop-up (not his flipped night)",!names.includes("Chặn ngự giá"),{names});
  ok("5b the night choice still lives in the flip card (jnf showChoice present)",typeof nfOdds==="function",{});
  /* 7 MEET: «Tìm gặp» on the Hoàng thượng card (a yết kiến place) → granted → arrival cards closed → his pop-up opens, the grant line first */
  let r7={};try{goTo("home");Q.length=0;used=0;S.buoi=0;popIdx=null;S.where=S.where||{};const PL=(typeof PLACES!=="undefined"?PLACES.map(x=>x.k||x):[]).concat(["thu","ntp","dtd","vuon","cc"]);const k=PL.find(x=>{S.where.emp=x;const st=accState(x)||{};return st.ask==="yk"&&!st.empAway})||null;if(k)S.where.emp=k;
   window.__accStay=1;const ao=accAskO;accAskO=()=>100;const b=document.createElement("button");b.dataset.acask=k;document.body.appendChild(b);
   b.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true}));const mt=JSON.stringify(AMV.meet);const u0=used;accAsk(k);const q1=Q.map(m=>m.t+"|"+m.btn).join(";");accAskO=ao;b.remove();
   await new Promise(r=>setTimeout(r,300));let g=0;while(Q.length&&g++<10){const m=Q[0];if(m.opts&&m.opts.length){const i=m.opts.findIndex(o=>/Thôi|Bỏ qua|Không/.test(o.n||""));chooseM(i<0?0:i)}else closeModal()}render();
   await new Promise(r=>setTimeout(r,400));const p=popIdx!=null&&curPeople()[popIdx];r7={mt,u0,q1,used,k,place:S.place,kind:p&&p.kind,ppl:curPeople().map(x=>x&&x.kind).join(","),msg:String(popMsg||"").replace(/<[^>]+>/g,"").slice(0,90)};
  }catch(e){r7={e:String(e).slice(0,160)}}
  ok("7 Tìm gặp HT (granted) opens his pop-up on arrival, grant line shown",r7.kind==="emp"&&/Được yết kiến/.test(r7.msg||""),r7);
  /* 6 old save: a save written without any F-CORE field loads and deals */
  let o6=false,inf={};try{const j=JSON.stringify(ser());const o=JSON.parse(j);if(o.S)delete o.S.fert;deser(o);deal();o6=["Xem sổ thị tẩm","Bài thuốc dễ thụ thai"].every(n=>deck.some(a=>a&&a.n===n));inf={n:deck.length}}catch(e){inf={e:String(e).slice(0,160)}}
  ok("6 old save loads + deals the new cards",o6,inf);
  return R});
 let bad=0;for(const k in R){console.log((R[k].pass?"PASS ":"FAIL ")+k+"  "+JSON.stringify(R[k].info).slice(0,300));if(!R[k].pass)bad++}
 if(errs.length){console.log("page errors:",errs.slice(0,5));bad++}
 console.log(bad?`${bad} FAIL`:"ALL PASS");await b.close();process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(2)});
