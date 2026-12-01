/* SCHEME-BAC-FACE (EV-FACE-RESCAN-4, law 3 «Tốn exact = what the tap takes» + law 4 one core + LUẬT SỬA CẢ NHÓM).
   jecon prices every bạc scheme by target (econSchemePrice: rank gap + guards); ACT[k].c.bac reads the pair ECON_AT that the LAST ok(a,t) call set
   (any actor: an NPC turn, another card). A face built without its own ok(S,v) printed the base / another pair's price.
   Whole family: every face that prints a scheme act's Bạc for her against target v — j6 rvButtons (+ j70 huydung button), j15 rvGroups, j9 placeHarms,
   jsgame «Giao cho người làm» / «Tự ra tay» (PEND.sgpick + sgJob), j70 «Bày mưu» (PEND.j70start: «<act> ngay» + every route's «khi ra tay»), jdf dfActs.
   + strikes: her «Bày mưu» route run to exec70 (runAct pays the act's jecon price then): taken = «khi ra tay» on the face; the «không dùng bạc» twin takes 0 Bạc.
   Before each face ECON_AT is POISONED (ok() of another pair), then every «Bạc -n» the face prints for act k must equal actBac(k,S,v) (the price the tap takes).
   + taps: «Giao cho người làm» run with the game's own rolls: the bạc taken ∈ {0 (pay-on-win / refused), the face price}.
   node dev/test/scheme-bac-face.js [index.html]  → LIVE 269f21d2 FAIL, branch PASS. */
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const FILE=process.argv[2]||'index.html';
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/'+FILE;const f=path.join(ROOT,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}fs.createReadStream(f).pipe(r)});
let fail=0;const ok=(c,m)=>{if(!c)fail++;if(!c||process.env.V)console.log((c?'ok   ':'FAIL ')+m)};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch();const g=await b.newPage({viewport:{width:755,height:1000}});
 const perr=[];g.on('pageerror',e=>perr.push(String(e.message||e)));
 await g.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
 await g.goto(`http://127.0.0.1:${srv.address().port}/`);await g.waitForFunction(()=>typeof start==='function'&&typeof sgJob==='function'&&typeof actBac==='function',null,{timeout:120000});
 const R=await g.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById("title").hidden=true;
  for(let i=0;i<12;i++){try{nlNew()}catch(e){}start();if(!isSrv()&&liveRivals(true).length>=4)break}
  window.quiet=1;const plain=h=>String(h==null?"":h).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
  const bacs=s=>(plain(s).match(/Bạc\s*[-−]\s*\d+/g)||[]).map(x=>+x.replace(/\D/g,""));
  const SCH=Object.keys(ACT).filter(k=>ACT[k]&&ACT[k].__c0);
  const L=liveRivals(true).filter(v=>v.alive&&!v.out&&!(typeof sameHouse==="function"&&sameHouse(S,v)));
  const all=rivals.filter(x=>x&&x.alive!==false);const lo=all.slice().sort((x,y)=>rkOf(x)-rkOf(y))[0],hi=all.slice().sort((x,y)=>rkOf(y)-rkOf(x))[0];
  /* poison: the last priced pair = a low NPC against the highest consort (≠ her price against v) */
  const poison=()=>{for(const k of SCH){try{ACT[k].ok(lo===hi?S:lo,hi===S?L[0]:hi)}catch(e){}}};
  const rows=[];const add=(surf,v,k,txt)=>{const n=bacs(txt);if(!n.length)return;const want=actBac(k,S,v);rows.push({surf,v:v.name,k,shown:n,want,ok:n.every(x=>x===want)})};
  const keep=()=>{S.bac=9999;S.k=99;S.confined=0;S.suc=80;S.duc=60};
  for(const v of L){keep();const i=rivals.indexOf(v);
   /* j6 rvButtons (+ j70 huydung) */poison();try{const d=document.createElement("div");d.innerHTML=rvButtons(v,i);d.querySelectorAll("button[data-a]").forEach(x=>{const k=x.dataset.a;if(SCH.includes(k))add("j6 rvButtons",v,k,x.innerHTML)})}catch(e){rows.push({surf:"j6 ERR "+e.message,v:v.name,k:"",shown:[],want:0,ok:false})}
   /* j15 rvGroups */poison();try{const d=document.createElement("div");const h=rvGroups(v,i);d.innerHTML=typeof h==="string"?h:(h&&h.outerHTML)||"";d.querySelectorAll("[data-a]").forEach(x=>{const k=x.dataset.a;if(SCH.includes(k))add("j15 rvGroups",v,k,x.innerHTML)})}catch(e){rows.push({surf:"j15 ERR "+e.message,v:v.name,k:"",shown:[],want:0,ok:false})}
   /* j9 placeHarms (every place kind that offers food / pond acts) */for(const pk of ["ngu","vuon","r1"]){poison();let H=[];try{H=placeHarms(v,pk)||[]}catch(e){}for(const h of H){const k=Object.keys(ACT).find(q=>h.run&&String(h.run).includes(q)&&false)||null;
     const m=SCH.find(q=>ACT[q].n&&h.x&&false);/* map by the act name the line was built for */const kk=({"Dò la":"spy","Tung tin đồn":"rumor","Bỏ độc vào trà nàng":"poison","Bỏ xạ hương vào thuốc nàng":"musk","Đẩy con nàng xuống hồ":"pond","Vu oan":"frame","Tố vượt phẩm":"vp","Tố xa xỉ":"xx"})[h.n];
     if(kk&&SCH.includes(kk))add("j9 placeHarms",v,kk,h.x)}}
   /* jsgame «Giao cho người làm» + sgJob */for(const k of Object.keys(SG.K)){if(!SCH.includes(k))continue;poison();let d=null;try{d=PEND.sgpick({j:"act",v:v.id,k})}catch(e){}
     if(d&&d.o){for(const o of d.o)add(`jsgame sgpick «${plain(o.n)}»`,v,k,o.x)}poison();try{const J=sgJob({j:"act",v:v.id,k});if(J){add("jsgame sgJob.cost",v,k,J.cost);add("jsgame sgJob.line",v,k,J.line("Có cơ"))}}catch(e){}}
   /* j70 «Bày mưu»: «<act> ngay» prints the act price; a route prints its own Bạc (paid at the start) + «Bạc -P khi ra tay» (the act price exec70 pays) */
   for(const k of SCH){if(!(typeof OWN70==="object"&&OWN70[k]))continue;poison();let d=null;try{d=PEND.j70start({v:v.id,k})}catch(e){}if(!d||!d.o)continue;
    for(const o of d.o){const n=plain(o.n),x=plain(o.x);if(/không dùng bạc/.test(n)){if(/Bạc\s*[-−]/.test(x)&&!/chỉ khi/.test(x))rows.push({surf:"j70 twin «"+n.slice(0,34)+"»",v:v.name,k,shown:bacs(x),want:0,ok:false});continue}
     if(/^Bày mưu/.test(n)){const m=x.match(/Bạc\s*[-−]\s*(\d+) khi ra tay/);const want=actBac(k,S,v);rows.push({surf:"j70 route «khi ra tay» «"+n.slice(0,30)+"»",v:v.name,k,shown:m?[+m[1]]:[],want,ok:want>0?!!m&&+m[1]===want:!m});continue}
     add(`j70 ngay «${n.slice(0,30)}»`,v,k,o.x)}}
  }
  /* jdf dfActs: the person is on her stage */let df=0;try{for(const v of L){const P=curPeople();const i=P.indexOf(v);if(i<0)continue;poison();const G=dfActs(i)||[];for(const grp of G)for(const a of grp.acts||[]){const k=String(a.id).replace(/^a/,"");if(SCH.includes(k)){add("jdf dfActs",v,k,a.ton);df++}}}}catch(e){}
  /* taps: «Giao cho người làm» with the game's own rolls */const T=[];for(const v of L.slice(0,4))for(const k of Object.keys(SG.K)){if(!SCH.includes(k))continue;keep();poison();let d=null;try{d=PEND.sgpick({j:"act",v:v.id,k})}catch(e){}const o=d&&d.o&&d.o.find(x=>x.n==="Giao cho người làm");if(!o)continue;
    for(let n=0;n<3;n++){keep();/* the face read again before each tap: a tap can change her price (a guard's loyalty, law 3 «the face now») */let sh=[];try{const d2=PEND.sgpick({j:"act",v:v.id,k});sh=bacs(d2.o.find(x=>x.n==="Giao cho người làm").x)}catch(e){}const b0=S.bac;try{const J=sgJob({j:"act",v:v.id,k});fzRun(0,k,()=>sgSendRun(J,()=>runAct(S,v,k)))}catch(e){}T.push({v:v.name,k,shown:sh,took:b0-S.bac})}}
  /* taps: her «Bày mưu» routes run to the strike (exec70): the bạc taken then = «khi ra tay» on the face (0 when caught / refused first); the «không dùng bạc» twin: 0 */
  const X=[];for(const v of L.slice(0,4))for(const k of SCH){if(!(typeof OWN70==="object"&&OWN70[k]))continue;for(let oi=0;oi<8;oi++){keep();Q.length=0;poison();let d=null;try{d=PEND.j70start({v:v.id,k})}catch(e){}const o=d&&d.o&&d.o[oi];if(!o)break;const n=plain(o.n);if(!/^Bày mưu/.test(n))continue;
    const m=plain(o.x).match(/Bạc\s*[-−]\s*(\d+) khi ra tay/);const z=j70();const n0=z.pl.length;try{if(o.c)apply(o.c);o.go()}catch(e){}const p=z.pl[z.pl.length-1];if(!(z.pl.length>n0&&p&&p.a==="me"))continue;
    keep();const now=actBac(k,S,v);/* the price when it strikes (the face printed it at the card; guards can change in the weeks between) */const b1=S.bac;try{exec70(p,"night")}catch(e){}X.push({v:v.name,k,n,twin:/không dùng bạc/.test(n),face:m?+m[1]:0,now,payW:p.paid||0,took:b1-S.bac,end:p.end});try{z.pl=z.pl.filter(q=>q!==p)}catch(e){}}}
  return {rows,T,X,df,her:rkOf(S)}});
 const surf={};for(const x of R.rows){surf[x.surf.replace(/ «.*/,"")]=(surf[x.surf.replace(/ «.*/,"")]||0)+1;ok(x.ok,`${x.surf} ${x.k} → ${x.v}: face Bạc ${x.shown.map(n=>"-"+n).join("/")} · jecon price (the tap) ${x.want}`)}
 console.log("surfaces:",JSON.stringify(surf));
 for(const x of R.T)ok(x.took===0||x.shown.includes(x.took),`tap «Giao cho người làm» ${x.k} → ${x.v}: took ${x.took} · face ${x.shown.join("/")}`);
 for(const x of R.X)ok(x.twin?x.took===x.payW:(x.took===0||x.took===x.now+x.payW||x.took===x.payW),`strike «${x.n.slice(0,44)}» ${x.k} → ${x.v}: Bạc taken at the strike ${x.took} · face «khi ra tay» ${x.face} (price now ${x.now}) + «chỉ khi …» ${x.payW}${x.twin?" (twin: no act price)":""} · ${x.end}`);
 ok(R.X.filter(x=>x.took>0).length>=3,`route strikes that paid: ${R.X.filter(x=>x.took>0).length} of ${R.X.length}`);
 ok(Object.keys(surf).length>=4,`surfaces reached ${Object.keys(surf).length}`);ok(R.T.length>=12,`taps ${R.T.length} (took>0: ${R.T.filter(x=>x.took>0).length})`);
 ok(!perr.length,`page errors ${perr.length}${perr.length?": "+perr.slice(0,3).join(" | "):""}`);
 const nf=R.rows.filter(x=>!x.ok).length;console.log(`rows ${R.rows.length} (wrong ${nf}) · taps ${R.T.length} · her rank ${R.her}`);
 console.log(fail?`RESULT FAIL ${fail}`:'RESULT PASS');await b.close();srv.close();process.exit(fail?1:0)})();
