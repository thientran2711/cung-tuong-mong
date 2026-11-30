/* EV-TALK adapter test (worker EV-TALK, FOREMAN D; OD 30/11 ~12:55Z + ~14:45Z two speech boxes). node dev/test/ev-talk-adapter.js
   Loads dev/build/jdlgs.js + jdlgsd.js in a vm with stub kit parts and checks, for EVERY unit of the 9 families (law 11):
   (1) dlgsResolve → dlgsTalk gives the ONE kit shape: 2 people (L/top, R/bottom, src + name), every line side 0|1|null, a spoken line's who = that side's name,
       no {placeholder}, narration side null, log:true;
   (2) the seam in dlgsPlay: kitTalk on the page → kitTalk.play gets dlgsTalk(d) (not kitDialogue), kitTalk.hold keeps the scene for the card (no close);
       kitTalk absent or BAL.dlgs.talk=false → the §95 kitDialogue path (LIVE) unchanged; the card carrying the scene is flagged m.evTalk=1. */
const fs=require('fs'),path=require('path'),vm=require('vm');const B=path.resolve(__dirname,'../build');
let pass=0,fail=0;const ok=(c,m)=>{if(c)pass++;else{fail++;if(fail<40)console.log('FAIL '+m)}};
const mk=()=>{const calls=[];const ctx={console,setTimeout,clearTimeout,setInterval,clearInterval,Date,JSON,Math,Object,Array,String,Set,RegExp,Promise,
 BAL:{dlgs:{on:true,min:3,max:8,ask:2,intro:0,wd:{tick:50,close:30},fold:{fh:.6,lx:.25,rx:.75,boxH:.3,boxW:.9},ipad:{fh:.6,lx:.25,rx:.75,boxH:.3,boxW:.9}}},
 S:{name:"Ta",place:"home",month:1},figFor:()=>"img/me.webp",Q:[],SEASON:["Xuân"],document:{documentElement:{classList:{contains:()=>false}},body:{classList:{add(){},remove(){}}}},
 kitScene:null,kitDialogue:{play:(Sc,o)=>{calls.push(['dlg',o]);setTimeout(()=>o.onDone(),1);return{}}}};
 ctx.window=ctx;ctx.kitScene={cur:null,open(o){const Sc={L:{g:{w:755,H:1000},isConnected:true,setAttribute(){},remove(){}},async fig(){},show(){},close(cb){calls.push(['close']);ctx.kitScene.cur=null;cb&&cb()}};ctx.kitScene.cur=Sc;return Sc},close(){ctx.kitScene.cur=null}};
 vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(B,'jdlgsd.js'),'utf8')+'\n;window.DLGS_DATA=DLGS_DATA;',ctx);vm.runInContext(fs.readFileSync(path.join(B,'jdlgs.js'),'utf8'),ctx);return{ctx,calls}};
const {ctx}=mk();const fams={};
const roleName=r=>'Người '+r;
for(const r of ctx.DLGS_DATA){const f=r.id.split(':')[0];fams[f]=fams[f]||{n:0,ok:0};fams[f].n++;
 const c={who:x=>({src:'img/'+x+'.webp',n:x==='me'?'Ta':roleName(x),p:{name:roleName(x),k:x}}),txt:t=>String(t).replace(/\{[^}]*\}/g,'X'),at:null};
 const d=ctx.dlgsResolve(r.dlg,c);if(!d){ok(false,r.id+' resolve null');continue}
 const T=ctx.dlgsTalk(d);let good=T.people.length===2&&T.people[0].side==='L'&&T.people[0].box==='top'&&T.people[1].side==='R'&&T.people[1].box==='bottom'&&T.people.every(p=>p.src&&p.name)&&T.log===true;
 good=good&&T.lines.length===r.dlg.lines.length;T.lines.forEach((l,i)=>{const src=r.dlg.lines[i];const want=src.who==='nar'?null:src.who===r.dlg.L?0:1;
  if(l.side!==want)good=false;if(l.side!=null&&l.who!==T.people[l.side].name)good=false;if(/\{[^}]*\}/.test(l.text)||!l.text)good=false});
 if(!!r.dlg.watch!==T.watch)good=false;
 /* EV-TALK-2: K-TALK-TAG person carried; CA-D5 at most BAL.dlgs.ask lines type before the card (the rest stand read, whole in «Xem thêm») */
 if(!T.people.every(p=>p.person&&p.person.name===p.name))good=false;const nL=T.lines.length,at=T.at|0;if(nL-at!==Math.min(nL,2)||at<0)good=false;
 ok(good,r.id+' talk shape');if(good)fams[f].ok++}
console.log('family units → kit two-box shape:');for(const f in fams)console.log(`  ${f.padEnd(4)} ${fams[f].ok}/${fams[f].n}`);
/* the seam */
(async()=>{const d={bg:'img/bg.webp',figs:['a.webp','b.webp'],names:['Người A','Ta'],lines:[{fig:null,who:'',text:'Gió thổi.'},{fig:0,who:'Người A',text:'Nương nương.'},{fig:1,who:'Ta',text:'Ừ.'}],watch:false};
 for(const mode of ['kit','kit-nohold','live','off']){const {ctx:X,calls}=mk();let held=null;
  if(mode!=='live')X.kitTalk={play:(Sc,o)=>{calls.push(['talk',o]);setTimeout(()=>o.onDone(),1);return{}},...(mode==='kit-nohold'?{}:{hold:(Sc,o)=>{held={sc:Sc,release(){}};calls.push(['hold',o]);return held}})};
  if(mode==='off')X.BAL.dlgs.talk=false;
  let done=false;await X.dlgsPlay(JSON.parse(JSON.stringify(d)),()=>{done=true});await new Promise(r=>setTimeout(r,120));
  const k=calls.map(c=>c[0]).join(',');
  if(mode==='kit'){ok(k==='talk,hold','kit: talk then hold, no close ('+k+')');const o=calls[0][1];ok(o.people[0].name==='Người A'&&o.people[1].name==='Ta'&&o.lines[1].side===0&&o.lines[2].side===1&&o.lines[0].side===null&&o.log,'kit: data = dlgsTalk(d)');ok(held&&done&&X.DLGS.held===held,'kit: scene held, card cb ran')}
  if(mode==='kit-nohold'){ok(k==='talk,close'&&done,'kit without hold: talk then close ('+k+')')}
  if(mode==='live'){ok(k==='dlg,close'&&done,'no kitTalk: §95 kitDialogue path unchanged ('+k+')')}
  if(mode==='off'){ok(k==='dlg,close'&&done,'BAL.dlgs.talk=false: §95 path ('+k+')')}}
 console.log(`${fail?'FAIL':'ALL PASS'} ${pass} pass, ${fail} fail`);process.exit(fail?1:0)})();
