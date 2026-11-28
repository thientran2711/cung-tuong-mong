/* kc-title-dup (MAIN 192, 28/11; G4 text-hygiene «Thôn nữ họ Đoan Mộc Đoan Mộc Lạc Y»): a pre-palace life's title (kcTitle: Tiểu thư / Thôn nữ / Công chúa)
   printed beside her FULL NAME must not repeat the surname, and the end line «(… · kcTitle)» must not repeat the title word.
   Cases: origin kc (tt) / dan (cnv) / nc (nc, bd, pf) × before kc2Init (no S.kc: origin pick, old save) and after init.
   Surfaces: name + title (HUD #me-r / pcard rank) · the end-card «past» span (kc2End / kc end via over()).
   usage: node dev/test/kc-title-dup.js [dev/index.html]  → table + exit 1 on any doubled word */
const path=require('path');const {chromium}=require('playwright');const GAME=process.argv[2]||'dev/index.html';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:755,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(u=>/^https?:/.test(u.href),r=>r.abort());await p.goto('file://'+path.resolve(GAME));await p.waitForTimeout(2500);
const rows=await p.evaluate(()=>{window.__bot=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false;Q.length=0;
 const out=[];const dup=s=>{const w=s.replace(/<[^>]*>/g," ").replace(/[()·,.]/g," ").split(/\s+/).filter(Boolean);for(let n=3;n>=1;n--)for(let i=0;i+2*n<=w.length;i++){const a=w.slice(i,i+n).join(" "),c=w.slice(i+n,i+2*n).join(" ");if(a===c&&/^\p{Lu}/u.test(a))return a}
  /* title word twice (Thôn nữ … Thôn nữ) */const T=["Thôn nữ","Công chúa","Tiểu thư"];for(const t of T){if(s.split(t).length>2)return t}
  const sur=tdSur(S.name);if(sur&&s.split(sur).length>2)return sur;return ""};
 const name0=S.name,o0=S.origin,kc0=S.kc;
 for(const k of ["tt","cnv","nc","bd","pf"])for(const init of [0,1]){S.origin=Object.assign({},o0,{k});S.name="Đoan Mộc Lạc Y";S.kc=null;
  if(init){try{if(KC2K[k])kc2Init(KC2K[k]);else{S.kc={kd:"",end:null,log:[]}}}catch(e){S.kc=S.kc||{kd:KC2K[k]||"",vil:KC2K[k]==="dan"?"làng Hạ Trang":""}}}
  const ti=kcTitle();const hud=`${S.name} ${ti}`;
  let end="";const ov=window.over;window.over=(h,t)=>{end=t};try{if(KC2K[k]){S.kc=S.kc||{kd:KC2K[k]};S.dead=false;kc2End("x","")}else{/* jkc end line */end=` <span class="past">(${typeof kcEndTag==="function"?kcEndTag():"Tiểu thư ngoài cung · "+kcTitle()})</span>`}}catch(e){end="ERR "+e.message}window.over=ov;Q.length=0;
  out.push({k,init,ti,hud,end:end.replace(/<[^>]*>/g,"").trim(),dHud:dup(hud),dEnd:dup(end)})}
 S.name=name0;S.origin=o0;S.kc=kc0;return out});
let bad=0;console.log("origin | init | name + title (HUD/card) | end line | doubled");
for(const r of rows){const d=[r.dHud,r.dEnd].filter(Boolean);if(d.length)bad++;console.log(`${r.k.padEnd(4)} | ${r.init} | ${r.hud.padEnd(44)} | ${r.end.padEnd(48)} | ${d.join(", ")||"-"}${d.length?"  FAIL":""}`)}
if(errs.length){bad++;console.log("page errors",errs.slice(0,3))}await b.close();console.log(bad?`kc-title-dup: ${bad} FAIL`:"kc-title-dup: PASS");process.exit(bad?1:0)})();
