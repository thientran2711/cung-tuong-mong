/* b-chain-rest (B-CHAIN-2 follow-up, Foreman B c4 01/12; law 3 «the chip says what the record holds» + real-world law): the default pick at her
   first walk of the day (j95sEntAuto, 0 taps) judged «free» at the khắc she LEFT; the walk takes 1–2 khắc, and the record (j95sPick) judges at the
   khắc the outing STARTS. A maid on her rest turn («đang nghỉ theo lượt») then was picked, the record rightly left her home, but the chip still said
   «<tên> theo hầu». Here her rest turn is forced from the next khắc on (her own day, j95sLife) for the one the default would take.
   R1 after the walk, every id in today's pick (S.ent.ids) is with her in the record (row follow / go → me at this khắc)
   R2 the chip line names exactly those people («<tên> theo hầu»), or «Ngươi đi một mình» when nobody is with her
   R3 when another of her people is free at the outing khắc, the default takes her instead (she does not walk alone for nothing)
   R5 whole group, her runner (jptime ptRunner, auto): her best messenger on her rest turn NOW is not sent; another free one of her people is
   R4 change mode: a person newly picked while she is out (not walking with her now) — the chip names only who is with her now
   (lãnh cung is no outing in the record: nobody follows there, j95sPass away(); left out here)
   usage: node dev/test/b-chain-rest.js [url]   Exit 1 on any FAIL. */
const {chromium}=require('playwright');const path=require('path');
const URL=process.argv[2]||'file://'+path.resolve(__dirname,'../../index.html');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(0);
 await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof j95sEntAsk==='function',null,{timeout:0});await p.waitForTimeout(2000);
 const RR=await p.evaluate(()=>{const o=[];BAL.visit.cap=0;for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;window.__nlInner=1;document.getElementById('title').hidden=true;
  const drain=()=>{for(let n=0;n<40&&Q.length;n++){const m=Q[0];if(m.opts&&m.opts.length){const i=m.opts.findIndex(x=>!x.off);try{chooseM(i<0?0:i)}catch(e){Q.shift()}if(Q[0]===m)Q.shift()}else Q.shift()}};
  const endDay=()=>{const d=wk();S.cyb=Object.assign(S.cyb||{},{lie:wk(),rk:wk(),rv:"lui"});for(let n=0;n<12&&wk()===d;n++){window.__bot=1;drain();S.toMorning=0;used=4;S.buoi=B4L;nextBuoi()}drain();window.__bot=0};
  const life0=j95sLife;let rest=null,kRest=99;
  window.j95sLife=j95sLife=function(R,q,o,hk,Y){const L=life0.apply(this,arguments);if(!rest||q.id!==rest)return L;return L.map((x,i)=>i>=kRest?[hk,"shift","",`đến lượt nghỉ`]:x)};
  const withMe=(id,kh)=>{const x=S.roster&&S.roster.P[id]&&S.roster.P[id][kh];return !!(x&&x[2]==="me"&&(x[1]==="follow"||x[1]==="go"))};
  let NM={};const nm=id=>NM[id]||(j95sMine().find(z=>z.id===id)||{}).name;
  for(let run=0;o.length<6&&run<40;run++){const r={};rest=null;kRest=99;
   for(let i=0;i<60;i++){start();if(!isSrv()&&!(typeof isKc==="function"&&isKc())&&!(window.cycOn&&cycOn(S)))break}Q.length=0;quiet=false;S.rank=3;palFix();Q.length=0;S.palCer=0;
   endDay();S.buoi=0;used=0;S.place="home";Q.length=0;J95S.lc=null;J95S.last=null;try{j95sync()}catch(e){}
   NM={};for(const z of j95sMine())NM[z.id]=z.name;const L0=j95sMine().filter(z=>z.free);if(L0.length<2)continue;/* needs a second free person for R3 */
   const first=(L0.find(z=>z.close)||L0.slice().sort((a,b)=>(b.s.loyal||0)-(a.s.loyal||0))[0]);rest=first.id;kRest=j95kh()+1;r.rest=first.name;
   J95S.lc=null;J95S.last=null;try{j95sync()}catch(e){}
   const places=Object.keys(MAPH.places).filter(k=>k!=="home"&&k!=="kn"&&k!=="dtd"&&k!=="lc"&&(typeof accessOf!=="function"||(accessOf(S,k)||{ok:true}).ok));
   const k=places[run%places.length];r.k=k;try{goTo(k)}catch(e){r.err=e.message}r.at=S.place;if(S.place!==k){drain();continue}
   try{j95sync()}catch(e){}const kh=j95kh();r.kh=kh;r.ids=(S.ent&&S.ent.ids||[]).slice();r.names=r.ids.map(nm);
   r.with=r.ids.filter(id=>withMe(id,kh)).map(nm);r.retinue=Object.keys(S.roster.P).filter(id=>withMe(id,kh)).map(nm).filter(Boolean);
   const N=kitNoticeList().find(x=>x.id==="entpick");r.chip=N&&N.line;
   r.others=L0.filter(z=>z.id!==rest).length;r.otherFreeNow=j95sMine().filter(z=>z.id!==rest&&j95sFree(z.x,"home")).length;
   /* R4: change mode, pick everyone free + keep */
   Q.length=0;r.free4=j95sMine().some(z=>z.free);if(N&&N.go){N.go();const m=Q[0];if(m&&m.pid==="entpick"){for(const c of m.opts)if(c.entId&&!c.off)c.sel=true;const g=m.opts.find(c=>c.entGo);if(g&&!g.off){chooseM(m.opts.indexOf(g));try{j95sync()}catch(e){}
     const N2=kitNoticeList().find(x=>x.id==="entpick");r.chip4=N2&&N2.line;r.with4=Object.keys(S.roster.P).filter(id=>withMe(id,j95kh())).map(nm).filter(Boolean);r.ids4=(S.ent.ids||[]).map(nm)}}}
   drain();o.push(r)}
  window.j95sLife=j95sLife=life0;
  /* R5 */o.r5=[];for(let run=0;run<4&&typeof ptRunner==="function";run++){for(let i=0;i<60;i++){start();if(!isSrv()&&!(typeof isKc==="function"&&isKc())&&!(window.cycOn&&cycOn(S)))break}Q.length=0;quiet=false;S.rank=3;palFix();Q.length=0;
   endDay();S.buoi=1;used=1;S.place="home";Q.length=0;J95S.lc=null;J95S.last=null;try{j95sync()}catch(e){}const b=bestSent(S);if(!b||!S.roster)continue;const id=ptPid(b),e=S.roster.P[id];if(!e)continue;
   const kh=j95kh();const save=e[kh];e[kh]=["home","shift","","đến lượt nghỉ"];const m=ptRunner();o.r5.push({rest:b.name,sent:m&&m.name,other:(S.staff||[]).filter(s=>s!==b&&!s.out&&!s.spyFor).length+(S.maid&&S.maid.name?1:0)});e[kh]=save;
   /* R6 (B-RV-8 REVIEW 21): every trusted one + her ma ma on rest, one untrusted servant free → nobody is sent, the reason says «chưa đủ tin» */
   {const st=(S.staff||[]).filter(s=>s&&!s.out&&!s.spyFor&&s.sid!=null);const u=st.find(s=>s!==b&&ptFree(s)&&ptRestOK(s));/* B-RV-8 R21 r2 note: the untrusted one must be FREE in the day record */if(u){const tin0=u.tin;u.tin=0;const rs=[];const rest=x=>{const q=S.roster.P[ptPid(x)];if(q){rs.push([q,q[kh]]);q[kh]=["home","shift","","đến lượt nghỉ"]}};
    for(const s of st)if(s!==u&&tinOf(s)>=BAL.tinLv.send)rest(s);if(S.maid&&S.maid.name)rest(S.maid);const m6=ptRunner();o.r6=o.r6||[];o.r6.push({untrusted:u.name,uTin:tinOf(u),sent:m6&&m6.name,sentTin:m6?tinOf(m6):null,why:ptNoSentWhy(),scout:(()=>{try{const v=(typeof rivals!=="undefined"?rivals:[]).find(x=>x&&x.alive&&!x.out&&!locKnown(x)&&!together(S,x));return v?scoutBtn(v).replace(/<[^>]+>/g," ").replace(/\s+/g," ").slice(0,200):null}catch(e){return "err "+e.message}})()});
    for(const [q,v] of rs)q[kh]=v;if(tin0===undefined)delete u.tin;else u.tin=tin0}}}
  return {runs:o,r5:o.r5,r6:o.r6||[],send:BAL.tinLv.send}});
 const res=[];const ok=(c,m)=>res.push((c?'ok   ':'FAIL ')+m);
 const R=RR.runs,R5=RR.r5||[];for(const r of R)console.log(JSON.stringify(r));console.log(JSON.stringify(R5));
 ok(R.length>=3,`walks with her default maid on rest from the next khắc: ${R.length}`);
 const line=a=>a.length?`${a.join(", ")} theo hầu`:"Ngươi đi một mình";
 for(const r of R){
  ok(!r.names.includes(r.rest),`R1 ${r.k}: the maid on her rest turn (${r.rest}) is not in today's pick ${JSON.stringify(r.names)}`);
  ok(r.with.length===r.ids.length,`R1 ${r.k}: every one picked is with her in the record ${JSON.stringify(r.with)} of ${JSON.stringify(r.names)}`);
  ok(r.chip===line(r.retinue),`R2 ${r.k}: chip «${r.chip}» = record «${line(r.retinue)}»`);
  ok(!r.otherFreeNow||r.with.length>0,`R3 ${r.k}: another free person (${r.otherFreeNow}) → one of them walks with her (${JSON.stringify(r.with)})`);
  ok(!r.free4||r.chip4!==undefined,`R4 ${r.k}: someone free (${r.free4}) → change mode reached («Giữ những người này» tapped)`);if(r.chip4!==undefined)ok(r.chip4===line(r.with4),`R4 ${r.k}: change mode chip «${r.chip4}» = with her now «${line(r.with4)}» (picked ${JSON.stringify(r.ids4)})`)}
 ok(R5.length>=2,`R5 lives with a runner: ${R5.length}`);for(const r of R5)ok(r.sent!==r.rest,`R5 her best messenger ${r.rest} on her rest turn is not sent (sent: ${r.sent||'nobody'}, others ${r.other})`);
 const R6=RR.r6||[],BAL_SEND=RR.send;console.log(JSON.stringify(R6));ok(R6.length>=2,`R6 lives tried: ${R6.length}`);for(const r of R6){ok(!r.sent||r.sentTin>=BAL_SEND,`R6 trusted ones + ma ma resting, only ${r.untrusted} (tin ${r.uTin}) free → nobody untrusted sent (sent: ${r.sent||'nobody'})`);ok(r.sent||/đủ tin/.test(r.why),`R6 reason «${r.why}» says not trusted enough`);ok(r.sent||(r.scout!=null&&!/^err/.test(r.scout)&&(r.scout===''||/đủ tin/.test(r.scout))),`R6 scout button reason «${r.scout}» (none = no unseen rival) says not trusted enough`)}
 ok(!errs.length,'page errors: '+errs.length+(errs.length?' '+errs.slice(0,3).join(' | '):''));
 console.log(res.join('\n'));const f=res.filter(x=>x.startsWith('FAIL')).length;console.log(f?`b-chain-rest: ${f} FAIL`:'b-chain-rest: PASS');await b.close();process.exit(f?1:0)})();
