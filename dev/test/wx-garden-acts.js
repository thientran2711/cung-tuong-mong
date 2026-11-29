/* WX-GARDEN-ACTS (HAU-CUNG2): in Ngự hoa viên on a bad-weather buổi, only real outdoor ACTS carry «Kèm cảm lạnh / trơn ngã» (OD 15/11 jweather:
   «the risk belongs to OUTDOOR ACTS … indoor acts: nothing»). usage: node dev/test/wx-garden-acts.js <url> <W>x<H> <outdir> <tag>
   Family checked on the real dialogs (showModal → #modal text) and on the rule itself:
   NO RISK  : Danh hiệu mới «Đeo ngay» / «Đã hiểu», the title bonus picks + «Quay lại» / «Để sau» (dhPick), a kit info panel with «Quay lại»,
              dialog options with no Được/Mất and no time cost; jlooks' garden outing (lkAfterAct) is not run for them.
   RISK KEPT: a named outdoor act anywhere («Dạo vườn», «Ngắm hoa»), a garden dialog option that really does something (fx), a garden act card (runOpt / cardH, no dlg).
   Exit 1 on any wrong case or page error. LIVE 3211955a fails the NO RISK rows. */
const {chromium}=(require('./lib/bigpage'),require('./lib/dlgs-off').pw('tap'));/* play bot: a side-line dialogue scene is tapped through like a player (lib/dlgs-off.js) */const fs=require('fs');
const [,,BASE,SZ,OUT,TAG]=process.argv;const [W,H]=SZ.split('x').map(Number);fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:W<1100,deviceScaleFactor:1,reducedMotion:'reduce'});
 await ctx.addInitScript(()=>{setInterval(()=>{document.querySelectorAll(".krskip").forEach(b=>b.click())},300);window.kitRoulette=function(){}});
 const p=await ctx.newPage();p.setDefaultTimeout(120000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.route('**/assets.json',r=>r.fulfill({status:404,body:''}));
 await p.goto(BASE,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function',null,{timeout:90000});await p.waitForTimeout(6000);
 const R=await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;
  for(let i=0;i<60;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(!(typeof isSrv==='function'&&isSrv()))break}
  Q.length=0;const M=document.getElementById('modal');M.hidden=true;for(let i=0;i<2;i++){try{nextBuoi()}catch(e){}Q.length=0}
  const w=document.getElementById('dawn');if(w){w.hidden=true;w.innerHTML='';w.classList.remove('on')}
  S.place="vuon";S.wx=Object.assign(S.wx||{},{f:3});/* giông tố */
  const out=[];const RISK=/cảm lạnh|trơn ngã/;
  const dlg=(name,want,build)=>{Q.length=0;M.hidden=true;let txt="",err="";try{build();if(Q.length&&M.hidden)showModal();txt=[...M.querySelectorAll('.opt,.kbtn,button')].map(e=>e.textContent).join(' | ')}catch(e){err=e.message}
   const got=RISK.test(txt);out.push({name,want,got,ok:got===want&&!err,err,txt:txt.slice(0,160)});Q.length=0;M.hidden=true};
  /* titles: one earned title, its notice + its bonus picker */
  const keys=DHKEYS();let key=null;for(const k of keys){S.dh=S.dh||{};S.dh[k]={i:1};if(dhObj(S,k)){key=k;break}delete S.dh[k]}
  if(key){dlg("Danh hiệu mới «Đeo ngay»",false,()=>dhNotice(key));dlg("Đeo «…» bonus picks + Quay lại",false,()=>dhPick(key,1));dlg("Đeo «…» bonus picks + Để sau",false,()=>dhPick(key,0))}
  else out.push({name:"titles",want:false,got:null,ok:false,err:"no title key"});
  dlg("kit info panel «Quay lại»",false,()=>{kitPanel({kind:"info",title:"Thử",sections:[{h:"",rows:[["A","b"]]}],opts:[{n:"Quay lại",fx:{},x:""}]},true)});
  dlg("dialog option, no fx, no cost",false,()=>{Q.push({t:"Thử",h:"<p>.</p>",o:[{n:"Hỏi chuyện nàng",fx:{},x:""},{n:"Thôi",fx:{}}],opts:[{n:"Hỏi chuyện nàng",fx:{},x:""},{n:"Thôi",fx:{}}]})});
  dlg("dialog option with Được/Mất (garden)",true,()=>{Q.push({t:"Thử",h:"<p>.</p>",opts:[{n:"Giúp nàng nhặt khăn",fx:{sung:1},x:""},{n:"Thôi",fx:{}}]})});
  dlg("story act starting «Nhận …» with Được/Mất (garden)",true,()=>{Q.push({t:"Thử",h:"<p>.</p>",opts:[{n:"Nhận tội, xin khoan hồng",fx:{danh:-1},x:""},{n:"Thôi",fx:{}}]})});
  dlg("named outdoor act in a dialog",true,()=>{Q.push({t:"Thử",h:"<p>.</p>",opts:[{n:"Dạo vườn",fx:{},x:""},{n:"Thôi",fx:{}}]})});
  /* the rule itself, as the act cards / deck cards call it (no dlg) */
  const rule=(name,o,dlgf,want)=>{const got=wxOutAct(o,dlgf);out.push({name,want,got,ok:got===want})};
  rule("act card in the garden (runOpt)",{n:"Trò chuyện với cung nữ",fx:{}},undefined,true);
  rule("act card «Quay lại»",{n:"Quay lại",fx:{}},undefined,false);
  rule("indoor act in the garden",{n:"Đọc sách",fx:{tai:1}},1,false);
  rule("named outdoor act, fine weather",(S.wx.f=0,{n:"Ngắm hoa",fx:{}}),1,false);S.wx.f=3;
  return out});
 await p.screenshot({path:`${OUT}/${TAG}-last.jpg`,quality:60});
 const bad=R.filter(x=>!x.ok);console.log(JSON.stringify({TAG,R,errs}));
 for(const x of R)console.log((x.ok?'ok  ':'BAD ')+x.name+' want '+x.want+' got '+x.got+(x.err?' ERR '+x.err:''));
 console.log(bad.length||errs.length?`FAIL ${bad.length} (errs ${errs.length})`:'ALL OK');await b.close();process.exit(bad.length||errs.length?1:0)})();
