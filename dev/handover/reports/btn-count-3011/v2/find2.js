/* BTN-COUNT-2 find-ability: real taps in the host frame, from home (Hành sự tab, her room). BFS over non-act taps, depth<=3. Audit only. */
const H=require('./h');const fs=require('fs');const dev=process.argv[2]||'fold';const SCS=(process.argv[3]||'cao,preg').split(',');
const CORE=["Lật thẻ","Thị tẩm","Hầu đêm","Kính sự phòng","Đút lót","Hối lộ","Xem sổ","Hỏi sở thích","Hầu chuyện","Phô tài","Dâng","Xin ân điển","Tranh sủng","Chặn ngự giá","Cướp","Cầu tự","Bài thuốc","Giả mang thai","An thai","Báo tin","Giấu thai","Hãm hại","Hại hoàng tự","Hạ uy thế","Tố cáo","Vu","Khiêu khích","Ra uy","Lấy của","Dò la","Mua chuộc","Hạ độc","Chứng cứ","Mặc cả"];
const SNAP=`(()=>{document.querySelectorAll('[data-bfs]').forEach(e=>e.removeAttribute('data-bfs'));const W=innerWidth,H=innerHeight;const sel='button,a[href],[onclick],[data-p],.pct,[role=button]';
 const all=[...document.querySelectorAll(sel)].filter(e=>{const r=e.getBoundingClientRect();if(r.width<4||r.height<4)return false;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none')return false;if(r.top>=H-40&&r.left<W&&r.right>0&&e.closest('#panel'))return true;if(!(r.bottom>0&&r.right>0&&r.top<H&&r.left<W))return false;const x=Math.min(W-1,Math.max(0,r.left+r.width/2)),y=Math.min(H-1,Math.max(0,r.top+Math.min(r.height/2,18)));const h=document.elementFromPoint(x,y);return h&&(h===e||e.contains(h))});
 const top=all.filter(e=>!all.some(o=>o!==e&&e.contains(o)));
 return top.map((e,i)=>{const hst=e.closest('button.ka,button.card,button.opt,button.kpk-b')||e;const k=hst.querySelector('.kan,.kfoc-t b');const t=((k?k.textContent:hst.textContent)||hst.getAttribute('aria-label')||'').replace(/\\s+/g,' ').trim().slice(0,60);
  const act=hst.classList.contains('kpk-b')||!!hst.querySelector('.kodm,.kr-ton,.kr-duoc')||/Tốn /.test(hst.textContent||'');e.setAttribute('data-bfs',i);return {i,t,act}})})()`;
(async()=>{const g=await H.boot(dev);await g.f.evaluate(H.LIB);const out={};
 for(const sc of SCS){await g.f.evaluate(sc=>{AA.scen(sc==='preg'?'cao':sc)},sc);g.log.length=0;delete process.env.FASTADV;await g.advance(40);process.env.FASTADV='1';
  if(sc==='preg')await g.f.evaluate(()=>{S.preg=2;S.hidden=true;render()});await g.f.evaluate(()=>AA.save());
  const best={};let replays=0;
  const go=async(pt)=>{await g.f.evaluate(()=>{AA.restore(1);S.buoi=0;used=0;window.__accStay=1;AA.show({tab:'act',place:'home'})});await g.p.waitForTimeout(250);await g.advance(10);
   for(const t of pt){const i=await g.f.evaluate(([S2,t])=>{const L=eval(S2);const x=L.find(e=>e.t===t&&!e.act);return x?x.i:-1},[SNAP,t]);if(i<0){if(process.env.DBG)console.error('nf',t);return null}
    try{await g.f.locator(`[data-bfs="${i}"]`).first().tap({timeout:2500})}catch(e){if(process.env.DBG)console.error('tapfail',t,e.message.slice(0,80));return null}await g.p.waitForTimeout(450);await g.advance(4)}
   replays++;return g.f.evaluate(SNAP)};
  let front=[[]];
  for(let d=0;d<=3;d++){const next=[];
   for(const pt of front){if(replays>320)break;const L=await go(pt);if(!L)continue;
    for(const e of L){if(!e.act)continue;for(const c of CORE)if(e.t.includes(c)&&!(c in best&&best[c].d<=d))best[c]={d,path:pt.join(' › '),btn:e.t}}
    if(d<3)for(const e of L)if(!e.act&&e.t&&!/^(✕|‹|›|−|\+|Tiếp|Bỏ qua|Sang buổi|Đã hiểu|☰|!|ⓘ Ra vào)$/.test(e.t)&&!/Sang buổi/.test(e.t)&&!pt.includes(e.t)&&e.t.length<45)next.push(pt.concat(e.t))}
   const seen=new Set();front=next.filter(x=>{const k=x.join('|');if(seen.has(k))return false;seen.add(k);return true}).slice(0,d===0?80:d===1?260:0);
   console.error(dev,sc,'depth',d,'done; replays',replays,'found',Object.keys(best).length)}
  out[sc]={best,replays}}
 fs.writeFileSync(`/home/user/wt/btn2-shots/find-${dev}.json`,JSON.stringify(out,null,1));console.error('errs',g.errs.length);await g.close()})().catch(e=>{console.error(e);process.exit(1)});
