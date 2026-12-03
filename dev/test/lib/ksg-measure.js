/* dev/test/lib/ksg-measure.js — the in-page measure of the KIT SIZE GUARD (dev/test/kit-size-guard.js). One row per visible person figure:
   frame kind | tier (KIT_SIZE.lay[data-lay].fig) | expected body px (KIT_SIZE.fig[tier].h × KIT_FIG.kid(age)) | measured body px.
   measured = the drawn picture box height × (feet − head top) of that picture (kitFigBody / kitFigTop: the kit's own body measure of the file),
   so ANY private height (a typed px / vh / %, a shrink, a scale) shows as a different number. A cropped (half-body) figure is measured on its
   whole picture box: a crop keeps the scale, a shrink does not. */
const MEASURE=async a=>{const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return false;let n=e;while(n&&n.nodeType===1){const s=getComputedStyle(n);if(s.display==='none'||s.visibility==='hidden'||+s.opacity===0)return false;n=n.parentElement}return true};
 const sleep=t=>new Promise(r=>setTimeout(r,t));const raf=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const isFig=im=>/(^|\/)(fig-|unknown-fig)/.test((im.getAttribute('src')||'').split('?')[0].split('/').pop()||'')||/\/fig-|unknown-fig/.test(im.currentSrc||im.src||'');
 const hosts=()=>{const H=[];const kf=document.getElementById('kidfl');const md=document.getElementById('modal');
  if(kf&&vis(kf))H.push(kf);if(md&&!md.hidden&&vis(md))H.push(md);/* a frame check (a.mode 'frame') reads the card frame / its ring / a person dialog — never a focus room (only the focus driver's shots, mode 'shot') */document.querySelectorAll(a.mode==='shot'?'.kpdlg,#kring,.kring,.kfoc':'.kpdlg,#kring,.kring').forEach(e=>{if(vis(e)&&!H.some(h=>h.contains(e)))H.push(e)});return H};
 const figs=()=>{const L=[];hosts().forEach(h=>h.querySelectorAll('img').forEach(im=>{if(isFig(im)&&vis(im)&&im.getBoundingClientRect().height>=40)L.push(im)}));return L};
 /* wait: every figure picture loaded and its body measured (kitFigBody caches it), then two frames so the kit fit (kszFigFit …) has laid it out */
 const t0=Date.now();let F=figs();for(;;){let ok=true;for(const im of F){if(!im.complete||!im.naturalWidth){ok=false;break}const s=im.currentSrc||im.src;if(typeof kitFigBody==='function'&&!kitFigBody(s,()=>{})){ok=false;break}}if(ok||Date.now()-t0>20000)break;await sleep(150);F=figs()}
 /* settle: the kit re-lays a frame after its size pick (kszLiveRepick3 30 ms, kszPicStep3, feet-fit / fill): measure until two reads 200 ms apart agree */
 const snap=()=>figs().map(im=>Math.round(im.getBoundingClientRect().height)+':'+Math.round(im.getBoundingClientRect().top)).join(',');let last='';for(let i=0;i<12;i++){await raf();await sleep(200);const n=snap();if(n===last)break;last=n}F=figs();
 const K=window.KIT_SIZE||{},rows=[];let occ=0;
 for(const im of F){const s=im.currentSrc||im.src;const v=typeof kitFigBody==='function'?kitFigBody(s,()=>{}):null;const r=im.getBoundingClientRect();
  const dlg=im.closest('.dlg,.kpdlg,#kring,.kring,.kfoc')||im.closest('#kidfl,#modal');
  /* RV-19 REVIEW 4 (1): only a figure the player SEES is a person of the frame under check — hit-test its head (and its middle): a layer left open behind
     the frame (a kitFocus room, a ring) is covered there and is not counted */
  {const tp=v?(typeof kitFigTop==='function'?kitFigTop(v):v.t):0,hx=r.left+r.width*(v&&v.hx!=null?v.hx:.5);const pts=[[hx,r.top+r.height*(tp+.05)],[hx,r.top+r.height*(tp+(v?(v.b-tp):1)*.5)]];
   const seen=pts.some(([x,y])=>{if(x<0||y<0||x>=innerWidth||y>=innerHeight)return false;const h=document.elementFromPoint(x,y);return !!h&&!!dlg&&dlg.contains(h)});if(!seen){occ++;if(window.__ksgDbg)(window.__ksgOcc=window.__ksgOcc||[]).push(pts.map(([x,y])=>{const h=document.elementFromPoint(x,y);return h?(h.id||'')+'.'+String(h.className).slice(0,40):'null'}).join(' / ')+' dlg='+String(dlg&&dlg.className).slice(0,30));continue}}
  const lay=(im.closest('[data-lay]')||{dataset:{}}).dataset.lay||'';const ksz=(im.closest('[data-ksz]')||{dataset:{}}).dataset.ksz||'';const pres=(im.closest('[data-pres]')||{dataset:{}}).dataset.pres||'';
  /* tier = the kit's own map: a size frame = KIT_SIZE.lay[data-lay].fig; the person focus copies the room-stage figure 1:1 (OD L2466, KIT_FIG stage scale) = NO KIT_SIZE tier; the person dialog = L3 (jpdlg «KIT_SIZE.fig.L3.h») */
  const inFoc=!!im.closest('.kfoc'),inPd=!!im.closest('.kpdlg');const tier=inFoc?'':inPd?'L3':(lay&&K.lay&&K.lay[lay]&&im.closest('.kszf,.ksz3,.kszlive')?K.lay[lay].fig:'');const T=tier&&K.fig?K.fig[tier]:null;
  let age=im.dataset.age;if(age==null||age===''){const a=im.closest('[data-age]');age=a?a.dataset.age:''}age=age===''||age==null?null:+age;
  const kid=window.KIT_FIG&&age!=null?KIT_FIG.kid(age):1;
  const top=v?(typeof kitFigTop==='function'?kitFigTop(v):v.t):null;const body=v?r.height*(v.b-top):null;
  const cont=[];let n=im.parentElement;for(let i=0;i<4&&n&&n!==dlg;i++){cont.push((n.className&&typeof n.className==='string'?n.className.trim().split(/\s+/).slice(0,2).join('.'):n.tagName.toLowerCase()));n=n.parentElement}
  const clip=(()=>{let c=im.parentElement;while(c&&c!==dlg){const cs=getComputedStyle(c);if(cs.overflow!=='visible'||cs.overflowY!=='visible'){const q=c.getBoundingClientRect();if(q.bottom<r.bottom-2||q.top>r.top+2)return 1}c=c.parentElement}return 0})();
  rows.push({name:a.name,seq:a.seq,frame:dlg?String(dlg.className||dlg.id).trim().split(/\s+/).filter(c=>/^(dlg|kpanel|ksz3|kszf|kszlive|kstage|kpdlg|kring|kfocus|kpid|kevent)/.test(c)||1).slice(0,10).join('.'):'',
   id:dlg&&dlg.id||'',ksz,lay,pres,tier,exp:T?Math.round(T.h*kid*10)/10:null,body:body==null?null:Math.round(body*10)/10,boxH:Math.round(r.height),age,kid:Math.round(kid*1000)/1000,
   src:s.split('/').pop().split('?')[0],cont:cont.join('<'),clip,top:Math.round(r.top),left:Math.round(r.left),
   inl:(im.getAttribute('style')||'').slice(0,80),slotInl:(im.parentElement&&im.parentElement.getAttribute('style')||'').slice(0,80)})}
 return{rows,occ}};
module.exports={MEASURE};
