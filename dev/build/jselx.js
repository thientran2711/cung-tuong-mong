/* ================= jselx: NHẬP CUNG SELECTION — RULES CORE (SELSCENE-2, review/selection-scene) =================
   Owner rows (verbatim in dev/OWNER_DECISIONS.md, handover branch): 23/11 ~22:05Z..~23:47Z, 24/11 ~05:35Z (U2/U3/U4), ~05:40Z (ban hoa = the life
   ends, no outside road), ~05:50Z (every tú nữ scored by the SAME formula as her); brief dev/handover/briefs/M112-selection-scene.md ADD.6/18/19/22/23.
   PURE RULES (no display): the scene layer (KIT §93 + KK16 dialogue parts) calls these. Every number = BAL.selx (ONE CORE, law 4).
   - selxScore(p, marks): ONE score for her AND every tú nữ (law 1): base + Sắc/Đức/Tài + the three test marks (0..10: mini, dd, hx) + luck ±noise.
   - selxResult(place): {kept, step}: outside the top BAL.selx.yard.kept of the contest = BAN HOA; kept → step −1 / 0 / +1 by her PLACE (BAL.selx.placeStep).
   - selxRank(p, step, sac): her entry rank = origin rank + step, clamped [0, cap]; cap Tần (BAL.selx.cap); hòa thân roads cap Phi and their +1 needs
     Sắc ≥ BAL.selx.hoaThanSac (ADD.19), else the same rank.
   - selxNpcMarks(v, tests): a tú nữ's own marks: her art level at the mini-game, her nết vs the asking royal's value for đối đáp / hành xử.
   - selxGirls(): the other BAL.selx.yard.n − 1 tú nữ of this life (real people, law 6b; newRival + drawFace, own standing BAL.selx.npcRank).
   - selxContest(girls, herMarks): THE CONTEST (OD 24/11 ~06:15Z): every tú nữ AND her scored by the one formula on the same 3 tests, ranked; the top
     BAL.selx.yard.kept kept, the rest ban hoa — her included (not in the top = ban hoa = the life ends). Only the 3 tests count (OD ~06:20Z).
   - selxBanHoa(): HER ban hoa = a choice card (N22 e2-n22-closures): Về quê = the life ends (over, alive), short epilogue line by her origin, then a new life (existing over flow).
   - selxIntake(): tú nữ per intake (also j27 tuyenTu). selxRoomPlan(girls): lodging rooms of BAL.selx.room.perRoom, beds of perBed.
   New lives only (S.selx2); old saves untouched. */
const SELX_V=1;
function selxW(){return BAL.selx.w}
function selxBase(p){const W=selxW();p=p||S;return (W.base||0)+(W.sac||0)*(+p.sac||0)+(W.duc||0)*(+p.duc||0)+(W.tai||0)*(+p.tai||0)}
/* marks: {mini, dd, hx} each 0..10 (a missing test counts as the middle mark 5); luck: false = no noise (for the odds/preview and tests) */
function selxScore(p,m,luck){const W=selxW();m=m||{};const MK=BAL.selx.mark;const mk=k=>m[k]==null?MK.mid:Math.max(MK.lo,Math.min(MK.hi,+m[k]||0));/* law 4 (RV-SELX13 8): the mark scale from BAL */const n=BAL.selx.noise||0;
 return selxBase(p)+W.mini*mk("mini")+W.dd*mk("dd")+W.hx*mk("hx")+(W.imp||0)*mk("imp")/* first impression (SELSCENE-5, OD ~08:55Z): the royals' look, the same default for all */+(luck===false||!n?0:R(2*n+1)-n)}
function selxResult(place){const B=BAL.selx;if(!(place>=1&&place<=B.yard.kept))return{kept:false,step:null};return{kept:true,step:B.placeStep[place-1]}}
function selxHoaThan(k){return (BAL.selx.hoaThan||[]).includes(k||(S&&S.origin&&S.origin.k))}
/* E2-TUNU-ENTRY-2 (MAIN 220 RULING 01/12 20:35Z, VANPHONG §1 «Thân phận trước khi định phẩm»): HER word while her rank is not decided yet (rankStage "tunu":
   the identity card on «Vào cung ngay», the selection days, the audience before its answer) — a tú nữ is «Tú nữ» (BAL.rank.preN.tunu); a hòa thân princess
   holds no palace rank and is in no tú nữ contest: her ORIGIN title «Công chúa <nước>» (jkc2 KC2LAND title), never «Tần» / «Tú nữ», until the emperor decides */
function selxMeWord(){try{if(selxHoaThan()&&typeof kc2L==="function")return kc2L().title}catch(e){}return (typeof BAL!=="undefined"&&BAL.rank&&BAL.rank.preN&&BAL.rank.preN.tunu)||"Tú nữ"}
try{window.selxMeWord=selxMeWord}catch(e){}
function selxRank(p,step,o){o=o||{};const k=o.k||(S&&S.origin&&S.origin.k);const r0=o.r0!=null?o.r0:((S&&S.origin&&S.origin.r)||0);const ht=selxHoaThan(k);
 const cap=ht?BAL.selx.hoaThanCap:BAL.selx.cap;let st=+step||0;/* FLIGHT B 29/11: an edict with no contest step (X.step unset) gave r0+undefined = NaN rank → the save would not open; no step = no bonus */if(ht&&st>0&&(+((p||S).sac)||0)<BAL.selx.hoaThanSac)st=0;/* ADD.19: the +1 of a princess needs «vua thấy đẹp» */
 return Math.max(0,Math.min(Math.max(cap,r0),r0+st))}/* an origin already above the cap keeps its rank (never pushed down by the cap) */
/* the asking royal's reaction to an answer: "+" / "−" / "" from the option's reacts map and the royal's nết keys this life */
function selxReact(opt,keys){let r="";for(const k of keys||[]){const v=opt&&opt.reacts&&opt.reacts[k];if(v==="+")return"+";if(v==="−"||v==="-")r="−"}return r}
function selxFav(react){const F=BAL.selx.fav;return react==="+"?F.plus:react==="−"?F.minus:0}
function selxMiniFav(mark){for(const [t,f] of BAL.selx.fav.mini)if(mark>=t)return f;return 0}
/* answer mark of a test from the reaction (the same for her and for a girl): + = hit, − = miss, none = middle */
function selxMark(react){const M=BAL.selx.npcMatch;return react==="+"?M.hit:react==="−"?M.miss:M.none}
/* a tú nữ's own marks (law 1: the same tests, her own skill and nết): mini = her art level mark; dd/hx = how her nết's way of answering fits the royal */
function selxNpcMarks(v,t){t=t||{};const lv=(()=>{try{const k=t.art&&(typeof entKind==="function"&&entKind(t.art)||t.art);return k&&typeof kg82LvFor==="function"?kg82LvFor(v,k):0}catch(e){return 0}})();/* D-BANHOA-SOLO (law 1): the board is a PLAIN art name on every road (S.selx.art «cam» / «vu» …) while kg82LvFor reads a KIND («dan» / «mua»): read through entKind, else every girl stood at level 0 on Cầm / Kỳ / Vũ / Nấu */
 const NM=BAL.selx.npcMini;const MK=BAL.selx.mark;const mini=Math.max(MK.lo,Math.min(MK.hi,Math.round(NM.base+lv*NM.lv+R(2*NM.r+1)-NM.r)));/* law 4: numbers from BAL */const pickBy=(e,rf)=>{if(!e||!e.options)return"";const net=(()=>{try{return netOf(v)||[]}catch(x){return[]}})().join(" ");
  const ST={khiem:/Khiêm nhường|Kín đáo|An phận|Điềm tĩnh/,manh:/Kiêu ngạo|Nóng nảy|Tham vọng/,dido:/Nhiều chuyện|Ham vui|Xảo quyệt/,that:/Thật thà|Thanh liêm|Trọng nghĩa/,
   giuyen:/Điềm tĩnh|Kín đáo|Lạnh lùng/,tuxu:/Nóng nảy|Ân cần|Rộng lượng/,caunguoi:/Khiêm nhường|An phận/,nhan:/Thật thà|Thanh liêm/};
  const kn=rf&&e.__k&&(v.__kn||{})[e.__k]>=1?e.options.find(x=>rf(x)==="+"):null;/* SELSCENE-5: she asked the ma ma (law 1, the same road as her) */
  const o=kn||e.options.find(x=>ST[x.stance]&&ST[x.stance].test(net))||e.options[R(e.options.length)];return rf?rf(o):selxReact(o,t.keys)};/* rf = the asking royal's reaction (jselxday selxReactR, the same for her) */
 return{mini,dd:selxMark(pickBy(t.dd,t.rdd)),hx:selxMark(pickBy(t.hx,t.rhx))}}
/* the other tú nữ of this life: real people (law 6b), drawn like the mid-game tuyển tú (j27) — own standing + face + age from BAL */
function selxWt(L){const t=L.reduce((a,x)=>a+x[1],0);let r=R(t);for(const x of L){if((r-=x[1])<0)return x[0]}return L[0][0]}
function selxGirls(n){const B=BAL.selx;n=n==null?B.yard.n-1:n;const L=[];for(let i=0;i<n;i++){const r0=selxWt(B.npcRank);const v=newRival(r0);try{Object.assign(v,drawFace())}catch(e){}
  v.age=B.npcAge[0]+R(B.npcAge[1]);v.tuNu=1;v.r0=r0;L.push(v)}return L}
/* THE CONTEST: the same 3 tests and the same formula for everyone (law 1); ties: higher Sắc first. Returns the ranked list [{v, sc, marks, place, kept, step}] */
function selxContest(girls,her){const B=BAL.selx;const L=(girls||[]).map(v=>{const marks=v.__marks||Object.assign(selxNpcMarks(v,her&&her.t||{}),v.__impMk!=null?{imp:v.__impMk}:{});return{v,marks,sc:v.__sc!=null?v.__sc:Math.round(selxScore(v,marks))}});
 if(her)L.push({v:S,marks:her.marks||{},sc:her.sc!=null?her.sc:Math.round(selxScore(S,her.marks||{}))});
 L.sort((a,b)=>b.sc-a.sc||(+b.v.sac||0)-(+a.v.sac||0));L.forEach((x,i)=>{x.place=i+1;const r=selxResult(i+1);x.kept=r.kept;x.step=r.step});return L}
/* D-SELX-FAIR (laws 1/7/11; owner OD 24/11 ~06:15Z «phải có cái điểm số … 4 cô điểm cao nhất»): ONE result record of a selection contest for HER —
   place, field size, kept count (BAL.selx.yard.kept), her score and the CUT (the lowest score that was kept). Read by the podium title (selxPodShow),
   the kept card (jselxday «Ban hương nang») and the ban hoa ending rows (j32 deathChain); stored on S.selx2.cut by both contest roads (days / direct). */
function selxCut(L){const me=(L||[]).find(x=>x.v===S);if(!me)return null;const K=L.filter(x=>x.kept);return{place:me.place,n:L.length,kept:BAL.selx.yard.kept,kn:K.length,sc:me.sc,cut:K.length?Math.min(...K.map(x=>x.sc)):null,ok:!!me.kept}}
/* the result line with numbers (kit rows of the ending card, the podium title: numbers allowed there, like «46 phần» on the podium) */
function selxCutRow(c){return c?`Hạng ${c.place}/${c.n} · giữ ${c.kept} · ${c.sc} phần${c.cut!=null?` · mốc giữ ${c.cut} phần`:""}`:""}
/* the same line in words (selection cards carry no digits, VANPHONG); ordinal: nhất / nhì / ba / tư / năm … */
function selxOrdW(n){return n===1?"nhất":n===2?"nhì":n===4?"tư":(typeof selxNumW==="function"?selxNumW(n):String(n))}
function selxCutWords(c){if(!c)return"";const W=typeof selxNumW==="function"?selxNumW:String;
 return `Ngươi đứng thứ ${selxOrdW(c.place)} trong ${W(c.n)} người, được ${W(c.sc)} phần; ${c.cut!=null?`mốc được giữ là ${W(c.cut)} phần (người thứ ${selxOrdW(c.kn)}).`:"không ai được giữ."}`}
/* RV-SELX13 5 (law 6b, LIVE j27 tuyenTu rule): the palace takes a girl only while roomFor("consort") (the one room rule); a kept girl beyond the free rooms is
   not kept (ban hoa), so no girl is ever announced (podium, «Ban hương nang», «Tin sắc phong», phân cung) who does not enter. selxRoomsFree(max) counts
   the free rooms with the one rule (placeholders pushed for the count only, removed at once). Her own place is never touched (she already lives). */
function selxRoomsFree(max){if(typeof roomFor!=="function")return max;let n=0;const P=[];try{while(n<max&&roomFor("consort")){const d={alive:true,__ph:1};P.push(d);rivals.push(d);n++}}finally{for(const d of P){const i=rivals.indexOf(d);if(i>=0)rivals.splice(i,1)}}return n}
function selxRoomCap(L){let F=selxRoomsFree(BAL.selx.yard.kept);for(const x of L){if(x.v===S||!x.kept)continue;if(F>0){F--;continue}x.kept=false;x.step=null;x.noRoom=1}return L}
/* the hương nang (RV-SELX13 10, law 6c): a real item (BAL.selx.huong) in the kept girl's chest, her included — once */
function selxHuong(p){try{p.inv=p.inv||[];if(!p.inv.some(e=>e&&e.from==="selx"))invAdd(p,{k:BAL.selx.huong,from:"selx"})}catch(e){}}
function selxIntake(){const I=BAL.selx.intake;return I.min+R(I.max-I.min+1)}
/* lodging plan: rooms of perRoom girls (her room first), beds of perBed (OD 24/11 ~05:35Z: 1 room, 2 beds, 2 girls per bed) */
function selxRoomPlan(girls){const P=BAL.selx.room,L=[S,...(girls||[]).filter(v=>v!==S)],rooms=[];for(let i=0;i<L.length;i+=P.perRoom){const g=L.slice(i,i+P.perRoom);const beds=[];for(let j=0;j<g.length;j+=P.perBed)beds.push(g.slice(j,j+P.perBed));const V=(BAL.selx.lodge&&BAL.selx.lodge.so)||[];const vi=V[rooms.length];rooms.push({girls:g,beds,so:vi?vi[0]:"",soN:vi?vi[1]:""})}return rooms}
/* ban hoa epilogue by origin (VANPHONG: cổ trang, no numbers); the life ends alive outside the palace — no outside road (OD 24/11 ~05:40Z) */
const SELX_EPI={tt:"Ngươi về lại phủ Tể tướng. Cha ngươi gả ngươi cho con nhà quan văn; ngươi sống yên ổn, chỉ thỉnh thoảng nhìn về phía cung thành.",
 td:"Ngươi về lại nhà tướng. Mấy năm sau ngươi theo chồng ra biên ải, không bao giờ trở lại kinh thành.",
 cn:"Ngươi trở về nhà, nghề trà của gia đình vẫn đợi. Tiếng đồn ngươi từng được gọi vào cung theo ngươi cả đời.",
 thd:"Ngươi về quê, mở một lớp dạy chữ cho con gái trong vùng. Cung cấm chỉ còn là một giấc mộng xa.",
 muoi:"Ngươi về lại phường muối. Năm tháng mặn chát trôi qua, ngươi gả cho người cùng xóm.",
 dtq:"Ngươi về lại nhà. Cha mẹ thở dài, rồi cũng sắp xếp cho ngươi một mối thân sự tầm thường.",
 ch:"Ngươi về lại nhà. Người ta bàn tán ít lâu, rồi quên.",
 nc:"Đoàn sứ đưa ngươi về cố quốc. Ngươi sống nốt đời trong cung điện quê nhà, không ai nhắc đến Đại Hy nữa.",
 bd:"Ngươi theo đoàn sứ về thảo nguyên. Gió bắc thổi tan dần ký ức về cung thành.",
 pf:"Thuyền đưa ngươi về Phù Tang. Ngươi sống lặng lẽ bên bờ biển quê nhà.",
 _:"Ngươi bị ban hoa, rời cung về nhà. Kiếp này trôi qua ngoài cung cấm, bình lặng và xa xôi."};
function selxEpi(k){return SELX_EPI[k]||SELX_EPI._}
function selxBanHoa(){if(!S||S.dead)return"";const k=S.origin&&S.origin.k;S.selx2=Object.assign(S.selx2||{},{ban:1});
 /* N22 (2) failed tuyển tú (e2-n22-closures): the ban hoa is a CHOICE now — Về quê (the life closes, today's epilogue) · Xin ở lại làm cung nữ (the life goes on).
    Co-op and the balance bots keep the one-step close (as jroute: a bot takes the new road only with window.__n22Go). */
 if(selxBanAskOn()){S.selx2.banAsk=1;S.selx2.days=0;Q=Q.filter(m=>!(m&&(m.pid==="selxD"||m.pid==="kc2Sel")));/* the selection days end here for her (no more beats of a contest she has left) */pushDil(mkP("selxBan",{}),"Ban hoa");try{if(!window.__bot)showModal()}catch(e){}return""}
 return selxBanGo()}
function selxBanAskOn(){try{return !!(BAL.selx.stayCn&&BAL.selx.stayCn.on&&!(window.COOPW&&COOPW.on)&&(!window.__bot||window.__n22Go)&&typeof kc2Place==="function"&&typeof srvInit==="function")}catch(e){return false}}
function selxBanGo(){if(!S||S.dead)return"";const k=S.origin&&S.origin.k;if(S.selx2)S.selx2.banAsk=0;return over("Ban hoa",selxEpi(k),"Bị ban hoa, xuất cung",true)}
/* «Xin ở lại làm cung nữ»: the selection's own maid road (jkc2 kc2Place tier 0 → j42 srvInit: a real low-palace consort as her mistress, law 6b); her body and
   gifts stay hers (as kc2EnterSrv), her chest keeps at most BAL.selx.stayCn.bacCap bạc; the consort «Nhập cung» card and the selection beats are dropped */
function selxStayCn(){if(!S||S.dead)return"";const Z=S.selx2||(S.selx2={}),X=S.selx||(S.selx={});const keep={age:S.age,sac:S.sac,tai:S.tai,duc:S.duc,tamco:S.tamco},bac=S.bac||0;
 Q=Q.filter(m=>!(m&&(m.t==="Nhập cung"||m.pid==="selxD"||m.pid==="kc2Sel"||m.pid==="selxBan")));
 if(S.kc){S.kc.inPal=1;S.kc.yIn=S.year;S.kpTron=1}S.out=0;S.pal=null;
 try{kc2Place(0,true)}catch(e){console.error("selxStayCn",e)}
 if(!S.srv)return selxBanGo();/* no consort to serve (should not happen): the ban hoa closes the life as before */
 Object.assign(S,keep);S.bac=Math.min(bac,BAL.selx.stayCn.bacCap);
 Z.ban=0;Z.banAsk=0;Z.cn=1;Z.done=1;Z.days=0;X.kept=false;X.done=1;
 try{const m=srvM();log(`Bị ban hoa, ngươi xin ở lại cung làm cung nữ, hầu ${m?rkName(m)+" "+m.name:"một vị phi tần"}.`)}catch(e){}
 try{tab="act";if(!window.__bot){showModal();render()}}catch(e){}return""}
if(typeof PEND==="object")PEND.selxBan=()=>{if(!S||S.dead||!S.selx2||!S.selx2.banAsk)return null;const C=BAL.selx.stayCn,lost=Math.max(0,(S.bac||0)-C.bacCap);
 /* law 3: the real losses of the maid start (j42 srvInit sets Sủng / Danh from the ONE maid table BAL.start.o.cnv; the chest keeps bacCap) */
 const M0=(BAL.start&&BAL.start.o&&BAL.start.o.cnv)||{},dl=[];const d=(k,n)=>{const v=(M0[k]==null?S[k]:M0[k])-(S[k]||0);if(v<0)dl.push(`${n} ${v}`)};d("sung","Sủng");d("danh","Danh");if(lost>0)dl.push(`Bạc −${lost}`);
 return {who:typeof pMe==="function"?pMe():null,mustChoose:1,art:"img/ev-nhap-cung-cn.webp",
  t:`<p>Thái giám xướng tên những người được ban hương nang; tên ngươi không có trong đó. Một cành hoa được đặt vào tay ngươi: ban hoa, theo lệ là được về nhà.</p><p>Ma ma khẽ nói: tú nữ không được chọn, nếu muốn, có thể xin ở lại cung làm cung nữ.</p>`,
  o:[{n:"Xin ở lại làm cung nữ",fx:{},x:`thành: kiếp này còn tiếp, vào hầu một vị phi tần trong cung · kèm: mất danh phận tú nữ, bắt đầu từ thân cung nữ${dl.length?` · kèm: ${dl.join(" · ").replace(/-/g,"−")}`:""}`,go:()=>{selxStayCn()}},
     {n:"Về quê",fx:{},x:"thành: về nhà, kiếp này khép lại ngoài cung cấm",go:()=>{selxBanGo()}}]}};/* stay first, exit last (as every N22 set; RV-E2-68 nit) */
/* ---------- WIRING (SELSCENE-3): the direct road «Vào cung ngay» (jkc2 kc2SelDo) for NEW lives (S.selx2; old saves keep the S.selx ceiling path) ----------
   Until the scene layer lands (yard / hall / three tests), the one mini-game of the selection is the «mini» mark and đối đáp / hành xử count as the
   middle mark (selxScore default). Result: ban hoa → the life ends (selxBanHoa); kept → origin rank −1 / 0 / +1, cap Tần / hòa thân cap Phi (selxRank).
   X.tier = step + 1 keeps jentry entFx (BAL.entry.fx gain / loss) and the j67 / joi readers working; X.why is the reason in words (VANPHONG, no numbers). */
/* a new life on the new rule: the direct road (S.selx2) or a kd home road (S.kc.selx2); the tiểu thư Điện tuyển road (jkc kcDien) is not wired yet */
function selxNew(){return !!(S&&(S.selx2||(S.kc&&S.kc.selx2)))}
/* the highest rank this life can be given (for the «Cao nhất kỳ này» tile): origin +1 with the Sắc the hòa thân +1 needs, clamped by the cap */
function selxTop(){return selxRank({sac:BAL.selx.hoaThanSac},1)}
const SELX_SELW="buổi hôm nay định ngươi được phong cao hơn, đúng bậc, hay thấp hơn một bậc";
/* every other tú nữ's own result (law 1): kept → her own origin standing ±1 (cap Tần) and she enters the palace as a real consort; ban hoa → she goes home,
   kept as a record of a real person (law 6b: name, face, house — never vanishes) */
function selxNpcOut(L){const Z=S.selx2;Z.out=Z.out||[];for(const x of L){if(x.v===S||x.v.__done)continue;x.v.__done=1;
  if(x.kept){x.v.rank=selxRank(x.v,x.step,{k:"_",r0:x.v.r0});selxHuong(x.v);rivals.push(x.v);try{palFix()}catch(e){}}/* RV-SELX13 5 (law 6b): selxRoomCap already kept only the girls the palace can take */
  else{const o={id:x.v.id,name:x.v.name,face:x.v.face,hue:x.v.hue,sc:x.sc,ban:1};try{const w=selxNpcStay(x,L);if(w){x.cn=1;Object.assign(o,w)}}catch(e){console.error("selxNpcStay",e)}Z.out.push(o)}}Z.girls=[]}
/* N22 law 1 mirror (E2-N22-CLOSURES-2): a not-kept NPC tú nữ has HER choice too — Về quê or Xin ở lại làm cung nữ — weighed by her own needs (BAL.selx.stayCn.npc:
   a low house has little to go home to, a near miss still hopes to be seen, her nature), one real roll. One who stays becomes a REAL palace maid (law 6b):
   a servant record with her own name and age in the household of a low consort with a free maid seat (j10 capOf / hhHas), else in the Nội vụ phủ pool
   (j29 npool) where any household may take her. Returns {cn:1, sid, mid | pool} for Z.out (where she went), or null (she goes home). */
function selxNpcStayP(x,L){const C=BAL.selx.stayCn,N=C&&C.npc;if(!N)return 0;const K=(L||[]).filter(y=>y.kept),cut=K.length?Math.min(...K.map(y=>y.sc)):null;
 const p=N.base+((x.v.r0|0)===0?N.low:0)+(cut!=null&&cut-x.sc<=N.nearPh?N.near:0)+((N.tr||{})[x.v.trait]||0);return Math.max(N.min,Math.min(N.max,p))}
function selxNpcStay(x,L){const C=BAL.selx.stayCn;if(!C||!C.on||!C.npc||typeof mkServ!=="function"||typeof roomFor==="function"&&!roomFor("maid"))return null;
 if(!roll(selxNpcStayP(x,L)))return null;
 const s=mkServ("maid");s.name=x.v.name;if(x.v.age)s.age=x.v.age;s.tuNu=1;s.from="selx";s.org="tú nữ bị ban hoa, xin ở lại cung"/* RV-E2-79 (law 6b): her own story in the Nội vụ phủ list (j29 hireOpts), never a random servant origin (servMeta) */;
 const M=liveRivals(true).filter(m=>m&&m.alive!==false&&!m.out&&(m.rank|0)<=C.npc.maxRk&&(()=>{try{if(!m.staff)m.staff=[];return hhHas(m)[0]<capOf(m)[0]}catch(e){return false}})());
 if(M.length){const m=pick(M);m.staff.push(s);try{log(`${x.v.name} bị ban hoa, xin ở lại cung làm cung nữ, vào hầu ${rkName(m)} ${m.name}.`)}catch(e){}return{cn:1,sid:s.sid,mid:m.id}}
 if(typeof npool==="function"){s.kept=1;s.keptT=S.turn;npool().maid.push(s);try{log(`${x.v.name} bị ban hoa, xin ở lại cung làm cung nữ, chờ Nội vụ phủ chia về một cung.`)}catch(e){}return{cn:1,sid:s.sid,pool:1}}
 return null}
/* where a ban hoa tú nữ went (for the podium / any reader): «về quê» or «ở lại làm cung nữ» + her mistress if she is still found serving */
function selxOutWhere(o){if(!o||!o.cn)return"về quê";const sv=typeof servById==="function"?servById(o.sid):null,m=sv&&typeof ownerOf==="function"?ownerOf(sv):null;
 return m&&m!==S?`ở lại làm cung nữ, hầu ${rkName(m)} ${m.name}`:"ở lại làm cung nữ"}
/* DAY 1 (OD 24/11 ~07:05Z): the other tú nữ exist from the start of the selection — the same girls she lodges with, meets in the yard and competes with;
   rooms in BAL.selx.lodge (Dưỡng Tú viện, one sở per room, OD ~08:20Z) by selxRoomPlan; stored as ids so a save holds one copy of each girl */
function selxDay1(){const Z=S.selx2;if(!Z||Z.girls&&Z.girls.length)return;Z.girls=selxGirls();Z.rooms=selxRoomPlan(Z.girls).map(r=>({so:r.so,ids:r.girls.map(v=>v===S?"me":v.id),beds:r.beds.map(b=>b.map(v=>v===S?"me":v.id))}))}
/* the visible ranking, like the hội thi results: the kit podium (j90 kitPodiumShow), score in «phần», kept / ban hoa under each name */
function selxPodShow(L){if(typeof kitPodiumShow!=="function"||window.__bot||typeof document==="undefined")return null;
 return kitPodiumShow(L.map(x=>({who:x.v,place:x.place,score:`${x.sc} phần`,sub:x.kept?"ban hương nang":x.cn?"ban hoa · ở lại làm cung nữ":"ban hoa",you:x.v===S?"Ngươi":undefined})),{title:"Điện tuyển",sub:(()=>{const c=selxCut(L);return `Giữ ${typeof selxNumW==="function"?selxNumW(BAL.selx.yard.kept):BAL.selx.yard.kept} người điểm cao nhất${c&&c.cut!=null?` · mốc giữ ${c.cut} phần`:""}`})()/* D-SELX-FAIR: the cut line under the title */,next:"Tiếp",unknown:v=>!(typeof selxMet==="function"?selxMet(v):true)/* KIT 26.4 (kit-batch2 1ba60626, MAIN 117 Q5): NAMED is not MET — a girl not greeted stands as the grey silhouette with her name, no cuMeet */})}
/* FIRSTCARD: a princess's audience words (the same words as the hòa thân home road, jkc2 kc2EnterNc) */
const SELX_WHY_HT={up:"Hoàng thượng thấy dung nhan, phong cao hơn hòa ước",eq:"Được phong đúng như hòa ước",dn:"Lễ ra mắt chưa đủ, phong thấp hơn hòa ước một bậc"};
const SELX_WHY={up:"Được ban hương nang; được phong cao hơn thân phận",eq:"Được ban hương nang; được phong đúng thân phận",dn:"Được ban hương nang, nhưng phong thấp hơn thân phận một bậc"};
/* FIRSTCARD (MAIN 153, laws 2/3/7; OD 23/11 ~22:35Z (3) «hòa thân (nc/bd/pf) = the only road with NO tuyển tú … feeds the ±1 cap Phi + Sắc rule»):
   a princess is never in the tú nữ contest, so never ban hoa at her welcome audience. The girls of the intake compete among themselves (law 6b: they
   stay real); her step = the place her score would take among them (selxResult / BAL.selx.placeStep; below the kept places = the last step, −1). */
function selxHtMe(L,marks){const sc=Math.round(selxScore(S,marks));const place=1+L.filter(x=>x.v!==S&&(x.sc>sc||x.sc===sc&&(+x.v.sac||0)>(+S.sac||0))).length;
 const r=selxResult(place);const PS=BAL.selx.placeStep;return{v:S,sc,place,kept:true,step:r.kept?r.step:PS[PS.length-1]}}
/* FIRSTCARD (law 7, ONE CORE): the TRUE chance (0..100, for word()) of the selection's good outcome at mini mark raw: BAL.odds.simN contests of the SAME
   girls by the SAME formula (selxScore noise + each girl's own marks drawn every time); a tú nữ = kept (not ban hoa), a princess = not set a step under
   her origin (step ≥ 0). On a private generator: the game's Math.random is never consumed, so a seeded life plays the same with or without the meter. */
function selxOddsP(raw,art){try{const Z=S&&S.selx2;if(!Z)return null;const girls=Z.days&&typeof selxAll==="function"?selxAll():(Z.girls&&Z.girls.length?Z.girls:null);if(!girls)return null;
 const ht=selxHoaThan(),N=BAL.odds.simN,kept=BAL.selx.yard.kept;const mk=Object.assign({},Z.mk||{},{mini:raw});const t={art:art||(S.selx&&S.selx.art)||(()=>{try{return entKind(entBest())}catch(e){return""}})()};/* the board every girl is judged on = selxSelDo's own t */
 const r0=Math.random;let q=((S.turn||0)*7919+(raw|0)*104729+girls.length*31+(S.sac|0))>>>0;Math.random=()=>{q=(Math.imul(q,1664525)+1013904223)>>>0;return q/4294967296};
 /* D-BANHOA-SOLO (law 7, ONE CORE with the result): on the 3-day road every sim judges the girls on the real tests (jselxday selxDaysT: the set ones, else drawn as
    selxTest draws them) and, before the hall's first look (selxImpRun), everyone's first impression is read now by the same rule (selxImpAll, a pure read) —
    so the told chance is the chance of the contest she will really meet; the girls' marks are put back after (no save change). */
 const dz=!!(Z.days&&typeof selxDaysT==="function");const imp0=dz&&!Z.impDone&&typeof selxImpAll==="function";const keep=[];
 if(imp0){try{if(mk.imp==null)mk.imp=selxImpAll(S).mk;for(const v of girls){keep.push([v,v.__impMk]);if(v.__impMk==null)v.__impMk=selxImpAll(v).mk}}catch(e){console.error("selxOddsP imp",e)}}
 let ok=0;try{for(let i=0;i<N;i++){if(ht){const L=selxContest(girls,null);if(selxHtMe(L,mk).step>=0)ok++}else{const tt=dz?selxDaysT(t.art,true):t;const L=selxContest(girls,{marks:dz?selxBlindMk(mk,tt):mk,t:tt});const me=L.find(x=>x.v===S);if(me&&me.place<=kept)ok++}}}finally{Math.random=r0;for(const [v,x] of keep){if(x==null)delete v.__impMk;else v.__impMk=x}}
 return Math.round(ok*100/N)}catch(e){console.error("selxOddsP",e);return null}}
/* BANHOA-KEEP4 (law 7): a test she has NOT answered yet is not «the middle mark» — she will pick one of its real answers. Each sim draws that answer
   (every answer alike, the royal's own reaction selxReactR → selxMark, the same rule as her real answer), so the hall chance «Cơ ta được giữ …» is the true
   chance of a player who has not yet read the royals; before this the middle mark made it read far too low (robot: bow road told .13 vs kept .40). */
function selxBlindMk(mk,tt){const m=Object.assign({},mk);for(const [k,e,rf] of [["dd",tt.dd,tt.rdd],["hx",tt.hx,tt.rhx]])if(m[k]==null&&e&&e.options&&e.options.length&&rf)m[k]=selxMark(rf(e.options[R(e.options.length)]));return m}
/* the loss words of the selection (VANPHONG cổ trang, no numbers): what «hỏng» means on her road */
function selxLossW(){if(selxHoaThan())return "bị phong thấp hơn hòa ước một bậc";const n=BAL.selx.yard.kept;return `không lọt vào ${typeof selxNumW==="function"?selxNumW(n):n} người đứng đầu thì bị ban hoa, kiếp này dừng`}
function selxSelDo(raw){if(S.selx2&&S.selx2.days&&typeof selxMiniDone==="function")return selxMiniDone(raw);/* SELSCENE-4: the 3 days — the mini-game is Hoàng thượng's test of DAY 2 (jselxday) */const X=S.selx;const Z=S.selx2=S.selx2||{v:SELX_V};const t={art:X.art||(()=>{try{return entKind(entBest())}catch(e){return""}})()};/* a skipped round: everyone on her own best board kind, the same board for all */
 const ht=selxHoaThan();/* FIRSTCARD: a princess is not in the tú nữ contest (selxHtMe) */
 const girls=Z.girls&&Z.girls.length?Z.girls:(Z.girls=selxGirls());const L=selxRoomCap(selxContest(girls,ht?null:{marks:{mini:raw},t}));const me=ht?selxHtMe(L,{mini:raw}):L.find(x=>x.v===S);
 const res={kept:me.kept,step:me.step};const sc=me.sc;X.sc=sc;X.kept=res.kept;X.step=res.step;X.place=me.place;
 Z.pod=L.map(x=>({id:x.v===S?"me":x.v.id,sc:x.sc,place:x.place,kept:x.kept}));if(!ht)Z.cut=selxCut(L);/* D-SELX-FAIR */selxNpcOut(L);if(!ht)try{selxPodShow(L)}catch(e){console.error("selx pod",e)}/* FIRSTCARD: the tú nữ podium is not her audience */
 if(!res.kept){X.tier=0;X.fx=1;X.why="Bị ban hoa";log("Tuyển chọn: bị ban hoa, xuất cung.");try{kcSnapReset()}catch(e){}selxBanHoa();return}
 if(!ht)selxHuong(S);X.tier=res.step+1;const r0=(S.origin&&S.origin.r)||0;const rank=selxRank(S,res.step);const was=S.rank;S.rank=rank;
 if(rank<was)S.sung=Math.max(0,(S.sung||0)-(was-rank)*BAL.entry.stepSung);S.lastPromo=S.turn;try{palFix()}catch(e){}try{kc2R0()}catch(e){}
 const W=ht?SELX_WHY_HT:SELX_WHY;X.why=rank>r0?W.up:rank<r0?W.dn:W.eq;
 const c=Q.find(m=>m.t==="Nhập cung");if(c){const h0=String(c.h),nw=`${RANKS[rank].n} (${ht?"lễ ra mắt":"kỳ tuyển chọn"}: ${KC2SW[X.tier]})`;
  c.h=h0.includes(`phong <b>${RANKS[was].n}</b>`)?h0.replace(`phong <b>${RANKS[was].n}</b>`,`phong <b>${nw}</b>`):h0.replace(new RegExp(`(Phong[\\s\\S]*?>)${RANKS[was].n}(<)`),`$1${nw}$2`);
  try{if(typeof oiPut==="function")oiPut(c,X.why)}catch(e){}}
 log(`Tuyển chọn (${KC2SW[X.tier]}): phong ${RANKS[rank].n}.`);try{kcSnapReset()}catch(e){}deal()}
try{window.selxOddsP=selxOddsP;window.selxCut=selxCut;window.selxCutRow=selxCutRow;window.selxCutWords=selxCutWords;window.selxLossW=selxLossW;window.selxSelDo=selxSelDo;window.selxScore=selxScore;window.selxResult=selxResult;window.selxRank=selxRank;window.selxContest=selxContest;window.selxGirls=selxGirls;window.selxBanHoa=selxBanHoa;window.selxRoomPlan=selxRoomPlan;window.selxIntake=selxIntake}catch(e){}
