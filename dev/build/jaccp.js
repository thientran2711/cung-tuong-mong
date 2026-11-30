/* ================= jaccp: ACCUSE-PLAQUE (owner 29/11 ~20:31Z iPad ipad-toco-nochung.jpg «Không báo là tội nào bao nhiêu chứng cứ thì sao tố cáo»; MAIN 206 order, review/accuse-plaque) =================
   RULING (OD 29/11 ~20:31Z): every accuse / tố / hặc choice shows, BEFORE she picks: the crime, proofs held vs needed («Chứng cứ 1/2»), the odds word, Tốn and the
   Mất if it fails; no proof at all → the plaque says so and offers the road to gather it (dò la / tai mắt) instead of a blind accuse. Whole family (law 11).
   ONE data point, every host: the accuse doors (jdoor P11 «Tố cáo»: Tố giác · Tố xa xỉ · Hặc ăn mặc sai phẩm; P13 «Quyền Hoàng hậu»: Xử tội) are built by ONE
   card source, PEND.door (pop-up hand, ring / stage thẻ lụa, Hậu cung card door). This wrapper only ADDS to each accuse row:
   (1) the crime in the title («Tố giác · tội hạ độc») — the crime she is closest to, jaccr accrNeed (jcharge chReady / chChase; law 4, nothing re-computed);
   (2) a FACT TAG (KIT §98.1h K-PLAQUE-FACT, `.kptag` in the card title): «Chứng cứ M/N» (+ «Nhân chứng X/W» for nặng / tử tội; numbers = jcharge chNeed /
       chHave / chWitNeed / chWit), green when enough, red when short; Tố xa xỉ / Hặc ăn mặc sai phẩm = what she saw (jdress xxCause / j92 wdCause): «Chứng cứ: đã thấy».
       The card shows it in its title; kitPick shows it on the CLOSED plaque and the card's own Mất / Bại row on the lifted line (odds · Tốn · Mất);
   (3) NO proof → «Chưa có chứng cứ»; Tố giác / Xử tội closed with that reason (kitPick §98.1d shows it on tap); Tố xa xỉ / Hặc keep their own lock (a tip or a guess may
       still accuse, jshelf owner (d) — law 16), the tag still says she holds no proof;, and ONE navigation row «Dò la tìm chứng cứ» (nav:1, §6.2m)
       opens her «Dò la» door on the same person (jdoor P5: Dò la · Mua chuộc tai mắt — the existing acts, their own price and odds).
   (4) Hành sự «Tố giác» card (jaccr accrCard): its line names the proof count too. Draws nothing of its own. ===================================== */
(function(){
const ACCP={doors:["P11","P13"],route:"P5"};window.ACCP=ACCP;
const T=h=>String(h==null?"":h).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
/* the fact tag: kit .ef chips by meaning (g enough · r short), the separator dot travels with the next part (KIT §98.1 kitFocus.sub convention) */
function tagHTML(P){return `<span class="kptag">${P.map((p,i)=>`${i?" ":""}<span class="ef ${p[0]}">${i?'<i class="ksepd">· </i>':""}${p[1]}</span>`).join("")}</span>`}
ACCP.tag=tagHTML;
/* the facts behind one accuse row of consort v (null = not an accuse row) */
function fact(v,n){const t=T(n).replace(/\s·\s(nhẹ|vừa|nặng)$/,"");
 if(/^(Tố giác|Xử tội|Định tội theo chứng cứ|Trình Hoàng hậu)/.test(t)){if(typeof accrNeed!=="function")return null;const N=accrNeed(v);
  const crime=N.c&&typeof chTW==="function"?chTW(N.c,N.have>0?chTierBy(S,v,N.c):null).replace(/^tội /,""):""/* D-EVID-DOOR: «tội nhẹ», «tội nặng (tử tội)» — never «nhẹ (nhẹ)» *//* D-ACCUSE-TIER rule (1): the weight her proof carries (jcharge chTierAt) */;
  if(!N.c||(N.have<=0&&N.w<=0))return{crime,none:true,pf:{n:N.have|0,m:N.need|0,none:true}};
  const P=[[N.have>=N.need?"g":"r",`Chứng cứ ${N.have}/${N.need}`]];if(N.wn>0)P.push([N.w>=N.wn?"g":"r",`Nhân chứng ${N.w}/${N.wn}`]);return{crime,P,pf:{n:N.have|0,m:N.need|0,w:N.w|0,wm:N.wn|0}}}
 if(/^Tố xa xỉ/.test(t)){let c=null;try{c=typeof xxCause==="function"?xxCause(S,v):null}catch(e){}return c?{P:[["g","Chứng cứ: đã thấy"]],pf:{n:1,m:1,seen:true}}:{none:true,see:1,pf:{n:0,m:1,none:true}}}
 if(/^Hặc ăn mặc sai phẩm/.test(t)){let c=null;try{c=typeof wdCause==="function"?wdCause(S,v):null}catch(e){}return c?{P:[["g","Chứng cứ: đã thấy"]],pf:{n:1,m:1,seen:true}}:{none:true,see:1,pf:{n:0,m:1,none:true}}}
 return null}
ACCP.fact=fact;
/* for the ONE kit act card (KK93 review/kit-act-card, a.proof={n,m}): the proof count of an accuse act on consort v by act id
   (a:accuse · e:judge · a:trinhhh → the charge she is closest to; a:xx / a:vp → what she saw). null = not an accuse act. Numbers = jcharge (law 4). */
function accpProof(v,id){try{const k=String(id||"").replace(/^[ae]:/,"");if(!v)return null;
 if(["accuse","judge","trinhhh"].includes(k)){const N=accrNeed(v);const x=N.c&&typeof chTierBy==="function"?chTierBy(S,v,N.c):null,mo=N.c&&typeof chMore==="function"?chMore(S,v,N.c):null;
  return{n:N.have|0,m:N.need|0,w:N.w|0,wm:N.wn|0,crime:N.c&&typeof chName==="function"?chName(N.c).toLowerCase():"",x:x?punTierN(x):"",pen:x?chPenShort(v,N.c,S,x):"",up:mo?{k:mo.k,x:punTierN(mo.x)}:null,none:!N.c||(N.have<=0&&N.w<=0)}}/* D-ACCUSE-TIER: weight + penalty + next step for the one act card */
 if(k==="xx"||k==="vp"){let c=null;try{c=k==="xx"?xxCause(S,v):wdCause(S,v)}catch(e){}return{n:c?1:0,m:1,w:0,wm:0,crime:k==="xx"?"ăn mặc xa xỉ":"ăn mặc sai phẩm",none:!c,seen:!!c}}
 return null}catch(e){return null}}
window.accpProof=accpProof;
function who(pp){try{if(pp.r!=null)return typeof rivals!=="undefined"?rivals[pp.r]:null;const i=typeof doorIdx==="function"?doorIdx(pp):pp.i;const p=i>=0&&curPeople()[i];return p&&p.ref||null}catch(e){return null}}
/* the road to gather proof: her «Dò la» door on the same person, only when it has a row for her now */
function route(pp){try{const q=Object.assign({},pp,{k:ACCP.route});const d=PEND.door(Object.assign({},q));if(!d||!d.o||!d.o.some(o=>o&&o.n!=="Thôi"))return null;
  return{n:"Dò la tìm chứng cứ",nav:1,go:()=>{try{const r=DOOR.byK(ACCP.route);pushDil(mkP("door",q),r?r.n:"Dò la");render()}catch(e){console.error("accp route",e)}}}}catch(e){return null}}
(function(){if(typeof PEND!=="object"||typeof PEND.door!=="function")return;const P0=PEND.door;PEND.door=pp=>{const d=P0(pp);
 try{if(!d||!Array.isArray(d.o)||!pp||!ACCP.doors.includes(pp.k))return d;const v=who(pp);if(!v)return d;let none=false;
  for(const o of d.o){if(!o||o.nav||T(o.n)==="Thôi")continue;const f=fact(v,o.n);if(!f)continue;
   o.proof=f.pf/* act-card3 ONE RENDER: the facts as DATA for the kit act card (it draws them; the tag below stays for the kit option card title) */;const base=String(o.n);const cr=f.crime&&!/ tội /.test(T(base))?` · tội ${f.crime}`:"";
   if(f.none){none=true;o.n=`${base}${cr}${tagHTML([["r","Chưa có chứng cứ"]])}`;if(!o.off&&!f.see)o.off={why:"chưa có chứng cứ tội nào của nàng: sai người dò la trước"}/* Tố xa xỉ / Hặc on a tip or a guess stay open (jshelf owner (d): the inquiry settles the truth; law 16) — the tag says she holds no proof */}
   else o.n=`${base}${cr}${tagHTML(f.P)}`}
  if(none){const R=route(pp);if(R){const k=d.o.findIndex(o=>o&&T(o.n)==="Thôi");d.o.splice(k<0?d.o.length:k,0,R)}}}catch(e){console.error("accp door",e)}return d}})();
/* (4) the Hành sự «Tố giác» card names the proof count it rests on */
(function(){if(typeof accrCard!=="function")return;const c0=accrCard;accrCard=function(v,r){const a=c0.apply(this,arguments);try{const N=accrNeed(v);const w=N.wn>0?`, nhân chứng ${N.w}/${N.wn}`:"";
 a.t=String(a.t).replace(/^Đủ chứng cứ tội /,`Đủ chứng cứ (${N.have}/${N.need}${w}) tội `)}catch(e){}return a}})();
})();
