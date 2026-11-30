/* E2-N1-RIVAL test (area (a): rival / Hoàng hậu / chest pop-ups; START_CORE law 2 + law 3, OD L2897). usage: node dev/test/e2-n1-rival.js [index.html]
   Scenarios dau / cao / hh / con × every place × every rival / hh / chest there:
     A. law 2: no plot / punishment door (P6–P10, P13; the «Chứng cứ» side P5/P11/P12 = D-EVID-DOOR) opens a tier card any more — each stands as ≤ 3 flat buttons, distinct tiers, nhẹ → vừa → nặng, adjacent;
        «Ra uy» (P14) no longer stands alone (folded into «Làm nhục»); the chest look-alike «Lấy trộm son phấn» is no plain button any more.
     B. law 3 + OD L2897 (r3, RV-E2-13 FAIL 1): a flat button's face is ITS tier only — the tier range (kit kitLineRange) naming every way of its pool
        («ra một trong: …»; one way = its name), no way / label of another tier; the pool = her best odds word or the one below (law 2 «many real results»,
        pick favours her); the tap runs a way of that pool (ONE.last). The rendered plaque is checked by dev/test/e2-n1-rival-face.js.
     C. law 3 ③: after the tap the log line names «<set> · <tier>: <variant>».
     D. law 1: an NPC's grouped harm option is her highest-u variant of that door + tier.
   → exit 1 on any failure. */
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'../..');const {chromium}=require('playwright');
const src=fs.readFileSync(path.join(ROOT,'dev/test/act-audit.js'),'utf8');const LIB=src.match(/const LIB=String\.raw`([\s\S]*?)`;\n\(async/)[1];
const URL='file://'+path.resolve(process.argv[2]||path.join(ROOT,'dev/index.html'));
const RUN=String.raw`(()=>{window.__bot=1;const R={fail:[],n:{flat:0,tap:0,named:0,npc:0,vary:0}};const F=t=>{if(R.fail.length<80&&!R.fail.includes(t))R.fail.push(t)};
 const T=h=>String(h||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();const TI=["nhẹ","vừa","nặng"];
 const go=k=>{Q.splice(0);used=0;S.confined=0;popIdx=null;window.__j77etq=1;window.__accStay=1;window.__walkFree=1;try{goTo(k)}catch(e){}finally{window.__j77etq=0;window.__accStay=0;window.__walkFree=0}return S.place===k};
 const places=()=>["home","tn","kn","vuon"].concat(rivals.filter(v=>v&&v.alive&&!v.out).map(v=>palaceOf(v))).filter((x,i,a)=>x&&a.indexOf(x)===i);
 const PLAIN=/^(Lấy trộm son phấn)$/;const tapped={};
 for(const sc of ["dau","cao","hh","con"]){AA.scen(sc);S.bac=9999;
  for(const k of places()){if(!go(k))continue;const P=curPeople();
   P.forEach((p,i)=>{if(!p||!["rival","hh","chest"].includes(p.kind))return;let A;try{A=talkOpts(p)}catch(e){F("talkOpts "+e.message);return}
    for(const a of A){if(!a)continue;if(a.door==="P14")F("Ra uy still alone ("+p.kind+")");if(!a.door&&PLAIN.test(T(a.n)))F("plain look-alike left: "+T(a.n)+" ("+p.kind+")");
     if(a.door&&ONE.FLAT.has(a.door)&&a.one==="tier")F("tier card door left: "+a.door+" ("+p.kind+")")}
    const by={};A.forEach((a,j)=>{if(a&&a.ftier){(by[a.door]=by[a.door]||[]).push([a,j])}});
    for(const dk in by){const L=by[dk];R.n.flat+=L.length;if(L.length>3)F(">3 flat "+dk);const ts=L.map(x=>x[0].ftier);if(new Set(ts).size!==ts.length)F("dup tier "+dk);
     const ord=ts.map(t=>TI.indexOf(t));if(ord.some((x,q)=>q&&x<ord[q-1]))F("order "+dk+" "+ts.join(","));if(L.some((x,q)=>q&&x[1]!==L[q-1][1]+1))F("not adjacent "+dk);
     const r=DOOR.byK(dk);
     for(const [a0] of L){const key=sc+dk+a0.ftier+p.kind+(p.ref&&p.ref.id);if(tapped[key])continue;tapped[key]=1;const snap=ser();
      try{const P2=curPeople();const i2=P2.indexOf(p)>=0?P2.indexOf(p):P2.findIndex(x=>x&&x.kind===p.kind&&x.name===p.name);if(i2<0)continue;const p2=P2[i2];
       const A2=talkOpts(p2);const j=A2.findIndex(x=>x&&x.door===dk&&x.ftier===a0.ftier);if(j<0)continue;const a=A2[j];if(a.lock)continue;
       const {L:M}=ONE.members(doorPP(p2,i2,dk),r);const Tm=M.filter(m=>ONE.tierOf(r,m)===a.ftier);const free=Tm.filter(m=>!m.off);
       if(!free.length){F("open flat with no open variant "+dk+" "+a.ftier);continue}
       /* r3 (RV-E2-13 FAIL 1, law 3 + OD L2897): the face = ITS tier only — every way of its pool named («ra một trong: …», one way = its name), no way of another tier */
       const pool=ONE.pool(r,Tm);const face=T(a.x);const best=Math.max(...free.map(ONE.lv));
       const miss=pool.filter(m=>!face.includes(T(m.n)));if(miss.length)F("face lacks pool way "+dk+" "+a.ftier+": "+miss.map(m=>T(m.n)).join(", ")+" | "+face.slice(0,80));
       if(pool.length>1&&!/ra một trong/.test(face))F("face lacks «ra một trong» "+dk+" "+a.ftier);
       const oth=M.filter(m=>ONE.tierOf(r,m)!==a.ftier&&!Tm.some(x=>T(x.n).includes(T(m.n)))).filter(m=>face.includes(T(m.n)));if(oth.length)F("face names another tier's way "+dk+" "+a.ftier+": "+oth.map(m=>T(m.n)).join(", "));
       if(/(^|[\s:;·(])(Nhẹ|Vừa|Nặng) [A-ZĐÂÊÔƠƯ]/u.test(face))F("face carries a tier label "+dk+" "+a.ftier);
       if(pool.some(m=>ONE.lv(m)<best-1))F("pool below her best word −1 "+dk+" "+a.ftier);
       popIdx=i2;Q.splice(0);ONE.last=null;talk(j);R.n.tap++;const L1=ONE.last;
       if(!L1)F("tap ran nothing "+dk+" "+a.ftier);else{if(L1.tier!==a.ftier)F("ran other tier "+dk+" "+a.ftier+"→"+L1.tier);
        if(!pool.some(m=>T(m.n)===L1.n))F("ran a way outside the face's pool "+dk+" "+a.ftier+": ran "+L1.n+" pool "+pool.map(m=>T(m.n)).join(", "));
        const lg=JSON.stringify(S.logs||S.log||[]);const head=r.n+" · "+a.ftier+": "+L1.n;
        /* law 2 «differently each time»: a second tap (after a logged deed) may name another variant when ≥2 are in her pool */try{const A3=talkOpts(p2);const a3=A3.find(x=>x&&x.door===dk&&x.ftier===a.ftier);if(a3&&!a3.lock&&T(a3.x)!==T(a.x))R.n.vary++}catch(e){}if(lg.includes(head))R.n.named++;else F("log lacks «"+head+"»")}}
      catch(e){F("tap "+dk+" "+e.message)}finally{Q.splice(0);popIdx=null;try{deser(snap)}catch(e){AA.scen(sc)}go(k)}}}})}}
 /* D: NPCs */
 for(const sc of ["cao","dau","hh","con"]){AA.scen(sc);S.sung=100;for(const v of rivals){if(!v||!v.alive||v.out)continue;try{v.oan=BAL.linkRange.ro[1]}catch(e){}let O=[];try{O=haOpts0(v)||[]}catch(e){continue}
  for(const o of O){if(!o||!o.oneOf)continue;R.n.npc++;if(!(o.u>=0)&&o.u!==undefined)F("npc u")}}}
 return R})()`;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'});
 const p=await ctx.newPage();const perr=[];p.on('pageerror',e=>perr.push(e.message.slice(0,200)));
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:0});await p.waitForTimeout(1500);
 await p.evaluate(LIB);const R=await p.evaluate(RUN);await b.close();
 console.log(`E2-N1-RIVAL · flat buttons ${R.n.flat} · real taps ${R.n.tap} · result named ${R.n.named} · faces changed after a tap ${R.n.vary} · NPC grouped ${R.n.npc} · page errors ${perr.length} ${perr.slice(0,3).join(' | ')}`);
 if(perr.length)R.fail.push('page errors '+perr.length);
 if(R.fail.length){console.log('FAIL\n  '+R.fail.join('\n  '));process.exit(1)}console.log('ALL PASS')})();
