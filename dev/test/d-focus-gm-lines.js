/* D-FOCUS-GM-2 (law 3 + 11; OD L2677–2678): FAMILY SCAN of every talk / door CHOICE line a person card, a door member and a focus plaque read.
   Every option of talkOpts(p) for every person kind (rivals incl. same house, Hoàng hậu, home people, Thái hậu, Thái y, Tổng quản, chests, lãnh cung)
   + every ONE-door member's own line (ONE.members → m.x) is read the way the kit draws it (optLine → kitParse → kitFaceOf) and must have:
   (a) GATE — no exact STAT CHANGE in Được / Mất: an unsigned «bớt / thêm / giảm / tăng … N» or «<stat> N» piece (the kit choice formatter marks only a SIGNED number,
       so «bớt oán ta 5» reached the plaque whole); a state / bar («cớ: ghen 41», «thiện cảm từ 60») is not a change;
   (b) GATE — «Nhờ giúp đỡ» (no door, talk option) shows its real outcomes: ≥1 mark piece in Được and ≥1 in Mất;
   (d) GATE — a FALL of oán / ghen against her («nàng bớt oán ta −−») sits in Được, never in Mất;
   (c) REPORT (not gated, listed for the foreman): other bare counts («nắm 1 chứng cứ», «biết 2 điều») and lines whose Được / Mất name no mark / thing at all.
   usage: node dev/test/d-focus-gm-lines.js http://127.0.0.1:<port>/index.html · exit 0 = LINES PASS */
const {chromium}=require('playwright');const URL=process.argv[2];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:755,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|m4a|mp4|webm)(\?|$)/,r=>r.abort());await p.route(/workers\.dev/,r=>r.abort());
 await p.goto(URL+'?khost=0');await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1500);
 const out=await p.evaluate(()=>{document.getElementById('title').hidden=true;if(typeof kc2SelOn==='function')kc2SelOn=()=>false;start();if(S.srv){delete S.srv;try{deal()}catch(e){}}try{NLP=null}catch(e){}
  for(let i=0;i<3&&!S.dead;i++){Q.length=0;endTurn()}Q.length=0;S.bac=500;S.suc=80;S.rank=Math.max(S.rank,2);S.buoi=0;S.met=S.met||{};for(const x of rivals)S.met[x.id]=1;
  for(const x of liveRivals(true))try{oanAdd(x,S,20)}catch(e){}/* every rival resents her a little: the «Tạ lỗi» / «Nhún nhường» / talk lines that EASE oán are drawn (pvOan fall) */
  const face=h=>{const d=document.createElement('div');h=String(h||'');d.innerHTML=/class="(kb|kr )/.test(h)?h:kitParse(h);const F=kitFaceOf(d);return {duoc:F.duoc.map(x=>x.t),mat:F.mat.map(x=>x.t)}};
  const UNIT=/^\s?(khắc|lượng|người|việc|món|lần|ngày|tuần|tháng|năm|tuổi|buổi|lá|thẻ|cái|vị|bạc)(?![\p{L}])/u;
  const rawNum=t=>{const re=/(\d+)/g;let m;while((m=re.exec(t))){const post=t.slice(m.index+m[0].length);if(UNIT.test(post))continue;return true}return false};
  const STAT='oán|ghen|thiện cảm|quý|Danh|Đức|Sủng|Sức|Bạc|Sắc|Tài|Tâm cơ|Tâm trạng|tin|thù|khỏe|tình ý';
  const chgNum=t=>new RegExp('(^|[^\\p{L}])(bớt|thêm|giảm|tăng)\\s+(?:[\\p{L}]+\\s+){0,3}?\\d','u').test(t)||new RegExp('(?<!cớ:\\s?(?:[\\p{L}]+\\s)?)(^|[^\\p{L}])('+STAT+')(?:\\s(?:ta|ngươi|nàng))?\\s\\d','iu').test(t);
  const real=t=>/[+−-]\s*$|[+−]{1,3}(?=[\s,)·]|$)|[+−]{1,3}\s*(đến|hoặc)|\b(có|mất|lấy|nắm|biết|được)\b/u.test(t);
  const P=[];try{for(const x of homePeople())P.push(x)}catch(e){}
  for(const v of liveRivals(true).filter(x=>x.alive&&!x.out)){try{P.push(v.queen&&qOn()?{...rp(v),kind:'hh',name:'Hoàng hậu '+v.name}:rp(v))}catch(e){}try{P.push({kind:'chest',ref:v,name:'Rương của '+v.name})}catch(e){}}
  P.push({kind:'th',name:'Thái hậu'},{kind:'ty',name:'Thái y'},{kind:'ksp',name:'Tổng quản'});try{for(const x of lcPeople('Phế phi'))P.push(x)}catch(e){}
  const bad=[],rep=[],seen=new Set();let n=0,nh=0,nf=0;
  const chk=(who,src,name,line,o)=>{if(!line)return;const F=face(line);const key=src+'|'+name+'|'+F.duoc.join('/')+'|'+F.mat.join('/');if(seen.has(key))return;seen.add(key);n++;
   for(const t of [...F.duoc,...F.mat])if(chgNum(t)&&rawNum(t))bad.push({k:'change-number',who,src,name,piece:t});else if(rawNum(t))rep.push({k:'count',who,src,name,piece:t});
   for(const t of [...F.duoc,...F.mat])if(/bớt (oán|ghen)|(oán|ghen)( ta| ngươi)?\s*[−-]/.test(t))nf++;
   for(const t of F.mat)if(/(^|\s)(bớt (oán|ghen)|(oán|ghen)( ta| ngươi)?\s*[−-]{1,3}(\s|,|$))/.test(t)&&!/(quý|thiện cảm)[^,]*[−-]/.test(t))bad.push({k:'fall-in-Mất',who,src,name,piece:t});/* (d) a FALL of her oán / ghen is her gain: it sits in Được, never Mất */
   const mk=L=>L.some(t=>/[+−]\s*$|[+−]{1,3}(?=[\s,)·]|$)/.test(t));
   if(src==='card'&&/^Nhờ giúp đỡ/.test(name)){nh++;if(!mk(F.duoc)||!mk(F.mat))bad.push({k:'no-outcome',who,src,name,pieces:[...F.duoc,'|',...F.mat]})}
   else if(o&&!o.lock&&!o.notice&&!o.fix&&!(F.duoc.concat(F.mat)).some(real))rep.push({k:'no-mark',who,src,name,pieces:[...F.duoc,...F.mat]})};
  for(const pp of P){S.visit={k:S.place,people:[pp],talked:false,tk:{}};popIdx=null;let T=[];try{T=talkOpts(pp)||[]}catch(e){continue}
   for(const o of T){let h='';try{h=String(optLine(Object.assign({},o))||'')}catch(e){}chk(pp.kind+':'+pp.name,'card',o.n+(o.tsw?' · '+o.tsw:''),h,o);
    if(o.door&&typeof DOOR==='object'&&typeof ONE==='object'){try{const r=DOOR.byK(o.door);const {L:M}=ONE.members(doorPP(pp,0,r.k),r);for(const m of M||[])chk(pp.kind+':'+pp.name,'member '+r.k,String(m.n).replace(/<[^>]+>/g,''),String(m.x||''),{lock:false})}catch(e){}}}}
  return {n,nh,nf,people:P.length,bad,rep}});
 {const by={};for(const x of out.rep){const k=x.k+' · '+x.src.replace(/ .*/,'')+' · '+x.name;(by[k]=by[k]||[]).push(x)}for(const [k,L] of Object.entries(by))console.log('REPORT '+k+' ×'+L.length+'  e.g. '+JSON.stringify(L[0].piece||L[0].pieces)+' ('+L[0].who+')')}
 const by={};for(const x of out.bad){const k=x.k+' · '+x.src.replace(/ .*/,'')+' · '+x.name;(by[k]=by[k]||[]).push(x)}
 for(const [k,L] of Object.entries(by))console.log('BAD '+k+' ×'+L.length+'  e.g. '+JSON.stringify(L[0].piece||L[0].pieces)+' ('+L[0].who+')');
 console.log(`lines read ${out.n} · «Nhờ giúp đỡ» lines ${out.nh} · oán/ghen-fall pieces ${out.nf} · people ${out.people} · bad ${out.bad.length} · report ${out.rep.length} · page errors ${errs.length}`);await b.close();
 const fail=out.bad.length||errs.length||out.n<50||!out.nh||!out.nf;console.log(fail?`LINES FAIL ${out.bad.length}`:'LINES PASS');process.exit(fail?1:0)})();
