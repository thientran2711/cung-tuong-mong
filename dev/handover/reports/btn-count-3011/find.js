/* BTN-COUNT find-ability (audit only): from the home view, BFS over NON-action taps (tabs, nav, places, people, group cards) up to depth 3,
   replaying each path from one restored state; records the fewest taps after which each core act button is visible.
   usage: node find.js <repo root> <out.json> */
const fs=require('fs');const path=require('path');const {chromium}=require('playwright');const ROOT=process.argv[2],OUT=process.argv[3];
const src=fs.readFileSync(path.join(ROOT,'dev/test/act-audit.js'),'utf8');const LIB=src.match(/const LIB=String\.raw`([\s\S]*?)`;\n\(async/)[1];
const CORE=["Hối lộ Kính sự phòng","Đút lót","Hỏi sở thích","Xem sổ","Hầu chuyện","Phô tài","Dâng","Xin ân điển","Tranh sủng","Lật thẻ","Thị tẩm","Cầu tự","Bài thuốc","Giả mang thai","An thai","Báo tin","Giấu thai","Hãm hại","Hại hoàng tự","Hạ uy thế","Tố cáo","Khiêu khích","Lấy của","Dò la"];
const SNAP=`()=>{const W=innerWidth,H=innerHeight;const sel='button,a[href],[onclick],[data-p],.pct,[role=button]';
 const all=[...document.querySelectorAll(sel)].filter(e=>{const r=e.getBoundingClientRect();if(r.width<4||r.height<4)return false;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity===0)return false;
  if(e.closest('#klife,#title,.km-edict'))return false;return r.bottom>0&&r.right>0&&r.top<H&&r.left<W});
 const top=all.filter(e=>!all.some(o=>o!==e&&o.contains(e)));
 return top.map((e,i)=>{const k=e.querySelector('.kan');const t=((k?k.textContent:e.textContent)||e.getAttribute('aria-label')||'').replace(/\\s+/g,' ').trim().slice(0,60);
  const act=!!e.querySelector('.kodm,.kr-ton')||/Tốn /.test(e.textContent||'');e.setAttribute('data-bfs',i);return {i,t,act,p:e.hasAttribute('data-p')}})}`;
const DEV=[["fold",755,1000,true],["ipad",1180,820,false]];
(async()=>{const b=await chromium.launch();const RES={};
 for(const [dn,W,H,mob] of DEV){const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:mob,reducedMotion:'reduce',serviceWorkers:'block'});
  const p=await ctx.newPage();await p.route(/\.(mp3|ogg|m4a|mp4|webm)(\?|$)/i,r=>r.abort());
  await p.goto('file://'+ROOT+'/index.html',{waitUntil:'load',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:0});await p.waitForTimeout(2500);
  await p.evaluate(LIB);await p.addStyleTag({content:'#klife,#title,.km-edict{display:none !important}'});await p.evaluate('window.__SN='+SNAP);
  const out={};
  for(const sc of ['hh','cao']){
   await p.evaluate(sc=>{AA.scen(sc);AA.save&&AA.save()},sc);
   const best={};let replays=0;
   const go=async(pathT)=>{await p.evaluate(()=>{AA.restore(1);S.buoi=0;used=0;AA.show({tab:'act',place:'home'})});
    for(const t of pathT){const ok=await p.evaluate(t=>{const L=__SN();const x=L.find(e=>e.t===t&&!e.act);if(!x)return false;const el=document.querySelector('[data-bfs="'+x.i+'"]');el.click();return true},t);if(!ok)return null;await p.waitForTimeout(150)}
    replays++;return p.evaluate(()=>__SN())};
   let front=[[]];
   for(let d=0;d<=3;d++){const next=[];
    for(const pt of front){if(replays>900)break;const L=await go(pt);if(!L)continue;
     for(const e of L){for(const c of CORE)if(e.t.includes(c)&&e.act&&!(c in best&&best[c].d<=d))best[c]={d,path:pt.join(' › '),btn:e.t}}
     if(d<3)for(const e of L)if(!e.act&&e.t&&!/^(✕|‹|›|Tiếp|Bỏ qua|Sang buổi|Đã hiểu|☰)$/.test(e.t)&&!pt.includes(e.t)&&e.t.length<40)next.push(pt.concat(e.t))}
    const seen=new Set();front=next.filter(x=>{const k=x.join('|');if(seen.has(k))return false;seen.add(k);return true}).slice(0,d===0?60:d===1?400:0)}
   out[sc]={best,replays}}
  RES[dn]=out;await ctx.close()}
 fs.writeFileSync(OUT,JSON.stringify(RES,null,1));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
