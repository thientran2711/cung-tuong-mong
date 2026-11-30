/* kit-r4.js (B-KIT-ROWS-4, review/kit-tier-rows-r3): K1 kitPickOrder (KIT §98.20c one Nhẹ · Vừa · Nặng set stays together, locked tier dimmed in place),
   K2 kNwMk / kNwMkDom (KIT §28.6 K-MK-NOWRAP: the kit .knw join, textContent unchanged),
   K3 kitFaceOf ways + faceHTML row (KIT §98.20d «Ra một trong» / «Ghi chú»). usage: node dev/test/kit-r4.js <index.html>   exit 1 on FAIL */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const SRC=process.argv[2]||'index.html';
(async()=>{const b=await chromium.launch();let bad=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)bad++};const html=fs.readFileSync(path.resolve(SRC));
for(const [dn,W,H] of [['fold',755,1000],['ipad',1180,820]]){const ctx=await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'});
 await ctx.addInitScript(()=>{window.__bot=1});await ctx.route('http://ctm.test/**',r=>r.fulfill({status:200,body:html,contentType:'text/html; charset=utf-8'}));
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>{if(!/Unexpected token '<'/.test(String(e)))errs.push(String(e).slice(0,160))})/* the offline route answers every file with the page (JSON fetches), as badge-hand */;await p.route(/\.(mp3|ogg|m4a|mp4|webm|wav)(\?|$)/,r=>r.abort());
 await p.goto('http://ctm.test/index.html',{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>typeof kitPickOrder==='function'&&typeof kNwMkDom==='function'&&typeof kitFocus==='object',null,{timeout:120000});
 const r=await p.evaluate(()=>{const o={};const N=L=>L.map(a=>a.n+(a.off?'~':''));
  o.k1a=N(kitPickOrder(['Làm nhục · nhẹ','Làm nhục · vừa','Mượn son phấn · nhẹ','Nhờ giúp đỡ · vừa','Làm nhục · nặng'].map((n,i)=>({n,off:i===1})))).join('|');
  o.k1b=N(kitPickOrder(['Hạ uy thế · nhẹ','Hạ uy thế · vừa','Dò la','Hạ uy thế · nặng'].map((n,i)=>({n,off:i===1||i===3})))).join('|');
  o.k1c=N(kitPickOrder(['A','B','C'].map((n,i)=>({n,off:i===0})))).join('|');o.k1d=N(kitPickOrder(['Trò chuyện · nhẹ','Giúp đỡ nàng ta · vừa','Tặng quà · nặng','Dò la'].map((n,i)=>({n,off:i===1})))).join('|');
  const d=document.createElement('div');d.innerHTML='<button class="ka kopt"><span class="kb"><span class="kr kr-mat"><span class="krl">Mất</span><span class="krv"><span class="ef r">Danh nàng ta −−</span> · <span class="ef r">oán ta +++</span></span></span><span class="kr kr-note"><span class="krl">Ghi chú</span><span class="krv">ra một trong: Hắt nước, Hắt trà, Quạt mực</span></span></span></button>';document.body.appendChild(d);
  const t0=d.textContent;kNwMkDom(d);o.k2n=d.querySelectorAll('.knw').length;o.k2t=d.textContent===t0;o.k2w=[...d.querySelectorAll('.knw')].every(e=>getComputedStyle(e).whiteSpace==='nowrap');kNwMkDom(d);o.k2i=d.querySelectorAll('.knw').length;
  o.k2h=kNwMk('Danh nàng −− và +');
  const F=kitFaceOf(d.firstChild);o.k3=F.ways.join('|');o.k3h=/Ra một trong/.test(kitFocus.face(Object.assign({n:'x'},F)));
  d.querySelector('.kr-note .krv').textContent='(Hạ nhục)';const F1=kitFaceOf(d.firstChild);o.k3b=F1.ways.join('|');o.k3bh=/Ghi chú.*Hạ nhục/.test(kitFocus.face(F1).replace(/<[^>]+>/g,''));d.remove();return o});
 ok(r.k1a==='Làm nhục · nhẹ|Làm nhục · vừa~|Làm nhục · nặng|Mượn son phấn · nhẹ|Nhờ giúp đỡ · vừa',`${dn} K1 set together, locked tier in place: ${r.k1a}`);
 ok(r.k1b==='Hạ uy thế · nhẹ|Hạ uy thế · vừa~|Hạ uy thế · nặng~|Dò la',`${dn} K1 set with two locked tiers stays whole: ${r.k1b}`);
 ok(r.k1c==='A~|B|C',`${dn} K1 r6 kitPickOrder never moves an unkeyed plaque (enabled-first = LIVE sets() §98.1h): ${r.k1c}`);ok(r.k1d==='Trò chuyện · nhẹ|Giúp đỡ nàng ta · vừa~|Tặng quà · nặng|Dò la',`${dn} K1 r6 a talk set with 3 prefixes is not split (kit-set-rows B4): ${r.k1d}`);
 ok(r.k2n===2&&r.k2t&&r.k2w&&r.k2i===2,`${dn} K2 kNwMkDom (.knw): 2 marks joined to their word, nowrap, text unchanged, idempotent (${r.k2n}/${r.k2t}/${r.k2w}/${r.k2i})`);
 ok(r.k2h==='Danh <span class="knw">nàng −−</span> <span class="knw">và +</span>',`${dn} K2 kNwMk: ${r.k2h}`);
 ok(r.k3==='Hắt nước|Hắt trà|Quạt mực'&&r.k3h,`${dn} K3 ways from Ghi chú + face row «Ra một trong»: ${r.k3}`);
 ok(r.k3b==='Hạ nhục'&&r.k3bh,`${dn} K3 one bare way → «Ghi chú» row: ${r.k3b}`);
 const k4=await p.evaluate(async()=>{try{document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0}catch(e){}Q.length=0;Q.unshift({t:'Kho bài',item:{},h:kitSilkCards(['pham','luong','thuong','tuyet'].map((g,i)=>({grade:g,fam:['cong','thu','thoi','hm'][i],famN:['Công','Thủ','Thời cơ','Hộ mệnh'][i],gradeN:['Phàm','Lương','Thượng','Tuyệt'][i],name:'Một lá bài có cái tên khá dài để thử xuống dòng '+i,tag:i%2?'Thường trực':'Một lần',at:'Trên tay',atC:'g',rows:kitRows([['Giúp','Khi bị vu cáo: khả năng giữ mình cao hơn'],['Ai cho','Thái hậu']])}))),opts:[{n:'Đóng',fx:{}}]});showModal();await new Promise(r=>setTimeout(r,1200));const h=document.querySelector('#modal .kslks');
  const cs=[...h.querySelectorAll('.kslk')];const R=e=>e.getBoundingClientRect();const cols=new Set(cs.map(c=>Math.round(R(c).left))).size;
  const bord=new Set(cs.map(c=>getComputedStyle(c).borderTopColor)).size;const over=cs.filter(c=>c.scrollWidth>c.clientWidth+1||[...c.querySelectorAll('*')].some(e=>R(e).right>R(c).right+1)).length;const r={n:cs.length,cols,bord,over,w:Math.round(R(h).width)};return r});
 ok(k4.n===4&&k4.bord===4&&k4.over===0&&k4.cols===(dn==='fold'?1:2),`${dn} K4 kitSilkCard: 4 grades 4 frame tones, ${k4.cols} column(s), nothing past the card (${JSON.stringify(k4)})`);
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'-'+dn+'.png'});
 ok(!errs.length,`${dn} no page errors ${errs.slice(0,2).join(' | ')}`);await ctx.close()}
await b.close();process.exit(bad?1:0)})();
