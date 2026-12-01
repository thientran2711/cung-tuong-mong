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
module.exports={bootLife};
