/* K-HINT-WINLOSS + K-HINT-NGAY + K-TON-REL-2 scan (B-KIT-D jobs 6–8; FOREMAN D 01/12 15:26Z + RV-D-23; law 3 «before the tap: Tốn / Được / Mất clear», law 4 one reader,
   OD L2678 marks; LUẬT SỬA CẢ NHÓM): the ONE hint reader (jk2b kitHint → jopic kitOptFinal face rows) over every choice line the game holds:
   AOUT (scheme outcomes), every talk option + every door member line of every live person where she meets her (goTo), every road option (RDCSD → rdcOpt
   → optLine), + the request samples. Per piece (kitOptModel item):
   F1 a LOSS inside «thành:» on a ROLLED card (odds, not prebuilt) stays in the hint («khi thành: …»);  F2 a piece that moves 0 never reads as a gain / loss (F2h: no hint clause names a 0 piece);
   F3 a «được ngay:» / «ngay:» gain on a rolled card stands in its own «được ngay:» clause (never in Thành);  F4 an ART piece («Cầm +1») is never dropped;
   F5 a clause about HIM («chàng …») is never her stat («Tài +»);  F7 a rolled card's «hỏng:» clause is always said («hỏng thì …», the Bại row), a 0-only one with the nothing-word;  F6 (faces, samples on a real card): Tốn keeps a liking price beside a stat (K-TON-REL-2),
   the «khi thành» red piece and the «Được ngay» row are drawn.
   usage: node dev/test/kit-hint-winloss.js <url>   (REPORT_ONLY=1 → exit 0)   exit 0 = ALL PASS */
const {chromium}=require('./lib/boot-life').pw(require('playwright'))/* boot-life: every life starts sync (__lifeStart, lib/boot-life.js) */;const URL=process.argv[2];
(async()=>{const b=await chromium.launch();let bad=0,tot=0;const TAB=[];
 for(const [dev,vp] of [['Fold',{width:755,height:1000}],['iPad',{width:1180,height:820}]]){
  const p=await b.newPage({viewport:vp});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|m4a|mp4|webm)(\?|$)/,r=>r.abort());await p.route(/workers\.dev/,r=>r.abort());
  await p.goto(URL+'?khost=0');await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1500);
  const RR=await p.evaluate(()=>{document.getElementById('title').hidden=true;if(typeof kc2SelOn==='function')kc2SelOn=()=>false;__lifeStart();for(let i=0;i<3&&!S.dead;i++){Q.length=0;endTurn()}Q.length=0;S.bac=500;S.suc=80;S.rank=Math.max(S.rank,2);render();
   const st=h=>String(h==null?'':h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();const L=[];
   try{for(const k of Object.keys(AOUT)){const a=AOUT[k];L.push({src:'AOUT.'+k,o:{j67:`Có cơ · thành: ${st(a[0])} · hỏng: ${st(a[1])}`}})}}catch(e){}
   S.met=S.met||{};for(const v of liveRivals(true))S.met[v.id]=1;
   for(const v of liveRivals(true).filter(x=>x.alive&&!x.out&&!sameHouse(S,x))){try{S.buoi=0;used=0;S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};
     const loc=(S.where||{})[v.id];if(!loc||loc==='home')continue;window.__j77etq=1;window.__accSilent=1;try{goTo(loc)}finally{window.__j77etq=0;window.__accSilent=0}Q.length=0;
     const ix=curPeople().findIndex(q=>q.ref===v);if(ix<0)continue;const pp=curPeople()[ix];for(const o of (talkOpts(pp)||[])){L.push({src:v.name+' · '+st(o.n),o});if(o.door&&typeof ONE==='object'){try{const r=DOOR.byK(o.door);for(const m of (ONE.members(doorPP(pp,ix,r.k),r).L||[]))if(m&&m.x)L.push({src:'door '+r.k+' · '+st(m.n),o:m})}catch(e){}}}}catch(e){}}
   try{for(const R of (window.RDCSD||[]))for(const h of [].concat(R.s||[],R.opts?[R]:[]))for(const o of (h.opts||[])){try{const X=rdcOpt(o,false,"a");X.p=55;L.push({src:'rd:'+R.id+' · '+st(o.n),o:Object.assign(X,{x:optLine(X)})})}catch(e){}}}catch(e){}
   /* the request samples */
   const SM=[["Tìm kẻ tung tin","Tùy duyên · thành: chứng cứ Lý Nhu +1, thiện cảm -10 · hỏng: oán ta +3"],["odds Sủng loss","Có cơ · thành: Danh +4, Sủng -3"],["zero","Có cơ · thành: thiện cảm 0, Danh +2"],["art","Vững · được ngay: Cầm +1 · thành: Danh +2"],["chàng","Có cơ · thành: chàng tài cán +6, Danh +2"],["off_bac","Có cơ · được ngay: Bạc +50 · kèm ngay: ngươi nợ ông một ân · thành: thiện cảm +8 · hỏng: Danh -2"]];
   for(const [n,x] of SM)L.push({src:'sample '+n,o:{n,j67:x}});
   /* F7 samples (B-RV-9 REVIEW 5: P11 «Tố giác» with her liking at its floor): the failure's only piece moves 0 */
   for(const [n,x] of [['Tố giác · 0',"Hiểm · thành: Danh +2 · hỏng: Hoàng hậu thiện cảm 0"],['Dò la · 0 + kèm',"Khó lường · tốn: 1 khắc · thành: Tai mắt +1 · hỏng: Thái hậu thiện cảm 0, Danh 0 · kèm: Sủng 0"]])L.push({src:'sample '+n,o:{n,x}});
   const out=[];const seen=new Set();
   for(const x of L){let M,h;try{M=kitOptModel(x.o);h=st(kitHint(x.o,null,2).hint)}catch(e){continue}const key=x.src.split(' · ')[0]+'|'+h+'|'+M.items.map(i=>i.l+i.p).join();if(seen.has(key))continue;seen.add(key);
    if(/(^|[;,]\s*)[\p{L}][\p{L} ]{0,30} [+−-]?0(?=\s*(;|,|$))/u.test(h))out.push({f:'F2h',src:x.src,p:'(hint names a 0 piece)',h,ok:false});
    const od=!!M.odds;for(const it of M.items){if(it.l==='tốn')continue;const pp=st(it.p);if(!pp)continue;let sg=0;try{sg=kitHintSign(it.p,it.l)}catch(e){}
     const ph=(()=>{try{const r=kitHintPhrase(it.p,sg||1,'',2,it.l);return r?st(r[2]):''}catch(e){return ''}})();
     const zero=/(^|\s)[+−-]?\s?0$/.test(pp)&&!/[1-9]/.test(pp);
     if(zero){out.push({f:'F2',src:x.src,p:pp,h,ok:sg===0});continue}
     if(od&&!M.pre&&it.l==='thành'&&sg<0&&ph){out.push({f:'F1',src:x.src,p:pp,h,ok:h.includes('khi thành: ')&&h.includes(ph)});continue}
     if(typeof KIT_ART_RE!=='undefined'?KIT_ART_RE.test(pp):/(^|\s)(Cầm|Kỳ|Thi|Họa|Vũ)\s*[+−-]\s?\d/.test(pp)){out.push({f:'F4',src:x.src,p:pp,h,ok:!!ph&&h.includes(ph)&&(!od||it.l!=='ngay'||/được ngay: /.test(h))});continue}
     if(od&&it.l==='ngay'&&sg>0&&ph){out.push({f:'F3',src:x.src,p:pp,h,ok:/được ngay: /.test(h)&&h.slice(h.indexOf('được ngay: ')).includes(ph)});continue}
     if(/^chàng\s/i.test(pp)){out.push({f:'F5',src:x.src,p:pp,h,ok:!/(^|[\s,;])Tài [+−]/.test(h.replace(/chàng[^,;]*/g,''))||!/tài/i.test(pp)});continue}}
    /* F7 K-HINT-ZERO-ROW (B-RV-9 REVIEW 5 FAIL 1, law 3): a ROLLED card whose line has a «hỏng:» clause SAYS its failure at every hint level («hỏng thì …» → the Bại row), even when every piece of it moved 0 */
    if(od&&!M.pre&&M.items.some(i=>i.l==='hỏng'))for(const lv of [0,1,2]){let hl='';try{hl=st(kitHint(x.o,null,lv).hint)}catch(e){}out.push({f:'F7',src:x.src,p:'lv'+lv+' '+M.items.filter(i=>i.l==='hỏng').map(i=>st(i.p)).join(', '),h:hl,ok:/(^|;\s*)hỏng thì /.test(hl)})}}
   const F=[];
   return {out:out.concat(F),n:L.length}});
  /* F6 on a fresh page (a clean card stack): the request samples drawn as a real hint-drawn card + the mixed Tốn rows */
  const p2=await b.newPage({viewport:vp});p2.on('pageerror',e=>errs.push(e.message.slice(0,200)));await p2.route(/\.(webp|png|jpg|jpeg|mp3|ogg|m4a|mp4|webm)(\?|$)/,r=>r.abort());await p2.route(/workers\.dev/,r=>r.abort());
  await p2.goto(URL+'?khost=0');await p2.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p2.waitForTimeout(1200);
  const F6=await p2.evaluate(()=>{document.getElementById('title').hidden=true;if(typeof kc2SelOn==='function')kc2SelOn=()=>false;__lifeStart();Q.length=0;render();const st=h=>String(h==null?'':h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
   const SM=[["Tìm kẻ tung tin","Tùy duyên · thành: chứng cứ Lý Nhu +1, thiện cảm -10 · hỏng: oán ta +3"],["odds Sủng loss","Có cơ · thành: Danh +4, Sủng -3"],["zero","Có cơ · thành: thiện cảm 0, Danh +2"],["art","Vững · được ngay: Cầm +1 · thành: Danh +2"],["chàng","Có cơ · thành: chàng tài cán +6, Danh +2"],["off_bac","Có cơ · được ngay: Bạc +50 · kèm ngay: ngươi nợ ông một ân · thành: thiện cảm +8 · hỏng: Danh -2"]];
   /* F6: real card faces of the samples (hint-drawn) + the mixed Tốn rows (K-TON-REL-2) */
   const F=[];try{const X=SM.map(([n,x])=>({n,x}));Q.length=0;Q.unshift({t:'Thử',txt:'probe',hideOut:true,opts:X});render();
     const B=SM.map(([n])=>[...document.querySelectorAll('#modal .opts button[data-m]')].find(bb=>st(bb.textContent).includes(n)));const rows=bb=>[...bb.querySelectorAll('.kr')].map(r=>r.className+'='+st(r.textContent));
     F.push({f:'F6',src:'face Tìm kẻ tung tin',p:'thiện cảm khi thành',h:rows(B[0]||document.body).join(' | '),ok:!!B[0]&&rows(B[0]).some(t=>/kr-thanh.*=Thành.*thiện cảm\s*[−-]+ khi thành/.test(t))});
     F.push({f:'F6',src:'face off_bac',p:'Được ngay row',h:rows(B[5]||document.body).join(' | '),ok:!!B[5]&&rows(B[5]).some(t=>/kr-ngay.*=Được ngay\s*Bạc/.test(t))&&!rows(B[5]).some(t=>/kr-thanh.*Bạc/.test(t))});
     Q.length=0;const T=[{n:'rc-ch-o07 Nhận lỗi',c:{danh:-2,th:-3},w:{duc:2}},{n:'rc-ch-o13',c:{danh:-4,th:-3},w:{duc:2}}];T.forEach(o=>o.x=optLine(o));Q.unshift({t:'Thử',txt:'probe',opts:T});render();
     T.map(o=>[...document.querySelectorAll('#modal .opts button[data-m]')].find(bb=>st(bb.textContent).includes(o.n))).forEach((bb,i)=>{if(!bb){F.push({f:'F6',src:'face '+T[i].n,p:'not drawn',h:'',ok:false});return}const r=rows(bb);F.push({f:'F6',src:'face '+T[i].n,p:'Tốn Danh + Thái hậu',h:r.join(' | '),ok:r.some(t=>/kr-ton.*=Tốn.*Danh \d+.*Thái hậu → ta: thiện cảm \d+/.test(t))&&!r.some(t=>/kr-kem.*Thái hậu/.test(t))})});Q.length=0;render()}catch(e){F.push({f:'F6',src:'faces',p:String(e),h:'',ok:false})}
   return F});await p2.close();RR.out=RR.out.concat(F6);
  const R=RR.out;const B=R.filter(x=>!x.ok);tot+=R.length;bad+=B.length;const by={};for(const x of R){by[x.f]=by[x.f]||[0,0];by[x.f][0]++;if(!x.ok)by[x.f][1]++}
  console.log(`${dev}: lines read ${RR.n}; pieces checked ${R.length}; per family [checked, FAIL] ${JSON.stringify(by)}`);
  for(const x of B.slice(0,25))console.log(`| ${dev} | FAIL ${x.f} | ${x.src.slice(0,40)} | ${x.p.slice(0,60)} | ${x.h.slice(0,140)} |`);
  if(errs.length){console.log('page errors',errs.slice(0,3).join(' | '));bad++}await p.close()}
 await b.close();console.log(bad?`FAIL ${bad} / ${tot}`:`ALL PASS ${tot}/${tot}`);process.exit(bad&&!process.env.REPORT_ONLY?1:0)})();
