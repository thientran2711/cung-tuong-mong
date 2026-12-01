/* D-CHAIN-3 (RV-D-5 #1, law 11) family scan: every j70 own-plot act × targets × reps — face (drawn 3×) vs tap (started route, S deltas vs face Tốn, «Bắt đầu bày mưu» card vs deltas).
   usage: node dev/test/d-chain-plot-scan.js http://127.0.0.1:<port>/index.html [reps=4] · exit 0 = SCAN PASS (5ac8c29f: SCAN FAIL 176)
   D-CHAIN-4: SCAN_VIA=auto,talk (default both) — «talk» runs each act through talk(oi), the door / place pop-up path (doorPick), not doAct; Tốn khắc vs `used` too */
const {chromium}=require('playwright');const URL=process.argv[2];const REPS=+(process.argv[3]||4);const VIAS=(process.env.SCAN_VIA||'auto,talk').split(',');
(async()=>{const b=await chromium.launch();let bad=0;for(const VIA of VIAS){const p=await b.newPage({viewport:{width:755,height:1000}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|m4a|mp4|webm)(\?|$)/,r=>r.abort());await p.route(/workers\.dev/,r=>r.abort());
 await p.goto(URL+'?khost=0');await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1500);
 const out=await p.evaluate(([REPS,VIA])=>{document.getElementById('title').hidden=true;if(typeof kc2SelOn==='function')kc2SelOn=()=>false;start();if(S.srv){delete S.srv;try{deal()}catch(e){}}try{NLP=null}catch(e){}
  for(let i=0;i<3&&!S.dead;i++){Q.length=0;endTurn()}Q.length=0;S.rank=Math.max(S.rank,2);S.met=S.met||{};for(const x of rivals)S.met[x.id]=1;
  const norm=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/[,;]\s*/g,' ').replace(/ /g,' ').replace(/\s+/g,' ').trim().toLowerCase();
  const raw=(v,k)=>{const pv=J70F.v;J70F.v=v;try{return actLineRaw(k,'',fmt(ACT[k].c||{}))}finally{J70F.v=pv}};
  const tonOf=s=>{const seg=String(s).replace(/<[^>]+>/g,'').split(' · ').find(x=>/^tốn: /.test(x));const o={bac:0,suc:0,duc:0};if(!seg)return o;for(const pc of seg.slice(5).split(/,\s*/)){const m=pc.match(/^(Bạc|Sức|Đức)\s*([-−]?\d+)/);if(m)o[{Bạc:'bac',Sức:'suc',Đức:'duc'}[m[1]]]+=-Math.abs(+m[2].replace('−','-'))}return o};
  const ks=Object.keys(OWN70).filter(k=>ACT[k]);const rows={};const V=liveRivals(true).filter(x=>x.alive&&!x.out&&!sameHouse(S,x)).slice(0,4);
  for(const k of ks){const R=rows[k]={n:ACT[k].n,draws:0,plots:0,reroll:0,routeBad:0,tonBad:0,cardBad:0,ex:''};
   for(let rep=0;rep<REPS;rep++)for(const v of V){S.bac=500;S.suc=80;S.duc=40;S.buoi=0;used=0;Q.length=0;try{j70().pl=j70().pl.filter(q=>q.a!=='me')}catch(e){}
    const f1=raw(v,k),f2=raw(v,k),f3=raw(v,k);R.draws++;if(!/Bày mưu/.test(f1))continue;R.plots++;if(f1!==f2||f2!==f3)R.reroll++;
    const s0={bac:S.bac,suc:S.suc,duc:S.duc};const n0=j70().pl.length;let did=false;used=0;const u0=used;try{if(VIA==='talk'){/* D-CHAIN-4: the door / place pop-up path (talk(oi) on her act member, as doorPick does) */S.visit={k:S.place,people:[{kind:'rival',ref:v,name:v.name}]};popIdx=0;try{k61Know(v,'scan',false,3)}catch(e){}
       const pp=curPeople()[0];const A=doorRaw(pp)||[];const j=A.findIndex(a=>a&&a.k===k&&a.act&&!a.lock);if(j<0){R.notalk=(R.notalk||0)+1;Q.length=0;continue}const L0=j70().pl.length;talk(-1-j);did=j70().pl.length>L0}else did=j70Auto(v,k)}catch(e){R.ex=R.ex||('ERR '+e.message)}
    const d={bac:S.bac-s0.bac,suc:S.suc-s0.suc,duc:S.duc-s0.duc};const pl=j70().pl.slice(n0).find(q=>q.a==='me');
    if(!did||!pl){/* D-CHAIN-4: a plot face whose tap started NO plot ran another road (the act now) */if(VIA==='talk'){R.routeBad++;if(!R.ex)R.ex=JSON.stringify({noPlot:1,face:String(f3).replace(/<[^>]+>/g,'').slice(0,200),log:S.logs.slice(0,2).map(x=>String(x).replace(/<[^>]+>/g,'').slice(0,160))})}Q.length=0;continue}
    const rt=(M70[pl.m].R.find(r=>r.id===pl.r)||{}).n||'';const face=norm(f3);const okR=face.indexOf(norm('Bày mưu '+(pl.nb?twinN(rt.toLowerCase()):rt.toLowerCase())))>=0;
    const refused=!!pl.end;const t=tonOf(f3);const kh=(String(f3).replace(/<[^>]+>/g,'').match(/tốn: (\d+) khắc/)||[])[1];const okK=kh==null||+kh===used-u0;const okT=okK&&(refused?(d.bac>=t.bac&&d.duc>=t.duc):(d.bac===t.bac&&d.suc===t.suc&&d.duc===t.duc));
    const card=Q.find(m=>m.t==='Bắt đầu bày mưu');let okC=true;if(card){const h=String(card.h).replace(/<[^>]+>/g,' ');const m=h.match(/Đã tốn: ([^.]*)\./);const ct=tonOf('tốn: '+(m?m[1]:''));okC=ct.bac===d.bac&&ct.suc===d.suc&&ct.duc===d.duc&&!(/chỉ khi người ấy nhận/.test(h)&&d.bac<0)}
    if(!okR)R.routeBad++;if(!okT)R.tonBad++;if(!okC)R.cardBad++;
    if((!okR||!okT||!okC)&&!R.ex)R.ex=JSON.stringify({face:String(f3).replace(/<[^>]+>/g,'').slice(0,260),route:rt,d,t,refused}).slice(0,600);Q.length=0}}
  return rows},[REPS,VIA]);
 console.log(`\n### via ${VIA==='talk'?'talk(oi) — the door / place pop-up path':'j70Auto — the doAct path'}`);console.log('| act | draws | plot faces | face re-rolled | route ≠ face | S Δ ≠ Tốn | card ≠ Δ |');console.log('|---|---|---|---|---|---|---|');
for(const k in out){const r=out[k];bad+=r.reroll+r.routeBad+r.tonBad+r.cardBad;console.log(`| ${k} (${r.n}) | ${r.draws} | ${r.plots}${r.notalk?' (no door member '+r.notalk+')':''} | ${r.reroll} | ${r.routeBad} | ${r.tonBad} | ${r.cardBad} |`)}
 for(const k in out)if(out[k].ex)console.log('EX',k,out[k].ex);console.log('page errors',errs.length,errs.slice(0,3).join(' | '));bad+=errs.length;await p.close()}console.log(bad?'SCAN FAIL '+bad:'SCAN PASS');await b.close();process.exit(bad?1:0)})();
