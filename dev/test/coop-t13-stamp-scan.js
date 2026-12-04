/* coop-t13-stamp-scan (B-COOP-T13, law 6 one world + law 11 whole family): the host's live world delta (jcoophl HL.diff, room level < 3)
   must bring the guest EVERY value the week merge takes from the host only — every world person's feeling group (EMO_G: emo, mk, emoH,
   mck, at the emoHost positions R[id] / staff / kids / S.emp / S.thO / S.court[c] / S.men[i]) and every HOST_ONLY world key — WHOLE,
   numbers included (the week stamp emo.w, the cause clocks mk[].k0/k1/w, stacked strengths). Numbers outside those stay for the merge
   (a + (b − base)); the scan lists them as info only.
   HOW (one page, solo life, the REAL game code): boot a life, play weeks, b = HL.canon(); then move the world the way the host does —
   a NEW feeling on world persons (replaces the old: new k, new w), a STACKED feeling (same k: v and w move, nothing else), feelings on a
   servant / the Emperor / the Thái hậu / a court lady, the cause sweep (mkSync), then more weeks; n = HL.canon(); ops = HL.diff(b, n),
   applied to a copy of b exactly as the guest's apply does (paths S / R / id steps) = g. FAIL when g differs from n inside any host-only value.
   USE: node dev/test/coop-t13-stamp-scan.js [weeks=6]   (serves the tree it lives in: dev/index.html) */
const {chromium}=require('playwright');const {serve,BASE}=require('./coop-serve.js');const {bootLife}=require('./lib/boot-life.js');
const WEEKS=+(process.argv[2]||6);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000}});await serve(ctx);const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(BASE,{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
 const st=await bootLife(p);if(!st||!st.ok){console.log('FAIL coop-t13-stamp-scan: no life',JSON.stringify(st));process.exit(2)}
 const play=n=>p.evaluate(n=>{let th=0;for(let i=0;i<n*3;i++){try{Q.length=0;S.mg=null;endTurn();Q.length=0}catch(e){th++}}return th},n);
 await play(WEEKS);
 const r=await p.evaluate(()=>{const HL=COOPW.hl,X=COOPW.X;if(!HL||!HL.diff||!HL.canon)return {err:'no COOPW.hl'};const J=x=>JSON.parse(JSON.stringify(x));
  const EG=COOPW.emoG||["emo","mk","emoH","mck"];const live=(rivals||[]).filter(v=>v&&!v.coop&&v.alive!==false);
  const moved=[];
  const set=(p,k,v,why)=>{try{emoSet(p,k,v,why);moved.push([typeof emoKey==='function'?emoKey(p):'?',k,v])}catch(e){moved.push(['err',String(e)])}};
  /* the week before: five world persons hold a feeling stamped this week (the room base holds it) */
  live.slice(0,5).forEach((v,i)=>{if(!(v.emo&&v.emo.k))set(v,'lo',20,'T13 scan: nền '+i)});try{if(typeof mkAll==='function')for(const q of mkAll())mkSync(q)}catch(e){}
  const b=HL.canon();
  const W0=wk();
  try{S.turn+=1}catch(e){}/* a later week: every stamp the host writes now must reach her */
  /* the host's moves */
  live.slice(0,3).forEach((v,i)=>{const e=v.emo;const k=e&&e.k==='vui'?'gian':'vui';set(v,k,90-i,'T13 scan: cảm xúc mới '+i)});
  live.slice(3,5).forEach(v=>{const e=v.emo;if(e&&e.k)set(v,e.k,30,'T13 scan: cộng dồn');else set(v,'buon',35,'T13 scan: buồn')});
  for(const v of live){const s=(v.staff||[]).find(x=>x&&x.sid!=null);if(s){set(s,'vui',40,'T13 scan: hầu vui');break}}
  if(S.emp)set(S.emp,'gian',60,'T13 scan: long nhan');try{if(typeof emoTH==='function')set(emoTH(),'buon',55,'T13 scan: Thái hậu')}catch(e){}
  try{if(S.court){const c=Object.keys(S.court)[0];if(c)set(S.court[c],'vui',45,'T13 scan: nữ quan')}}catch(e){}
  try{if(typeof mkAll==='function'&&typeof mkSync==='function')for(const q of mkAll())mkSync(q)}catch(e){}
  const n0=HL.canon();try{S.turn-=1}catch(e){}
  return {b,n0,moved,W0,EG,HO:X.HOST_ONLY,emoAtSrc:typeof HL.emoAt==='function'}});
 if(r.err){console.log('FAIL coop-t13-stamp-scan:',r.err);process.exit(2)}
 await play(2);
 const n=await p.evaluate(()=>COOPW.hl.canon());
 /* the full diff of the whole run (two parts: the moves, then two more weeks), each applied as the guest applies it */
 const res=await p.evaluate(([b,n0,n])=>{const HL=COOPW.hl;const J=x=>JSON.parse(JSON.stringify(x));const plain=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
  const step=(o,s)=>{if(Array.isArray(s)){if(!Array.isArray(o)){if(plain(o)&&s[0]==='i'&&o[s[1]]!==undefined)return o[s[1]];return undefined}return o.find(e=>plain(e)&&(s[0]==='i'?e.id===s[1]:e.sid===s[1]))}return o==null?undefined:o[s]};
  const res=(o,p,len)=>{let c=o;for(let i=0;i<len;i++){c=step(c,p[i]);if(c==null)return null}return c};
  const ap=(g,ops)=>{let miss=0;for(const op of ops){const [t,p]=op;if(p[0]==='S'&&['year','month','tuan','turn'].includes(p[1]))continue;
    if(t==='a'){if(p.length===1&&p[0]==='R'){g.R[op[2].id]=J(op[2]);continue}const arr=res(g,p,p.length);if(Array.isArray(arr))arr.push(J(op[2]));else miss++;continue}
    if(t==='r'){if(p.length===1&&p[0]==='R'){delete g.R[String(op[2]).slice(1)];continue}const arr=res(g,p,p.length);if(Array.isArray(arr)){const i=arr.findIndex(e=>plain(e)&&(op[2][0]==='i'?'i'+e.id:'s'+e.sid)===op[2]);if(i>=0)arr.splice(i,1)}else miss++;continue}
    const last=p[p.length-1];const par=res(g,p,p.length-1);if(par==null){miss++;continue}
    if(Array.isArray(last)){const i=par.findIndex(e=>plain(e)&&(last[0]==='i'?e.id===last[1]:e.sid===last[1]));if(t==='d'){if(i>=0)par.splice(i,1)}else if(i>=0)Object.assign(par[i],J(op[2]));else par.push(J(op[2]));continue}
    if(t==='d')delete par[last];else par[last]=J(op[2])}return miss};
  const g=J(b);const o1=HL.diff(b,n0);const m1=ap(g,o1);const o2=HL.diff(n0,n);const m2=ap(g,o2);
  const EG=COOPW.emoG||["emo","mk","emoH","mck"],HO=COOPW.X.HOST_ONLY||[];
  const bad=[],info=[];const cmp=(x,y,path)=>{if(JSON.stringify(x)===JSON.stringify(y))return;bad.push(path+': guest '+JSON.stringify(x).slice(0,90)+' | host '+JSON.stringify(y).slice(0,90))};
  const people=[];for(const id in n.R){const v=n.R[id];people.push([['R',id],v,(g.R||{})[id]]);for(const s of v.staff||[])if(plain(s)&&s.sid!=null)people.push([['R',id,'staff',s.sid],s,(((g.R||{})[id]||{}).staff||[]).find(x=>plain(x)&&x.sid===s.sid)]);
   (v.kids||[]).forEach((k,i)=>people.push([['R',id,'kids',i],k,((((g.R||{})[id]||{}).kids)||[])[i]]))}
  for(const k of ['emp','thO'])if(n.S[k])people.push([['S',k],n.S[k],g.S[k]]);
  if(plain(n.S.court))for(const c in n.S.court)people.push([['S','court',c],n.S.court[c],(g.S.court||{})[c]]);
  (n.S.men||[]).forEach((m,i)=>people.push([['S','men',i],m,(g.S.men||[])[i]]));
  let feel=0;for(const [pa,hv,gv] of people){for(const f of EG){if(f.slice(0,2)==='__')continue;/* __mkAt / __mkL: module stamps, never world facts on the wire (jcoophl); emoHost puts the host's back at the merge */if(hv&&f in hv||gv&&f in gv){if(f!=='mck')feel++;const strip=o=>o==null?null:JSON.parse(JSON.stringify(o,(k,v)=>typeof k==='string'&&k.slice(0,2)==='__'?undefined:v));cmp(strip(gv&&gv[f]),strip(hv&&hv[f]),pa.join('.')+'.'+f)}}}
  for(const k of HO)if(k in n.S||k in g.S)cmp(g.S[k],n.S[k],'S.'+k);
  /* info: every other number the guest still holds old (amounts for the merge) */
  const walk=(x,y,path)=>{if(JSON.stringify(x)===JSON.stringify(y))return;if(typeof x==='number'&&typeof y==='number'){if(info.length<400)info.push(path);return}if(plain(x)&&plain(y))for(const k of new Set([...Object.keys(x),...Object.keys(y)]))walk(x[k],y[k],path+'.'+k)};
  for(const id in n.R)walk((g.R||{})[id],n.R[id],'R.'+id);
  return {ops:[o1.length,o2.length],miss:[m1,m2],feel,people:people.length,bad,infoN:info.length,info:info.slice(0,12)}},[r.b,r.n0,n]);
 console.log('moves',JSON.stringify(r.moved));
 console.log('ops',JSON.stringify(res.ops),'miss',JSON.stringify(res.miss),'· people',res.people,'· feeling groups checked',res.feel,'· HOST_ONLY keys',(r.HO||[]).length,'· emoAt',r.emoAtSrc);
 for(const x of res.bad.slice(0,40))console.log('  HOST-ONLY VALUE NOT SAME ON THE GUEST: '+x);
 console.log('info: '+res.infoN+' other numbers wait for the merge (amounts), e.g. '+res.info.slice(0,8).join(' ; '));
 const ok=res.bad.length===0&&res.feel>0&&errs.length===0;
 if(errs.length)console.log('page errors',errs.slice(0,4));
 console.log((ok?'PASS':'FAIL')+' coop-t13-stamp-scan · host-only values off on the guest: '+res.bad.length);await b.close();process.exit(ok?0:1)})().catch(e=>{console.error(e);process.exit(2)});
