/* RARE CARD-ACTS RATES (N16; jcardv.js): N lives × M months on the real NPC tick (rivalsTurn every tuần + monthTick at the 3rd, as
   dev/test/card-npc-play.js), her side plays one unlocked card-act card a month when one is on Hành sự (cvCards → runOpt, the deck card's own path).
   Counts per card: her gets (and from which giver), her plays (win / loss), NPC gets, NPC plays (on her / on others). Shows how rare each card is
   with the BAL.cva numbers (rarity is tuned after sếp plays: OD 30/11 ~21:15Z). usage: node dev/measure/card-acts-rates.js [dev/index.html] [lives=10] [months=36] */
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));const LIVES=+(process.argv[3]||10),MONTHS=+(process.argv[4]||36);
(async()=>{const b=await chromium.launch();const T={};const errs=[];let lives=0,months=0,deaths=0;
 for(let L=0;L<LIVES;L++){const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));p.setDefaultTimeout(900000);await p.route(/^https?:/,r=>r.abort());
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof cvCards==='function');
  const r=await p.evaluate(([M,L])=>{SLOT=2+(L%3);document.getElementById('title').hidden=true;start();Q.length=0;const C={};const c=id=>C[id]=C[id]||{get:0,from:{},play:0,win:0,npcGet:0,npcOnHer:0,npcOther:0};
   const g0=cvGive;cvGive=function(p,id,g){const x=c(id);if(p===S){x.get++;x.from[g.n]=(x.from[g.n]||0)+1}else x.npcGet++;return g0.apply(this,arguments)};
   const n0=cvNpc;cvNpc=function(v,t){const id=t.id;const before=cdOf(v).kho.includes(t)&&t.at==="hand";const x0=cvTarget(v,CV[id]);const r=n0.apply(this,arguments);if(before&&(!cdOf(v).kho.includes(t)||t.at==="used")){if(x0===S)c(id).npcOnHer++;else c(id).npcOther++}return r};
   const t0=S.turn;let dead="";/* ACTIVE proxy (an idle robot lets every stat decay): each month her stats are set back to a playing consort's middle values (odd lives rank 5, even rank 3) and 3 rivals stay envious, BAL-free test numbers */
   const act=()=>{Object.assign(S,{sung:Math.max(S.sung,50),th:Math.max(S.th||0,48),hh:Math.max(S.hh||0,48),danh:Math.max(S.danh,45),tamco:Math.max(S.tamco||0,40),bac:Math.max(S.bac,300)});S.rank=Math.max(S.rank,L%2?5:3);/* a favoured consort is envied: the 3 rivals nearest her keep ghen ≥ 40 */for(const v of liveRivals(false).slice(0,3))v.ghen=Math.max(v.ghen||0,40)};act();
   for(let w=0;w<M*3&&!S.dead;w++){Q.length=0;S.mg=null;if(w%3===0)act();try{rivalsTurn();if(typeof agFlush==="function")agFlush();if(w%3===2){monthTick();
      const A=cvCards().filter(a=>!a.lock&&canPay(a)&&a.n&&!/Cải trang|Trốn hẳn/.test(a.n));if(A.length){const a=A[Math.floor(Math.random()*A.length)];const ls=S.logSeq||0;const ok=runOpt(a);c(a.cv).play++;if(ok)c(a.cv).win++}}}catch(e){return {err:String(e).slice(0,200)}}
    Q.length=0;try{closeAll()}catch(e){}}
   return {C,months:S.turn-t0,dead:S.dead?(S.fate||"dead"):""}},[MONTHS,L]);
  if(r.err){errs.push(r.err);await p.close();continue}lives++;months+=r.months;if(r.dead)deaths++;
  for(const id in r.C){const a=T[id]=T[id]||{get:0,from:{},play:0,win:0,npcGet:0,npcOnHer:0,npcOther:0};const x=r.C[id];for(const k of ["get","play","win","npcGet","npcOnHer","npcOther"])a[k]+=x[k];for(const g in x.from)a.from[g]=(a.from[g]||0)+x.from[g]}
  await p.close()}
 const ids0=["mat_tau","th_tay","ngu_gia","ktg","tin_nha","mach_an","dem_ra","trao_thuoc","an_dien","nghe_len","ban_hon","dai_yen","doi_bat","kim_bac","le_chua","keu_oan","mat_chi","doi_the","cai_trang"];const ids=ids0.filter(id=>T[id]||!["doi_bat","kim_bac","le_chua","keu_oan","mat_chi","doi_the","cai_trang"].includes(id)||process.env.U2!=="0");
 console.log(`lives ${lives} · months ${months} · deaths ${deaths} · page errors ${errs.length}`);
 console.log("| card | her gets | from | her plays (win) | NPC gets | NPC plays on her | NPC plays on others |");console.log("|---|---|---|---|---|---|---|");
 for(const id of ids){const a=T[id]||{get:0,from:{},play:0,win:0,npcGet:0,npcOnHer:0,npcOther:0};console.log(`| ${id} | ${a.get} | ${Object.entries(a.from).map(([k,n])=>`${k} ${n}`).join(", ")||"-"} | ${a.play} (${a.win}) | ${a.npcGet} | ${a.npcOnHer} | ${a.npcOther} |`)}
 if(errs.length)console.log(errs.slice(0,5));await b.close()})();
