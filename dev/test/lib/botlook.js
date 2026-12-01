/* STORY-SPINE-E (MAIN 219 LOOK 01/12 07:55Z (b), whole test family): the sens bot (dev/measure/inpage6.js) turns the screen writers OFF for speed
   (renderHUD / renderStage / renderPanel = no-op, render = showModal only, save / fx / popNum / curtain = no-op). A test that plays a life with the bot and
   THEN looks at the screen read a top bar that was never redrawn after the bot: the «Việc tháng» chip kept its old words («đã xong, chờ tháng sau») while
   the game's state was the enemy month — the Fold flake of RV-D-15 and MAIN 219. Use:
     await g.evaluate(BL.KEEP+BOT)   // keep the real writers before the bot replaces them
     ... bot phase ...
     await BL.hud(g)                  // one real top-bar redraw right before any look / shot / DOM read of the top bar
     await BL.restore(g)              // or: the real writers back + one real render() (live play from there on, e.g. a video) */
const NAMES=['render','renderHUD','renderStage','renderPanel','save','fx','popNum','curtain'];
const KEEP=`window.__botKeep=window.__botKeep||{};${NAMES.map(n=>`try{if(typeof ${n}==='function'&&!window.__botKeep.${n})window.__botKeep.${n}=${n}}catch(e){}`).join('')};`;
/* restore(g,{hold:1}): the real writers back, but the day is HELD — the real render() moves to the next buổi by itself when the khắc are used and the
   queue is empty (j6 advLock → nextBuoi); a test that then sets a month state on purpose (ssOpen …) would find her moved / out. nextBuoi is a no-op
   until release(g) (test artefact, printed in the result: hold:1). */
async function release(g){return g.evaluate(()=>{if(window.__nbHold){window.nextBuoi=window.__nbHold;window.__nbHold=null;return 1}return 0})}
async function restore(g,o){o=o||{};return g.evaluate(([N,hold])=>{const K=window.__botKeep||{};const back=[];if(hold&&!window.__nbHold&&typeof nextBuoi==='function'){window.__nbHold=nextBuoi;window.nextBuoi=()=>{}}for(const n of N)if(typeof K[n]==='function'){window[n]=K[n];back.push(n)}
 /* function declarations are window properties: the bare name now reads the real writer again */
 try{if(typeof K.render==='function')render()}catch(e){return{back,err:String(e).slice(0,160)}}return{back,hold:!!window.__nbHold}},[NAMES,!!o.hold])}
/* hud(g): ONE redraw of the top bar through the game's own kept renderHUD (renderHUD → mbHud → kitHudSlotMount), the bot's writers stay off
   (no live timers, no auto next buổi) — what a look test uses right before it reads or shoots the top bar. */
async function hud(g){return g.evaluate(()=>{const K=window.__botKeep||{};try{if(typeof K.renderHUD==='function'){K.renderHUD();return 'kept'}return 'none'}catch(e){return 'err '+String(e).slice(0,120)}})}
/* settleNew(g,p): after the title's «new life» tap, let the game's own opening (the «Luân hồi» roll …) finish and make its life BEFORE the bot
   starts its own — else the roll ends seconds later and starts a second life over the bot's (turn 0, Q «Thân phận kiếp này», «Nhập cung»): the
   RV-D-15 / STORY-SPINE-E Fold+iPad flake. Taps the opening's own buttons as she would; returns the ms waited (or -1 when no life came). */
async function settleNew(g,p,ms){const t0=Date.now();ms=ms||30000;while(Date.now()-t0<ms){const ok=await g.evaluate(()=>{try{if(typeof S!=='undefined'&&S&&S.origin&&!document.getElementById('kroul'))return true;
  const B=[...document.querySelectorAll('button')].filter(x=>x.offsetParent&&/^(Tiếp|Bỏ qua|Bắt đầu|Vào cung|Chơi luôn ở đây)/.test(x.textContent.trim()));if(B[0])B[0].click()}catch(e){}return false});
 if(ok){await p.waitForTimeout(1500);return Date.now()-t0}await p.waitForTimeout(400)}return -1}
module.exports={KEEP,restore,release,hud,settleNew,NAMES};
