/* D-FACE-PACE-2 A/B (RV-D-45 (a): a preview job must not move a live number). Two built roots, the same seed: Math.random, crypto and the
   clock are seeded, a fresh life, then N rounds of rivalsBuoi + endTurn run synchronously inside one evaluate (no timers in between), the queue
   answered with each card's first open option and drained each round. Every applied oanAdd / affAdd (holder, target, n in, change that landed) is logged, plus a
   hash of the whole save (ser) and the RNG call count every round. PASS = both roots give the same log, the same hashes, the same RNG count.
   Server: in-process (lib/face-pace-page.js), never a background python server.
   usage: node dev/test/face-pace-ab.js <rootA> <rootB> [seeds=1,2,3,4] [rounds=160]   exit 1 on any difference */
const L=require('./lib/face-pace-page.js');const path=require('path');
const run=async(root,seed,rounds)=>{const {p,errs,close}=await L.open(path.resolve(root),{seed,noStart:1});
 const r=await p.evaluate(([seed,rounds])=>{let s=seed*104729+7,cnt=0;const rnd=()=>{cnt++;s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  Math.random=rnd;let clk=1.7e12;Date.now=()=>(clk+=1000);try{crypto.getRandomValues=a=>{for(let i=0;i<a.length;i++)a[i]=Math.floor(rnd()*256);return a}}catch(e){}
  let pc=0;performance.now=()=>(pc+=5);const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;window.__bot=1;window.__nlInner=1;try{start()}finally{window.__nlInner=0}quiet=true;
  const id=o=>o===S?"me":o&&(o.id!=null?String(o.id):o.sid!=null?"s"+o.sid:o.name)||"?";const log=[];
  const o0=oanAdd;oanAdd=function(x,y,n){let b=0;try{b=oan(x,y)}catch(e){}const r=o0.apply(this,arguments);let a=b;try{a=oan(x,y)}catch(e){}log.push(`o ${id(x)}>${id(y)} ${Math.round((+n||0)*1000)/1000} ${Math.round((a-b)*1000)/1000}`);return r};
  const a0=affAdd;affAdd=function(x,y,n){if(AFF_DRY)return a0.apply(this,arguments);let b=0;try{b=aff(x,y)}catch(e){}const r=a0.apply(this,arguments);let a=b;try{a=aff(x,y)}catch(e){}log.push(`a ${id(x)}>${id(y)} ${Math.round((+n||0)*1000)/1000} ${Math.round((a-b)*1000)/1000}`);return r};
  const H=[];const fnv=t=>{let h=0x811c9dc5;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(16)+":"+t.length};
  /* every queued card answered with its first open option (the same choice on both roots), the queue then emptied, a mini-game dropped */
  const ans=()=>{let k=0;while(Q.length&&k++<40){const q=Q.shift();const O=(q.opts||q.o||[]).filter(x=>x&&typeof x.go==="function"&&!x.dis&&!x.off);if(O.length)try{O[0].go()}catch(e){log.push("E go "+e.message)}}Q.length=0;if(S.mg)S.mg=null};
  for(let i=0;i<rounds&&!S.dead;i++){try{rivalsBuoi()}catch(e){log.push("E rb "+e.message)}ans();try{endTurn()}catch(e){log.push("E et "+e.message)}ans();
   let h="";try{h=fnv(JSON.stringify(ser()))}catch(e){h="ser:"+e.message}H.push(h+":"+cnt)}
  return {log,H,cnt,wk:typeof wk==="function"?wk():0}},[seed,rounds]);
 await close();return {...r,errs}};
(async()=>{const [A,B]=process.argv.slice(2,4);const seeds=(process.argv[4]||"1,2,3,4").split(",").map(Number),rounds=+(process.argv[5]||160);let bad=0;
  console.log("| seed | rounds | week | applied oán/rel calls | non-0 oán / rel | log equal | round hashes equal | RNG count A / B |");console.log("|---|---|---|---|---|---|---|---|");
 for(const sd of seeds){const a=await run(A,sd,rounds),b=await run(B,sd,rounds);const le=a.log.join("\n")===b.log.join("\n");let he=0;for(let i=0;i<a.H.length;i++)if(a.H[i]===b.H[i])he++;
  const nz=k=>a.log.filter(l=>l[0]===k&&!/ 0$/.test(l)).length;const ok=le&&he===a.H.length&&a.H.length===b.H.length&&a.cnt===b.cnt;if(!ok)bad++;
  console.log(`| ${sd} | ${rounds} | ${a.wk} | ${a.log.length} | ${nz("o")} / ${nz("a")} | ${le?"yes":"NO"} | ${he}/${a.H.length} | ${a.cnt} / ${b.cnt} |`);
  if(!le){const al=a.log,bl=b.log;for(let i=0;i<Math.max(al.length,bl.length);i++)if(al[i]!==bl[i]){console.log(`first diff #${i}: A «${al[i]}» B «${bl[i]}»`);break}}
  if(a.errs.length||b.errs.length)console.log("page errors:",a.errs.slice(0,3),b.errs.slice(0,3));
  console.log(`  final save hash A ${a.H[a.H.length-1]} B ${b.H[b.H.length-1]}`)}
 console.log(bad?`FAIL ${bad}`:"PASS: live numbers byte-same");process.exit(bad?1:0)})();
