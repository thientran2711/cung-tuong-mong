/* ================= jsrvsp: SẮC PHONG SCENE for a cung nữ raised to consort (E-N18-STAGE, review/e-n18-stage) =================
   Owner OD 23/11 ~22:35Z (MAIN CHÍNH 113, row «cnv … SẮC PHONG scene on the same stage»): «narrator ma ma; the eunuch reads the edict at the maids' quarters, she kneels;
   the other maids react by nết — envy, joy; + the kit news of who now knows; the rank comes from the existing promotion rule, no exam».
   PURE DISPLAY over srvRise (j42; every caller: jrd_cnv, j97 r97rise, jagmaid): the rule (rank, Sủng, Bạc, old master) stays in srvRise; this wraps it, captures her own figure
   BEFORE the rise (she stands in her maid clothes while the edict is read), and plays a kit scene AFTER: the Thánh chỉ card is hidden until the scene ends and the kit edict chip
   (kmDiff → kitEdict from -1) is held until then. Kit only (law 9): kitScene (§93) + kitDialogue (§95) + kitNewsRankRow (§93.6) + kitKnowMany (§42.3); no frame, chip, box or button of its own.
   Real people (law 6b): the maids are the REAL maids of her mistress's household (srvM().staff), the eunuch is the real Nội vụ phủ eunuch (S.court.ped), the mistress is the real mistress;
   a maid reacts by her real nết quality (BAL.net.qCode via qv). Numbers: BAL.srvsp (law 4). Words per VANPHONG (cổ trang, no %, no odds: nothing is rolled here).
   Off for bots / tests (window.__bot, window.__srvspNo), calm / reduced motion = the kit shows lines at once. ART: placeholder picture below, ART REQUEST in FOREMAN_C_STATUS. */
Object.assign(BAL,{srvsp:{maids:{fold:2,ipad:3},fh:.8,fhS:.62,ms:380,bgKey:"img/ev-cung-nu.webp"}});
const SRVSP_ART_TODO="srv-sacphong (sân Cung nữ sở: thái giám Nội vụ phủ tuyên chỉ, cung nữ quỳ hai hàng) + dáng quỳ nhận chỉ của nữ chính (all 4 age bands, maid clothes)";
let SRVSP={on:0,hold:0,held:null,none:0};
const SRVSP_JOY=["Chúc mừng tỷ! Tỷ ở đây bấy lâu, nay được Hoàng thượng để mắt, muội mừng thay.","Phúc của tỷ cũng là phúc của cả sở. Muội mừng lắm."];
const SRVSP_ENVY=["Số tỷ tốt thật. Cùng một sở, cùng một khay trà, sao người được chọn lại là tỷ.","Chúc mừng tỷ… Hôm qua còn cùng lau án, hôm nay đã nhận chiếu chỉ."];
const SRVSP_FEAR=["Dạ… nô tì không dám nhìn thẳng. Xin tiểu chủ nhớ tới nô tì khi đã lên cao.","Nô tì có điều gì sơ suất, xin tiểu chủ rộng lòng bỏ qua."];
const SRVSP_COOL=["Hôm trước còn quét sân, hôm nay đã nhận thánh chỉ. Phúc phận hay có người nâng đỡ, ai mà biết.","Ta chỉ đứng xem. Chúc mừng, tiểu chủ."];
const SRVSP_TALK=["Ôi trời, để muội chạy đi báo cả sở ngay! Không, báo cả cung luôn!","Tin này mà giữ kín được sao? Muội đi báo mọi người đây."];
const SRVSP_PLAIN=["Nô tì chúc mừng tiểu chủ."];
const SRVSP_KIND={trung:"joy",tham:"envy",nhat:"fear",lanh:"cool",chuyen:"talk"};
const SRVSP_POOL={joy:SRVSP_JOY,envy:SRVSP_ENVY,fear:SRVSP_FEAR,cool:SRVSP_COOL,talk:SRVSP_TALK,plain:SRVSP_PLAIN};
const SRVSP_FACT={joy:n=>`${n} thật lòng mừng cho ngươi`,envy:n=>`${n} ganh tị khi ngươi được phong`,fear:n=>`${n} e dè ngươi từ nay`,cool:n=>`${n} đứng xa, chẳng ra mặt mừng hay giận`,talk:n=>`${n} sẽ đem tin của ngươi đi khắp sở`,plain:null};
function srvspArt(){const s=BAL.srvsp.bgKey;try{return typeof IMG_U==="function"?IMG_U(s):s}catch(e){return s}}
function srvspOk(){try{return !!S&&!!S.srv&&!S.srv.risen&&typeof kitScene==="object"&&typeof kitDialogue==="object"&&!window.__bot&&!window.__srvspNo&&!!document.querySelector("header.hud")}catch(e){return false}}
function srvspKind(s){let k="plain";try{k=qv(SRVSP_KIND,s,"plain")}catch(e){}return SRVSP_POOL[k]?k:"plain"}
function srvspLine(k,s){const P=SRVSP_POOL[k]||SRVSP_PLAIN;return P[Math.abs((+s.sid||0))%P.length]}
function srvspCap(why){if(!srvspOk())return null;const m=srvM();const ip=document.documentElement.classList.contains("kv2");
 const staff=(m&&m.staff||[]).filter(x=>x&&x.role==="maid"&&x!==S.maid).slice(0,ip?BAL.srvsp.maids.ipad:BAL.srvsp.maids.fold);
 let me="";try{me=figFor(S)}catch(e){}/* her maid clothes: read BEFORE srvRise changes her rank */
 const tq=S.court&&S.court.ped;
 return{why:String(why||""),nm:S.name,m,staff,me,eun:{kind:"maid",ref:{role:"eunuch",id:"ped",name:tq&&tq.name||"Thái giám Nội vụ phủ"}},eunName:tq&&tq.name||"Thái giám Nội vụ phủ",tin:S.tin}}
function srvspWhy(w){return String(w||"").replace(/\s*rồi phong$/,"").replace(/ngươi/gi,"nàng")}
/* the j84 screen-word pass on a WHOLE line (jdlgs dlgsVp): «ngươi» inside speech stays, narration speaks of her as «ta» */
function srvspVp(t,speech){try{return typeof dlgsVp==="function"?dlgsVp(t,speech):t}catch(e){return t}}
function srvspLines(c){const rk=RANKS[0].n,pal=(()=>{try{return palName("home")}catch(e){return""}})();const out=[];
 out.push({fig:0,who:c.eunName,focus:true,text:`Có chỉ! Cung nữ ${c.nm}, quỳ xuống nhận chỉ.`});
 out.push({fig:0,who:c.eunName,text:`Cung nữ ${c.nm}: ${srvspWhy(c.why)}. Nay đặc cách phong ${rk}, ở ${pal}. Khâm thử.`});
 out.push({fig:1,who:c.nm,text:`Thần thiếp tạ ơn Hoàng thượng.`});
 c.staff.forEach((s,i)=>{const k=srvspKind(s);out.push({fig:2+i,who:s.name,text:srvspLine(k,s)})});
 if(c.m&&c.m.alive){const warm=c.tin>=BAL.tinLv.hi;out.push({fig:2+c.staff.length,who:c.m.name,text:warm?`Ngươi theo ta bấy lâu, nay được phúc phần ấy, ta cũng mừng. Có chuyện gì, cứ tới tìm ta.`:`Chúc mừng. Từ nay ngươi là người bề trên, ta không dám coi ngươi như trước nữa.`})}
 out.push({fig:null,who:"",narr:1,text:`Tin ${c.nm} được phong ${rk} lan khắp sở trước khi chiếu chỉ kịp cuộn lại.`});return out.map(l=>Object.assign(l,{text:srvspVp(l.text,!l.narr)}))}
const SRVSP_HOW={joy:"mừng cho ngươi",envy:"ganh tị",fear:"e dè",cool:"đứng xa nhìn",talk:"đi báo tin khắp sở",plain:"đã hay tin"};
/* LAST BEAT: «Tin sắc phong» = the kit news rows (§93.6) of who now knows: her new rank, her old mistress, each maid who saw it */
async function srvspNews(Sc,c,g){const rows=[];try{rows.push(kitNewsRankRow(S,{rank:0,how:"vừa nhận chỉ"}))}catch(e){}
 if(c.m&&c.m.alive)try{rows.push(kitNewsRankRow(c.m,{rank:c.m.rank,how:"chủ cũ, đã hay tin"}))}catch(e){}
 c.staff.forEach(s=>{try{rows.push(kitNewsRankRow(s,{rank:"Cung nữ",how:srvspVp(SRVSP_HOW[srvspKind(s)],false)}))}catch(e){}});
 const body=document.createElement("div");body.innerHTML=kitNewsRankList(rows);const hint=document.createElement("div");hint.className="kdv-next";hint.textContent="Chạm để tiếp ▸";
 const box=Sc.box("Tin sắc phong",[body,hint],{x:Math.round(g.w*.04),y:8,w:Math.round(g.w*.92)});
 await new Promise(res=>{const go=()=>{Sc.L.removeEventListener("click",go);document.removeEventListener("keydown",kd);res()},kd=e=>{if(e.key==="Enter"||e.key===" ")go()};(SRVSP.gw=SRVSP.gw||[]).push(go);if(!Sc.L.isConnected)return go();Sc.L.addEventListener("click",go);document.addEventListener("keydown",kd)});
 try{box.remove()}catch(e){}}
/* kit edict chip held until the scene ends (kmDiff fires it inside srvRise) */
(function(){if(typeof kitEdict!=="function")return;const e0=kitEdict;kitEdict=function(o){if(SRVSP.hold&&o&&o.from===-1&&!SRVSP.held){SRVSP.held=o;return null}return e0.apply(this,arguments)};window.kitEdict=kitEdict;SRVSP.edict=e0})();
function srvspRelease(){SRVSP.hold=0;const h=SRVSP.held;SRVSP.held=null;if(h)try{SRVSP.edict(h)}catch(e){console.error(e)}}
function srvspModal(hide){const M=document.getElementById("modal");if(M)M.style.visibility=hide?"hidden":""}
async function srvspPlay(c){if(SRVSP.on)return;SRVSP.on=1;srvspModal(true);let Sc=null,facts=[];
 SRVSP.gw=[];try{Sc=kitScene.open({bg:srvspArt(),intro:0,onGone:()=>{const A=SRVSP.gw||[];SRVSP.gw=[];A.forEach(f=>{try{f()}catch(e){}})}/* KSCN-OWNER: another scene took the layer → every wait of this scene ends, the card shows */});try{Sc.L.setAttribute("data-vp-skip","")}catch(e){}const g=Sc.L.g,fh=Math.round(g.H*BAL.srvsp.fh),fs=Math.round(g.H*BAL.srvsp.fhS);const n=c.staff.length+(c.m&&c.m.alive?1:0);
  /* fig 0 = the eunuch (centre-right, big), 1 = her (front-left, maid clothes), then each real maid, then the mistress */
  await Sc.fig(c.eun,{cx:g.w*.6,top:g.H-fh,fh,z:3});await Sc.fig(c.me||S,{cx:g.w*.3,top:g.H-fs,fh:fs,z:4});
  const xs=n<=2?[.1,.9,.78]:[.1,.9,.78,.46];for(let i=0;i<c.staff.length;i++)await Sc.fig({kind:"maid",ref:c.staff[i]},{cx:g.w*xs[i],top:g.H-fs,fh:fs,z:2});
  if(c.m&&c.m.alive)await Sc.fig(c.m,{cx:g.w*xs[c.staff.length],top:g.H-fs,fh:fs,z:2});Sc.show();
  const box=()=>({x:Math.round(g.w*.04),y:Math.max(8,g.H-176),w:Math.round(g.w*.92)});
  await new Promise(res=>{(SRVSP.gw=SRVSP.gw||[]).push(res);if(!Sc.L.isConnected)return res();try{kitDialogue.play(Sc,{lines:srvspLines(c),box,onDone:()=>res()})}catch(e){console.error(e);res()}});
  await srvspNews(Sc,c,g);
  facts=c.staff.map(s=>({s,k:srvspKind(s)})).filter(x=>SRVSP_FACT[x.k]).map(x=>({key:"srvsp-"+x.s.sid,text:SRVSP_FACT[x.k](x.s.name),pri:1}));
 }catch(e){console.error("srvsp scene",e)}
 await new Promise(r=>{try{Sc?Sc.close(r):r()}catch(e){r()}});SRVSP.on=0;srvspModal(false);srvspRelease();
 try{if(facts.length&&typeof kitKnowMany==="function")kitKnowMany(facts)}catch(e){console.error(e)}
 try{showModal();render()}catch(e){}}
/* THE HOOK: the rule stays in srvRise; the scene follows it */
(function(){if(typeof srvRise!=="function")return;const r0=srvRise;srvRise=function(why){let c=null;try{c=srvspCap(why)}catch(e){console.error(e)}
 if(c)SRVSP.hold=1;const out=r0.apply(this,arguments);
 try{if(c&&S&&S.srv&&S.srv.risen){/* the scene itself ends with the kit news rows (who now knows, law 6b) */
   srvspPlay(c)}else if(c)srvspRelease()}catch(e){console.error(e);srvspRelease()}
 return out};window.srvRise=srvRise})();
