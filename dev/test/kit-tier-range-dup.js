/* K-TIER-RANGE-DUP scan (B-KIT-D; RV-D-20 F1, law 3 Tốn exact + ONE-khắc; LUẬT SỬA CẢ NHÓM): every tier / door face line made by the kit range reader
   (kitLineRange §28.6r: jone d.kline / fd.kline / o.x, the face the plaque and the card draw) names each Tốn UNIT once («khắc», «Bạc», «Sức», «Đức» …):
   never «0 đến 2 khắc · Bạc 0 đến 62 · 1 đến 2 khắc · Bạc 0 đến 23». Whole family = every talk option of every live person where she meets her (goTo) + the
   reader's own unit samples (two tiers «1 khắc, Bạc 23» / «Bạc 62, 2 khắc», range-in-range).
   usage: node dev/test/kit-tier-range-dup.js http://127.0.0.1:<port>/index.html   (REPORT_ONLY=1 → exit 0)   exit 0 = ALL PASS */
const {chromium}=require('playwright');const URL=process.argv[2];
(async()=>{const b=await chromium.launch();let bad=0,tot=0;
 for(const [dev,vp] of [['Fold',{width:755,height:1000}],['iPad',{width:1180,height:820}]]){
  const p=await b.newPage({viewport:vp});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|m4a|mp4|webm)(\?|$)/,r=>r.abort());await p.route(/workers\.dev/,r=>r.abort());
  await p.goto(URL+'?khost=0');await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1500);
  const RR=await p.evaluate(()=>{document.getElementById('title').hidden=true;if(typeof kc2SelOn==='function')kc2SelOn=()=>false;start();for(let i=0;i<3&&!S.dead;i++){Q.length=0;endTurn()}Q.length=0;S.bac=500;S.suc=80;S.rank=Math.max(S.rank,2);render();
   const st=h=>String(h==null?'':h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();const L=[];
   /* every option of every live person's talk set where she really meets her (goTo the place the person stands), + every door member's own line */
   S.met=S.met||{};for(const v of liveRivals(true))S.met[v.id]=1;
   for(const v of liveRivals(true).filter(x=>x.alive&&!x.out&&!sameHouse(S,x))){try{S.buoi=0;used=0;S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};try{k61Know(v,'gm',false,3)}catch(e){}
     const loc=(S.where||{})[v.id];if(!loc||loc==='home')continue;window.__j77etq=1;window.__accSilent=1;try{goTo(loc)}finally{window.__j77etq=0;window.__accSilent=0}Q.length=0;
     const ix=curPeople().findIndex(q=>q.ref===v);if(ix<0)continue;const pp=curPeople()[ix];const T=talkOpts(pp)||[];
     for(const o of T){L.push({src:v.name+' · '+st(o.n),o});if(o.door&&typeof ONE==='object'){try{const r=DOOR.byK(o.door);const M=ONE.members(doorPP(pp,ix,r.k),r).L||[];for(const m of M)if(m&&m.x)L.push({src:'door '+r.k+' · '+st(m.n),o:m})}catch(e){}}}}catch(e){}}
   const out=[];const seen=new Set();out.src={lines:L.length};
   const units=t=>{const m=st(t).match(/(?:^|·\s*)tốn:\s*(.*?)(?=\s·\s(?:thành|hỏng|bại|kèm|ngay):|\s·\s\(|$)/i);if(!m)return null;const U=[];for(const q of m[1].split(/,\s*|\s·\s/)){const z=q.trim();let k=null;if(/\d\s*khắc$/.test(z))k='khắc';else{const n=z.match(/^([\p{L}][\p{L} ]*?)\s+[-−]?\d/u);if(n)k=n[1]}if(k)U.push(k)}return {ton:m[1],U}};
   const chk=(src,line)=>{const u=units(line);if(!u||seen.has(src+line))return;seen.add(src+line);const dup=u.U.filter((k,i,A)=>A.indexOf(k)!==i);out.push({src,ton:u.ton,ok:!dup.length,dup:[...new Set(dup)].join(',')})};
   for(const x of L){const o=x.o;for(const f of ['kline','x'])if(o&&o[f]&&/đến|tốn:/.test(st(o[f])))chk(x.src+' .'+f,o[f])}
   /* the reader's own samples */
   const S1=kitLineRange(['Có cơ · tốn: 1 khắc, Bạc 23 · thành: a','Vững · tốn: Bạc 62, 2 khắc · thành: b']);chk('sample order',S1);
   const S2=kitLineRange(['Có cơ · tốn: 0 đến 2 khắc, Bạc 0 đến 62 · thành: a','Vững · tốn: 1 đến 2 khắc, Bạc 0 đến 23 · thành: b'],{sure:1});chk('sample range-in-range',S2);out.push({src:'sample range-in-range value',ton:st(S2),ok:/tốn: 0 đến 2 khắc, Bạc 0 đến 62( ·|$)/.test(st(S2)),dup:''});
   return {out,src:out.src}});const R=RR.out;
  const B=R.filter(x=>!x.ok);tot+=R.length;bad+=B.length;
  console.log(`${dev}: lines read ${JSON.stringify(RR.src)}; ${R.length} tier / door face lines, ${B.length} name a Tốn unit twice`);
  for(const x of R){if(!x.ok||process.env.ALL)console.log(`| ${dev} | ${x.ok?'ok':'DUP '+x.dup} | ${x.src.slice(0,50)} | ${x.ton.slice(0,110)} |`)};
  if(errs.length){console.log('page errors',errs.slice(0,3).join(' | '));bad++}await p.close()}
 await b.close();console.log(bad?`FAIL ${bad} / ${tot}`:`ALL PASS ${tot}/${tot}`);process.exit(bad&&!process.env.REPORT_ONLY?1:0)})();
