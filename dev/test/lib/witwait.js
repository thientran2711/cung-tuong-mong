/* witness-door tests (word-clear-wit, tmk-warn-witcard; RV-215 «make witness pick/boot deterministic»): wait for the REAL state, never a fixed sleep.
   settle(p): the boot is over — no Luân hồi roulette (#kroul), no queued / painted boot card (it taps «Tiếp/Nhận thân phận…» or drops a card that has no
   such button), three polls in a row quiet. doorCard(p): the opened witness card has all three tiers drawn with their rows (Tốn + Thành + Bại). */
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function settle(p,ms=20000){const t0=Date.now();let quiet=0;
 while(Date.now()-t0<ms){const st=await p.evaluate(()=>{document.querySelectorAll('#kroul,#kroulw').forEach(e=>e.remove());const M=document.getElementById('modal');
   if(M&&!M.hidden){const B=[...M.querySelectorAll('button')].filter(b=>/Nhận thân phận|Vào cung ngay|Tiếp|Đóng|Thôi|Được/.test(b.textContent));if(B[0]){B[0].click();return 1}Q.length=0;M.hidden=true;return 1}
   if(Q.length){Q.length=0;return 1}return 0}).catch(()=>1);
  quiet=st?0:quiet+1;if(quiet>=3)return true;await sleep(250)}return false}
async function doorCard(p,ms=15000){const t0=Date.now();
 while(Date.now()-t0<ms){const ok=await p.evaluate(()=>{const M=document.getElementById('modal');if(!M||M.hidden)return false;let n=0;
   for(const b of M.querySelectorAll('button')){const t=b.innerText;if(!/Đe dọa bịt miệng|Mua chuộc nhân chứng|Thủ tiêu nhân chứng/.test(t))continue;const L=[...b.querySelectorAll('.kr .krl')].map(e=>e.textContent.trim());if(L.includes('Tốn')&&L.includes('Thành')&&L.includes('Bại'))n++}
   return n>=3}).catch(()=>false);if(ok){await sleep(300);return true}await sleep(250)}return false}
module.exports={settle,doorCard,sleep};
