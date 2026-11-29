/* usage: node dev/test/thoi-cards.js [dev/index.html] [still-prefix]  (THOI-CARDS, owner OD 26/11 ~22:43Z; exit 1 on FAIL) */
/* thoi-ab: real game, real showModal: each close-only option family case → is it drawn as a card? is there a ✕? does ✕ run its go? + guard cases that MUST stay drawn. Fold / cover / iPad. */
const path=require('path');const {chromium}=require('playwright');const GAME=process.argv[2]||'dev/index.html';const OUT=process.argv[3];
const CASES=[
 ["jmoment «Thôi, để dịp khác»",()=>({t:"Khoảnh khắc",who:null,opts:[{n:"Ở lại trò chuyện",fx:{},x:"tốn: 1 khắc",go:()=>{}},{n:"Thôi, để dịp khác",go:()=>{window.__ran=1}}]}),0],
 ["jselxday «Thôi, không hỏi nữa»",()=>({t:"Hỏi",opts:[{n:"Hỏi về A",fx:{},x:"",go:()=>{}},{n:"Thôi, không hỏi nữa",fx:{},x:"",go:()=>{window.__ran=1}}]}),0],
 ["jsign «Để sau» (bare)",()=>({t:"Điềm gở",opts:[{n:"Giữ mình",fx:{},x:"tốn: 1 khắc",go:()=>{}},{n:"Để sau",fx:{}}]}),0],
 ["jttw «Để sau» (bare)",()=>({t:"Thư nhà",opts:[{n:"Gửi thư",fx:{},x:"tốn: Bạc -5",go:()=>{}},{n:"Để sau",fx:{},go:()=>{window.__ran=1}}]}),0],
 ["plain «Thôi» (already ✕ on LIVE)",()=>({t:"Thử",opts:[{n:"Làm",fx:{},x:"tốn: 1 khắc",go:()=>{}},{n:"Thôi",fx:{},go:()=>{window.__ran=1}}]}),0],
 ["KEEP «Để sau» with a loss line (jpet)",()=>({t:"Thú",opts:[{n:"Chăm",fx:{},x:"tốn: 1 khắc",go:()=>{}},{n:"Để sau",fx:{},x:"thành: giữ khắc · Mất: bỏ bê thêm vài tuần"}]}),1],
 ["KEEP «Bỏ qua» with fx (jemoact)",()=>({t:"Hội",opts:[{n:"Cãi",fx:{},x:"",go:()=>{}},{n:"Bỏ qua",fx:{duc:1},x:"thành: Đức +1"}]}),1],
 ["KEEP «Thôi, không đào sâu» story w/ wx",()=>({t:"Truyện",opts:[{n:"Đào sâu",fx:{},x:"",go:()=>{}},{n:"Thôi, không đào sâu",fx:{},wx:"bớt nguy",lx:"mất đồng minh"}]}),1],
 ["KEEP «Thôi mời thầy» (real act)",()=>({t:"Thầy",opts:[{n:"Giữ",fx:{},x:"",go:()=>{}},{n:"Thôi mời thầy Lý",fx:{},x:"bớt Bạc 5 mỗi tháng",go:()=>{}}]}),1],
];
(async()=>{const b=await chromium.launch();let bad=0;const rows=[];
for(const [dn,w,h] of [["fold",755,1000],["cover",904,1000],["ipad",1180,820]]){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(u=>/^https?:/.test(u.href),r=>r.abort());await p.goto('file://'+path.resolve(GAME));await p.waitForTimeout(2500);
 await p.evaluate(()=>{window.__bot=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false;Q.length=0;$("modal").hidden=true});
 for(let ci=0;ci<CASES.length;ci++){const [name,mk,keep]=CASES[ci];
  const r=await p.evaluate(async([src,name])=>{window.__ran=0;Q.length=0;const m=(0,eval)("("+src+")")();Q.push(m);showModal();await new Promise(r=>setTimeout(r,900));
   const M=$("modal");const lab=m.opts[1].n;const drawn=[...M.querySelectorAll('button,[role=button]')].filter(e=>{const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&e.textContent.trim().startsWith(lab)}).length;
   const x=[...M.querySelectorAll('.kit-x')].find(e=>e.getBoundingClientRect().width>4);let closed=null;
   if(x){x.click();await new Promise(r=>setTimeout(r,700));closed=M.hidden||Q[0]!==m}
   Q.length=0;M.hidden=true;return{drawn,x:!!x,closed,ran:window.__ran}},[mk.toString(),name]);
  const ok=keep?r.drawn>0:(r.drawn===0&&r.x&&r.closed);if(!ok)bad++;rows.push(`${dn.padEnd(5)} | ${name.padEnd(42)} | card drawn ${r.drawn} | ✕ ${r.x} | ✕ closes ${r.closed} | go ran ${r.ran} | ${ok?"ok":"FAIL"}`)}
 if(OUT&&dn){const m=await p.evaluate(()=>{Q.length=0;Q.push({t:"<b>Khoảnh khắc</b><br>Hoàng thượng dừng chân bên hồ sen, nhìn ngươi.",opts:[{n:"Ở lại trò chuyện",fx:{},x:"tốn: 1 khắc",go:()=>{}},{n:"Dâng một khúc đàn",fx:{},x:"tốn: 1 khắc · Sức -5",go:()=>{}},{n:"Thôi, để dịp khác",go:()=>{}}]});showModal()});await p.waitForTimeout(1500);await p.screenshot({path:`${OUT}-${dn}.png`});await p.evaluate(()=>{Q.length=0;$("modal").hidden=true})}
 if(errs.length){bad++;rows.push(dn+' page errors '+errs.slice(0,2).join(' | '))}await p.close()}
await b.close();console.log(rows.join('\n'));console.log(bad?`thoi-ab: ${bad} FAIL`:'thoi-ab: PASS');process.exit(bad?1:0)})();
