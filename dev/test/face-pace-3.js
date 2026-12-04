/* D-FACE-PACE-3 (laws 3 + 4 + 11): her stat pieces typed inside face strings, and signed ranges with a 0 end.
   (A) every face site that prints «Danh / Đức / Sủng / Tâm cơ / Sắc / Tài ${…}» of HER goes through jstatpace spPiece; here spPiece is checked against
       the real apply(): for every BAL value the converted faces print (static list = every spPiece call whose amount is a plain BAL path), at three
       states (fresh, the stat half-way to its pace ceiling, at the ceiling) the number on the face == the change apply() really lands (Sủng: sgStat);
       a 0 reads «không đổi», never «Danh 0» / «+0». State is put back after each probe.
   (B) ranges: aaSay / rgSay / affSg with a 0 end read «không đổi đến +N» — no «0 đến», «+0 đến», «đến 0», «đến +0» in pvOanAny / pvQuyAny / tatRelTxt.
   (C) j7 relation amounts (law 4): rule and text read BAL.eff.j7.rel (no typed 25 / 40 / 20 / 30 / 15 / 5 / 10 left in those options).
   Server: in-process (lib/face-pace-page.js), never a background python server.
   usage: node dev/test/face-pace-3.js [root=.]   exit 1 on any FAIL */
const L=require('./lib/face-pace-page.js');const path=require('path'),fs=require('fs');
(async()=>{const root=path.resolve(process.argv[2]||'.');
 const B=path.join(root,'dev','build');const calls=[];
 for(const f of fs.readdirSync(B).filter(f=>/^j.*\.js$/.test(f))){const t=fs.readFileSync(path.join(B,f),'utf8');const rx=/spPiece\("([^"]+)","([a-z]+)",(-?BAL\.[\w.]+)\)/g;let m;while((m=rx.exec(t)))calls.push({f,lab:m[1],k:m[2],ex:m[3]});if(!/function spPiece/.test(fs.readFileSync(path.join(B,"jstatpace.js"),"utf8"))){const K={"Sủng":"sung","Danh":"danh","Đức":"duc","Tâm cơ":"tamco","Sắc":"sac","Tài":"tai"};const rr=/(Sủng|Danh|Đức|Tâm cơ|Sắc|Tài) \$\{balSg\((-?BAL\.[\w.]+)\)\}/g;while((m=rr.exec(t)))calls.push({f,lab:m[1],k:K[m[1]],ex:m[2],raw:1})}}/* a build without spPiece (LIVE): the same faces as they print there, «Lab ${balSg(BAL…)}» */
 const j7=fs.readFileSync(path.join(B,'j7.js'),'utf8');
 const {p,errs,close}=await L.open(root);
 const R=await p.evaluate(([calls])=>{const out=[];const plain=s=>String(s||"").replace(/<[^>]+>/g,"");
  const keys=["sung","danh","duc","tamco","sac","tai"];const snapS=()=>JSON.stringify(ser());const back=j=>{deser(JSON.parse(j));try{Q.length=0}catch(e){}};/* the whole save goes back after each probe (a probe may move ranks, buffs, counters) */
  const uniq=new Map();for(const c of calls){let v;try{v=(0,eval)(c.ex)}catch(e){continue}if(typeof v!=="number"||!v)continue;const key=c.k+":"+v;if(!uniq.has(key))uniq.set(key,{k:c.k,lab:c.lab,v,where:c.f})}
  const piece=typeof spPiece==="function"?spPiece:(lab,k,v)=>`${lab} ${balSg(v)}`;
  for(const u of uniq.values())for(const st of ["fresh","half","ceiling"]){const j0=snapS();try{if(typeof sgLandClr==="function")sgLandClr();
    if(st!=="fresh"){const top=typeof spTop==="function"?spTop(u.k,spRk(S)):100;S[u.k]=st==="half"?Math.round(top/2):top}
    const face=plain(piece(u.lab,u.k,u.v));const b=+S[u.k]||0;apply({[u.k]:u.v});const real=Math.round((+S[u.k]||0)-b);
    const m=new RegExp(u.lab+"\\s?([+\\-−]?\\d+|không đổi)").exec(face.replace(/ /g," "));const n=m?(m[1]==="không đổi"?0:+m[1].replace("−","-")):null;
    out.push({c:"A piece",who:`${u.lab} ${u.v} (${u.where})`,round:st+" from "+b,shown:face,real,ok:n===real&&!/ [+]?0$/.test(face)})}finally{back(j0)}}
  /* (B) ranges */
  const bad=/(^|\s)[+]?0 đến|đến [+]?0(\D|$)/;
  const rs=typeof rgSay==="function"?[["rgSay(0,4)",rgSay(0,4)],["rgSay(-1,0)",rgSay(-1,0)]]:[];rs.push(["aaSay 0..4",aaSay("thiện cảm",{a:0,b:4})],["aaSay 0..0",aaSay("oán",{a:0,b:0})]);
  for(const v of liveRivals(true).slice(0,4)){rs.push(["tatRelTxt "+v.name,tatRelTxt(v)]);rs.push(["pvQuy "+v.name,pvQuy(v,6)]);rs.push(["pvOan "+v.name,pvOan(v,6)])}
  rs.push(["pvOanAny",pvOanAny(6)]);rs.push(["pvQuyAny",pvQuyAny(6)]);
  for(const [n,t] of rs){const s=plain(t);out.push({c:"B range",who:n,round:"",shown:s,real:"",ok:!bad.test(s)&&!/\+0\b/.test(s)})}
  {const w=plain(aaSay("thiện cảm",{a:0,b:4}));out.push({c:"B range",who:"aaSay 0..4 wording",round:"",shown:w,real:"thiện cảm không đổi đến +4",ok:w==="thiện cảm không đổi đến +4"})}
  out.push({c:"C j7 BAL",who:"BAL.eff.j7.rel",round:"",shown:JSON.stringify(BAL.eff.j7&&BAL.eff.j7.rel),real:"",ok:!!(BAL.eff.j7&&BAL.eff.j7.rel&&BAL.eff.j7.rel.pact>0)});
  return out},[calls]);
 const typed=/spSee\("rel",(25|40|20|30|15|5),[ab fv]\)|spAdd\([abvf],"rel",(25|40|20|30|15|5)\)|ghenUp\(a,10,/.test(j7);
 R.push({c:"C j7 text",who:"j7.js typed rel / ghen amounts",round:"",shown:typed?"typed numbers left":"none",real:"",ok:!typed});
 let fail=0;console.log(`spPiece sites with a plain BAL amount: ${calls.length}`);console.log("| case | who | state | shown | real | verdict |");console.log("|---|---|---|---|---|---|");
 for(const o of R){if(!o.ok)fail++;console.log(`| ${o.c} | ${o.who} | ${o.round||""} | ${String(o.shown).replace(/\|/g,"/").slice(0,120)} | ${o.real} | ${o.ok?"ok":"FAIL"} |`)}
 if(errs.length){console.log("page errors:",errs.slice(0,5));fail++}
 console.log(fail?`FAIL ${fail}`:"PASS");await close();process.exit(fail?1:0)})();
