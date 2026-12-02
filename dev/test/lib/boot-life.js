/* dev/test/lib/boot-life.js — ONE test boot for a played life (B-KIT-PK job 5, kit-hint-all census 27 on LIVE e3831aa9; law 11).
   Why: start() goes through Luân hồi (j52 nlBegin: the life is made AFTER its cover plays, async). A test that calls bare start() and walks the
   world at once reads S === undefined: places() / curPeople() / PEND.door throw, its try/catch swallows them, and a census silently counts only
   the PEND cards that need no world (27 options instead of ~1000) — a race whose result depends on the build's speed.
   bootLife(page, o): __nlInner start (the sync path test drivers use, j52 / j66), redraw while the life is a servant life (isSrv, o.srv keeps it),
   then WAIT until the world exists (S, places(), curPeople()); returns {ok, why, rank, places, people}. ok:false = the caller must FAIL loudly. */
async function bootLife(p,o){o=o||{};const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 await p.evaluate(srv=>{window.__bot=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;try{start();if(!srv)for(let i=0;i<60&&typeof isSrv==='function'&&isSrv();i++)start()}finally{window.__nlInner=0}quiet=false},!!o.srv);
 let st=null;for(let t=0;t<(o.tries||50);t++){st=await p.evaluate(()=>{if(typeof S!=="object"||!S)return {ok:false,why:"S undefined (no life)"};let pl=0,pp=0;try{pl=(places()||[]).length}catch(e){return {ok:false,why:"places() threw: "+e.message.slice(0,60)}}try{pp=((typeof curPeople==="function"&&curPeople())||[]).length}catch(e){}return {ok:pl>0,why:pl>0?"":"no places",rank:S.rank,places:pl,people:pp}}).catch(e=>({ok:false,why:e.message.slice(0,80)}));if(st.ok)break;await sleep(300)}
 return st}
/* lifeStart (B-KIT-PK-2 job 6, the family of job 5): the SAME sync boot for tests that make lives INSIDE one page.evaluate (re-roll loops,
   many lives per evaluate) and so cannot await bootLife. installLife(page) defines window.__lifeStart() in the page (now + after every reload):
   it runs start() with window.__nlInner set, so the life exists when the call returns (no Luân hồi cover, no async nlBegin, no seed taken
   from the stored next-life record — a test's own Math.random seed is kept). Tests then call __lifeStart() wherever they called bare start().
   A test whose SUBJECT is the Luân hồi / new-life flow keeps bare start() and carries the marker  boot-life: by-design (<reason>)  for boot-life-scan. */
const LIFE_START="window.__lifeStart=function(){window.__nlInner=1;try{return start.apply(this,arguments)}finally{window.__nlInner=0}}";
async function installLife(p){await p.addInitScript(LIFE_START);await p.evaluate(LIFE_START).catch(()=>{})}
/* pw(base): drop-in for require('playwright') (or a wrapper of it, e.g. require('./dlgs-off').pw('tap')), same shape as lib/dlgs-off pw:
   every browser / context / page it makes gets LIFE_START as an init script, so __lifeStart() exists on every page, after every navigation. */
function pw(base){const B=base||require('playwright');const add=async t=>{if(t&&typeof t.addInitScript==='function')await t.addInitScript(LIFE_START)};
 const wrapB=b=>{const nc=b.newContext.bind(b),np=b.newPage.bind(b);
  b.newContext=async function(){const c=await nc.apply(null,arguments);await add(c);return c};
  b.newPage=async function(){const p=await np.apply(null,arguments);await add(p);return p};return b};
 const wrapT=T=>{if(!T)return T;const o=Object.create(T);o.launch=async function(){return wrapB(await T.launch.apply(T,arguments))};
  if(typeof T.launchPersistentContext==='function')o.launchPersistentContext=async function(){const c=await T.launchPersistentContext.apply(T,arguments);await add(c);return c};return o};
 return Object.assign({},B,{chromium:wrapT(B.chromium),firefox:wrapT(B.firefox),webkit:wrapT(B.webkit),__life:1})}
/* newLife: the ONE entry (lib/roulette newLife) — via:'sync' = bootLife above, via:'player' = the popup pass; same stuck/idle contract */
const newLife=(p,o)=>require('./roulette').newLife(p,o);
module.exports={newLife,bootLife,installLife,LIFE_START,pw};
