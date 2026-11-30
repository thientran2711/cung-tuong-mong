/* FEST-FAVOR law-3 audit of the changed door (E2-FEST-BUDGET; act-audit rule (a)(c)(e) on the favour card, which act-audit's door crawl
   cannot reach: it exists only on a festival day). From ONE saved state (act-audit AA harness, scenario «cao»), for every favour festival ×
   every tier (Nhẹ · Vừa · Nặng) × SEEDS seeds: open the card (ffavDay), REALLY tap the tier button, then compare the face (x: tốn / thành /
   hỏng numbers) with the real change: khắc spent, Sức, Sủng on a win (+ Hoàng hậu on a rằm festival), the named loss on a miss (Nhẹ courtesy
   variant / Vừa last / Nặng lộ), the night (S.ntk her mark on a win, or Vu Lan's next-night note), and the log names the winner.
   usage: node dev/test/ffav-audit.js [url] [WxH] [seeds=3]  → one line per case + last line PASS / FAIL n (exit 1 on FAIL) */
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT=path.resolve(__dirname,'../..');const URL=process.argv[2]||'file://'+path.join(ROOT,'index.html');const [W,H]=(process.argv[3]||'755x1000').split('x').map(Number);const SEEDS=+process.argv[4]||3;
const src=fs.readFileSync(path.join(ROOT,'dev/test/act-audit.js'),'utf8');const LIB=src.match(/const LIB=String\.raw`([\s\S]*?)`;\n\(async/)[1];
const HIDE='.kmov,#kroulw,#kroul,.kbd-roulette,#kdaytc,#klife,#title{display:none!important}';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:W<1100,isMobile:W<1100,reducedMotion:'reduce',serviceWorkers:'block'});
 const p=await ctx.newPage();const perr=[];p.on('pageerror',e=>perr.push(e.message.slice(0,160)));
 await p.goto(URL,{waitUntil:'load',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:0});await p.waitForTimeout(2500);
 await p.evaluate(LIB);await p.addStyleTag({content:HIDE});
 await p.evaluate(()=>{AA.reseed(2);AA.scen('cao');AA.restore(1)});const FK=await p.evaluate(()=>Object.keys(window.ffavAct||{}).filter(k=>ffavIs(k)));console.log('favour festivals',FK.join(' '));let bad=0,n=0;const tally={win:0,lose:0};
 /* RV-E2-25 family checks (law 3 / 6): (a) the card's scene line never shows an unfilled «{A}» nor a G (gamble) / B (host a party) invitation this card
    does not offer; (b) the Thái hậu gone → no «Thái hậu» in any face; (c) an NPC's named result (win rise, «bị Thái hậu quở», «bị chê vượt phận»,
    «mất mặt») is her REAL change, named for her (not «→ ta») */
 const fam=await p.evaluate(FK=>{const F=[];const G=/\{[A-Z]\}|rủ ngươi|ngươi có thể bày/;
  for(const k of FK)for(let i=0;i<40;i++){AA.restore(1);Q.length=0;if(S.ffav){S.ffav.y={};S.ffav.nx=null}if(!ffavDay(k))continue;const m=Q[0];if(G.test(m.h))F.push(`${k}: scene line «${(m.h.match(/<p>([^<]*)<\/p>/)||[])[1]}»`);Q.length=0}
  for(const k of FK.filter(k=>k!=="thanhtho"/* her own feast: never held once she is gone (festToday / festAt7) */)){AA.restore(1);S.thDead=1;Q.length=0;if(S.ffav){S.ffav.y={};S.ffav.nx=null}if(ffavDay(k)){for(const o of Q[0].opts)if(/Thái hậu/.test(o.x))F.push(`${k} thDead: «${o.n}» face names the Thái hậu`)}Q.length=0;S.thDead=0}
  let lines=0;for(const k of FK)for(let i=0;i<25;i++){AA.restore(1);Q.length=0;if(S.ffav){S.ffav.y={};S.ffav.nx=null}const R0=new Map(rivals.filter(v=>v&&v.alive).map(v=>[v,{th:v.th||0,danh:v.danh||0,sung:v.sung||0}]));
   ffavSim(k,null);const L=String((S.logs||[])[0]||"").replace(/<[^>]+>/g,"");
   for(const [v,b0] of R0){const re=new RegExp(v.name+"(?: (?:bị Thái hậu quở|bị chê vượt phận|mất mặt))?: ([^;.]*)","g");let mm;while((mm=re.exec(L))){const seg=mm[1];if(/→ ta/.test(seg))F.push(`${k}: «${v.name}» line says «→ ta»: ${seg}`);
     for(const [q,rx] of [["th",/Thái hậu → [^:]*: thiện cảm ([+-]\d+)/],["danh",/Danh ([+-]\d+)/],["sung",/Sủng ([+-]\d+)/]]){const x=seg.match(rx);if(x){lines++;const d=(v[q]||0)-b0[q];if(d!==+x[1])F.push(`${k}: ${v.name} ${q} line ${x[1]} real ${d}`)}}}}}
  return {F,lines}},FK);
 console.log(fam.F.length?'FAIL':'ok  ','family: scene lines / Thái hậu gone / NPC lines real ('+fam.lines+' NPC numbers checked)',fam.F.slice(0,6).join(' | '));if(fam.F.length||!fam.lines)bad++;
 for(const k of FK)for(let ti=0;ti<3;ti++)for(let sd=1;sd<=SEEDS;sd++){
  const pre=await p.evaluate(([k,ti,sd])=>{AA.reseed(sd*31+ti);AA.scen('cao');AA.restore(1);S.buoi=0;used=0;Q.length=0;S.ntk=null;if(S.ffav){S.ffav.y={};S.ffav.nx=null}try{$("modal").hidden=true}catch(e){}
    if(!ffavDay(k))return null;const m=Q[0];const o=m.opts[ti];
    return {lbl:o.n,x:o.x,s:{sung:S.sung,danh:S.danh,suc:S.suc,th:S.th||0,hh:S.hh||0,used},logN:S.logSeq||0}},[k,ti,sd]);
  if(!pre){console.log('SKIP',k,ti,'no card');continue}
  const L=p.locator('#modal button, #modal .opt, #modal [data-i]').filter({hasText:pre.lbl}).first();let tapped=false;
  if(await L.count()){await L.click({timeout:8000,force:true});tapped=true;await p.waitForTimeout(500);const ok=p.locator('.khconf:not([hidden]) .khok, .khok:visible').first();if(await ok.count())await ok.click({timeout:4000,force:true});await p.waitForTimeout(700)}
  const post=await p.evaluate(()=>({s:{sung:S.sung,danh:S.danh,suc:S.suc,th:S.th||0,hh:S.hh||0,used},ntk:S.ntk||null,nx:S.ffav&&S.ffav.nx||null,log:(S.logs||[]).slice(0,4).join(' || ').replace(/<[^>]+>/g,'')}));
  const num=(re,s)=>{const m=s.match(re);return m?+m[1].replace('−','-'):0};const x=pre.x,d=q=>post.s[q]-pre.s[q];
  const [ton,win,lose]=[x.split(' · thành:')[0],(x.split('thành:')[1]||'').split(' · hỏng:')[0],(x.split('hỏng:')[1]||'').split(' · rủi ro')[0]];
  const kh=num(/tốn: (\d+) khắc/,ton),suc=num(/Sức (-\d+)/,ton);const won=/ngươi được Hoàng thượng để ý nhất/.test(post.log);const F=[];
  if(!tapped)F.push('no tap');if(d('used')!==kh)F.push(`khắc ${d('used')}≠${kh}`);if(d('suc')!==suc)F.push(`Sức ${d('suc')}≠${suc}`);
  if(!/được Hoàng thượng để ý nhất/.test(post.log))F.push('result names no winner');
  if(won){tally.win++;const sg=num(/Sủng \+(\d+)/,win);const rl=num(/Ngươi: Sủng \+(\d+)/,post.log);
    /* the face prints spSee (the shared stat-pace preview, no carry); the real rise may differ by the fractional carry (±1, jstatpace family);
       the result line must name the real rise of that apply */
    if(!rl)F.push('result line names no Sủng rise');else if(Math.abs(rl-sg)>1)F.push(`win Sủng: face +${sg}, result +${rl}`);else if(rl!==sg)tally.carry=(tally.carry||0)+1;
    if(d('sung')<rl)F.push(`Sủng moved ${d('sung')} < result +${rl}`);
    const hh=/Hoàng hậu bất mãn \(thiện cảm (-\d+)\)/.exec(win);if(hh&&!new RegExp('Hoàng hậu → ngươi: '+hh[1]).test(post.log))F.push(`rằm: face Hoàng hậu ${hh[1]} not in the result`);
    if(/đêm sau/.test(win)){if(!post.nx||post.nx.who!=="me")F.push('Vu Lan: no next-night note')}else if(!(post.ntk&&(post.ntk.who==="me"||post.ntk.who===S_ME(post)))&&!/không thể hầu/.test(post.log))F.push('win but no night mark / reason')}
  else{tally.lose++;if(d('sung')!==0)F.push(`lost but Sủng ${d('sung')}`);
    const named=[...lose.matchAll(/\(([^)]*?)\)/g)].map(m=>m[1]);const moved=['danh','th','hh'].filter(q=>d(q)!==0);
    if(ti===0){const v=named[0]||'';const ok=moved.length===1&&new RegExp(`[+]${d(moved[0])}\\b`).test(v)||(moved.length===0&&!/\d/.test(v)/* paced rise shows nothing now: face promises no number, nothing moves */);if(!ok)F.push(`Nhẹ courtesy variant: face (${v}) real ${JSON.stringify(moved.map(q=>[q,d(q)]))}`)}
    else{for(const q of moved){const r=d(q);if(!lose.includes(String(r)))F.push(`loss ${q} ${r} not on the face (${lose})`)}}}
  n++;if(F.length)bad++;console.log(F.length?'FAIL':'ok  ',k,['nhe','vua','nang'][ti],'seed',sd,won?'WON':'lost',F.join('; '))}
 console.log('pageErr',perr.length,perr.slice(0,3).join(' | '));bad+=perr.length;if(!n)bad++;console.log(`cases ${n} · her wins ${tally.win} · losses ${tally.lose} · stat-pace carry ±1 on ${tally.carry||0} wins`);console.log(bad?`FAIL ${bad}`:'PASS');await b.close();process.exit(bad?1:0)})();
function S_ME(){return "me"}
