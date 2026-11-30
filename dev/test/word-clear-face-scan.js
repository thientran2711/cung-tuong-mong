/* usage: BOOTS=4 node dev/test/word-clear-face-scan.js [dev/index.html] — report only (law 11 before/after table of door faces) */
/* WORD-CLEAR-2 family scan (law 11): every KEEP / TIER door face on every person card, before (old face) vs after (ONE.face), + hidden member costs */
const {chromium}=require('./lib/dlgs-off').pw('off');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:755,height:1000}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());await p.goto("file://"+require('path').resolve(process.argv[2]||require('path').join(__dirname,'..','index.html')));
 for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
 const all={};
 for(let boot=0;boot<(+process.env.BOOTS||4);boot++){
 await p.evaluate(()=>{window.__bot=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;start();quiet=false});
 for(let k=0;k<12;k++){const n=await p.evaluate(()=>{const M=document.getElementById('modal');if(M.hidden||!Q.length)return 0;const B=[...M.querySelectorAll('button')].filter(b=>/Nhận thân phận|Vào cung ngay|Tiếp|Đóng|Thôi|Được/.test(b.textContent));if(B[0]){B[0].click();return 1}return 2});if(!n)break;await sleep(700)}
 const R=await p.evaluate(()=>{Q.length=0;try{covSaw=()=>["x"]}catch(e){}S.bac=2000;const out={};let PL=[];try{PL=(places()||[]).map(x=>x.k)}catch(e){}
  const T=h=>String(h||"").replace(/<\/span>/g," ").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
  for(const pl of ["home"].concat(PL)){try{goTo(pl)}catch(e){continue}try{render()}catch(e){}const P=curPeople()||[];
   for(let i=0;i<P.length;i++){popIdx=i;let A=[];try{A=talkOpts(P[i])}catch(e){continue}
    for(const d of A){if(!d||!d.door)continue;const md=ONE.mode(d.door);if(md!=="keep"&&md!=="tier")continue;const key=d.door+" "+P[i].kind;if(out[key]&&out[key].nw)continue;
     let old="",nw="";try{old=T(optLine(Object.assign({},d)))}catch(e){old="ERR"}try{nw=ONE.face(d)}catch(e){nw="ERR "+e.message}
     /* hidden costs: every member price (c, negative w) must be named on the face */
     const face=nw?T(nw):old;const M=d.m||[];const hid=new Set();for(const m of M){const c=Object.assign({},m.c||{});if(m.w)for(const k in m.w)if(m.w[k]<0)c[k]=m.w[k];
      for(const [k,lab] of [["suc","Sức"],["bac","Bạc"],["danh","Danh"],["duc","Đức"],["sung","Sủng"]])if(c[k]<0&&!new RegExp(lab).test(face))hid.add(lab)}
     const hidOld=new Set();for(const m of M){const c=Object.assign({},m.c||{});if(m.w)for(const k in m.w)if(m.w[k]<0)c[k]=m.w[k];for(const [k,lab] of [["suc","Sức"],["bac","Bạc"],["danh","Danh"],["duc","Đức"],["sung","Sủng"]])if(c[k]<0&&!new RegExp(lab).test(old))hidOld.add(lab)}
     let dbg="";if(!nw){try{const C=PEND.door({i,k:d.door});dbg=JSON.stringify(C&&C.o.map(o=>[T(o.n),!!o.go,!!o.off,T(o.x).slice(0,120)]))}catch(e){dbg="E "+e.message}}
     out[key]={dbg,n:T(d.n).replace(/ [^ ]+ [^ ]+$/,"…"),md,lock:!!d.lock,old:old.slice(0,260),nw:nw?T(nw).slice(0,700):"",hid:[...hid],hidOld:[...hidOld],mem:M.map(m=>T(m.n)).slice(0,5)}}}}
  popIdx=null;return out});for(const k in R)if(!all[k]||(!all[k].nw&&R[k].nw))all[k]=R[k]}
 for(const k of Object.keys(all).sort()){const v=all[k];console.log(`\n## ${k} «${v.n}» mode ${v.md}${v.lock?" (locked)":""} | members: ${v.mem.join(" · ")}\n  BEFORE: ${v.old}\n  hidden before: ${v.hidOld.join(",")||"none"}\n  AFTER : ${v.nw||"(unchanged)"}\n  hidden after: ${v.hid.join(",")||"none"}${v.dbg?"\n  CARD: "+v.dbg:""}`)}
 console.log("\nPAGE ERRORS",errs.length,errs.slice(0,3));await b.close()})();
