/* STORY-SPINE-B robot add-on (load after instory.js; runner dev/measure/runss.sh): per life of 12 months records
   - missions opened / done / missed per month (S.st.f14.ss.log), the tier picked, the ways that moved a mission (S.st.f14.ss.way)
   - CHAIN: a tier tap that left another «Mệnh truyện» choice of the SAME hồi in the queue (law 2: must be 0)
   - COST-ONLY: a rendered tier button with a cost and no gain word (law 3: must be 0)
   - TIERS: a rendered hồi choice with more than 3 buttons or a tier word missing / out of order (law 2) */
(function(){const R=window.__res;const C={chain:0,costOnly:0,badSet:0,sets:0,co:[],bad:[]};window.__ssC=C;
const gainRe=/thành:|được:|Lợi thế|kết:|kèm:/;
function scan(){try{const m=Q[0];if(!m||!(m.pid==="j67"||(m.pid==="vuoan"&&m.pp&&m.pp.ss))||m.__ssSeen)return;/* STORY-SPINE-D: the spine's Minh oan card is a tier set too (RV-D-11) */if(m.pid==="vuoan")C.vo=(C.vo||0)+1;m.__ssSeen=1;if(!(S.st.f14&&S.st.f14.ss))return;C.sets++;
 const O=m.opts||[];const T=O.map(o=>o.tsw||"");const ord=["nhẹ","vừa","nặng"];let last=-1,ok=O.length>=1&&O.length<=3;
 for(const t of T){const i=ord.indexOf(t);if(i<=last)ok=false;last=i}if(!ok){C.badSet++;if(C.bad.length<8)C.bad.push(O.map(o=>o.n))}
 for(const o of O){const line=String(o.j67||o.x||"");const cost=/tốn:/.test(line)||Object.keys(o.fx||{}).some(k=>o.fx[k]<0);if(cost&&!gainRe.test(line.replace(/tốn:[^·]*/,""))){C.costOnly++;if(C.co.length<8)C.co.push(o.n+" | "+line)}}
 /* chain probe: after the choice, does a j67 choice of the same hồi come back? */
 const pp=m.pp;const A=th67(pp.t);if(!A)return;const b=pp.b;
 setTimeout(()=>{},0);m.__ssB=b;}catch(e){}}
{const c0=window.chooseM;window.chooseM=function(i){const m=Q[0];const was=m&&m.pid==="j67"?m.pp&&m.pp.b:null;const r=c0.apply(this,arguments);
 try{if(was&&Q.some(x=>x.pid==="j67"&&x.pp&&x.pp.b===was))C.chain++}catch(e){}try{scan()}catch(e){}return r}}
{const s0=window.showModal;window.showModal=function(){try{scan()}catch(e){}return s0.apply(this,arguments)}}
if(R&&!R.__ss){const p0=R.push;R.push=function(x){try{if(x&&S&&S.st&&S.st.f14){const ss=S.st.f14.ss;x.ss=ss?{log:ss.log||[],way:ss.way||{},first:ss.first||{},letter:ss.letter,foe:ss.foe!=null}:null;
  x.ssC={vo:C.vo||0,chain:C.chain,costOnly:C.costOnly,badSet:C.badSet,sets:C.sets,co:C.co.slice(),bad:C.bad.slice()};C.chain=C.costOnly=C.badSet=C.sets=C.vo=0;C.co=[];C.bad=[]}}catch(e){x.ssErr=String(e).slice(0,100)}return p0.apply(this,arguments)};R.__ss=1}
})();
