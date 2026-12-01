/* RV-E2-54 (law 3): «Đổi bát» card + her alum (her LIVE prep «Lén bỏ phèn vào bát») — the card swaps the bowl, it does NOT do her alum sleight:
   the trò nhỏ the alum face names («hôm nghiệm phải ra tay … (trò nhỏ)») is still asked, and rtNgEst reads it. Lover's child (k.tf), mini-game failed.
   usage: node dev/test/card-acts-u2r6-alum.js [dev/index.html]   (exit 1 on a fail) */
const {chromium}=require('playwright');const path=require('path');const IDX=path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/^https?:/,r=>r.abort());
await p.goto('file://'+IDX,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof cvCards==='function');
const R=(await p.evaluate(()=>{window.__bot=1;const out=[];
 const one=(useCard,useAlum)=>{SLOT=2;document.getElementById('title').hidden=true;window.__nlInner=1;for(let i=0;i<40;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}start();if(cdOf(S)&&!S.pal)break}
  Object.assign(S,{confined:0,out:0,suc:90,bac:999,tamco:40});rtS();S.rt.ng=null;deal();
  const man={id:"mx1",name:"Thị vệ X",alive:true,rw:"thị vệ"};(S.men=S.men||[]).push(man);
  const k={name:"Tư Nhi",alive:true,age:3,sex:"m",bt:S.turn-36,hp:90,tf:"mx1"};S.kids.push(k);
  const acc=liveRivals(false).find(x=>!x.queen&&x.alive&&!x.out);
  const s0=BAL.cva.src.doi_bat;BAL.cva.src.doi_bat=useCard?100:0;const r0=Math.random;
  try{rtNgSet(k,acc.id,false)}finally{Math.random=r0;BAL.cva.src.doi_bat=s0}
  const N=S.rt.ng;let sl=0;const sl0=rtNgSleight;rtNgSleight=function(kind,n,cb){sl++;cb(false)/* she fails the mini-game */};
  try{if(useCard){const a=cvCards().find(z=>z.cv==="doi_bat");Math.random=()=>0;try{a.go()}finally{Math.random=r0}}
   if(useAlum){const al=rtNgCards().find(z=>(z.rtId||z.id)==="ng_alum");N.P.alum=1}
   const est=rtNgEst();rtNgRun(false);
   out.push({useCard,useAlum,est,sl,alive:k.alive,s:`card ${useCard} alum ${useAlum}: est ${est} · sleight mini-game asked ${sl}× · mg ${N.mg} · child alive ${k.alive} · S.dead ${!!S.dead} · ng ${S.rt.ng?"open":"closed"}`})}finally{rtNgSleight=sl0}};
 one(false,true);one(true,true);one(true,false);return out}));let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?"PASS ":"FAIL ")+m)};
 for(const r of R)console.log("     "+r.s);const [a,c,d]=R;
 ok(a.sl===1&&!a.alive,"alum alone: the trò nhỏ is asked; failed → caught, the lover's child is taken");
 ok(c.sl===1&&!c.alive,"card + alum: the trò nhỏ for the alum is STILL asked (card swapped the bowl only); failed → caught");
 ok(c.est<50,`card + alum: the estimate counts the alum sleight (est ${c.est}, not the top band)`);
 ok(d.sl===0&&d.est<=10,`card alone on a lover's child: no sleight asked (the giver swapped), clean bowl → the estimate is low (${d.est})`);
 ok(!errs.length,"page errors "+errs.length);await b.close();process.exit(bad?1:0)})();
