/* CARD DECK NPC→HER real play (N15 phase 1, law 1 two-way): 36 real months (endTurn's NPC parts: rivalsTurn each tuần + monthTick) with every THỦ / HỘ MỆNH guard card kept in her
   hand (S.th high so «Thái hậu đang thương» is real). Counts the cards NPC acts on her really spent, and the result lines that name them.
   Also counts NPC-on-NPC card plays (their own starter decks). usage: node dev/test/card-npc-play.js [dev/index.html] [months] (exit 1 if 0 plays on her, 0 NPC CÔNG plays on her, or 0 NPC↔NPC CÔNG plays) */
const {chromium}=require('./lib/dlgs-off').pw('off');const path=require('path');
const URL='file://'+path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));const MONTHS=+(process.argv[3]||36);
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.setDefaultTimeout(600000);
 await p.route(/^https?:/,r=>r.abort());await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof cdOf==='function');
 const R=await p.evaluate(M=>{SLOT=2;document.getElementById('title').hidden=true;for(const o of ["tt"].concat(ORIGINS.map(o=>o.k))){window.__forceOrigin=o;start();if(!isSrvRoad()&&!(typeof isKc==="function"&&isKc()))break}window.__forceOrigin=null/* r3: a consort life */;Q.length=0;const G=["t_ngan","t_tay","t_tho","t_con","t_bac","h_chen","h_kim"];
  const res={her:{},npc:{},lines:[],named:0,errs:[],months:0};const o=cdSpend;res.atkHer=0;res.atkNpc=0;let cur=null;const n0=nrPlay;nrPlay=function(v){const c0=cur;cur=cdNrSet(v);try{return n0.apply(this,arguments)}finally{cur=c0}};
  cdSpend=function(q,t,why){if(why==="đẩy một hồi mưu"){if(cur===S)res.atkHer++;else res.atkNpc++}const k=(CDF&&CDF.k)||why||"?";if(q===S){const key=t.id+":"+k;res.her[key]=(res.her[key]||0)+1}else res.npc[t.id]=(res.npc[t.id]||0)+1;return o.apply(this,arguments)};
  /* HỘ MỆNH on her = a crisis card (cdHmAsk): count each one and answer it the way a player keeping her life would (use the card) */
  res.ask={};const a0=cdHmAsk;cdHmAsk=function(q,kind){const r=a0.apply(this,arguments);if(r&&q===S){res.ask[kind]=(res.ask[kind]||0)+1;const c=Q[0];if(c&&c.opts&&c.opts[0])try{Q.shift();c.opts[0].go()}catch(e){res.errs.push("ask "+e)}}return r};
  const fill=()=>{const d=cdOf(S);if(!d)return;for(const id of G)if(!d.kho.some(t=>t.id===id&&t.at==="hand")){const t=cdTok(S,id,{n:"thử"});t.at="hand"}};
  /* the real NPC tick of endTurn (j3): rivalsTurn() every tuần (the NPC acts), monthTick() at the 3rd tuần (season draw); agFlush for the
     agent acts. (endTurn itself waits on the night / dialog state between buổi, so the loop calls its two NPC parts directly.) */
  const t0=S.turn;for(let w=0;w<M*3&&!S.dead;w++){S.th=100;fill();/* two NPCs keep her as their road rival (forced: a fresh life has nobody cold to her yet) */for(const v of liveRivals(false).filter(x=>x.nr&&!x.nr.x).slice(0,2))v.nr.c="me";let ev="";Q.length=0;S.mg=null;const ls0=S.logSeq||0;
   try{ev=rivalsTurn()||"";if(typeof agFlush==="function")ev+=agFlush()||"";if(w%3===2)ev+=monthTick()||""}catch(e){res.errs.push(String(e).slice(0,160));break}
   const txt=String(ev)+Q.map(x=>String(x.h||"")).join(" ")+String((S.logs||[]).slice(0,Math.max(0,(S.logSeq||0)-ls0)).join(" "));for(const x of txt.replace(/<[^>]+>/g," ").match(/Lá «[^»]+» của (?:ngươi|Ngươi)[^.]*\./g)||[]){res.named++;if(res.lines.length<6&&!res.lines.includes(x))res.lines.push(x)}
   Q.length=0;try{closeAll()}catch(e){}res.months=S.turn-t0;res.dead=S.dead?(S.fate||"dead"):""}
  /* r5 (E2-N16-U2-FIX-2, RV-E2-53 1): a FORCED NPC-child blood test — an NPC accuser with oil (jkh khNgNpc, the real call, inside a real monthTick):
     the NPC MOTHER gets «Đổi bát nước nghiệm máu» at the test (door forced open: BAL src 100) and plays it (robot cvNpc, won roll): the oil is void */
  res.ng13=null;try{if(!S.dead){const L=liveRivals(false).filter(x=>!x.queen&&x.alive&&!x.out&&cdOf(x));const m=L[0],a=L[1];if(m&&a){for(const P of [m,a])cdOf(P).kho=cdOf(P).kho.filter(t=>t.id!=="doi_bat");
    const k={name:"Nhi nghiệm máu",alive:true,age:3,sex:"m",bt:S.turn-36};(m.kids=m.kids||[]).push(k);k.tf=0;a.tamco=99;const s0=BAL.cva.src.doi_bat,o0=BAL.route.oil;BAL.cva.src.doi_bat=100;BAL.route.oil=100;
    let got=0,r=null;const g0=cvGive;cvGive=function(P,id){if(id==="doi_bat"&&P===m)got=1;return g0.apply(this,arguments)};const m0=rtMonth;rtMonth=function(){const ev=m0.apply(this,arguments);if(!r){r=1;const r0=Math.random;Math.random=()=>0;try{r=khNgNpc(a,m,k)}finally{Math.random=r0}}return ev};
    try{Q.length=0;monthTick()}finally{rtMonth=m0;cvGive=g0;BAL.cva.src.doi_bat=s0;BAL.route.oil=o0}res.ng13={mother:m.name,accuser:a.name,got,played:got&&!cvHas(m,"doi_bat"),kidAlive:k.alive,tested:k.tfOk===1}}}}catch(e){res.errs.push("ng13 "+e)}
  return res},MONTHS);
 const nHer=Object.values(R.her).reduce((s,x)=>s+x,0),nNpc=Object.values(R.npc).reduce((s,x)=>s+x,0);
 console.log(JSON.stringify(R,null,1));console.log(`months ${R.months} · cards spent on her side ${nHer} · NPC cards spent ${nNpc} · result lines naming her card ${R.named} · NPC CÔNG cards on her ${R.atkHer} · NPC CÔNG cards NPC↔NPC ${R.atkNpc} · page errors ${errs.length}`);
 if(errs.length)console.log(errs.slice(0,5));await b.close();const ng=R.ng13;console.log(`#13 forced NPC-child test: mother ${ng&&ng.mother} gets ${ng&&ng.got} · plays ${ng&&ng.played} · innocent child lives ${ng&&ng.kidAlive} (test held ${ng&&ng.tested})`);
 process.exit(nHer>0&&R.atkHer>0&&R.atkNpc>0&&!errs.length&&ng&&ng.got&&ng.played&&ng.kidAlive&&ng.tested?0:1)})();
