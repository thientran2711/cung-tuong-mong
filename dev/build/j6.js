
/* rendering */
const RIMG=["rank-dap-ung","rank-thuong-tai","rank-quy-nhan","rank-tan","rank-phi","rank-quy-phi","rank-hoang-quy-phi","rank-hoang-hau"];
const SCIMG={vuon:"ngu-hoa-vien",thu:"ngu-thu-phong",dtd:"duong-tam-dien",tn:"tu-ninh-cung",kn:"khon-ninh-cung",rv:"phi-tan-cung",tyv:"thai-y-vien",ksp:"kinh-su-phong",lc:"lanh-cung"};
const AIMG={cam:"cam",ky:"ky",thi:"thi",hoa:"hoa",vu:"vu",y:"y-thuat"};
function ic(n,s){if(!n)return "";s=s||16;return `<img class="ic" src="img/${n}.webp" width="${s}" height="${s}" alt="" onerror="this.remove()">`}
function chip(t,cls){return `<span class="chip ${cls||""}">${t}</span>`}
/* warns when an act would drop Đức under the Hoàng hậu bar (40) */
function ducWarn(c){const t=ducWarnTxt(c);return t?`<span class="fx r"><b>${t}</b></span>`:""}
function render(){if(!S)return;const skS=skSnap();renderHUD();renderStage();renderPanel();$("next").disabled=S.dead||Q.length>0||!!S.mg;$("next").textContent=(S.buoi||0)>=B4L?"Sang ngày mới":"Sang buổi";if(!S.dead&&!Q.length&&!S.mg&&used>=BAL.time.khac&&!advLock){advLock=true;setTimeout(()=>{advLock=false;if(used>=BAL.time.khac&&!Q.length&&!S.dead)nextBuoi()},350)}
 document.querySelectorAll("#tabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===tab));
 if(Q.length&&$("modal").hidden)showModal();skKeep(skS);save()}
/* the text a HUD cell shows for a value (one hook for every writer of the cell: renderHUD, hudTween j11, k3Hud jk3); jkh makes Sức read "N/M" */
function hudFmt(k,v){return v}
function renderHUD(){if(typeof renderHud2==="function")renderHud2();$("me-n").textContent=S.name;$("me-r").innerHTML=ic(RIMG[S.rank],14)+rkName(S);$("me-d").textContent=`T${S.month}/${S.year} · ${TUAN[S.tuan]} · ${BUOI[hudClock().b]} · ${S.wx?S.wx.n:""} ${"●".repeat(hudClock().left)}${"○".repeat(Math.max(0,BAL.time.khac-hudClock().left))}`;
 $("me-p").innerHTML=mdH(pMe(),"sm");
 for(const k of ["bac","suc","sung","danh"]){const e=$("hud-"+k);e.querySelector("span").textContent=hudFmt(k,S[k]);const u=e.querySelector("u");if(u)u.style.width=S[k]+"%"}
 $("emp-p").innerHTML=mdH(pEmp(),"sm");$("emp-n").textContent=S.emp.era;const m=MOODS[S.emp.mood];$("emp-m").innerHTML=`<span class="${m[1]}">${m[0]}</span>`}
function renderStage(){const P=placeOf(S.place);try{if(S.visit&&typeof stageCapFix==="function")stageCapFix(S.visit)}catch(e){}$("stage").className="stage sc-"+P.sc;$("scimg").style.backgroundImage=SCIMG[P.sc]?`url(img/${SCIMG[P.sc]}.webp)`:"none";const ppl=curPeople();
 {const raw=S.visit&&S.visit.msg?S.visit.msg:P.d;const btns=(raw.match(/<button[\s\S]*?<\/button>/g)||[]).join("");const txt=raw.replace(/<button[\s\S]*?<\/button>/g,"").replace(/<[^>]+>/g,"");$("sc-t").innerHTML=`<h2><span class="rt1">${P.n}</span><span class="rmsg" title="${txt.replace(/"/g,"")}"> · ${txt}</span></h2>${btns}`}
 $("tokens").innerHTML=ppl.length?ppl.map((p,i)=>{const f=pFaceOf(p);
   if(p.kind==="hh")f.ini="Phượng";return `<button class="tok" data-p="${i}">${mdH(f)}<span class="tag">${p.name}</span></button>`}).join(""):`<p class="empty">Không có ai ở đây.</p>`;
 let pw="";if(popIdx!=null&&ppl[popIdx])pw=`<div class="pop pcpop">${popCard(ppl[popIdx],popIdx)}</div>`;
 $("popw").innerHTML=pw;kitFix($("popw"))}
function rvButtons(v,i){const dis=!can(BAL.actK)||!v.alive||v.out||S.dead;const b=(k,extra)=>{const a=ACT[k];if(!a||(a.kid&&!a.ok(S,v)))return"";const ok=a.ok(S,v),o=a.o?actOdds(S,v,k):null;
  return `<button data-r="${i}" data-a="${k}" ${dis||!ok?"disabled":""}>${k==="poison"||k==="kpoison"?ic("doc",14):""}${a.n}<small>${[o!=null&&ok?word(oddsCl(o))+lotTag(ACTDOM[k]):"",a.xw&&ok?a.xw(S,v):"",fmt((typeof actCSee==="function"?actCSee(k,a.c):a.c)),!ok&&a.x?a.x:ok&&a.x?a.x:"",ok&&a.kem?"kèm ngay: "+a.kem:""/* EV-FACE-C-FIX: the act's either-way side effect (a.kem) */].filter(Boolean).join(" · ")||"không tốn"}</small></button>`};
 if(sameHouse(S,v))return `<p class="past">${houseLine(v,"ngươi")}: không thể lấy lòng hay ra tay.</p>`;let h=`<p class="past" style="margin:2px 0">${together(S,v)?"Đang cùng chỗ với nàng":`Không cùng chỗ: phải sai người đi (khó hơn; việc hại: kẻ đi bị bắt, khai ra ngươi: ${chanceW(confessRisk(bestSent(S)))})`}</p><div class="rbtn">${["spy","ally","gift","rumor","bribe","block","frame","poison","accuse","vp","plant","musk","catswap","ksab","kpoison","pond","kframe","takeaway"].map(k=>b(k)).join("")}</div>`;
 if(S.rank>=7)h+=`<div class="rbtn"><button data-e="${i}" data-k="judge" ${dis||!chOK(S,v)?"disabled":""}>Định tội<small>${chOK(S,v)?"theo chứng cứ":chNeedTxt(S,v)}</small></button><button data-e="${i}" data-k="conf" ${dis?"disabled":""}>Tịch thu trang sức<small>nàng thù -20</small></button><button data-e="${i}" data-k="reward" ${dis||S.bac<-BAL.tw.reward.bac?"disabled":""}>Ban thưởng<small>Bạc ${BAL.tw.reward.bac} · ${pvQuy(v,BAL.tw.g.reward[0],"thiện cảm")}</small>
</button>${v.confined?`<button data-e="${i}" data-k="pardon" ${dis?"disabled":""}>Ân xá<small>hết cấm túc</small></button>`:""}</div>`;
 return h}
/* KIT TAB MODE (design-scale p2): every .game class that depends on the open tab. Reset before EVERY panel render; the renderer of the open
   tab sets its own (j6 cardtab, j38 maptab, jhc/jht/j72 cardtab). Was: each renderer set only its class, so a renderer that short-circuits the
   chain (jhc Hậu cung, jht, j72, j42, jkc) left the previous tab's class on — Dư đồ → Hậu cung kept .maptab (full-width panel, stage hidden). */
const KIT_TABMODE=["maptab","cardtab"];
function renderPanel(){try{const gm=document.querySelector(".game");if(gm)gm.classList.remove(...KIT_TABMODE);renderPanel0()}catch(e){console.error(e);const el=$("panel");el.innerHTML=`<p class="past">Mục này đang lỗi, ngươi chọn mục khác.</p>`}}
function renderPanel0(){const el=$("panel");let h="";faceInit();const gm=document.querySelector(".game");if(gm)gm.classList.toggle("cardtab",["rv","kid","staff","court","men"].includes(tab));
 if(tab==="act"){const pr=S.preg&&!S.pregUnk?pregTxt(S):`Có thai trong năm: <b>${seasonConcW()}</b>`;
   h=`<div class="cards">${deck.map(cardH).join("")}</div>`}
 if(tab==="go")h=mapHTML();
 if(tab==="rv")h=rvTabHTML();
 if(tab==="kid"){const hl=S.heir?(S.heir.v?`Thái tử: ${S.heir.k.name}, con của ${S.heir.v.name}.`:`<span class="g">Con ngươi, ${S.heir.k.name}, là Thái tử.</span>`):"Chưa lập Thái tử. Hoàng tử từ 6 tuổi mới được xét.";
   h=kidTabHTML(hl)}
 if(tab==="art")h=artTabHTML();
 if(tab==="story"){const s=STORY[S.origin.k];if(s.calc)S.st.step=s.calc();
   h=`<div class="story"><h3>${s.t}</h3><p style="margin:0 0 4px">${s.goal}</p><p style="margin:0"><b>${typeof lab67==="function"&&lab67()||`Bước ${S.st.step}/${s.n}`}</b> · ${S.st.done===1?`<span class="g">Thành: ${S.st.tag}</span>`:S.st.done===-1?`<span class="r">Bại: ${S.st.tag}</span>`:s.hint()}</p></div>`;
   h+=S.rank>=7?`<div class="req"><h3>Ngươi là Hoàng hậu</h3>Đưa con mình lên ngôi để thành Hoàng thái hậu.</div>`:S.out?`<div class="req"><h3>Lãnh cung</h3>Không bàn chuyện sắc phong. Được minh oan thì phục vị ${RANKS[Math.max(0,Math.min(6,S.coldRank||0))].n} (hoặc thấp hơn một bậc).</div>`:`<div class="req"><h3>Điều kiện sắc phong ${RANKS[S.rank+1].n}</h3>${kitReqRows(promoReq())}<span class="past">Ngôi Hoàng hậu về sau cần: ngôi bỏ trống, có hoàng tử và Thái hậu ${hhThNeed(true)} (không con trai: Thái hậu ${hhThNeed(false,has("hieuthao"))}), và <b class="${S.duc>=hhNeed(S).duc?"g":"r"}">Đức ${S.duc} (cần ${hhNeed(S).duc})</b> (mẹ Thái tử chỉ cần ${BAL.hhDucHeir}). Khi ngôi trống, Hoàng thượng chọn trong những người đủ điều kiện (nặng ở hoàng tử, Thái hậu, Danh).</span><br><span class="past">Đủ điều kiện thì được dự khảo hạch tấn phong; đỗ thì có thánh chỉ. ${typeof promoRuleTxt==="function"?promoRuleTxt():""}</span></div>`}
 if(tab==="inv")h=invHTML();
 if(tab==="rel")h=relHTML();
 if(tab==="staff")h=staffTabHTML();
 if(tab==="fac")h=facHTML();
 if(tab==="log")h=`<h3>Nhật ký</h3><div class="logs">${S.logs.map(x=>{const v=rivals.find(r=>x.includes(r.name));return `<div>${v?mdH(pv(v),"xs"):x.includes("Hoàng thượng")?mdH(pEmp(),"xs"):""}${x}</div>`}).join("")||"<div>Chưa có gì.</div>"}</div>`+pastHTML();
 const same=el.dataset.tab===tab&&el.dataset.pg===String(PG[tab]),keep=el.dataset.tab===tab?el.scrollTop:0,rc=el.querySelector(".pcr"),rk=same&&rc?rc.scrollTop:0,lc=el.querySelector(".pcl"),lk=same&&lc?lc.scrollTop:0;el.innerHTML=h;el.dataset.tab=tab;el.dataset.pg=String(PG[tab]);kitFix(el);panelScrollKeep(el,keep,rk,lk)}
/* oi-render: the panel keeps its scroll place after a redraw. Setting scrollTop right after innerHTML forced a full layout of the new panel,
   and the card fixes after it (kitFix, kaNorm) changed the panel again, so the next read laid it all out a second time. Inside a render the
   scroll is set once when the outermost render returns (jlag2 renderAfter, same task, before the frame); outside a render, at once.
   Every panel renderer (j6, j42, j72, jhc, jht, jkc) uses this one helper. */
function panelScrollKeep(el,keep,rk,lk){const t0=Date.now();const f=()=>{if(!el.isConnected)return;skHold(el,keep,null,t0);if(rk!=null){const r2=el.querySelector(".pcr");if(r2)skHold(r2,rk,null,t0)}if(lk!=null){const l2=el.querySelector(".pcl");if(l2)skHold(l2,lk,null,t0)}};
 (window.renderAfter||((k,g)=>g()))("pscroll",f)}
/* review/scroll-keep (owner 29/11 18:12Z, iPad: «Bên tab hành sự tôi đang kéo xuống xem mấy nút ở dưới thì cứ bị giựt ngược lên hàng đầu lại»).
   ROOT (dev/test/scroll-keep-probe.js): panelScrollKeep set the kept scrollTop ONCE at the end of the render, but the renderPanel wrappers after
   renderPanel0 (k3CatTabs hides the off-category cards, kitPane re-adds .kpane / its bar) leave #panel SHORT for a moment, so the scroll was clamped
   (bottom 684 → 0 on a short deck = «lên hàng đầu»; ~600 px up on a long one) and stayed there when the cards grew back. Every full render() did it,
   and on a slow line the portraits landing one by one (j39 PORK / j73 KPORK → kitRenderSoon) made renders while she was scrolling.
   FIX (LAW 11, the whole family): (1) skHold — a kept scroll is set again in the next frames (rAF ×2, 150 / 400 / 800 / 1500 / 2500 ms: a slow device builds the chip row late) while the content
   grows back; it stops at once when she touches / wheels / presses a key after the capture, or when other code moved it on purpose (a tab reset,
   scrollIntoView, a jump to the newest log line: explicit writes are stamped, see SKD below). (2) skSnap / skKeep — render() keeps EVERY scroller she has scrolled (any
   element that fired a scroll event: the panel, .pcr / .pcl, card lists, hands, person lists, logs, chip rows, the dialog body #mb, stage strips),
   found again by its path under the nearest id; panel scrollers only while tab + page are the same, dialog scrollers only while the same dialog
   (Q[0]) is open. (3) skBusy — picture landings (kitRenderSoon) wait until she has not touched / scrolled for a moment (j39). */
const SKP={t:0,s:0,own:0,set:new Set()};
["touchstart","touchmove","wheel","pointerdown","keydown"].forEach(ev=>addEventListener(ev,()=>{SKP.t=Date.now()},{capture:true,passive:true}));
addEventListener("scroll",e=>{const el=e.target;if(el&&el.nodeType===1)SKP.set.add(el);if(Date.now()-SKP.own>120)SKP.s=Date.now()},{capture:true,passive:true});
function skBusy(){const n=Date.now();return n-SKP.t<1500||n-SKP.s<700}
window.skBusy=skBusy;
function skSig(e){return e.tagName+"."+(e.classList[0]||"")}
function skPath(el){const P=[];let e=el;while(e&&!e.id){const p=e.parentElement;if(!p||p===document.body||p===document.documentElement)return null;const g=skSig(e);let i=0;for(const c of p.children){if(c===e)break;if(skSig(c)===g)i++}P.unshift([g,i]);e=p}return e&&e.id?{id:e.id,P}:null}
function skFind(k){let e=document.getElementById(k.id);for(const [g,i] of k.P){if(!e)return null;let n=0,f=null;for(const c of e.children){if(skSig(c)===g){if(n===i){f=c;break}n++}}e=f}return e}
/* who else moves a scroller: every explicit scrollTop / scrollLeft write and scrollTo / scrollBy / scrollIntoView call is stamped (the keeper's own
   writes go through the raw setter, unstamped), so a hold tells a clamp (content short for a moment) from a move on purpose and never fights it */
const SKD=Object.getOwnPropertyDescriptor(Element.prototype,"scrollTop"),SKL=Object.getOwnPropertyDescriptor(Element.prototype,"scrollLeft");
try{Object.defineProperty(Element.prototype,"scrollTop",{get:SKD.get,set(v){this.__skSet=Date.now();this.__skV=[+v,this.__skV?this.__skV[1]:null];SKD.set.call(this,v)},configurable:true,enumerable:SKD.enumerable});
 Object.defineProperty(Element.prototype,"scrollLeft",{get:SKL.get,set(v){this.__skSet=Date.now();this.__skV=[this.__skV?this.__skV[0]:null,+v];SKL.set.call(this,v)},configurable:true,enumerable:SKL.enumerable});
 ["scrollTo","scroll","scrollBy"].forEach(m=>{const f=Element.prototype[m];if(f)Element.prototype[m]=function(){this.__skSet=Date.now();this.__skV=null;return f.apply(this,arguments)}});
 /* scrollIntoView stamps only the scrollers it really moved (an instant one: compared right after; a smooth one: every ancestor), so a chip
    row bringing its selected chip into view never stops the hold of the list around it */
 const fi=Element.prototype.scrollIntoView;if(fi)Element.prototype.scrollIntoView=function(o){const A=[];for(let a=this.parentElement;a;a=a.parentElement)A.push([a,a.scrollTop,a.scrollLeft]);
  const r=fi.apply(this,arguments);const n=Date.now(),sm=o&&typeof o==="object"&&o.behavior==="smooth";A.forEach(([a,t,l])=>{if(sm||a.scrollTop!==t||a.scrollLeft!==l){a.__skSet=n;a.__skV=null}});return r}}catch(e){}
function skHold(el,top,left,t0,k){let done=false;const ap=()=>{if(done)return;if((!el||!el.isConnected)&&k){const e2=skFind(k);if(e2)el=e2}/* a row drawn again after the render, or only later (k3CatTabs builds the Hành sự chip row ~¼ s after): found by its path */
  if(!el||!el.isConnected){if(SKP.t>t0)done=true;return}if(SKP.t>t0){done=true;return}if((el.__skSet||0)>t0){const v=el.__skV;/* another keeper writing the SAME place is no move on purpose */if(!v||(top!=null&&v[0]!=null&&Math.abs(v[0]-top)>1)||(left!=null&&v[1]!=null&&Math.abs(v[1]-left)>1)||(v[0]==null&&v[1]==null)){done=true;return}}
  const mt=el.scrollHeight-el.clientHeight,ml=el.scrollWidth-el.clientWidth;SKP.own=Date.now();
  if(top!=null&&Math.abs(el.scrollTop-Math.min(top,Math.max(0,mt)))>1)SKD.set.call(el,top);if(left!=null&&Math.abs(el.scrollLeft-Math.min(left,Math.max(0,ml)))>1)SKL.set.call(el,left)};
 ap();requestAnimationFrame(()=>{ap();requestAnimationFrame(ap)});[150,400,800,1500,2500].forEach(ms=>setTimeout(ap,ms))}
function skScope(el){if(el.closest("#modal"))return"m";if(el.closest("#panel"))return"p";return"o"}
function skSnap(){const L=[];try{const q0=typeof Q!=="undefined"?Q[0]:null,pk=typeof tab!=="undefined"?tab+"|"+(typeof PG!=="undefined"?PG[tab]:""):"";
 for(const el of SKP.set){if(!el.isConnected){SKP.set.delete(el);continue}const top=el.scrollTop,left=el.scrollLeft;if(!top&&!left)continue;const k=skPath(el);if(!k)continue;L.push({el,k,top,left,sc:skScope(el)})}
 return {L,q0,pk,t0:Date.now()}}catch(e){return{L:[]}}}
function skKeep(sn){if(!sn||!sn.L||!sn.L.length)return;const f=()=>{try{const q0=typeof Q!=="undefined"?Q[0]:null,pk=typeof tab!=="undefined"?tab+"|"+(typeof PG!=="undefined"?PG[tab]:""):"";
 for(const x of sn.L){if(x.sc==="p"&&pk!==sn.pk)continue;if(x.sc==="m"&&q0!==sn.q0)continue;skHold(x.el.isConnected?x.el:skFind(x.k),x.top,x.left,sn.t0,x.k)}}catch(e){}};
 (window.renderAfter||((k,g)=>g()))("skeep",f)}
function showSelf(){Q.unshift({t:S.name,cls:"pcm",h:selfCardHTML()});showModal()}
function showEmp(){Q.unshift({t:empNm(),cls:"pcm",h:empCardHTML()});showModal()}

/* save / load: three slots */
let SLOT=1;const SK=n=>"hclh-save-v2-"+n;
/* save-growth (d): ONE sync codec for every big browser store of a life (save slots, co-op week copy, guest copy).
   LZ77 on UTF-16 code units (64 k window), bit-packed 15 bits per char into U+0020..U+801F (no surrogates, no control chars,
   safe for every browser's localStorage). Stored form "CTMZ" + length (2 chars) + stream. Anything else (old saves = plain JSON)
   is returned unchanged by slotDec, so every old save still loads. */
const SLOTZ="CTMZ";
function slotEnc(s){
 const n=s.length;let out=new Uint16Array(Math.ceil(n*17/15/4)+64),o=0,acc=0,nb=0;
 const put=(v,bits)=>{acc=(acc<<bits)|v;nb+=bits;if(nb>=15){nb-=15;if(o>=out.length){const t=new Uint16Array(out.length*2);t.set(out);out=t}out[o++]=32+((acc>>>nb)&0x7fff);acc&=(1<<nb)-1}};
 const W=65536,M=W-1,head=new Int32Array(W).fill(-1),prev=new Int32Array(W),MAXL=259,MINL=4;
 const hash=i=>(Math.imul((s.charCodeAt(i)<<5)^(s.charCodeAt(i+1)<<3)^(s.charCodeAt(i+2)<<1)^s.charCodeAt(i+3),-1640531535)>>>16);
 put(n>>>15&0x7fff,15);put(n&0x7fff,15);
 let ls=0,ll=0;
 const flush=()=>{while(ll>0){const m=ll>128?128:ll;put(0,1);put(m-1,7);for(let j=0;j<m;j++){const c=s.charCodeAt(ls+j);if(c<128)put(c,8);else{put(1,1);put(c>>>8,8);put(c&255,8)}}ls+=m;ll-=m}};
 let i=0;
 while(i<n){let bl=0,bd=0;
  if(i+MINL<=n){const h=hash(i);let p=head[h],t=16;prev[i&M]=p;head[h]=i;
   while(p>=0&&i-p<W&&t-->0){if(s.charCodeAt(p+bl)===s.charCodeAt(i+bl)){let l=0;const mx=n-i<MAXL?n-i:MAXL;while(l<mx&&s.charCodeAt(p+l)===s.charCodeAt(i+l))l++;if(l>bl){bl=l;bd=i-p;if(l>=mx)break}}const q=prev[p&M];if(q>=p)break;p=q}}
  if(bl>=MINL){if(ll)flush();put(1,1);put(bl-MINL,8);put((bd-1)>>>8,8);put((bd-1)&255,8);
   /* a long match: index only its first and last few positions (speed; the ratio hardly moves) */const e=i+bl,e1=bl>64?i+4:e;for(let k=i+1;k<e1&&k+MINL<=n;k++){const h=hash(k);prev[k&M]=head[h];head[h]=k}if(e1<e)for(let k=e-3;k<e&&k+MINL<=n;k++){const h=hash(k);prev[k&M]=head[h];head[h]=k}i=e;ls=i}
  else{if(!ll)ls=i;ll++;i++}}
 flush();if(nb>0)put(0,15-nb);
 let r=SLOTZ;for(let k=0;k<o;k+=8192)r+=String.fromCharCode.apply(null,out.subarray(k,Math.min(o,k+8192)));return r}
function slotDec(z){
 if(typeof z!=="string"||z.slice(0,4)!==SLOTZ)return z;
 let zi=4,acc=0,nb=0;const L=z.length;
 const get=bits=>{while(nb<bits){if(zi>=L)throw new Error("slotDec: short");acc=(acc<<15)|(z.charCodeAt(zi++)-32);nb+=15}nb-=bits;const v=(acc>>>nb)&((1<<bits)-1);acc&=(1<<nb)-1;return v};
 const n=get(15)*32768+get(15),out=new Uint16Array(n);let o=0;
 while(o<n){if(get(1)===0){const m=get(7)+1;if(o+m>n)throw new Error("slotDec: run");for(let j=0;j<m;j++){const c=get(8);out[o++]=c<128?c:((c&127)<<9|get(9))}}
  else{const l=get(8)+4,d=(get(8)<<8|get(8))+1;if(d>o||o+l>n)throw new Error("slotDec: ref");for(let j=0;j<l;j++,o++)out[o]=out[o-d]}}
 let r="";for(let k=0;k<n;k+=8192)r+=String.fromCharCode.apply(null,out.subarray(k,Math.min(n,k+8192)));return r}
/* every reader/writer of a big life store goes through these two (j6 save/loadSlot, j16 Sổ › export/import, jcloud rawSlot/writeSlot,
   jcoopworld week copy, jcoopthine guest copy); the text handed around (cloud, export code, hash) stays the plain JSON */
function slotGet(k){let r=null;try{r=localStorage.getItem(k)}catch(e){return null}if(r==null)return null;try{return slotDec(r)}catch(e){console.error("slotDec",k,e);return null}}
/* flight-save (FLIGHT-OFFLINE A2, owner flight 29/11): a sổ written by an OLD build (plain JSON, up to ~5.2 M chars) stays plain until that very
   sổ is saved again — an untouched old Ô 2/3 or an old co-op copy kept the site store full, so EVERY new write of the life she plays was refused.
   When a write is refused, every OTHER big plain store (sổ slots, co-op week copy, guest copies) is packed in place — lossless: written only when
   slotDec(packed) gives back the exact text — and the write is tried once more. Nothing is ever dropped. */
const SLOTBIG=k=>/^hclh-save-v2-\d+$|^ctm-coop-wk$|^ctm-thin-e:/.test(k);
function slotRepack(skip){let n=0;try{const ks=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k!==skip&&SLOTBIG(k))ks.push(k)}
 for(const k of ks){try{const v=localStorage.getItem(k);if(!v||v.length<4096||v.slice(0,4)===SLOTZ)continue;JSON.parse(v);const z=slotEnc(v);if(z.length>=v.length||slotDec(z)!==v)continue;localStorage.setItem(k,z);n++}catch(e){}}}catch(e){}return n}
function slotPut(k,json){if(json==null){localStorage.setItem(k,json);return}const z=slotEnc(json);try{localStorage.setItem(k,z)}catch(e){if(!slotRepack(k))throw e;localStorage.setItem(k,z)}}
window.slotRepack=slotRepack;
window.slotGet=slotGet;window.slotPut=slotPut;window.slotEnc=slotEnc;window.slotDec=slotDec;
function ser(){const rs=new Set(rivals),ks=new Set(allKids().map(x=>x[0]));
 const walk=(o,top)=>{if(o===null||typeof o!=="object")return o;if(!top&&rs.has(o))return{$r:o.id};if(!top&&ks.has(o))return{$k:o.name};
  if(Array.isArray(o))return o.map(x=>walk(x,false));const r={};
  for(const k in o){const v=o[k];if(typeof v==="function"||k==="origin")continue;r[k]=(k==="kids"&&Array.isArray(v))?v.map(x=>walk(x,true)):walk(v,false)}return r};
 return{v:6,b4:1,buoi:S.buoi||0,ok:S.origin.k,S:walk(S,true),R:rivals.map(x=>walk(x,true)),rid,tab,used,P:serQ(),at:Date.now()}}
function deser(d){trMigrate(d);rivals=d.R;rid=d.rid;S=d.S;S.origin=originByKey(d.ok)||originByKey("tt")/* F-ORIGIN-NULL: a key that resolves to nothing (missing / unknown) = the same fallback origStartRow uses; the save then keeps tt */;saveFill();/* a country branch (old "bd" saves: Bắc Địch branch of hòa thân) resolves too */
 const kid=n=>allKids().map(x=>x[0]).find(k=>k.name===n)||null;
 const fix=o=>{if(!o||typeof o!=="object")return o;if(o.$r!=null&&Object.keys(o).length===1)return rivals.find(v=>v.id===o.$r)||null;if(o.$k!=null&&Object.keys(o).length===1)return kid(o.$k);
  for(const k in o)o[k]=fix(o[k]);return o};
 for(const k in S)if(k!=="kids")S[k]=fix(S[k]);
 tab=d.tab||"act";used=d.used||0;popIdx=null;popMsg="";
 const vk=S.visit&&S.visit.k;if(d.v<3||!vk||vk==="home"||placeOf(vk).k!==vk||!Array.isArray(S.visit.people)){S.visit={k:"home",people:homePeople(),talked:false};S.place="home"}else S.place=vk;
 if(d.v<3)S.mg=null;if(d.v<5){used=0;S.buoi=0}try{srvLad6()}catch(e){console.error(e)}/* maid-ladder-6: 5-rung save → 6 rungs (j14) */normAll();Q=deserQ(d.P||[])}
let SAVE_N=0;/* save-unseen-lists: counts the writes that really reached the slot (a wrapper that holds or drops a save never moves it: jqsave marks a buổi as written only when this moved) */
function save(){if(!S||quiet)return;try{if(S.dead)localStorage.removeItem(SK(SLOT));else{slotPut(SK(SLOT),JSON.stringify(ser()));SAVE_N++;saveOk("slot")}localStorage.setItem("hclh-slot",String(SLOT))}catch(e){if(!S.dead)saveBlocked()}}
/* robot10 E-FIX-3: a save the browser refuses (storage full / blocked) was dropped silently — her progress stopped being kept. ONE notice for
   EVERY save writer (j6 save, jcloud writeSlot, co-op jcoopworld snapSave, jcoopthine guest copy; j16 Sổ › Ghi vào ô prints the same words): the kit notice, once */
/* save-fail-warn (MAIN 182, Foreman E 23:00Z: QuotaExceeded x540, «no warning»): the notice was told ONCE — kitNotice drops a repeat of the same
   line, so after its first chip (a few seconds, or less: the next notice of the step took the chip) every later refused write was silent. Now the
   chip is HELD (kit §42.2a hold: it stays under the top bar, other chips come and go and it comes back) and told again at every NEW buổi while
   the writes keep failing; dropped (+ one write without it, so the sổ never keeps a stale «Không ghi được sổ») once a write reaches her slot again. */
/* save-fail-warn-r2 (reviewer): the failure is kept PER WRITER (slot / each cross-life store / co-op copies) with the buổi it failed in; a working
   write clears its own writer, a working SLOT write also clears writers refused in an EARLIER buổi (room again); the notice goes when none is left.
   (r1: any working write dropped it — a refused phúc duyên / kiếp write was gone within 300 ms, taken by the next slot autosave) */
let SB_K=null;const SB_SRC=new Map();const sbKey=()=>{try{return S&&typeof S==="object"?[S.year,S.month,S.tuan,S.buoi||0,S.name].join("."):"title"}catch(e){return ""}};
function saveBlocked(src){try{SB_SRC.set(src||"slot",sbKey());if(typeof window.kitNotice==="function"&&typeof CTM_WAIT==="object"&&CTM_WAIT.saveBlocked){const k=sbKey(),again=SB_K!==null&&k!==SB_K;SB_K=k;window.kitNotice({id:"saveBlocked",line:CTM_WAIT.saveBlocked,sticky:true,hold:true,again})}}catch(z){}}
function saveOk(src){if(!SB_SRC.size)return;src=src||"slot";SB_SRC.delete(src);if(src==="slot"){const k=sbKey();for(const [w,b] of SB_SRC)if(b!==k)SB_SRC.delete(w)}if(SB_SRC.size)return;SB_K=null;try{if(typeof window.kitNoticeDrop==="function"&&typeof window.kitNoticeList==="function"&&window.kitNoticeList().some(x=>x.id==="saveBlocked")){window.kitNoticeDrop("saveBlocked");setTimeout(()=>{try{save()}catch(e){}},0)}}catch(z){}}
window.saveBlocked=saveBlocked;window.saveOk=saveOk;
function loadSlot(n){try{const d=JSON.parse(slotGet(SK(n))||"null");if(d&&d.S&&!Number.isFinite(d.S.rank)){const a=d.S.origin&&+d.S.origin.r;if(a)d.S.rank=a;else{const o=slotOrigR(d);if(o!==undefined)d.S.rank=o}}/* FLIGHT B 29/11: a rank saved as NaN (JSON null) made RANKS[null] throw at boot («Cửa cung chưa mở được»); repair to the origin rank */if(d&&d.v===2)d.P=[];/* v2: no pending choices; v2/v3 get items, stat blocks, records via normAll */
 return d&&d.v>=2&&d.v<=6?d:null}catch(e){return null}}
/* F-ONECORE-6: RANKS and ORIGINS live in BAL.tbl (jbal.js). The boot call below (index 26) draws the title before they exist: slotOrigR leaves a NaN rank open
   (ReferenceError only) and slotRkN leaves a mark for sổ n; slotRkFill writes the word from a fresh loadSlot (repaired then) as soon as the script has run
   (a microtask, before the first paint): the same text as before. Any other error still throws. */
function slotOrigR(d){try{return +(((typeof originByKey==="function"&&originByKey(d.ok))||{}).r)||0/* F-RV21: no origin found = rank 0, as LIVE; only the TDZ leaves it open */}catch(e){if(e instanceof ReferenceError)return undefined;throw e}}
function slotRkFill(){document.querySelectorAll("[data-rkn]").forEach(e=>{const p=e.parentNode,d=loadSlot(+e.dataset.rkn);e.replaceWith(d?RANKS[d.S.rank].n:"");if(p)p.normalize()})}
function slotRkN(r,n){try{return RANKS[r].n}catch(e){if(!(e instanceof ReferenceError))throw e;queueMicrotask(slotRkFill);return `<i data-rkn="${n}"></i>`}}
function showTitle(){const T=$("title");const L=[1,2,3].map(n=>{const d=loadSlot(n);
  if(!d)return `<div class="slot"><b>Ô ${n}</b><span class="past">Trống</span><button class="main" data-new="${n}">Bắt đầu kiếp mới</button></div>`;
  const s=d.S;return `<div class="slot"><b>Ô ${n}: ${s.name}</b><span class="past">${slotRkN(s.rank,n)} · năm ${s.year}, tháng ${s.month}, ${TUAN[s.tuan]}</span><div class="srow"><button class="main" data-load="${n}">Tiếp tục kiếp này</button><button class="btn" data-new="${n}" data-ask="1">Kiếp mới</button></div></div>`}).join("");
 $("slots").innerHTML=L;T.hidden=false;const f=T.querySelector("button");if(f)f.focus({preventScroll:true})}
$("slots").onclick=e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.load){const d=loadSlot(+b.dataset.load);if(!d)return;SLOT=+b.dataset.load;try{if(typeof kmReset==="function")kmReset()}catch(e){}quiet=true;d.tab="act";/* owner 16/11: entering the game always opens her room (Hành sự), never the last tab */try{deser(d)}finally{quiet=false}/* save-year-rollback: a throw in a load step never leaves quiet on (no save would be written for the rest of the life) */$("title").hidden=true;deal();showModal();render();if(S.mg)resumeMG();return}
 /* OB-M3UI (fault 3, SYSTEM act, OD 24/11 ~08:40Z keeps system confirms): a new life over a sổ that holds one = the ONE kit confirm (kitConfirm), not a «Chắc chắn?» second tap */
 if(b.dataset.new){if(b.dataset.ask==="1"){kitConfirm({title:"Bỏ kiếp trong sổ này?",lines:["Kiếp đang ghi trong sổ này sẽ mất, không lấy lại được."],yes:"Bắt đầu kiếp mới",no:"Thôi",onYes:()=>{setTimeout(()=>{try{b.dataset.ask="2";b.click()}catch(x){console.error(x)}},0)}});return}
  /* OB-M3UI-sololh (law 6c, nothing vanishes): a LIVING life that is already «trọn» (S.kpTron, no nghiệp) and is overwritten here still gets its Sổ luân hồi row «Bỏ ngang»;
     an unfinished life is written by jkiep (with its nghiệp), a dead one was written at death */
  if(b.dataset.ask==="2"){try{const d=loadSlot(+b.dataset.new),s=d&&d.S;if(s&&!s.dead&&s.kpTron&&typeof lifeLog==="function"){const p=lifeLog();p.unshift({n:s.name,o:((typeof originByKey==="function"&&originByKey(d.ok))||{}).n||(s.origin&&s.origin.n)||""/* a save keeps the origin KEY (d.ok), not S.origin */,r:(m=>m>=7?"Hoàng hậu":RANKS[m].n)(Math.max(s.rank||0,s.maxRank||0)),age:s.age,y:s.year,kids:(s.kids||[]).filter(k=>k.alive).length,fc:s.fc||"",f:"Bỏ ngang",foes:[]});store.set("cung-luanhoi",p.slice(0,40))}}catch(x){console.error(x)}}
  SLOT=+b.dataset.new;$("title").hidden=true;start()}};

/* wiring */
$("panel").onclick=e=>{const b=e.target.closest("button");if(!b||b.disabled)return;const d=b.dataset;
 if(d.pg){PG[d.pg]=+d.pi;renderPanel();const on=$("panel").querySelector(".pface.on");if(on)on.scrollIntoView({block:"nearest",inline:"nearest"});return}
 if(d.i!==undefined)act(+d.i);else if(d.r!==undefined)doAct(+d.r,d.a);else if(d.e!==undefined)empAct(+d.e,d.k);else if(d.it)itemAct(d.it,+d.ix);else if(d.inv)invAct(d.inv);else if(d.go)walkGo(d.go);else if(d.sv)servAct(d.sv,+d.sid);else if(d.cv)courtAct(d.cv,d.ck);else if(d.hire==="any"){if(!hireWhy())hireCard("any")}else if(d.hire){const ci=d.hire==="maid"?0:1;if(S.bac>=BAL.house.hireBac&&roomFor(d.hire)&&hhHas(S)[ci]<capOf(S)[ci]){apply({bac:-BAL.house.hireBac});S.staff.push(mkServ(d.hire));render()}}else if(d.plantsv){pushDil(mkP("plantsv"),"Cài người");render()}else if(d.fa)facAct(d.fa,d);else if(d.rec)recommend(+d.rec);else if(d.smaid)searchMaids();else if(d.relot)reLot(false);else if(d.rel){relSel=isNaN(+d.rel)?d.rel:+d.rel;render()}else if(d.art)lesson(d.art);else if(b.id==="master")hireMaster()};
$("stage").onclick=e=>{const b=e.target.closest("button");if(!b)return;
 if(b.id==="popx"){popIdx=null;popMsg="";renderStage();return}
 if(b.dataset.p!==undefined){popIdx=+b.dataset.p;popMsg="";renderStage();return}
 if(b.dataset.o!==undefined&&!b.disabled)talk(+b.dataset.o)};
$("tabs").onclick=e=>{const b=e.target.closest("button");if(!b)return;tab=b.dataset.tab;render()};
$("modal").onclick=e=>{const b=e.target.closest("button");if(!b||b.disabled)return;if(b.id==="mclose")closeModal();else if(b.dataset.m!==undefined)chooseM(+b.dataset.m)};
/* SANGBUOI-HELD r2: the button calls the GLOBAL nextBuoi at tap time = the outermost wrapped chain (every module's nextBuoi wrapper), the same as the khắc-spent auto-advance; wired here before any wrapper, so a bare reference would skip them all */
$("next").onclick=()=>nextBuoi();$("me").onclick=()=>{if(!S.dead&&!Q.length)showSelf()};$("emp").onclick=()=>{if(!S.dead&&!Q.length)showEmp()};
$("menu").onclick=()=>{if(Q.length&&!S.dead)return;save();showTitle()};
try{const H=window.claude&&window.claude.hot;if(H){if(typeof H.snapshot==="function")H.snapshot(()=>S&&!S.dead?ser():null);if(typeof H.ready==="function")H.ready()}}catch(e){}
(()=>{let s=1;try{s=+localStorage.getItem("hclh-slot")||1}catch(e){}SLOT=s;showTitle()})();
