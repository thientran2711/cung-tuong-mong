/* RARE CARD-ACTS UNIT 2 r2 (N16 #13–#19, E2-N16-U2-2): the RV-E2-41 lessons on the 7 unit-2 cards, at runtime —
   law 6b real givers (a named court person / her cung nữ / her father's house, never a nameless role), law 2 one tap = the whole result
   (#13 the bowl is swapped by the giver: no sleight step left for her; #19 an NPC's escape happens in the one tap), law 1 an NPC card that touches her
   reaches her log (#16 an enemy freed, #18 a card over hers, #19 a rival flees), law 3 the result line names the real change, law 4 no typed numbers
   in jcardv2.js (static scan). usage: node dev/test/card-acts-u2.test.js [dev/index.html]   (exit 1 on a fail) */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const URL='file://'+path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));
(async()=>{let bad=0;const say=(g,m)=>{if(!g)bad++;console.log((g?"PASS ":"FAIL ")+m)};
 /* law 4 static: jcardv2.js code (comments stripped) holds no bare number other than 0/1/2 (index / tier / sev) and the 5 escape floor of LIVE rtEsc */
 {const src=fs.readFileSync(path.join(__dirname,'../build/jcardv2.js'),'utf8').replace(/\/\*[\s\S]*?\*\//g,"").replace(/`[^`]*`|"[^"]*"/g,'""');
  const n=(src.match(/(?<![\w.$])\d+(?![\w])/g)||[]).filter(x=>!["0","1","2","5","100"].includes(x))/* 100 = the engine's «sure» odds token (cvNpc / cvCards: o ≥ 100 = no roll) */;say(!n.length,`law 4: jcardv2.js has no typed number (${n.join(",")||"none"})`)}
 const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 p.setDefaultTimeout(240000);await p.route(/^https?:/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof cvCards==='function');
 const R=await p.evaluate(()=>{const out=[];const ok=(c,m)=>out.push([!!c,m]);SLOT=2;document.getElementById('title').hidden=true;window.__nlInner=1;for(let i=0;i<40;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}start();if(cdOf(S)&&!(S.origin&&S.origin.k==='cnv')&&!(typeof isSrvRoad==='function'&&isSrvRoad()))break}window.__nlInner=0;/* a palace life with the deck (a servant-road life has none) */Q.length=0;
  const R0=Math.random;const force=w=>{Math.random=()=>w?0:0.999};const free=()=>{Math.random=R0};
  const rich=P=>{Object.assign(P,{sung:60,th:60,hh:60,bac:999,tamco:60,suc:80,danh:50});if(P===S)S.rank=Math.max(S.rank,6);else P.rank=Math.max(P.rank,6)};
  const hand=(P,id)=>{const d=cdOf(P);if(!d)throw new Error(`no deck for ${P===S?"her":P.name} at ${id}: dead ${P.dead} srv ${typeof isSrvRoad==="function"&&isSrvRoad()} rank ${rkOf(P)} origin ${JSON.stringify(S.origin&&S.origin.k)}`);d.kho=d.kho.filter(t=>!CV[t.id]);const t=cdTok(P,id,{n:"thử"});t.at="hand";return t};
  const logs=()=>(S.logs||[]).slice(0,6).join(" ").replace(/<[^>]+>/g,"");
  rich(S);if(!S.maid)S.maid=newMaid("Thử",60);
  /* law 6b: every unit-2 door names a real person */
  const kid={name:"Thử nhi",alive:true,age:2,sex:"m"};S.kids.push(kid);rtS().ng=null;rtNgSet(kid,"emp",false);S.confined=2;S.origin=S.origin||{};
  const real={doi_bat:()=>[S.court.ty.name],kim_bac:()=>[S.maid.name],le_chua:()=>["Thái hậu"],keu_oan:()=>[S.court.tq.name],mat_chi:()=>[S.court.tq.name],doi_the:()=>[S.court.ksp.name],cai_trang:()=>{const h=q72Dad();if(h)return [h.name];let H=null;try{H=tdHeadOf(S)}catch(e){}return H&&H.name?[H.name]:["(no named father / house head: the door must stay shut)"]}};
  S.tamco=90;S.suc=90;S.rank=6;
  for(const id in real){let g=null;try{g=CV[id].src(S)}catch(e){}const want=real[id]();ok(g&&want.some(w=>g.n.includes(w))||g&&g.debt||!g&&/door must stay shut/.test(want[0]),`${id}: giver is a real person «${g&&g.n}» (${want.join("/")})`)}
  S.confined=0;
  /* #13 one tap: the giver swaps the bowl, no sleight step left; a loss raises the heat */
  {const t=hand(S,"doi_bat");const a=cvCards().find(z=>z.cv==="doi_bat");force(true);runOpt(a);free();const N=S.rt.ng;ok(N&&N.P.swap===1&&N.mg===1,`#13 win: bowl swapped by the giver (swap ${N&&N.P.swap}, sleight done ${N&&N.mg}) — no step left for her`);ok(/đổi bát/.test(logs()),`#13 line «${logs().slice(0,120)}»`);
   N.P={};N.mg=null;const h0=S.rt.heat||0;hand(S,"doi_bat");const a2=cvCards().find(z=>z.cv==="doi_bat");force(false);runOpt(a2);free();ok((S.rt.heat||0)>h0,`#13 loss: Lời ra tiếng vào ${h0} → ${S.rt.heat}`);ok(/bắt quả tang/.test(logs()),`#13 loss line names it`)}
  /* NPC side */
  const v=liveRivals(false).find(x=>!sameHouse(S,x)&&!x.queen&&cdOf(x));rich(v);v.alive=true;v.out=false;v.confined=0;v.preg=0;
  /* #16 an enemy of hers is freed → her log */
  {v.confined=2;v.ghen=90;const t=hand(v,"keu_oan");const n0=(S.logs||[]).length;force(true);cvNpc(v,t);free();ok(!v.confined,`#16 NPC kêu oan: ${v.name} freed (confined ${v.confined})`);ok(/kêu oan/.test(logs()),`#16 her log tells her: «${logs().slice(0,120)}»`)}
  /* #18 a rival's card over hers → her log, and her night share really falls (the rival's nightCh rises this week) */
  {S.preg=0;S.confined=0;S.out=0;S.block=0;S.thatS=0;S.ill=null;v.preg=0;v.confined=0;for(const x of liveRivals(false))if(x!==S&&!x.queen&&!sameHouse(S,x))Object.assign(x,{block:0,thatS:0,ill:null,preg:0,confined:0});const v2=liveRivals(false).find(x=>x!==S&&!x.queen&&!sameHouse(S,x)&&cdOf(x)&&nightCh(x)>0)||v;/* a rival who can be flipped this week (one in her monthly days, jflip cycleOf, cannot: real state) */const v0=v;{const v=v2;const w0=nightCh(v);const t=hand(v,"doi_the");force(true);cvNpc(v,t);free();ok(w0===0&&nightCh(S)===0||nightCh(v)>w0,`#18 NPC đổi thẻ: ${v.name} night chance ${w0} → ${nightCh(v)} (her share falls; both 0 = nobody can be flipped this week, e.g. the emperor ill/away) [preg ${v.preg} block ${v.block} conf ${v.confined} thatS ${v.thatS} ill ${!!illOf(v)} f ${illNightF(v)} grief ${JSON.stringify(Object.keys(v).filter(k=>/block|mourn|grief|night|sick|ban/i.test(k)))}]`);ok(nightCh(S)<=0||/thẻ của ngươi khó được lật hơn/.test(logs()),`#18 her log tells her (her own night chance ${nightCh(S)}; no line only when she cannot be flipped at all)`)}}
  /* #19 one tap: the NPC flees (or is caught) in the play itself, and she hears of it */
  {const w=liveRivals(false).find(x=>x!==v&&!sameHouse(S,x)&&!x.queen&&cdOf(x));w.alive=true;w.out=false;w.preg=0;w.clan="Đại tướng quân";w.sung=5;const t=hand(w,"cai_trang");force(true);cvNpc(w,t);free();ok(!w.alive&&w.fled,`#19 NPC win: ${w.name} gone in the one tap (alive ${w.alive}, fled ${w.fled})`);ok(/cải trang/.test(logs()),`#19 her log: «${logs().slice(0,110)}»`)}
  {const w=liveRivals(false).find(x=>x!==v&&x.alive&&!x.out&&!sameHouse(S,x)&&!x.queen&&cdOf(x));if(w){w.preg=0;w.clan="Đại tướng quân";w.sung=5;const t=hand(w,"cai_trang");force(false);cvNpc(w,t);free();ok(!w.alive||w.out,`#19 NPC loss: ${w.name} caught (out ${w.out}, alive ${w.alive})`);ok(/bị bắt/.test(logs()),`#19 her log tells the capture`)}}
  /* #15 Tâm = the mood bar, as named on the face */
  {const t=hand(S,"le_chua");S.confined=0;S.suc=80;const a=cvCards().find(z=>z.cv==="le_chua");runOpt(a);ok(/lễ chùa/.test(logs()),`#15 line «${logs().slice(0,140)}»`);ok(!(typeof mbOn==="function"&&mbOn())||/Tâm trạng/.test(a.x),`#15 face names Tâm trạng when the mood bar is on («${a.x.replace(/<[^>]+>/g,"").slice(0,80)}»)`)}
  return out});
 for(const [g,m] of R)say(g,m);say(!errs.length,`page errors ${errs.length} ${errs.slice(0,2).join(" / ")}`);await b.close();process.exit(bad?1:0)})();
