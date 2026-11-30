/* lifeend-play (B-PLAYSTOP-LIFEEND, flight 29/11): SOLO life-end paths, REAL TAPS (dev/test/realtap.js) for every press.
   Per ending kind × device: a fresh life plays 3 buổi → the ending is reached (dev hook: the game's own over()/die()/geResolve/j97x, or a REAL
   trigger = state set + real tap «Sang buổi/ngày mới» so the ending fires inside endTurn) → the ending screen must be on screen (kes class,
   its button hit-testable, no DEAD BUTTON) → real tap «Chuyển kiếp» → the new life's entry screens (Thân phận card …) by real taps →
   20 buổi of the NEW life by real taps → the slot holds the new life → page reload → title «Tiếp tục» real tap → same life, same buổi.
   Play-stopper checks: no page error, ending screen shown + button live, new life starts (S.origin, !S.dead, new name / life count +1),
   20 buổi pass with no stuck screen (nothing tappable / «Sang buổi» grey with no card), save present after the ending, reload restores it.
   usage: node dev/test/lifeend-play.js [index.html|URL] [outdir] [cases=a,b] [devs=fold,cover,ipad] [buoi=20]   (shots OUTSIDE the repo) */
'use strict';
const {chromium}=require('./lib/dlgs-off').pw('tap')/* play bot: a side-line / road dialogue scene is tapped through like a player (lib/dlgs-off; LC44 restack of road-dialogue r1, law 11) */;const fs=require('fs'),path=require('path'),http=require('http');
const RT=require('./realtap.js');
const A=process.argv.slice(2);const KV=Object.fromEntries(A.filter(x=>/^\w+=/.test(x)).map(x=>x.split(/=(.*)/s).slice(0,2)));const POS=A.filter(x=>!/^\w+=/.test(x));
const GAME=POS[0]||path.join(__dirname,'../index.html');const OUT=POS[1]||null;if(OUT)fs.mkdirSync(OUT,{recursive:true});
const NB=+(KV.buoi||20);
const DEVS={fold:{w:755,h:1000,touch:true},cover:{w:904,h:2316,touch:true},ipad:{w:1180,h:820,touch:false}};
const EXIT_RE=/nhận lời làm thiếp|theo họ về làm người ở|ở lại quê nhà|xuất gia|xuất cung|về quê|thứ dân|bỏ cuộc|kiếp mới|luân hồi|an nhiên|giả chết|cao chạy|kết thúc kiếp|xuất giá|thành thân|vương phủ|tự vẫn|tự tận|quyên sinh|bắt đầu lại|chơi lại|rời cung|xin ra khỏi cung|bỏ trốn|trốn khỏi cung|đổi thân phận|về trang đầu|ra trang đầu|thoát/i;
/* ending cases. go = in-page setup (dev hook); real:true = the go only SETS state and the ending must fire on a real tap of «Sang buổi/ngày mới» */
const CASES=[
 {k:'death',go:`die('Bệnh nặng')`},
 {k:'death-queued',go:`(()=>{kitPanel({kind:'news',title:'Tin trong cung',facts:['Một tin.'],btn:'Đã rõ'});die('Bị hạ độc')})()`},
 {k:'exile',go:`over('Phế làm thứ dân','Chiếu phế ngươi làm thứ dân, cho ra khỏi cung.','Phế làm thứ dân',true)`},
 {k:'leave',go:`over('Xuất cung về quê','Ngươi rời cung theo lệ.','Xuất cung về quê',true)`},
 {k:'throne',go:`over('Hoàng thái hậu','Con ngươi lên ngôi.','Lên ngôi Thái hậu',true)`},
 {k:'lanhcung',go:`over('Lãnh cung','Ngươi u uất thành điên dại, sống nốt quãng đời trong lãnh cung.','Phát điên trong lãnh cung',true)`},
 {k:'grand-exit',go:`(()=>{BAL.ge.after='close';const s=geS();s.st=['o','o','o','o'];s.r1=0;geResolve(0,true);showModal()})()`},
 {k:'rare-exit',go:`(()=>{pushDil(mkP('j97x',{a:'nc_vuong'}),'Cơ duyên hiếm');showModal()})()`},
 /* REAL triggers: the ending fires inside the day change of a real tap */
 {k:'srv-out',real:true,origin:'cnv',go:`(()=>{if(!isSrv())return 'not-srv';S.srv.mama=0;S.age=BAL.srvAge.out-1;S.month=12;S.tuan=2})()`},
 {k:'old-ill',real:true,go:`(()=>{S.age=80;const r0=window.roll;window.roll=()=>true;window.__r0=r0;try{if(typeof illGive==='function')illGive(S,'phong');}catch(e){}
   S.ill=S.ill||{};const k=Object.keys(ILL).find(x=>ILL[x].die);S.ill={k,st:3,mort:0,t:0};S.month=12;S.tuan=2;return k})()`},
 {k:'lc-mad',real:true,go:`(()=>{try{cold('Thử','')}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;S.ill={k:'tambenh',st:3,t:0};window.__r0=window.roll;window.roll=()=>true;S.tuan=2;render();return S.place})()`},
];
const ONLY=KV.cases?KV.cases.split(','):null;const DL=(KV.devs||'fold,cover,ipad').split(',');
function serve(file){const root=path.dirname(path.resolve(file)),idx=path.basename(file);const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css'};
 return new Promise(res=>{const sv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/'+idx;const f=path.join(root,u);if(!f.startsWith(root)){r.writeHead(403);return r.end()}fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(d)})});sv.listen(0,'127.0.0.1',()=>{sv.unref();res('http://127.0.0.1:'+sv.address().port+'/'+idx)})})}
let fails=0;const rows=[];const ok=(c,msg,x)=>{console.log((c?'PASS ':'FAIL ')+msg+(x!==undefined?' · '+JSON.stringify(x).slice(0,c?400:4000):''));if(!c)fails++;return c};
/* READ the screen (no click): the one thing a person would press now. Marks it data-lfe="1" so the node side taps it by selector. */
const LOOK=(exitSrc,allowNew)=>{const EX=new RegExp(exitSrc,'i');document.querySelectorAll('[data-lfe]').forEach(e=>e.removeAttribute('data-lfe'));
 const vis=e=>{if(!e||!e.isConnected)return false;const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return false;const cs=getComputedStyle(e);return cs.visibility!=='hidden'&&cs.display!=='none'&&(+cs.opacity>0.05||!!e.closest('.khand'))};
 const lab=e=>(e.getAttribute('aria-label')||e.textContent||'').replace(/\s+/g,' ').trim();
 const mark=(e,why)=>{e.setAttribute('data-lfe','1');return {sel:'[data-lfe="1"]',label:lab(e).slice(0,70),why}};
 const st=typeof S!=='undefined'&&S?{dead:!!S.dead,turn:S.turn,buoi:S.buoi||0,name:S.name,origin:S.origin&&S.origin.k,mg:!!S.mg}:null;
 const out={st,q:typeof Q!=='undefined'?Q.length:-1,qt:typeof Q!=='undefined'&&Q[0]?String(Q[0].t||Q[0].pid||'').slice(0,40):''};
 const pick=(root,screen)=>{const B=[...root.querySelectorAll('button,[role=button],.opt')].filter(b=>vis(b)&&!b.disabled&&!b.closest('[hidden]')&&!b.closest('.kmeta,.khd,.kchips,.kname,.kpst,[data-leg],.kobang,.kopinfo')&&(lab(b)||b.matches('.kx,.x,.close,[data-x]')));if(!B.length)return null;
  const mc=root.querySelector('#mclose');if(mc&&vis(mc)&&!root.querySelector('.opts button:not(:disabled)'))return mark(mc,screen+':mclose');
  /* entry screens (title / Chọn sổ / Thân phận): continue first, else a solo new life */
  for(const re of [/^tiếp tục kiếp/i,/^chơi một mình/i,/^nhận thân phận/i,/^vào cung ngay/i].concat(allowNew&&!B.some(b=>/^tiếp tục/i.test(lab(b)))?[/^bắt đầu kiếp mới/i]:[])){const e=B.find(b=>re.test(lab(b)));if(e)return mark(e,screen+':entry')}
  const opt=B.filter(b=>b.matches('.opt,.kopt,button.ka')&&!EX.test(lab(b)));if(opt.length)return mark(opt[0],screen+':opt');
  const conf=B.find(b=>/^(nhận|xác nhận|bắt đầu|đồng ý|xong|tiếp|vào cung|chấp thuận|đã rõ|đã hiểu|ra mắt|tạ ơn|chuyển kiếp|được|ừ|vâng|ok)/i.test(lab(b)));if(conf)return mark(conf,screen+':confirm');
  const cl=B.find(b=>/^(✕|×|đóng|lui|thôi|quay lại|trở về|để sau|bỏ qua)$/i.test(lab(b))||b.matches('.kx,.x,.close,[data-x]'));if(cl)return mark(cl,screen+':close');
  const any=B.find(b=>!EX.test(lab(b))&&(screen.startsWith('ov')||b.closest('#mr,.opts,.kpopts,.k3btns,.nlopts,.kpmenu,.kpb,#mb')));return any?mark(any,screen+(any.closest('#mb')&&!any.closest('#mr')?':opt':':any')):null};
 const M0=document.getElementById('modal');const T=document.getElementById('title');if(M0&&!M0.hidden)out.btns=[...M0.querySelectorAll('button')].filter(vis).map(b=>lab(b).slice(0,16)).slice(0,8).join('/');if(T&&!T.hidden&&vis(T)&&!(M0&&!M0.hidden)){out.screen='title';const c=[...T.querySelectorAll('button')].filter(b=>vis(b)&&!b.disabled);
  const want=out.wantNew?null:c.find(b=>/^Tiếp tục/i.test(lab(b)));const t=want||c.find(b=>/kiếp mới|chơi một mình|bắt đầu/i.test(lab(b)));if(t)out.tap=mark(t,'title');return out}
 /* topmost overlay at the screen centre (roulette, dawn, kit stages …) */
 const M=document.getElementById('modal');
 const ov=[...document.querySelectorAll('body > *')].filter(e=>e.id!=='modal'&&e.id!=='title'&&vis(e)&&getComputedStyle(e).position==='fixed'&&+getComputedStyle(e).zIndex>=(M&&!M.hidden?+getComputedStyle(M).zIndex||0:0)&&e.getBoundingClientRect().width>innerWidth*0.6&&e.getBoundingClientRect().height>innerHeight*0.5);
 if(ov.length){const o=ov[ov.length-1];out.screen='ov#'+(o.id||o.className).toString().slice(0,30);out.btns=[...o.querySelectorAll('button,[role=button]')].map(b=>lab(b).slice(0,14)+(vis(b)?'':'~h')+(b.disabled?'~d':'')).join('/');const t=pick(o,out.screen);if(t){out.tap=t;return out}out.tap={pt:[innerWidth/2,innerHeight/2],label:'(tap overlay)',why:'ov-centre'};return out}
 if(M&&!M.hidden&&vis(M)){out.screen='modal:'+out.qt;out.kes=M.className;const t=pick(M,'modal');if(t){out.tap=t;return out}if(!M.querySelector('button:not([hidden])')||![...M.querySelectorAll('button')].some(vis)){const d=M.querySelector('.dlg');const r=d&&d.getBoundingClientRect();if(r&&r.width>0){const n=window.__lfeSt=(window.__lfeSt||0)+1;if(n%6!==1){out.screen+=' (wait stage)';return out}out.tap={pt:[r.left+r.width/2,r.top+r.height*.45],label:'(tap stage)',why:'stage'};return out}}
  const fb=[...M.querySelectorAll('button,[role=button]')].filter(b=>vis(b)&&!b.disabled&&lab(b)&&!EX.test(lab(b)));if(fb.length){out.tap=mark(fb[0],'modal:opt');out.fb=fb[0].className;return out}out.screen+=' (NOTHING TO TAP)';return out}
 const N=document.getElementById('next');out.screen='board';
 if(N&&vis(N)&&!N.disabled){out.tap=mark(N,'next');return out}
 out.nextOff=N?{dis:N.disabled,vis:vis(N),txt:lab(N)}:null;
 /* a scene / talk inside the stage (person view, «Tiếp ▸», its ✕): the only thing to press */
 const sc=[...document.querySelectorAll('button,[role=button]')].filter(b=>vis(b)&&!b.disabled&&!b.closest('#hud,.tabs,#tabs,nav,.ktabs,#next')&&b.id!=='next'&&/^(tiếp|tiếp theo|tiếp ▸|đã rõ|đã hiểu|xong|✕|×)/i.test(lab(b)));
 if(sc.length){const t=sc.find(b=>/^tiếp/i.test(lab(b)))||sc[0];out.screen='board:scene';out.tap=mark(t,'scene');return out}
 /* «Sang buổi» held («Chờ tin») under an open person view (owner rule (c): the card waits until she closes the view) → its ✕, as a person does */
 if(N&&N.disabled){const st=document.getElementById('stage')||document.body;const x=[...st.querySelectorAll('button,[role=button],[aria-label],[title]')].filter(b=>vis(b)&&!b.disabled&&(/^(✕|×|x)$/i.test((b.textContent||'').trim())||/đóng|close/i.test((b.getAttribute('aria-label')||'')+' '+(b.title||''))||/(^|\s)(kx|kfx|kclose|kfoc-x)(\s|$)/.test(b.className||'')));
  if(x.length){out.screen='board:view';out.tap=mark(x[0],'view-close');return out}}
 return out};
(async()=>{const URL=/^https?:/.test(GAME)?GAME:await serve(GAME);const b=await chromium.launch();let SHA='';try{SHA=require('child_process').execSync('git -C '+JSON.stringify(__dirname)+' rev-parse --short=8 HEAD').toString().trim()}catch(e){}
 console.log('lifeend-play build',SHA,URL);
 for(const dn of DL){const D=DEVS[dn];
  for(const C of CASES){if(ONLY&&!ONLY.includes(C.k))continue;const N=`${dn} ${C.k}`;
   const ctx=await b.newContext({viewport:{width:D.w,height:D.h},hasTouch:D.touch,isMobile:D.touch,serviceWorkers:'block',reducedMotion:'reduce'});
   await ctx.addInitScript(()=>{try{localStorage.setItem('ctm-notes-seen','1')}catch(e){}});
   const p=await ctx.newPage();await p.route(/\.(mp3|ogg|m4a|mp4|webm|wav)(\?|$)/,r=>r.abort());const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,240)));
   const dead=[],gone=[];const rt=RT.make(p,{dev:D.touch?'fold':'ipad',shots:OUT,log:x=>{const j=JSON.stringify(x);if(/DEAD/.test(j))(/not in page/.test(j)?gone:dead).push(x)}});
   const shot=async n=>{if(OUT)await p.screenshot({path:path.join(OUT,`${dn}-${C.k}-${n}.png`)}).catch(()=>{})};
   const boot=async()=>{await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof geS==='function'&&typeof kitEndType==='function',null,{timeout:0});await p.waitForTimeout(2500)};
   let ALLOW_NEW=true;const look=()=>p.evaluate(([x,a])=>(0,eval)('('+x+')')(a[0],a[1]),[LOOK.toString(),[EXIT_RE.source,ALLOW_NEW]]);
   const step=async L=>{if(!L.tap)return false;if(L.tap.pt){await (D.touch?p.touchscreen.tap(L.tap.pt[0],L.tap.pt[1]):p.mouse.click(L.tap.pt[0],L.tap.pt[1]));return true}
    const r=/:opt$/.test(L.tap.why)?await rt.choose(L.tap.sel,{screen:L.screen,label:L.tap.label}):await rt.tap(L.tap.sel,{screen:L.screen,label:L.tap.label});return r!==false};
   /* play until cond() or n buổi; returns {buoi, stuck, trail} */
   const play=async(nb,stopIf,maxSteps=600)=>{let buoi=0,last=null,same=0,trail=[],head=[];for(let i=0;i<maxSteps;i++){const L=await look();const key=L.st?`${L.st.turn}.${L.st.buoi}`:'';
     if(last!==null&&key&&key!==last)buoi++;last=key||last;const tl=`${L.screen}|${L.tap?L.tap.label:'-'}|${L.btns||''}`;trail.push(tl);if(head.length<14&&head[head.length-1]!==tl)head.push(tl);if(trail.length>6)trail.shift();
     if(stopIf&&await stopIf(L))return {buoi,L,trail,head};
     if(!stopIf&&L.st&&L.st.dead){await p.waitForTimeout(1500);const HIT=()=>p.evaluate(()=>{const b=document.getElementById('mclose');const r=b&&b.getBoundingClientRect();const h=r&&document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!h&&(h===b||b.contains(h))});
      const via=[];for(let j=0;j<10&&!(await HIT());j++){const L2=await look();via.push(L2.screen+'|'+(L2.tap&&L2.tap.label));if(!L2.tap||L2.tap.sel&&await p.$eval(L2.tap.sel,e=>e.id==='mclose').catch(()=>false))break;await step(L2);await p.waitForTimeout(900)}
      const k=await p.evaluate(()=>{const M=document.getElementById('modal');const b=document.getElementById('mclose');const r=b&&b.getBoundingClientRect();const h=r&&document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {t:Q[0]&&Q[0].t,kes:!!M&&!M.hidden&&/\bkes\b/.test(M.className),btn:b&&b.textContent.trim(),hit:!!h&&(h===b||(b&&b.contains(h))),fate:S.fate}});k.via=via;return {buoi,L,trail,head,ended:k}}if(nb&&buoi>=nb)return {buoi,L,trail,head};
     if(!L.tap){same++;await p.waitForTimeout(600);if(same>=(/wait stage/.test(L.screen||'')?60:20))return {buoi,stuck:true,L,trail,head};continue}same=0;
     await step(L);await p.waitForTimeout(L.tap.why==='next'?900:350)}return {buoi,stuck:true,trail,head,cap:true}};
   const R={dev:dn,k:C.k};
   try{
    await boot();
    /* fresh life, past the entry screens by real taps */
    await p.evaluate(o=>{localStorage.removeItem('ctm-ge');if(o)window.__forceOrigin=o;else window.__forceOrigin=undefined},C.origin||null);
    let L=await look();const e0=await play(0,async L=>L.screen==='board'&&L.st&&L.st.origin&&!L.st.dead,200);
    ok(e0.L&&e0.L.screen==='board','['+N+'] first life reached the board by real taps',{scr:e0.L&&e0.L.screen,trail:e0.trail});
    await p.evaluate(()=>{window.__forceOrigin=undefined});ALLOW_NEW=false;
    let p3=await play(3);
    /* the first life may end by itself in the selection (Ban hoa …): go on to the next life by real taps and try again (setup only) */
    for(let t=0;t<3&&p3.ended;t++){R.preEnd=(R.preEnd||[]).concat([p3.ended.fate]);await rt.tap('#mclose',{screen:'pre-ending',label:'Chuyển kiếp'});await p.waitForTimeout(1500);ALLOW_NEW=true;await play(0,async L=>L.screen==='board'&&L.st&&L.st.origin&&!L.st.dead,250);ALLOW_NEW=false;p3=await play(3)}
    ok(!p3.stuck&&!p3.ended,'['+N+'] first life plays 3 buổi',{b:p3.buoi,trail:p3.trail,pre:R.preEnd});
    const s1=await p.evaluate(()=>({name:S.name,lives:(typeof lifeLog==='function'?lifeLog().length:-1),slot:SLOT,has:!!localStorage.getItem(SK(SLOT)),srv:typeof isSrv==='function'&&isSrv()}));R.s1=s1;
    /* the ending */
    const gr=await p.evaluate(g=>{try{const r=eval(g);if(typeof showModal==='function'&&Q.length)showModal();return {r:r===undefined?null:r}}catch(e){return {err:String(e)}}},C.go);
    ok(!gr.err,'['+N+'] ending setup ran',gr);
    if(C.real){const pr=await play(0,async L=>L.st&&L.st.dead,300);ok(pr.L&&pr.L.st&&pr.L.st.dead,'['+N+'] REAL trigger: the ending fired on real taps',{b:pr.buoi,setup:gr.r,trail:pr.trail});
     await p.evaluate(()=>{if(window.__r0){window.roll=window.__r0;window.__r0=null}})}
    /* tap through any card before the end card (rare-exit / grand: the exit option is the ending ROAD here, tap its first option) */
    for(let i=0;i<6;i++){const k=await p.evaluate(()=>{const M=document.getElementById('modal');return {dead:!!S.dead,kes:M&&!M.hidden&&/\bkes\b/.test(M.className),end:!!(Q[0]&&Q[0].kend),t:Q[0]&&Q[0].t}});
     if(k.dead&&k.kes&&k.end)break;const L2=await look();if(!L2.tap)break;
     if(!k.dead){const h=await p.$('#modal:not([hidden]) .opts>button.opt:not(:disabled)');if(h){await rt.tap(h,{screen:'pre-end',label:'exit road'});await p.waitForTimeout(700);continue}}
     await step(L2);await p.waitForTimeout(700)}
    await p.waitForTimeout(1200);
    /* the ending entrance (ink / silk stage «Tiếp theo») sits over the end card: a person taps through it */
    const inkT=[];for(let i=0;i<8;i++){const L3=await look();if(!/^ov/.test(L3.screen||''))break;inkT.push(L3.screen+'|'+(L3.tap&&L3.tap.label));await step(L3);await p.waitForTimeout(900)}R.ink=inkT;
    const E=await p.evaluate(()=>{const M=document.getElementById('modal');const b=document.getElementById('mclose');const r=b&&b.getBoundingClientRect();
     const hit=r?document.elementFromPoint(r.left+r.width/2,r.top+r.height/2):null;
     return {dead:!!S.dead,open:!!M&&!M.hidden,cls:M&&M.className,t:Q[0]&&Q[0].t,kend:!!(Q[0]&&Q[0].kend),q:Q.length,btn:b?b.textContent.trim():null,
      btnIn:!!r&&r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth,hitOk:!!hit&&(hit===b||b.contains(hit)),has:!!localStorage.getItem(SK(SLOT)),
      lives:(typeof lifeLog==='function'?lifeLog().length:-1),ox:document.documentElement.scrollWidth>innerWidth+1}});R.E=E;
    await shot('1-end');
    ok(E.dead&&E.open&&/\bkes\b/.test(E.cls||'')&&E.kend,'['+N+'] ending screen on screen (kes + end card)',E);
    ok(E.btn&&E.btnIn&&E.hitOk,'['+N+'] ending button inside the screen and not covered',E);
    ok(E.lives===s1.lives+1,'['+N+'] Sổ luân hồi got this life',{before:s1.lives,after:E.lives});
    ok(!E.ox,'['+N+'] no horizontal overflow on the ending screen');
    /* real tap «Chuyển kiếp» */
    const lifeNo0=await p.evaluate(()=>S.lifeN||null);const tb=await rt.tap('#mclose',{screen:'ending',label:E.btn});ok(tb!==false,'['+N+'] real tap on «'+E.btn+'» landed');await p.waitForTimeout(1500);
    const e1=await play(0,async L=>L.screen==='board'&&L.st&&L.st.origin&&!L.st.dead,250);await shot('2-newlife');
    const s2=await p.evaluate(()=>({name:S&&S.name,dead:S&&S.dead,turn:S&&S.turn,origin:S&&S.origin&&S.origin.k,lives:(typeof lifeLog==='function'?lifeLog().length:-1)}));R.s2=s2;
    ok(e1.L&&e1.L.screen==='board'&&s2.origin&&!s2.dead,'['+N+'] NEW LIFE started (board, alive)',{s2,scr:e1.L&&e1.L.screen,head:e1.head,trail:e1.trail});
    /* NB buổi of the new life */
    const pn=await play(NB);R.buoi=pn.buoi;await shot('3-after');
    if(pn.ended){R.ended=pn.ended;await shot('3-natural-end');console.log('NOTE ['+N+'] the new life ENDED by itself at buổi '+pn.buoi+': '+JSON.stringify(pn.ended));
     ok(pn.ended.kes&&pn.ended.btn&&pn.ended.hit,'['+N+'] natural ending in the new life shows the ending screen with a live button',pn.ended);
     ok(!pn.stuck,`[${N}] new life: played to its natural end with no stuck screen`,{b:pn.buoi,trail:pn.trail})}
    else ok(!pn.stuck&&pn.buoi>=NB,`[${N}] new life: ${NB} buổi by real taps, no stuck screen`,{b:pn.buoi,L:pn.L,trail:pn.trail});
    if(pn.ended){R.errs=errs;rows.push(R);if(OUT)fs.appendFileSync(path.join(OUT,'lifeend.jsonl'),JSON.stringify({sha:SHA,...R})+'\n');ok(!errs.length,'['+N+'] no page error',errs.slice(0,4));await ctx.close();continue}
    await p.waitForTimeout(800);
    const s3=await p.evaluate(()=>{try{save()}catch(e){}const raw=localStorage.getItem(SK(SLOT));return {name:S.name,turn:S.turn,buoi:S.buoi||0,year:S.year,month:S.month,tuan:S.tuan,slot:SLOT,has:!!raw,dead:!!S.dead}});R.s3=s3;
    ok(s3.has&&!s3.dead,'['+N+'] the new life is in its slot',s3);
    /* reload → title «Tiếp tục» → same life */
    await boot();const e2=await play(0,async L=>L.screen==='board'&&L.st&&L.st.origin,120);
    const s4=await p.evaluate(()=>({name:S&&S.name,turn:S&&S.turn,buoi:S&&(S.buoi||0),year:S&&S.year,month:S&&S.month,tuan:S&&S.tuan}));R.s4=s4;await shot('4-reload');
    ok(e2.L&&e2.L.screen==='board'&&s4.name===s3.name&&s4.year===s3.year&&s4.month===s3.month&&s4.tuan===s3.tuan,'['+N+'] reload + «Tiếp tục» restores the same new life',{s3,s4,trail:e2.head});
   }catch(e){ok(false,'['+N+'] harness error',String(e).slice(0,300))}
   R.errs=errs;R.dead=dead.slice(0,5);ok(!errs.length,'['+N+'] no page error',errs.slice(0,4));ok(!dead.length,'['+N+'] no DEAD BUTTON',dead.slice(0,3));
   rows.push(R);if(OUT)fs.appendFileSync(path.join(OUT,'lifeend.jsonl'),JSON.stringify({sha:SHA,...R})+'\n');
   await ctx.close()}}
 await b.close();console.log(`lifeend-play: ${rows.length} runs · FAIL ${fails}`);process.exit(fails?1:0)})();
