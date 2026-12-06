/* dev/test/lib/kring-setup.js — the forced «her person's card in the place ring» state (E2-COOP-4; copied from coop-t16-br4.js SETUP, review/e2-coop-t16 87198ff0).
   SETUP([dlgDone, res, noCard]) runs in the page after lib/boot-life bootLife: ring at a place (res true = a consort's residence r<n> only, false = never one,
   null = any), a rival focused with the ring's own view (DF.F = ring adapter), then (unless noCard) her j7c card pushed must:1 (dlgDone: its jdlgs dialogue already played).
   Returns {id, who, place, sid, dlg, con} or {tried} (the caller re-rolls the life). */
/* the forced state; returns {id,who,place,…} or {tried} when this life has no fitting place (the caller re-rolls the life) */
const SETUP=async([dlgDone,res,noCard])=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));delete window.__bot;const hide=()=>{Q.length=0;try{document.getElementById('modal').hidden=true}catch(e){}};hide();try{render()}catch(e){}
 const out={tried:[]};KIT_RING.min=2;
 const ringVis=()=>{const R=kitRing.cur;if(!R||!R.L||!R.L.isConnected)return null;const r=R.L.getBoundingClientRect();return r.width>50&&document.body.classList.contains('kring-on')?R:null};
 for(const pl of places()){if(res!=null&&/^r\d+$/.test(pl.k)!==!!res){continue}/* res true = a consort's residence only (K-RING-ENC), false = never one */S.buoi=0;hide();if(kitRing.cur){try{kitRing.close()}catch(e){}await sl(800)}try{goTo('home')}catch(e){}await sl(600);hide();try{goTo(pl.k)}catch(e){continue}await sl(300);
  if(!S.visit||S.visit.k!==pl.k||(S.visit.people||[]).filter(kitRing.ringable).length<KIT_RING.min){out.tried.push(pl.k+':-');continue}
  let R=null;for(let k=0;k<32&&!(R=ringVis());k++){if(Q.length){hide();try{closeModal()}catch(e){}}await sl(250)}
  if(!R&&kitRing.wants()){try{kitRing.open({mode:KIT_RING.mode0||'person'})}catch(e){}for(let k=0;k<16&&!(R=ringVis());k++)await sl(250)}
  out.tried.push(pl.k+':'+(R?'ring':'no ring'));if(!R||R.o.modal)continue;await sl(1000);
  const n=(R.slots||[]).length||4;for(let t=0;t<n;t++){try{kitRing.focus()}catch(e){}await sl(1600);const x=R.who;if(x&&x.p&&x.p.ref&&typeof x.p.ref.id==='number'&&dfWhoIdx({who:{w:['r',x.p.ref.id]}})>=0)break;try{kitRing.back()}catch(e){}await sl(1000);try{kitRing.turnBy(1)}catch(e){}await sl(1000)}
  const x=R.who;if(!x||!x.p||!x.p.ref||typeof x.p.ref.id!=='number'||R.sel<0)continue;
  /* the focused person's view must BE the ring's (DF.F = the ring adapter, as a player's front-tap leaves it) — a programmatic focus that left another view is not her state */
  await sl(800);if(!(typeof DF==='object'&&DF.F&&DF.F===R.F&&R.pk&&R.L.querySelector('.kpk .kpk-b'))){out.tried.push(pl.k+':view not the ring');continue}out.place=S.visit.k;out.who=x.p.ref.name;out.id=x.p.ref.id;break}
 if(out.id==null||noCard)return out;
 j7cSeeds();let d=null;for(const sid of Object.keys(J7I)){const sd=J7I[sid];if(!JSON.stringify(sd.stances||{}).includes('Nhờ'))continue;const C=j7cCast(sd);if(!C)continue;d=mkP('j7c',{sid,c:C});if(d){out.sid=sid;break}}
 if(!d){out.id=null;out.why='no j7c card';return out}d.who=Object.assign({},d.who||{},{w:['r',out.id],name:out.who});
 hide();Q.push({t:'Việc khó xử',h:d.t,opts:d.o,who:d.who,pid:'j7c',pp:d.pp,must:1});if(dlgDone)Q[0].__dlgk=1;
 showModal();out.dlg=typeof DLGS!=='undefined'&&!!DLGS.playing;await sl(3000);out.con=!!(kitRing.cur&&kitRing.cur.L.isConnected);return out};
async function forced(p,bootLife,args,lives=24){let set=null;for(let at=0;at<lives;at++){const bl=await bootLife(p,{});if(!bl.ok)continue;set=await p.evaluate(SETUP,args);if(set.id!=null)return set}return set}
module.exports={SETUP,forced};
