/* d-n6-rows (MAIN 220 rows 4–7, brief dev/handover/briefs/D-N6-ROWS.md on the handover branch; N6 OD L2893 «nhiều quá thì giảm bớt"):
   R4  Hoàng tự = 4 sub-tabs (kid · kvo · kin · hon); «Hôn sự» shows her children of age AND the công tử / quý nữ matches (kit pager separators),
       a match card keeps its act («Dò hỏi gia thế» / the known note), a child card keeps «Bàn hôn sự»; the empty «chưa có con» card stays;
       old key "qt" (remembered sub-tab in localStorage, tab="qt") opens «Hôn sự».
   R5  Mệnh truyện inner tab «Đã qua» is not drawn at 0, drawn after the first entry.
   R6  Tư trang item tabs «Lễ vật · Thư từ · Tác phẩm» are not drawn at 0, each drawn after its first item; «Tất cả» always stays.
   R6b Tài nghệ has no «Tác phẩm» sub-tab; an art's frame holds its works card; «Tác phẩm ›» (once she owns a work) opens Tư trang › Tác phẩm.
   R7  Hành sự: every category filter tab holds ≥ BAL.pane.catMin cards; a kind with fewer has no tab and its cards show under «Tất cả».
   MUT=hide0 (kitTab0 → never) / MUT=catmin (BAL.pane.catMin=1) / an old build URL = mutation proof: the matching checks FAIL.
   usage: node dev/test/d-n6-rows.js <url> [WxH@dpr ...]   (default 755x1000@1 1180x820@1) → exit 1 on FAIL */
const {chromium}=require('playwright');
const [,,URL,...SZ]=process.argv;const SIZES=SZ.length?SZ:['755x1000@1','1180x820@1'];const MUT=process.env.MUT||'';
const boot=async p=>{await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:120000});await p.waitForTimeout(1200);
 await p.evaluate(MUT=>{for(const id of ['kload','kroul','kroulw','dawn']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}try{kitRoulette=o=>{try{o&&o.done&&o.done()}catch(e){}}}catch(e){}SLOT=3;document.getElementById('title').hidden=true;
  window.__forceOrigin='tt';for(let i=0;i<30;i++){start();if(!isSrv())break}Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;
  if(MUT==='hide0'&&window.kitTab0)window.kitTab0=()=>false;if(MUT==='catmin'&&BAL.pane)BAL.pane.catMin=1;render()},MUT)};
const clear=p=>p.evaluate(()=>{Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;try{kitModalClose()}catch(e){}});
const go=(p,t)=>p.evaluate(t=>{tab=t;render();try{renderPanel()}catch(e){}},t);
const subs=p=>p.evaluate(()=>[...document.querySelectorAll('#panel .ksub:not(.kinvsub):not(.kpgsub) .ksubb')].map(b=>b.dataset.ksub));
const tabRow=(p,sel)=>p.evaluate(sel=>[...document.querySelectorAll(sel)].map(b=>b.textContent.replace(/\s+/g,' ').trim()),sel);
(async()=>{const b=await chromium.launch();const R=[];const ok=(c,n,x)=>{R.push(!!c);console.log((c?'PASS':'FAIL')+' | '+n+(x==null?'':' | '+JSON.stringify(x).slice(0,500)))};
 for(const sz of SIZES){const [w,h,d]=sz.split(/[x@]/).map(Number);const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:d||1,serviceWorkers:'block'});
  await ctx.route(u=>!/^http:\/\/(127\.0\.0\.1|localhost)[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await boot(p);
  /* ---------- R4 Hoàng tự ---------- */
  await go(p,'kid');const s0=await subs(p);
  ok(s0.join(',')==='kid,kvo,kin,hon',sz+' R4 Hoàng tự sub-tabs = Con · Kế vị · Trong cung · Hôn sự (4, «Quý tộc» merged)',s0);
  ok(await p.evaluate(()=>/chưa có con/i.test(document.getElementById('panel').innerText)),sz+' R4 empty card «Ngươi chưa có con» stays (L2105/L2109)');
  await go(p,'hon');
  const h1=await p.evaluate(()=>{const P=document.getElementById('panel');return{seps:[...P.querySelectorAll('.psep')].map(x=>x.textContent.trim()).filter(x=>x.length>1),txt:P.textContent}});
  ok(/Công tử \(kén rể\)/.test(h1.txt)&&/Quý nữ \(kén dâu\)/.test(h1.txt),sz+' R4 Hôn sự (no child yet) shows the công tử + quý nữ matches under their separators',h1.seps.slice(0,8));
  /* a daughter + a son of age → both lists in one strip */
  await p.evaluate(()=>{const a=mkKid('f',BAL.age.betroth),c=mkKid('m',BAL.age.betroth);[a,c].forEach(k=>{k.alive=true;S.kids.push(k)});render()});await go(p,'hon');
  const h2=await p.evaluate(()=>{const P=document.getElementById('panel');const t=P.textContent;const order=['Công chúa','Hoàng tử','Công tử (kén rể)','Quý nữ (kén dâu)'].map(s=>t.indexOf(s));return{t:t.slice(0,300),order,ban:/Bàn hôn sự|data-h54="ban"|data-pk/.test(P.innerHTML)}});
  ok(h2.order.every(x=>x>=0)&&h2.order[0]<h2.order[2]&&h2.order[1]<h2.order[2],sz+' R4 merged Hôn sự = children (Công chúa, Hoàng tử) first, then Công tử, Quý nữ',h2.order);
  ok(h2.ban,sz+' R4 her child card keeps the hôn sự act');
  const m4=await p.evaluate(()=>{const P=document.getElementById('panel');const g=[...P.querySelectorAll('.pgrp')].find(x=>/Công tử \(kén rể\)/.test((x.querySelector('.psep')||{}).textContent||''));
   const items=P.querySelectorAll('.pfaces .pface').length;const f=g&&g.querySelector('.pface');if(f){f.click();try{renderPanel()}catch(e){}}const P2=document.getElementById('panel');
   return{items,grp:!!g,on:tab,act:/Dò hỏi gia thế|Đã biết gia thế/.test(P2.innerText)}});
  ok(m4.grp&&m4.on==='hon'&&m4.act,sz+' R4 a match card (from the merged strip) keeps «Dò hỏi gia thế»',m4);
  /* old key qt */
  const q1=await p.evaluate(()=>{tab='qt';render();try{renderPanel()}catch(e){}return tab});
  ok(q1==='hon',sz+' R4 old tab="qt" opens Hôn sự',q1);
  const q2=await p.evaluate(()=>{try{localStorage.setItem('hclh-kg-ht','qt')}catch(e){}tab='act';render();const b=document.querySelector('#tabs [data-kg="ht"]')||document.querySelector('#tabs [data-tab="kid"]');b.click();return tab});
  ok(q2==='hon',sz+' R4 remembered sub-tab "qt" (old localStorage) opens Hôn sự',q2);
  /* ---------- R5 Mệnh truyện «Đã qua» ---------- */
  await clear(p);await p.evaluate(()=>{if(S.st&&S.st.ch)S.st.ch.past=[];S.r97=[];try{localStorage.setItem('ctm-ktsub-story','past')}catch(e){}});await go(p,'story');
  const st0=await tabRow(p,'#panel [data-ktsub="story"] [data-ktsv]');
  ok(st0.length&&!st0.some(x=>/^Đã qua/.test(x)),sz+' R5 Mệnh truyện: «Đã qua 0» not drawn',st0);
  ok(await p.evaluate(()=>!!document.querySelector('#panel [data-ktsub="story"] .pct.on')),sz+' R5 remembered «Đã qua» at 0 → a shown tab is selected');
  await p.evaluate(()=>{S.st.ch=S.st.ch||{};S.st.ch.past=(S.st.ch.past||[]).concat([{n:1,t:'Chương thử',fin:'xong'}])});await go(p,'story');
  const st1=await tabRow(p,'#panel [data-ktsub="story"] [data-ktsv]');
  ok(st1.some(x=>/^Đã qua 1/.test(x)),sz+' R5 «Đã qua 1» drawn after the first entry',st1);
  /* ---------- R6 Tư trang item tabs ---------- */
  await p.evaluate(()=>{S.inv=S.inv.filter(e=>{const c=e.wk?'tp':kinvCat(itm(e.k).kd);return !['le','thu','tp'].includes(c)});try{localStorage.setItem('hclh-kinv-tutrang','le')}catch(e){}try{KINV.cur.tutrang='le'}catch(e){}});await go(p,'inv');
  const iv0=await tabRow(p,'#panel .kinvtabs [data-kinvtab]');
  ok(iv0[0]&&/^Tất cả/.test(iv0[0])&&!iv0.some(x=>/^(Lễ vật|Thư từ|Tác phẩm)\b/.test(x)),sz+' R6 Tư trang: «Lễ vật 0 · Thư từ 0 · Tác phẩm 0» not drawn, «Tất cả» stays',iv0);
  ok(await p.evaluate(()=>KINV.cur.tutrang==='all'),sz+' R6 remembered «Lễ vật» at 0 → «Tất cả» opens');
  const add=await p.evaluate(()=>{const f=kd=>Object.keys(IT).find(k=>IT[k].kd===kd&&!IT[k].h);const le=f('Lễ vật'),th=f('Thư từ');if(le)S.inv.push({k:le});if(th)S.inv.push({k:th});
   const K=Object.keys(WK)[0];try{S.inv.push(wkMake(S,K,0,5))}catch(e){S.inv.push({k:'tp',wk:{kind:K,a:WK[K].a,n:'Thử',s:'thử',q:5,ti:0,raw:5,lv:1,m:0,by:'S',bn:'ngươi',d:''}})}return{le,th}});
  await go(p,'inv');const iv1=await tabRow(p,'#panel .kinvtabs [data-kinvtab]');
  ok((!add.le||iv1.some(x=>/^Lễ vật 1/.test(x)))&&(!add.th||iv1.some(x=>/^Thư từ 1/.test(x)))&&iv1.some(x=>/^Tác phẩm 1/.test(x)),sz+' R6 each tab drawn after its first item (Lễ vật 1 · Thư từ 1 · Tác phẩm 1)',{iv1,add});
  /* ---------- R6b Tác phẩm one place ---------- */
  await go(p,'art');const tn=await tabRow(p,'#panel [data-ktsub="art"] [data-ktsv]');
  ok(tn.length&&!tn.some(x=>/^Tác phẩm/.test(x)),sz+' R6b Tài nghệ has no «Tác phẩm» sub-tab',tn);
  const pop=await p.evaluate(()=>{const g=['cktt','nc'];for(const gg of g){try{localStorage.setItem('ctm-ktsub-art',gg)}catch(e){}KTSUB.art=gg;renderPanel();const c=[...document.querySelectorAll('#panel [data-tnmon]')].find(x=>/:art:/.test(x.dataset.tnmon)&&wkKindsOf(x.dataset.tnmon.split(':')[2]).length);if(c){c.click();const M=document.getElementById('modal');const t=M?M.innerText:'';try{kitModalClose()}catch(e){}Q.length=0;return{key:c.dataset.tnmon,works:/Tác phẩm ·/.test(t)}}}return null});
  ok(pop&&pop.works,sz+' R6b an art frame holds its works card (nothing lost)',pop);
  await clear(p);await go(p,'art');
  const j=await p.evaluate(()=>{const l=document.querySelector('#panel [data-ktpjump]');if(!l)return{link:false};l.click();return{link:true,tab,cur:KINV.cur.tutrang,on:(document.querySelector('#panel .kinvtabs .pct.on')||{}).textContent}});
  ok(j.link&&j.tab==='inv'&&j.cur==='tp'&&/^Tác phẩm/.test((j.on||'').trim()),sz+' R6b «Tác phẩm ›» opens Tư trang › Tác phẩm',j);
  /* ---------- R7 Hành sự filter tabs ---------- */
  await clear(p);await go(p,'act');await p.waitForTimeout(150);
  const r7=await p.evaluate(()=>{const P=document.getElementById('panel');const G=[...P.querySelectorAll('.cards')].find(g=>g.querySelectorAll(':scope > button.ka').length>=6);if(!G)return null;
   const cards=[...G.querySelectorAll(':scope > button.ka')];const by={};cards.forEach(c=>{const k=c.dataset.kart||'khac';by[k]=(by[k]||0)+1});
   const row=P.querySelector('.kcattabs[data-kcat], .kcattabs');const tabs=[...P.querySelectorAll('.kcattabs [data-kcat]')].map(x=>x.dataset.kcat);
   const all=document.querySelector('.kcattabs [data-kcat="all"]');if(all)all.click();
   const vis=cards.filter(c=>!c.hidden).length;return{by,tabs,min:BAL.pane&&BAL.pane.catMin,vis,n:cards.length}});
  const small=r7?Object.keys(r7.by).filter(k=>r7.by[k]<(r7.min||2)):[];
  ok(r7&&r7.min===2&&r7.tabs.filter(k=>k!=='all').every(k=>r7.by[k]>=r7.min),sz+' R7 every filter tab holds ≥ BAL.pane.catMin (2) cards',r7);
  ok(r7&&small.every(k=>!r7.tabs.includes(k))&&r7.vis===r7.n,sz+' R7 a kind under catMin has no tab, its cards show under «Tất cả»',{small,vis:r7&&r7.vis,n:r7&&r7.n});
  ok(!errs.length,sz+' no page errors',errs.slice(0,3));
  await ctx.close()}
 await b.close();const f=R.filter(x=>!x).length;console.log(`${f?'FAIL':'PASS'} ${R.length-f}/${R.length}${MUT?' (MUT='+MUT+')':''}`);process.exit(f?1:0)})();
