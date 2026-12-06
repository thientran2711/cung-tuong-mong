// scratch scan (not a harness): every door face Tốn (law 3: never empty). usage: node door-ton-scan.js <index.html> [worlds]
const {chromium}=require('playwright');const N=+(process.argv[3]||3);
(async()=>{const b=await chromium.launch();let tot={faces:0,empty:0,segEmpty:0,plaq:0,plaqEmpty:0},ex=[];const errs=[];
for(let w=0;w<N;w++){const p=await b.newPage({viewport:{width:1180,height:820}});p.on('pageerror',e=>errs.push(String(e).slice(0,160)));
await p.goto('file://'+process.argv[2]+'?khost=0',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function',null,{timeout:240000});await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{document.getElementById('title').hidden=true;if(typeof kc2SelOn==='function')kc2SelOn=()=>false;start();if(S.srv){delete S.srv;try{deal()}catch(e){}}try{NLP=null}catch(e){}
 const o={faces:0,empty:0,segEmpty:0,plaq:0,plaqEmpty:0,ex:[]};const tonOf=h=>{const d=document.createElement('div');h=String(h||'');d.innerHTML=/class="(kb|kr )/.test(h)?h:kitParse(h);return [...d.querySelectorAll('.kr-ton .krv .ef')].map(e=>e.textContent.replace(/\s+/g,' ').trim()).filter(t=>t&&!/^không$/i.test(t))};
 const ppl=[];for(const v of liveRivals(true).filter(x=>x.alive&&!x.out&&!sameHouse(S,x)))ppl.push({kind:'rival',ref:v,name:v.name});
 const runs=[...ppl.map(q=>()=>{S.visit={k:S.place,people:[q],talked:false,tk:{}};try{k61Know(q.ref,'scan',false,3)}catch(e){}return q.name}),()=>{S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};return 'home'}];
 for(const go of runs){S.buoi=0;used=0;S.bac=500;S.suc=80;Q.length=0;const nm=go();popIdx=0;const P=curPeople();
  for(let i=0;i<P.length;i++){let T=[];try{T=talkOpts(P[i])||[]}catch(e){}for(const x of T){if(!x||!x.door)continue;let ln='';try{ln=optLine(x)}catch(e){}const t=tonOf(ln);o.faces++;
    const txt=t.join(' · ');if(!t.length&&!x.lock&&!x.off){o.empty++;if(o.ex.length<6)o.ex.push(`EMPTY ${nm} ${String(x.n).replace(/<[^>]+>/g,'')} [${x.door}]`)}
    for(const m of txt.matchAll(/(?:^|·\s*)(Nhẹ|Vừa|Nặng)\s[^:·]*:\s*([^·]*)/g))if(!m[2].trim()){o.segEmpty++;if(o.ex.length<6)o.ex.push(`SEG ${nm} ${x.n} «${txt}»`)}}
   let G=[];try{G=dfActs(i)||[]}catch(e){}for(const g of G)for(const a of g.acts||[]){if(!/^go=/.test(a.id))continue;o.plaq++;if(!a.off&&!String(a.ton||'').trim()){o.plaqEmpty++;if(o.ex.length<6)o.ex.push(`PLAQ ${nm} ${a.n}`)}}}}
 return o});
for(const k in tot)tot[k]+=r[k];ex.push(...r.ex);await p.close()}
console.log(JSON.stringify(tot));ex.slice(0,12).forEach(x=>console.log(' ',x));console.log('pageerrors',errs.length,errs.slice(0,2).join(' | '));await b.close()})();
