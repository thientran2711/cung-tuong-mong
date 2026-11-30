/* lib/life-settled.js — ONE harness wait for every test that taps right after start() (law 11, keeper B-KIT-ROWS-6 30/11):
   the game's life gate (jload lifeGate: LIFE.on + the «Sửa soạn nhập cung» cover #klife with its progress bar .kprog) can still be up a moment after start();
   a real tap then lands on the cover (seen: look-family-scan «Tâm trạng · Ngươi» ✕ flake, kit-hand-mount «tap lands on IMG / .kprog-s, no lift»).
   A person cannot tap through it: wait until the gate is over and has stayed over `quiet` ms (cap `cap` ms). Returns the ms waited. */
module.exports=async function lifeSettled(p,o){o=o||{};const t0=Date.now();
 await p.waitForFunction(q=>{const on=(typeof LIFE!=='undefined'&&LIFE.on)||!!document.getElementById('klife');const n=performance.now();if(on){window.__lsQ=n;return false}return n-(window.__lsQ||0)>q},o.quiet||1500,{timeout:o.cap||60000,polling:100}).catch(()=>{});
 return Date.now()-t0};
