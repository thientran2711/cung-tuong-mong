/* dev/test/kit-hint-road-nghi.js — K-HINT-ROAD-NGHI family scan (FOREMAN D c5 01/12 14:31Z, RV-D-22 N1; law 3 «before = after», law 11 whole group).
   A plot road has TWO halves on the act card's Kèm line (j70 face line): «Bày mưu <route>: chuẩn bị N tuần chờ <moment>» and
   «ra tay ngay chỉ <odds> – <name> sinh nghi thì khó thành hơn – sa xuống Mong manh thì đành bỏ mưu»; the road text (j70RoadTxt) splits the second half again
   at «; » / «, ». Family = every route of every plot method (M70[*].R) × every odds word of the act-now half (7) × two suspicious seniors × both road shapes
   × both cards of the harm deed («Tự ra tay» / «Giao cho người làm» = the same Kèm line under a different title) × Fold 755x1000 + iPad 1180x820.
   PASS per line: (a) kaRows keeps EVERY road piece in the Kèm row (never Được / Mất / Bại); (b) the card drawn by the kit (kitParse → .kr rows) has no road
   words in its Thành / Bại / Được / Mất rows; (c) kitHintPhrase at hint level 0 / 1 / 2 keeps the road words (no «Thân thể», «Bạc −», «mất mạng»).
   usage: node dev/test/kit-hint-road-nghi.js <dev/index.html>   exit 1 on FAIL. KMUT=1 = the build with the OLD road test (/^Bày mưu\s/) → must FAIL. */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
let FILE=path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));
if(process.env.KMUT==='1'){let s=fs.readFileSync(FILE,'utf8');const n0=s.length;s=s.replace(/const KIT_HINT_ROAD=\/[^\n]*?\/i;window\.KIT_HINT_ROAD/,'const KIT_HINT_ROAD=/^Bày mưu\\s/i;window.KIT_HINT_ROAD');if(s.length===n0)throw new Error('KMUT anchor');FILE=FILE.replace(/\.html$/,'-kmut.html');fs.writeFileSync(FILE,s)}
const HINT=/(^|\s|\()(Bày mưu\s|chuẩn bị \d+ tuần|ra tay ngay|thì đành bỏ|sinh nghi thì)/i;/* = d-focus-gm-b's own HINT test */
(async()=>{const b=await chromium.launch();let fail=0;const out=[];
 for(const [dev,w,h] of [['fold',755,1000],['ipadAir',1180,820]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
  await p.goto('file://'+FILE,{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>typeof kaRows==='function'&&typeof kitHintPhrase==='function'&&typeof M70==='object'&&typeof kitParse==='function',null,{timeout:180000});
  const r=await p.evaluate(HS=>{const HINT=new RegExp(HS,'i');const W=t=>String(t).toLowerCase().replace(/<[^>]*>/g,'').replace(/[,.:;·()–—-]/g,' ').split(/\s+/).filter(w=>w.length>1);
   const routes=[];for(const k in M70)for(const x of M70[k].R){const n=String(x.n||'').toLowerCase().replace(/,\s*/g,' ').replace(/;\s*/g,' ').trim();if(n)routes.push(n)}
   const who=["Hoàng hậu Tăng Linh Vận","Quý phi Tăng Thanh Ca"];const bad=[];let lines=0,pieces=0;
   for(const rt of routes)for(const od of KIT_ODDS)for(const v of who)for(const shape of [0,1])for(const card of ["Tự ra tay","Giao cho người làm"]){
    const kem=shape===0?`Bày mưu ${rt}: chuẩn bị 2 tuần chờ ngày hội đông người; ra tay ngay chỉ ${od} – ${v} sinh nghi thì khó thành hơn – sa xuống ${KIT_ODDS[0]} thì đành bỏ mưu`
     :`Bày mưu ${rt}: chuẩn bị 2 tuần, chờ ngày hội đông người; ra tay ngay chỉ ${od}; ${v} sinh nghi thì khó thành hơn, sa xuống ${KIT_ODDS[0]} thì đành bỏ mưu`;
    const line=`${od} · tốn: 1 khắc · thành: ${card==="Tự ra tay"?"nàng bị tổn hại":"người được sai làm xong việc"} · hỏng: lộ là ngươi · kèm: ${kem}`;lines++;
    /* (a) kaRows */const R=kaRows(kaModelStr(line));for(const k of ["duoc","mat"])for(const x of R[k]){const t=kaPlain(x.h);if(HINT.test(t))bad.push(['a',k,card,t.slice(0,80)])}
    const kemT=R.kem.map(x=>kaPlain(x.h)).join(' | ');if(!/Bày mưu/.test(kemT)||!/ra tay ngay chỉ/.test(kemT))bad.push(['a','kem-missing',card,kemT.slice(0,120)]);
    /* (b) the drawn card */const d=document.createElement('div');d.innerHTML=kitParse(line);document.body.appendChild(d);
    for(const row of d.querySelectorAll('.kr-thanh,.kr-bai,.kr-duoc,.kr-mat'))for(const e of row.querySelectorAll('.krv .ef')){const t=e.textContent.replace(/\s+/g,' ').trim();if(HINT.test(t))bad.push(['b',row.className.split(' ')[1],card,t.slice(0,80)])}
    if(document.documentElement.scrollWidth>innerWidth+1)bad.push(['b','h-overflow',card,line.slice(0,60)]);d.remove();
    /* (c) the hint phrase, every piece the kit can cut the Kèm into */
    for(const pc of [].concat(...kSplitTop(kem,/; /y).map(q=>kSplitTop(q,/, /y))).map(x=>x.trim()).filter(Boolean)){if(!KIT_HINT_ROAD.test(pc))continue;pieces++;
     for(const lv of [0,1,2]){const hh=kitHintPhrase(pc,-1,"",lv,"kèm");const t=hh?(Array.isArray(hh)?hh[lv]:String(hh)):'';const want=W(pc).filter(x=>!/^\d+$/.test(x)),got=W(t);
      if(want.filter(x=>got.includes(x)).length<Math.ceil(want.length*.6)||/thân thể|mất mạng/i.test(t)||/bạc\s*[−-]/i.test(t))bad.push(['c',lv,card,pc.slice(0,60)+' → '+t.slice(0,60)])}}
    /* every road piece is caught by the ONE road test */
    for(const pc of [].concat(...kSplitTop(kem,/; /y).map(q=>kSplitTop(q,/, /y))).map(x=>x.trim()).filter(Boolean))if(!KIT_HINT_ROAD.test(pc)&&!/^chờ /.test(pc))bad.push(['road',0,card,pc.slice(0,80)])}
   return {routes:routes.length,lines,pieces,bad}},HINT.source);
  out.push(`${dev}: routes ${r.routes} · lines ${r.lines} · road pieces ${r.pieces} · bad ${r.bad.length}${errs.length?' · page errors '+errs.length+' '+errs[0]:''}`);
  for(const x of r.bad.slice(0,8))out.push('  BAD '+JSON.stringify(x));fail+=r.bad.length+errs.length;await p.close()}
 await b.close();if(process.env.KMUT==='1')try{fs.unlinkSync(FILE)}catch(e){}
 console.log(out.join('\n'));console.log(fail?`KIT-HINT-ROAD-NGHI FAIL ${fail}`:'KIT-HINT-ROAD-NGHI PASS');process.exit(fail?1:0)})();
