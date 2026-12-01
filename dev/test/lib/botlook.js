/* STORY-SPINE-E (MAIN 219 LOOK 01/12 07:55Z (b), whole test family): the sens bot (dev/measure/inpage6.js) turns the screen writers OFF for speed
   (renderHUD / renderStage / renderPanel = no-op, render = showModal only, save / fx / popNum / curtain = no-op). A test that plays a life with the bot and
   THEN looks at the screen read a top bar that was never redrawn after the bot: the «Việc tháng» chip kept its old words («đã xong, chờ tháng sau») while
   the game's state was the enemy month — the Fold flake of RV-D-15 and MAIN 219. Use:
     await g.evaluate(BL.KEEP+BOT)   // keep the real writers before the bot replaces them
     ... bot phase ...
     await BL.restore(g)              // the real writers back + one real render(), before any look / shot / DOM read */
const NAMES=['render','renderHUD','renderStage','renderPanel','save','fx','popNum','curtain'];
const KEEP=`window.__botKeep=window.__botKeep||{};${NAMES.map(n=>`try{if(typeof ${n}==='function'&&!window.__botKeep.${n})window.__botKeep.${n}=${n}}catch(e){}`).join('')};`;
async function restore(g){return g.evaluate(N=>{const K=window.__botKeep||{};const back=[];for(const n of N)if(typeof K[n]==='function'){window[n]=K[n];back.push(n)}
 /* function declarations are window properties: the bare name now reads the real writer again */
 try{if(typeof K.render==='function')render()}catch(e){return{back,err:String(e).slice(0,160)}}return{back}},NAMES)}
module.exports={KEEP,restore,NAMES};
