/* K-EVID-EXACT scan (B-KIT-D, FOREMAN D ruling 01/12 law 6c real objects; OD L2677 marks for STATS only; LUẬT SỬA CẢ NHÓM): every kit face piece that
   names chứng cứ WITH a count in its source line keeps that count exact on the face («chứng cứ +1» → «Chứng cứ +1», «nàng nắm 1 chứng cứ» → «nàng nắm 1
   chứng cứ về ta»). Whole family = every choice surface the kit hint reader (kitHint → the card face rows) reads: AOUT (scheme outcomes), every option of
   every live person's talk set (talkOpts), every door line (DOOR members' own lines), + the kit sample lines. Each source piece with a count → the face
   must carry the same count (the hint reader at every clarity level 0/1/2 AND the face-row mark reader markTxt that dilLine / kitMarkSet use).
   usage: node dev/test/kit-evid-exact.js http://127.0.0.1:<port>/index.html   (REPORT_ONLY=1 → exit 0)   exit 0 = ALL PASS */
const {chromium}=require('playwright');const URL=process.argv[2];
(async()=>{const b=await chromium.launch();let bad=0,tot=0;
 for(const [dev,vp] of [['Fold',{width:755,height:1000}],['iPad',{width:1180,height:820}]]){
  const p=await b.newPage({viewport:vp});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|m4a|mp4|webm)(\?|$)/,r=>r.abort());await p.route(/workers\.dev/,r=>r.abort());
  await p.goto(URL+'?khost=0');await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1500);
  const RR=await p.evaluate(()=>{document.getElementById('title').hidden=true;if(typeof kc2SelOn==='function')kc2SelOn=()=>false;start();for(let i=0;i<3&&!S.dead;i++){Q.length=0;endTurn()}Q.length=0;S.bac=500;S.suc=80;S.rank=Math.max(S.rank,2);render();
   const st=h=>String(h==null?'':h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();const L=[];
   /* AOUT: [win, fail] → a line «thành: <win> · hỏng: <fail>» */
   try{for(const k of Object.keys(AOUT)){const a=AOUT[k];L.push({src:'AOUT.'+k,o:{j67:`Có cơ · thành: ${st(a[0])} · hỏng: ${st(a[1])}`}})}}catch(e){}
   /* every option of every live person's talk set where she really meets her (goTo the place the person stands), + every door member's own line */
   S.met=S.met||{};for(const v of liveRivals(true))S.met[v.id]=1;
   for(const v of liveRivals(true).filter(x=>x.alive&&!x.out&&!sameHouse(S,x))){try{S.buoi=0;used=0;S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};try{k61Know(v,'gm',false,3)}catch(e){}
     const loc=(S.where||{})[v.id];if(!loc||loc==='home')continue;window.__j77etq=1;window.__accSilent=1;try{goTo(loc)}finally{window.__j77etq=0;window.__accSilent=0}Q.length=0;
     const ix=curPeople().findIndex(q=>q.ref===v);if(ix<0)continue;const pp=curPeople()[ix];const T=talkOpts(pp)||[];
     for(const o of T){L.push({src:v.name+' · '+st(o.n),o});if(o.door&&typeof ONE==='object'){try{const r=DOOR.byK(o.door);const M=ONE.members(doorPP(pp,ix,r.k),r).L||[];for(const m of M)if(m&&m.x)L.push({src:'door '+r.k+' · '+st(m.n),o:{j67:st(m.x)}})}catch(e){}}}}catch(e){}}
   const CNT=/chứng cứ\s*[+−-]\s?\d+|(?:^|[\s(:,])(\d+|một|hai|ba)\s+chứng cứ/i,num=t=>{let m=t.match(/chứng cứ\s*[+−-]\s?(\d+)/i);if(m)return m[1];m=t.match(/(?:^|[\s(:,])(\d+|một|hai|ba)\s+chứng cứ/i);return m?({một:'1',hai:'2',ba:'3'}[m[1].toLowerCase()]||m[1]):null};
   const out=[];const seen=new Set();out.src={aout:L.filter(x=>/^AOUT/.test(x.src)).length,door:L.filter(x=>/^door/.test(x.src)).length,talk:L.filter(x=>!/^(AOUT|door)/.test(x.src)).length};
   for(const x of L){let M;try{M=kitOptModel(x.o)}catch(e){continue}for(const it of (M.items||[])){if(it.l==='tốn')continue;const p=st(it.p);if(!CNT.test(p))continue;
     /* a third person's proof on someone else keeps its own words (exact already) */const n=num(p);const key=p+'|'+it.l;if(seen.has(key))continue;seen.add(key);
     const sg=kitHintSign(it.p,it.l);const f=[0,1,2].map(lv=>{if(!sg)return '';const ph=kitHintPhrase(it.p,sg,'',lv,it.l);return ph?st(ph[lv]):''});f.push(st(markTxt(it.p,'')))/* the card face rows (dilLine / kitMarkSet → markTxt) */;
     const okk=f.every(t=>!t||!/chứng cứ/i.test(t)||(new RegExp('(^|[^\\d])'+n+'([^\\d]|$)').test(t)||new RegExp('(^|\\s)'+({'1':'một','2':'hai','3':'ba'}[n]||'#')+'\\s+chứng cứ','i').test(t)));out.push({src:x.src,l:it.l,p,f,ok:okk})}}
   return {out,src:out.src}});const R=RR.out;
  const B=R.filter(x=>!x.ok);tot+=R.length;bad+=B.length;
  console.log(`${dev}: lines read ${JSON.stringify(RR.src)}; ${R.length} counted proof pieces, ${B.length} lose their count`);
  for(const x of R.slice(0,60))console.log(`| ${dev} | ${x.ok?'ok':'LOST'} | ${x.src.slice(0,40)} | ${x.l} | ${x.p.slice(0,70)} | ${x.f[1].slice(0,70)} |`);
  if(errs.length){console.log('page errors',errs.slice(0,3).join(' | '));bad++}await p.close()}
 await b.close();console.log(bad?`FAIL ${bad} / ${tot}`:`ALL PASS ${tot}/${tot}`);process.exit(bad&&!process.env.REPORT_ONLY?1:0)})();
