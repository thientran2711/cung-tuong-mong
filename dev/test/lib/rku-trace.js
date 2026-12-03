/* rku-trace (B-COOP-THING-7, diagnostics only): records her S whenever its rank is missing (S.rank undefined while a person is up) and every
   rkName / kszRankName throw with the state around it — so the co-op rebirth window that rendered a person with no rank can be named. Never changes the game. */
module.exports=function(){window.__rku=[];const snap=why=>{try{const c=window.COOPW||{};return{why,t:Math.round(performance.now()),inLife:!!c.inLife,newLife:!!c.newLife,
  life:c.life,dead:!!(S&&S.dead),keys:S?Object.keys(S).length:0,rank:S?String(S.rank):'',org:S&&S.origin?S.origin.k:null,kc:!!(S&&S.kc),srv:!!(S&&S.srv),selx:!!(S&&S.selx),selx2:!!(S&&S.selx2),name:S&&S.name,
  nlp:typeof NLP!=='undefined'?JSON.stringify(NLP):'?',Q:typeof Q!=='undefined'?Q.map(x=>x&&x.t).slice(0,4):[],st:new Error().stack.split('\n').slice(2,10).map(s=>s.trim().replace(/\(.*\//,'(')).join(' < ')}}catch(e){return{why,err:String(e)}}};
 /* seat 8: who the rankless person is (id, name, flags, every list that holds her) */
 const who=p=>{try{if(!p||typeof p!=='object')return String(p);const L={};const chk=(n,a)=>{try{if(Array.isArray(a)&&a.includes(p))L[n]=1}catch(e){}};
  chk('rivals',typeof rivals!=='undefined'&&rivals);chk('keptV',S&&S.selx2&&S.selx2.keptV);chk('selx2.cand',S&&S.selx2&&S.selx2.cand);
  for(const k of Object.keys(S||{})){const a=S[k];if(Array.isArray(a)&&a.includes(p))L['S.'+k]=1;else if(a&&typeof a==='object'&&!Array.isArray(a))for(const k2 of Object.keys(a)){try{if(Array.isArray(a[k2])&&a[k2].includes(p))L['S.'+k+'.'+k2]=1;else if(a[k2]===p)L['S.'+k+'.'+k2+'=']=1}catch(e){}}else if(a===p)L['S.'+k+'=']=1}
  return{id:p.id,name:p.name,kind:p.kind,tuNu:!!p.tuNu,rank:String(p.rank),queen:!!p.queen,r0:p.r0,coop:p.coop,seat:p.seat,out:!!p.out,keys:Object.keys(p).slice(0,30).join(','),lists:Object.keys(L).join(','),selx2done:!!(S&&S.selx2&&S.selx2.done)}}catch(e){return 'who-err '+e}};
 let last=null;setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.name)return;const u=S.rank===undefined;if(u&&last!==S){last=S;if(window.__rku.length<12)window.__rku.push(snap('poll'))}if(!u)last=null}catch(e){}},40);
 const go=()=>{if(typeof rkName!=='function'||typeof kszRankName!=='function')return setTimeout(go,100);for(const f of ['rkName','kszRankName','renderHUD']){const f0=window[f];if(typeof f0!=='function'||f0.__rk)continue;
  const w=function(){try{return f0.apply(this,arguments)}catch(e){if(window.__rku.length<12)window.__rku.push(Object.assign(snap('throw '+f),{e:String(e),who:who(arguments[0])}));throw e}};w.__rk=1;window[f]=w}};
 addEventListener('load',()=>setTimeout(go,500));};
