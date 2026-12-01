/* scn-trace (B-COOP-THING-7, diagnostics only): who opened / closed each kit scene layer (kitScene) and each selection scene (jselxsc selxScene),
   so a stall dump can tell a scene that waits on the player from a layer nobody owns. Installed by addInitScript; never changes the game. */
module.exports=function(){const T=window.__scnLog=[];const st=()=>new Error().stack.split('\n').slice(2,9).map(s=>s.trim().replace(/\(.*\//,'(')).join(' < ');
 const push=x=>{T.push(Object.assign({t:Math.round(performance.now())},x));if(T.length>60)T.shift()};
 const go=()=>{if(typeof kitScene!=='object'||!kitScene||typeof selxScene!=='function'){return setTimeout(go,50)}if(kitScene.__tr)return;kitScene.__tr=1;
  const o0=kitScene.open,c0=kitScene.close;let n=0;
  kitScene.open=function(){const S0=o0.apply(this,arguments);try{S0.L.dataset.trn=String(++n);push({ev:'open',n,st:st()})}catch(e){}return S0};
  kitScene.close=function(now){try{const C=kitScene.cur;push({ev:'close',n:C&&C.L?C.L.dataset.trn:null,now:!!now,st:st()})}catch(e){}return c0.apply(this,arguments)};
  const s0=selxScene;window.selxScene=function(bg){push({ev:'selx',bg,st:st()});const p=s0.apply(this,arguments);Promise.resolve(p).then(()=>push({ev:'selx-end',bg}),e=>push({ev:'selx-err',bg,e:String(e)}));return p};
 };go();
 window.__scnT=()=>{try{const L=[...document.querySelectorAll('.kscn')];const M=document.getElementById('modal');
  return{layers:L.map(l=>({n:l.dataset.trn||'?',cur:!!(kitScene.cur&&kitScene.cur.L===l),cls:l.className,kids:[...l.children].map(c=>c.className||c.tagName).slice(0,12),txt:(l.innerText||'').slice(0,80)})),
   cur:kitScene.cur?(kitScene.cur.L&&kitScene.cur.L.dataset.trn)||'?':null,selx:typeof SELX_SC!=='undefined'&&SELX_SC?{dead:!!SELX_SC.dead,after:(SELX_SC.after||[]).length,res:(SELX_SC.res||[]).length}:null,
   ends:[...document.querySelectorAll('.kmend')].filter(x=>x.getClientRects().length).map(x=>{const r=x.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);const own=x.parentElement;return{own:own?(own.id||'')+'.'+own.className:'',z:own?getComputedStyle(own).zIndex:'',txt:x.textContent.trim(),dis:!!x.disabled,top:h?(h.id||h.tagName)+'.'+String(h.className).slice(0,40):null,mine:!!(h&&(h===x||x.contains(h)))}}),zs:[...document.querySelectorAll('.kscn,#dawn,#modal')].map(e=>(e.id||e.className.slice(0,20))+':'+getComputedStyle(e).zIndex),rq:typeof SELX_RQ!=='undefined'&&SELX_RQ?SELX_RQ.length:null,mInline:M?M.style.visibility:null,dlgs:typeof DLGS==='object'?{p:!!DLGS.playing,c:!!DLGS.cur}:null,log:(window.__scnLog||[]).slice(-14)}}catch(e){return String(e)}};
};
