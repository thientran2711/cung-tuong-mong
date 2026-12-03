/* D-FACE-PACE (laws 3 + 4 + 11): a preview prints what the tap really lands, through the SAME paced step.
   (A) oán rise: pvOan / pvRel on several consorts, fresh AND right after a first cause in the same buổi (the incident fold) → the shown oán
       (or its range) must hold the real oanGot of the act; (B) liking fall: spSee("rel",-n,v) vs the real affAdd fall after a first fall;
   (C) zero gain: with Tâm cơ at the top of its pace, the spy faces (AOUT.spy / spyk / ksab / kframe, jaudit spy / frame) must not print
       «Tâm cơ 0» / «Tâm cơ +0»; spGainOr names the cap.
   Server: in-process (dev/test/lib/face-pace-page.js), never a background python server.
   usage: node dev/test/face-pace.js [root=. (folder holding the built index.html)]   exit 1 on any FAIL */
const L=require('./lib/face-pace-page.js');const path=require('path');
(async()=>{const root=path.resolve(process.argv[2]||'.');const {p,errs,close}=await L.open(root);
 const R=await p.evaluate(()=>{const out=[];const plain=s=>String(s||"").replace(/<[^>]+>/g,"");
  const nums=t=>{if(/không đổi\s*$/.test(plain(t)))return[0,0];const m=/([+\-−]?\d+)(?: đến ([+\-−]?\d+))?\s*$/.exec(plain(t).trim());if(!m){return /không đổi/.test(t)?[0,0]:null}const a=+m[1].replace("−","-"),b=m[2]!=null?+m[2].replace("−","-"):a;return[Math.min(a,b),Math.max(a,b)]};
  const H=BAL.relOan.hurt,F=BAL.eff.j8.f;
  const L=liveRivals(true).filter(v=>!sameHouse(S,v)).slice(0,6);
  for(const v of L){
   for(const round of ["fresh","same buổi"]){
    const n=-F*H;const pv=pvOan(v,n);const r=nums(pv);const d=oanGot(v,S,()=>oanAdd(v,S,n));
    out.push({c:"A oán",who:v.name,round,shown:plain(pv),real:d,ok:!!r&&d>=r[0]&&d<=r[1]});}
   /* the lost Dò la preview (pvRel) vs relAdd, after the oán above already landed this buổi */
   const pr=pvRel(v,F);const ro=nums(plain(pr).split(",").pop());let dO=0;const dA=affGot(v,S,()=>{dO=oanGot(v,S,()=>relAdd(S,v,F))});
   out.push({c:"A pvRel oán",who:v.name,round:"after 2 causes",shown:plain(pr),real:dO,ok:!!ro&&dO>=ro[0]&&dO<=ro[1]});
  }
  /* (B) liking fall on consorts untouched above: first and second fall of the buổi (the ghét incident fold) */
  for(const v of liveRivals(true).filter(v=>!sameHouse(S,v)).slice(6,10))for(const round of ["fall 1","fall 2"]){const sv=spSee("rel",-6,v);const da=affGot(v,S,()=>affAdd(v,S,-6));out.push({c:"B ghét",who:v.name,round,shown:String(sv),real:da,ok:Math.round(sv)===da})}
  /* (C) zero gain: push Tâm cơ until the pace gives 0 for the spy gain */
  let tc=S.tamco;for(let x=0;x<=1000&&spSee("tamco",BAL.eff.j8.spyTam);x+=5)S.tamco=x;const zero=!spSee("tamco",BAL.eff.j8.spyTam);
  const t=L[0];try{J78.cardV=t}catch(e){}
  const faces={"AOUT.spy":AOUT.spy&&AOUT.spy[0],"AOUT.spyk":AOUT.spyk&&AOUT.spyk[0],"AOUT.ksab":AOUT.ksab&&AOUT.ksab[0],"AOUT.kframe":AOUT.kframe&&AOUT.kframe[0],"AOUT.frame":AOUT.frame&&AOUT.frame[0],"spGainOr":typeof spGainOr==="function"?spGainOr("Tâm cơ","tamco",BAL.eff.j8.spyTam):"(no spGainOr) Tâm cơ "+spSee("tamco",BAL.eff.j8.spyTam)};
  for(const [k,f] of Object.entries(faces)){if(f==null)continue;const s=plain(f);out.push({c:"C zero",who:k,round:`Tâm cơ ${S.tamco}`,shown:s.slice(0,160),real:0,ok:zero&&!/Tâm cơ [+]?0\b/.test(s)})}
  S.tamco=tc;try{J78.cardV=null}catch(e){}
  return out});
 let fail=0;console.log("| case | who | round | shown | real | verdict |");console.log("|---|---|---|---|---|---|");
 for(const o of R){if(!o.ok)fail++;console.log(`| ${o.c} | ${o.who} | ${o.round} | ${o.shown.replace(/\|/g,"/")} | ${o.real} | ${o.ok?"ok":"FAIL"} |`)}
 if(errs.length){console.log("page errors:",errs.slice(0,5));fail++}
 console.log(fail?`FAIL ${fail}`:"PASS");await close();process.exit(fail?1:0)})();
