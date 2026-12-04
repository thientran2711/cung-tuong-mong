/* D-FACE-PACE-3-R2 (RV-D-46 items 1 + 2; laws 1 + 3): who a stat piece belongs to, and what a result line prints after the tap.
   (A) NPC pieces: a face that names ANOTHER person's change prints jstatpace spPieceOf(that person, …) = that person's own rule, never her pace.
       For every NPC rule the converted faces describe (ap(t) / punPlus(t) on a rival, fall(m) on the accused master, Math.max(0,…) on a foe / a robbed rival)
       × the NPC's stat at 0,1,3,5,20,60,95,100 × each amount: the face number == the change the real rule lands on that NPC (state put back).
       The AOUT outcome texts are read through the real card target (J78.cardV) and must carry that piece; p === her → the same text as spPiece.
   (B) RESULT lines after the tap: j3 PEND.loveletter «Trình lên Hoàng thượng» (fail), jgift kmEmpRun «Thắng khéo» (win), j92 PEND.wdnt «Tự thú»,
       j55 tdAsk (her): the real go() runs (roll forced to the branch), and the Danh the line prints == the Danh change measured on her.
       Her Danh at 0,3,50,95,100 (the pace ceiling and the 0 / 100 clamp both bite somewhere).
   Server: in-process (lib/face-pace-page.js), never a background python server.
   usage: node dev/test/face-pace-4.js [root=.]   exit 1 on any FAIL */
const L=require('./lib/face-pace-page.js');const path=require('path');
(async()=>{const root=path.resolve(process.argv[2]||'.');
 const {p,errs,close}=await L.open(root);
 const R=await p.evaluate(()=>{const out=[];const plain=s=>String(s||"").replace(/<[^>]+>/g,"").replace(/[ ⁣]/g," ");
  const snap=()=>JSON.stringify(ser());const back=j=>{deser(JSON.parse(j));try{Q.length=0}catch(e){}};
  const num=(s,lab)=>{const m=new RegExp(lab+"\\s+([+\\-−]?\\d+|không đổi)").exec(plain(s));return m?(m[1]==="không đổi"?0:+m[1].replace("−","-")):null};
  const has=typeof spPieceOf==="function";const pOf=(who,lab,k,n)=>has?spPieceOf(who,lab,k,n):(typeof spPiece==="function"?spPiece(lab,k,n):`${lab} ${balSg(n)}`);
  const NV=[0,1,3,5,20,60,95,100];
  const riv=()=>liveRivals(true).find(v=>v&&v!==S&&v.alive!==false&&!v.out);
  /* (A1) the rule primitives, one per NPC face family */
  const amt=(k,v)=>({k,v});
  const fams=[
   {who:"j17 AOUT.kframe (ap(t) mother)",k:"danh",lab:"Danh",n:BAL.eff.j8.kframeDanh,rule:(t,n)=>ap(t,{danh:n}),aout:"kframe",ix:0},
   {who:"j55 «nàng mất chỗ dựa» (ap(t))",k:"danh",lab:"Danh",n:BAL.eff.j55.danhDadCut,rule:(t,n)=>ap(t,{danh:n})},
   {who:"jtsb «nàng đành thôi» (ap(a))",k:"danh",lab:"Danh",n:BAL.eff.jtsb.danhGo_3,rule:(t,n)=>ap(t,{danh:n})},
   {who:"j92 AOUT.giahoa (punPlus(t))",k:"danh",lab:"Danh",n:BAL.rl.j92.danhWdFrameResolve_2,rule:(t,n)=>punPlus(t,{danh:n},()=>0),aout:"giahoa",ix:0},
   {who:"jkcg witFoe (f.danh=max(0,…))",k:"danh",lab:"Danh",n:-BAL.kcg.ld.witFoe,rule:(t,n)=>{t.danh=Math.max(0,t.danh+n)}},
   {who:"jty AOUT.tyrob (t.danh=max(0,…))",k:"danh",lab:"Danh",n:-BAL.ty.robDanh,rule:(t,n)=>{t.danh=Math.max(0,t.danh+n)},aout:"tyrob",ix:0},
   {who:"jaudit AOUT.frame Sủng (framed ap(p))",k:"sung",lab:"Sủng",n:-BAL.eff.j8.framedSung,rule:(t,n)=>ap(t,{sung:n}),aout:"frame",ix:0},
   {who:"jdress AOUT.xx Đức (ap(t))",k:"duc",lab:"Đức",n:BAL.lux.xx.ducT,rule:(t,n)=>ap(t,{duc:n}),aout:"xx",ix:0},
   {who:"jdress AOUT.xx Danh (ap(t))",k:"danh",lab:"Danh",n:BAL.lux.xx.danhT,rule:(t,n)=>ap(t,{danh:n}),aout:"xx",ix:0},
   {who:"jrcv / j14 / jagacts3 rise (ap(t) paced)",k:"danh",lab:"Danh",n:BAL.rcv.prop.danh,rule:(t,n)=>ap(t,{danh:n})},
   {who:"jrcv judge Đức (ap(q))",k:"duc",lab:"Đức",n:-BAL.rcv.judge.duc,rule:(t,n)=>ap(t,{duc:n})},
  ];
  for(const F of fams){if(typeof F.n!=="number"||!F.n){out.push({c:"A npc",who:F.who,st:"",shown:"amount missing",real:"",ok:false});continue}
   for(const x of NV){const j0=snap();try{const t=riv();if(!t)throw new Error("no rival");t[F.k]=x;
     const face=plain(pOf(t,F.lab,F.k,F.n));const b=+t[F.k]||0;F.rule(t,F.n);const real=Math.round((+t[F.k]||0)-b);const n=num(face,F.lab);
     let aoOk=true,ao="";if(F.aout){const pv=J78.cardV;J78.cardV=t;t[F.k]=x;try{ao=plain((AOUT[F.aout]||[])[F.ix]);aoOk=ao.includes(face)}finally{J78.cardV=pv}}
     out.push({c:"A npc",who:F.who,st:`${F.k} ${x}`,shown:face+(F.aout?` | AOUT: ${aoOk?"carries it":"MISSING «"+ao.slice(0,80)+"»"}`:""),real,ok:n===real&&aoOk})}
    catch(e){out.push({c:"A npc",who:F.who,st:`${F.k} ${x}`,shown:"error "+e.message,real:"",ok:false})}finally{back(j0)}}}
  /* (A2) the accused master's Sủng: jmaidacc «kèm: ${m.name} Sủng …», m = ownerOf(the maid) = a consort; fall(m,…) → m.sung = cl(m.sung − fallSung, 0, 100) */
  for(const x of NV){const j0=snap();try{const m=riv();if(!m)throw new Error("no rival");m.sung=x;
    const face=plain(pOf(m,"Sủng","sung",-BAL.pun.fallSung));const b=+m.sung||0;const pt=window.punTier;window.punTier=()=>{}/* the piece names fall()'s own Sủng step; the punishment tier is punResTxt's line */;try{fall(m,"test",null,"vua")}finally{window.punTier=pt}const real=Math.round((+m.sung||0)-b);
    out.push({c:"A npc",who:"jmaidacc master Sủng (fall)",st:`sung ${x}`,shown:face,real,ok:num(face,"Sủng")===real})}
   catch(e){out.push({c:"A npc",who:"jmaidacc master Sủng (fall)",st:`sung ${x}`,shown:"error "+e.message,real:"",ok:false})}finally{back(j0)}}
  /* (A3) p === her: spPieceOf(S, …) is spPiece itself */
  if(has)for(const [lab,k,n] of [["Danh","danh",BAL.rcv.prop.danh],["Đức","duc",-BAL.rcv.judge.duc],["Sủng","sung",-BAL.pun.fallSung]]){const a=spPieceOf(S,lab,k,n),b=spPiece(lab,k,n);out.push({c:"A her",who:`spPieceOf(S) ${lab} ${n}`,st:"",shown:a,real:b,ok:a===b})}
  /* (B) result lines after the tap */
  const R0={roll:window.roll,aRoll:window.aRoll,kmEmpAct:window.kmEmpAct};const force=w=>{window.roll=()=>w;window.aRoll=()=>w};const unforce=()=>{window.roll=R0.roll;window.aRoll=R0.aRoll;window.kmEmpAct=R0.kmEmpAct};
  const lastLog=()=>plain(S.logs[0]||"");
  const runs=[
   {who:"j3 PEND.loveletter «Trình lên Hoàng thượng» (hỏng)",go:()=>{const v=riv();const c=PEND.loveletter({v:key(v)});const o=(c.opts||c.o||[]).find(z=>/Trình lên/.test(z.n));force(false);o.go();return lastLog()}},
   {who:"jgift kmEmpRun «Thắng khéo» (thành)",go:()=>{window.kmEmpAct=()=>({ok:1,txt:"x"});Q.length=0;kmEmpRun("ky");const c=Q[Q.length-1];force(true);c.opts[0].go();return lastLog()}},
   {who:"j92 PEND.wdnt «Tự thú»",go:()=>{const k=Object.keys(WD_ITEMS)[0];const c=PEND.wdnt({k,how:"bị mất"});const o=(c.o||c.opts||[]).find(z=>/Tự thú/.test(z.n));Q.length=0;o.go();return plain(Q[Q.length-1].h)}},
   {who:"j55 tdAsk(her) «Hoàng thượng để ý»",go:()=>{if(!tdHouse(S))S.origin.k="tt"/* her father at court (j10 clanOf), put back with the save */;if(!tdHouse(S))throw new Error("skip: no house at court");force(true);return plain(tdAsk(S))}},
  ];
  for(const r of runs)for(const x of [0,3,50,95,100]){const j0=snap();try{S.danh=x;const b=S.danh;let txt;try{txt=r.go()}finally{unforce()}const real=Math.round(S.danh-b);
     const n=num(txt.split(/Danh(?=\s)/).length>1?txt.slice(txt.lastIndexOf("Danh")):txt,"Danh");
     out.push({c:"B result",who:r.who,st:`danh ${x}`,shown:(txt.match(/Danh\s+([+\-−]?\d+|không đổi)/g)||[]).join(", ")||txt.slice(0,80),real,ok:n===real})}
   catch(e){const skip=/^skip/.test(e.message);out.push({c:"B result",who:r.who,st:`danh ${x}`,shown:e.message,real:"",ok:skip,skip})}finally{unforce();back(j0)}}
  return out});
 let fail=0;console.log("| case | who | state | shown | real | verdict |");console.log("|---|---|---|---|---|---|");
 for(const o of R){if(!o.ok)fail++;console.log(`| ${o.c} | ${o.who} | ${o.st} | ${String(o.shown).replace(/\|/g,"/").slice(0,140)} | ${o.real} | ${o.skip?"skip":o.ok?"ok":"FAIL"} |`)}
 if(errs.length){console.log("page errors:",errs.slice(0,5));fail++}
 console.log(`rows ${R.length}`);console.log(fail?`FAIL ${fail}`:"PASS");await close();process.exit(fail?1:0)})();
