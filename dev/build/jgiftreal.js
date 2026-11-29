/* ================= jgiftreal: GIFT-REAL (owner 29/11 ~18:22Z, iPad, LIVE be5d963e: «Rồi thấy báo ông hoàng thượng tới tặng trâm, mà không thấy
   rương vật phẩm vậy» — the story said Hoàng thượng came and gave her a trâm, but the trâm was not in her chest) =================
   Law 6c REAL OBJECTS + law 11 FIX THE WHOLE GROUP. Report: dev/handover/reports/gift-real.md. Scan + test: dev/test/gift-real.js.
   Her road: j68c composed event «j68c-emp-033» (Hoàng thượng ghé qua mang cây trâm vàng khắc phượng). The comp engine wrote the object only into the
   law-6c trace log (e68c().ob: «cây trâm vàng khắc phượng: trên tóc ngươi»); S.inv got nothing on ANY choice (jitev's keep flight needs a keep verb
   AND the animated path). Same fault in every story text that names a gift to her without an item behind it.
   ONE rule here, for every family, reusing the existing ways (LUẬT ƯU TIÊN SỐ 1): goodsGive (jstip, the one "gift → Tư trang" call + Hộp gấm reveal),
   story `gi` fields (jstip res67 / end67 wrappers), jitev (the item frame + flight). Nothing new beyond making the told gift real (law 18).
   1. GR_KIND: the noun of a gift → the existing item kind it is (trâm → Trâm ngọc bích's kind…). A gift whose kind has no IT entry gets an IT entry
      named exactly as the text names it (grItem: same kind, same numbers from BAL through the base item; its picture = the base item's painting).
      Not chest items (stay a trace-log object, law 6c): food / drink eaten, flowers, plants, animals in a pond, lanterns, toys left on a bed, rice,
      charcoal, ice, papers handled for someone else, things lent or kept «chờ trả», things that go back — GR_NOT (the scan lists each with its class).
   2. j68c comps: an object that ends with HER in the chosen stance (its trace: rương / hộp / tóc / tay… ngươi, not «rồi về», not «chờ trả») is put in
      her chest by goodsGive at the choice, on every road (UI, bot, quiet), the result line says «… đã cất vào rương.»; jitev shows that very item and
      flies it (no second copy). A stance that sends it away gives nothing.
   3. ARC67 stories / roads / rare endings: GR_ARC rows (text → item) add the missing `gi`; a story option's gi is given only when the option
      succeeds (its rt is the line that tells the gift; rf tells the failure).
   4. E68 hand events: STIP_EV rows for the gifts it lacked (vẹt → a real pet via jpet).
   5. Every ban thưởng notice (Thánh thượng / Thái hậu) ends with «<món> đã cất vào rương.»
   NPCs (law 1): the comp / story texts here are her scenes; the NPC side of ban thưởng already runs the same functions (bestow / th ban /
   goodsGive(p) / petAdd(p)). Old saves: only new IT keys are added (gr_*), nothing stored changes. ===== */
(function(){
/* ---------- 1. kinds ---------- */
const GR_KIND=[
 [/bộ diêu/i,"boodieu"],[/trâm/i,"tramngoc"],[/chuỗi hạt|tràng hạt|chuỗi ngọc|vòng/i,"vongngoc"],[/ngọc bội/i,"ngocboi"],
 [/hổ phù|tín vật|nhẫn|thỏi ngọc|viên ngọc|ngọc bích nguyên|chìa khóa/i,"tinvat"],[/lệnh bài/i,"lenhbai"],
 [/khăn/i,"khantay"],[/túi thơm|túi hương/i,"tuithom"],[/tranh|chân dung|bức họa|bức thêu/i,"tranhco"],
 [/mật thư|thư kín|niêm sáp/i,"matthu"],[/bức thư|lá thư|phong thư|hộp thư/i,"thu"],[/nữ giới|sách|cổ thư|thẻ tre|sổ tay/i,"sachchep"],
 [/áo lông|hồ cừu|áo choàng/i,"aolong"],[/gấm/i,"gamto"],[/lụa|vải|tơ/i,"luahang"],[/nhân sâm/i,"nhansam"],[/yến/i,"yensao"],[/đàn/i,"dancoc"],[/hương/i,"huongtram"],
 [/hộp ngọc/i,"tinvat"],[/sổ thuốc/i,"sachchep"],[/thuốc cao|cao thơm/i,"thuocmo"],[/mảnh giấy/i,"giaymat"],
 [/gối|đệm/i,"demgam"],[/gương/i,"guong"],[/cung sừng/i,"cungbac"],[/biển/i,"bienvang"],[/bình (ngọc|bạc)/i,"binhsu"],[/thuốc mỡ/i,"thuocmo"]];
/* a name that is NOT a chest item even when it reaches her (eaten, planted, alive, lit, a toy / furniture left where it is) */
const GR_NOT=/bánh|mứt|kẹo|cháo|canh|mì|cơm|gạo|muối|mận|măng|bình trà|chén trà|rượu|chè|lê hầm|thang thuốc|chén thuốc|gói thuốc|bát|nồi|^(?:bó |giỏ |xe )?hoa|hoa đăng|^cành|^nhành|^chậu|cá |mèo|thỏ|ve|đèn|lồng|dù |giỏ|sào|than|băng|ngải|vàng mã|kiếm gỗ|giày|giấy điều|danh sách|hộ tịch|đơn thuốc|bảng kê|bản đồ|văn khế|sính lễ|chiếu|lời nhắn|xe |ngựa|mảnh vỡ|mảnh áo|hình nhân|câu đối|quạt/i;
/* boxes of cakes / tea are goods she keeps (jstip banhtrai / trahop: offered to guests, eaten later), checked before GR_NOT */
const GR_PRE=[[/hộp ngọc/i,"tinvat"],[/hộp bánh|gói bánh|hộp mứt|gói mứt/i,"banhtrai"],[/hộp trà|gói trà|trà búp/i,"trahop"]];
function grKind(n){n=String(n||"");for(const [re,k] of GR_PRE)if(re.test(n))return k;if(GR_NOT.test(n))return null;for(const [re,k] of GR_KIND)if(re.test(n))return k;return null}
const GR_FROM={emp:"emp",th:"th",hh:"hh"};
const cap=s=>String(s||"").replace(/^./,c=>c.toUpperCase()),low=s=>String(s||"").replace(/^./,c=>c.toLowerCase());
const slug=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"").slice(0,40);
/* the item kinds a told gift may need that no table had (ITEMS.md §: same shape as the j8 / jstip items; numbers from BAL through the base) */
/* law 4: its effect is the small Sức of the one-core item table (BAL.itFx.tuithom.use, the same dose as Túi thơm thêu), no number of its own */
const GR_BASE={thuocmo:{n:"Bình thuốc mỡ",kd:"Thuốc",pr:0,tg:[],/* its picture: the ointment jar of Ngọc dung cao (no new art) */grArt:"ngocdungcao",get use(){return BAL.itFx.tuithom.use},get d(){return `Thuốc mỡ thoa vết bầm · dùng: Sức ${balSg(BAL.itFx.tuithom.use.suc)}`}}};
for(const k in GR_BASE)if(!IT[k])IT[k]=GR_BASE[k];
/* a gift named in the text = an IT entry of that name, of its kind (wear slot, effect, price class, tastes: the base item's) */
function grItem(name,base){if(!IT[base])return null;const n=cap(String(name).replace(/\{[^}]*\}/g,"").trim());if(!n||n.toLowerCase()===itm(base).n.toLowerCase())return base;
 const k="gr_"+slug(n);if(IT[k])return k;const b=IT[base];const it={};for(const p of Object.keys(b)){const d=Object.getOwnPropertyDescriptor(b,p);try{Object.defineProperty(it,p,d)}catch(e){it[p]=b[p]}}
 it.n=n;it.grOf=base;delete it.grArt;IT[k]=it;try{if(typeof ITIMG==="object"&&ITIMG[base])ITIMG[k]=ITIMG[base]}catch(e){}
 try{if(BAL.priceTier&&BAL.priceTier[base]!=null&&BAL.priceTier[k]==null)BAL.priceTier[k]=BAL.priceTier[base]}catch(e){}return k}
/* the picture of a gr_ item = its kind's painting (no new art: law 18); a kind may borrow one (grArt) */
function grArtOf(k){let i=0;while(k&&IT[k]&&(IT[k].grOf||IT[k].grArt)&&i++<4)k=IT[k].grOf||IT[k].grArt;return k}
(function(){if(typeof itemArt!=="function")return;const a0=itemArt;itemArt=function(key,tier){try{const k=key&&typeof key==="object"?key.k:key;const it=k&&IT[k];
  if(it&&(it.grOf||it.grArt)&&!(key&&typeof key==="object"&&key.wk)){const r=a0.call(this,grArtOf(k),tier);return r?Object.assign({},r,{key:k}):r}}catch(e){}return a0.apply(this,arguments)};window.itemArt=itemArt})();
/* the one notice line (VANPHONG §1: an item name mid-sentence in lower case; «vào rương», Tư trang) */
function grNote(names,mid){const L=[].concat(names||[]).filter(Boolean);if(!L.length)return"";const t=L.map(low).join(", ");return `${mid?t:cap(t)} đã cất vào rương.`}
/* the shared item card / frame (jkrev kitItemInfo) of a gr_ item = its kind's, with the gift's own name */
(function(){if(typeof kitItemInfo!=="function")return;const k0=kitItemInfo;kitItemInfo=function(x){try{const e=x&&typeof x==="object"?x:{k:x};const it=e.k&&IT[e.k];
  if(it&&(it.grOf||it.grArt)&&!e.wk){const I=k0.call(this,Object.assign({},e,{k:grArtOf(e.k)}));if(!I)return I;const R=Object.assign({},I,{k:e.k,name:it.n,sub:it.kd||I.sub});
   /* a borrowed picture keeps the item's own grade (Thường), never the lender's */if(it.grArt&&!it.grOf){const G=(typeof KIT_GRADE!=="undefined"&&KIT_GRADE[0])||{n:"Thường"};Object.assign(R,{grade:0,gname:G.n,col:G.c||R.col})}return R}}catch(e){}return k0.apply(this,arguments)};window.kitItemInfo=kitItemInfo})();
window.grNote=grNote;window.grKind=grKind;window.grItem=grItem;
/* ---------- 2. j68c comps: does the stance leave the object with her? ---------- */
const HER=/ngươi/,AWAY=/chờ trả|cho tới khi|vài hôm|tạm |chia|cung nhân|bụng|uống|đốt|mảnh vỡ|bề trên|trả (lại|về|chủ)|nộp|ghi sổ Nội vụ|chủ nhân|người kế|thư các|Thái y viện|tên ngươi|chứng của ngươi|lời ngươi|chữ ngươi|ngươi chứng kiến|người giữ là ngươi/i;
/* one place of a trace: 1 = with her · 0 = away (someone else / a store / used up) · .5 = names nobody («về hộp trang sức»: the box of the scene's owner, her) */
const OTHER=/\{[AB]\}|Nội vụ|Thái y|kho |bề trên|nàng|ông |bà |người|chủ|Hoàng|phụ hoàng|ngự |ao |hồ |sân /i;
function grHerLoc(t){t=String(t||"");if(AWAY.test(t))return 0;if(HER.test(t)&&!/(của|tay|cung|giường|cổ|hòm|hộp|về|nhà) \{[AB]\}/.test(t))return 1;return OTHER.test(t)?0:.5}
/* trace → her? (last clause after «rồi» decides; «A hoặc B»: every place hers or nobody's, one hers → yes; none hers → no; mixed → the option's own
   verb: keep → yes) */
function grHer(trace,optName){let t=String(trace||"").split(/,?\s*rồi\s+/).pop();const P=t.split(/,?\s*hoặc\s+/);const H=P.map(grHerLoc);
 if(!H.some(h=>h===1))return false;if(H.every(h=>h>0))return true;let v=null;try{v=typeof ievVerb==="function"?ievVerb(optName):null}catch(e){}return v==="keep"}
const GR_SEED={};/* sid → {key, st:{stance id: true/false}} */
function grSeedOf(sd){const o=sd&&sd.object;if(!o||o.owner==="me")return null;const base=grKind(o.name);if(!base)return null;
 const st={};let any=false;for(const [id,s] of Object.entries(sd.stances||{})){const h=grHer(s.trace||o.trace,s.text);st[id]=h;if(h)any=true}
 if(!any)return null;const key=/\{/.test(o.name)?base:grItem(o.name,base);if(!key)return null;return{key,st}}
try{if(typeof J68SEEDS!=="undefined")for(const sd of J68SEEDS){const g=grSeedOf(sd);if(g)GR_SEED[sd.id]=g}}catch(e){console.error("gr seeds",e)}
window.GR_SEED=GR_SEED;window.grHer=grHer;window.grSeedOf=grSeedOf;
/* who gave it: the person A of the scene (Hoàng thượng / Thái hậu / Hoàng hậu / a consort…), else Nội vụ phủ for «kho» */
function grGiver(o,X){const A=o.owner==="B"?X&&X.B:X&&X.A;if(A&&A.n)return{from:GR_FROM[A.k]||"story",who:A.n};return{from:o.owner==="kho"?"noivu":"story",who:""}}
function grGive(p,key,G){const n=goodsGive(p,key,{from:G.from,who:G.who});if(!n)return null;const e=p.inv[p.inv.length-1];
 try{if(p===S&&window.IEV&&IEV.hold){IEV.hold.got.push(e);IEV.claim.add(e)}}catch(x){}return{n,e}}
if(typeof j68cTrace==="function"){const t0=j68cTrace;j68cTrace=function(sd,X,st){const r=t0.apply(this,arguments);try{const g=sd&&GR_SEED[sd.id];if(!g||S.dead)return r;
  const id=Object.keys(sd.stances||{}).find(k=>sd.stances[k]===st);if(!id||!g.st[id])return r;const got=grGive(S,g.key,grGiver(sd.object,X));
  if(got){const j=e68c();const ob=j.ob[j.ob.length-1];if(ob&&ob.sid===sd.id)ob.inv=g.key;return `${r} ${grNote(got.n)}`}}catch(e){console.error("gr j68c",e)}return r}}
/* jitev: a comp that hands her a gift shows THAT item and flies it on the stances that keep it; the others send it back */
if(typeof ievE68==="function"){const v0=ievE68;ievE68=function(m){try{const id=/^e68c:/.test(m&&m.pid||"")?m.pid.slice(5):null;const g=id&&GR_SEED[id];const sd=g&&typeof J68C_SEEDS==="object"?J68C_SEEDS[id]:null;
  if(sd){let X=null;try{X=e68X(E68I["c:"+id],m.pp||{})}catch(e){}const S6=Object.entries(sd.stances||{}).map(([k,s])=>[k,ievTxt(X?e68Fill(j68cO(s.text,sd),X):s.text)]);
   return{key:g.key,acts:(m.opts||[]).map(o=>{const n=ievTxt(o&&o.n);const hit=S6.filter(([,t])=>n.indexOf(t)===0).sort((a,b)=>b[1].length-a[1].length)[0];
    if(hit&&g.st[hit[0]])return"keep";const v=ievVerb(n);return !v||v==="refuse"||v==="keep"?"back":v})}}}catch(e){console.error("gr iev",e)}return v0.apply(this,arguments)}}
/* ---------- 3. ARC67 stories / roads / rare endings ---------- */
/* [where: b beat · o option (its rt) · e end, text, [item kind, name] (or a list), giver] — every row a gift the text tells and no gi had */
const GR_ARC=[
 ["b",/ban cho ngươi một đôi vòng ngọc/,[["vongngoc","Đôi vòng ngọc"]],"hh"],
 ["b",/chuỗi hạt trầm của bà/,[["vongngoc","Chuỗi hạt trầm"]],"th"],
 ["b",/thỏi ngọc nhỏ khắc tên/,[["tinvat","Thỏi ngọc khắc tên"]],"emp"],
 ["b",/gửi biếu ngươi một cuộn vải/,[["luahang","Cuộn vải tiệm lụa"]],"story","Tiệm lụa ngoài cung"],
 ["b",/một thúng tơ và hai tấm lụa/,[["luahang","Thúng tơ ngự ban"],["luahang",""],["luahang",""]],"emp"],
 ["b",/đôi bình bạc đầu ngựa/,[["binhsu","Đôi bình bạc đầu ngựa"]],"emp"],
 ["b",/tấm vải gấm nâu/,[["gamto","Tấm gấm nâu"]],"th"],
 ["o",/thưởng ngươi một hộp yến/,[["yensao",""]],"hh"],
 ["o",/ban ngươi một khay tơ/,[["luahang","Khay tơ ngự ban"]],"emp"],
 ["o",/ban ngươi đĩa bánh/,[["banhtrai",""]],"th"],
 ["o",/một chuỗi tràng hạt/,[["vongngoc","Chuỗi tràng hạt"]],"th"],
 ["o",/một đôi bình ngọc từ kho riêng/,[["binhsu","Đôi bình ngọc"]],"th"],
 ["o",/bình thuốc mỡ/,[["thuocmo",""]],"emp"],
 ["o",/ban cho ngươi một cuốn nữ giới/,[["sachchep","Cuốn Nữ giới"]],"hh"],
 ["e",/ban cho ngươi một cây trâm\./,[["tramngoc",""]],"emp"],
 ["e",/cây trâm đông châu/,[["tramngoc","Trâm đông châu"]],"th"],
 ["e",/chùm chìa khóa/,[["tinvat","Chùm chìa khóa kho"]],"story","Lưu ma ma"],
 ["e",/nhẫn ngọc cài cung/,[["tinvat","Nhẫn ngọc cài cung"]],"emp"],
 ["e",/cây cung sừng của tiên đế/,[["cungbac","Cung sừng của tiên đế"]],"emp"],
 ["e",/nhẫn ấn khắc đôi cánh/,[["tinvat","Nhẫn ấn khắc đôi cánh"]],"story"],
 ["e",/chiếc hồ cừu trắng/,[["aolong","Áo hồ cừu trắng"]],"emp"],
 ["e",/ban ngươi ngọc bội/,[["ngocboi",""]],"emp"],
 ["e",/ngọc bội khắc chữ ‘Nhất thiên’/,[["ngocboi","Ngọc bội «Nhất thiên»"]],"emp"],
 ["e",/bộ diêu «Hải đường xuân thụy»/,[["boodieu","Bộ diêu «Hải đường xuân thụy»"]],"emp"],
 ["e",/Thái hậu ban ngươi một lệnh bài mới/,[["lenhbai",""]],"th"]];
const GR_ARC_KEYS=new Map();/* row → item keys (registered once) */
function grArcKeys(row){if(!GR_ARC_KEYS.has(row))GR_ARC_KEYS.set(row,row[2].map(([b,n])=>n?grItem(n,b):b).filter(k=>k&&IT[k]));return GR_ARC_KEYS.get(row)}
window.GR_ARC=GR_ARC;window.grArcKeys=grArcKeys;
/* reload safety (RV-198 §14): every gr_ key a told gift can put in a chest exists from script load, before any save is read — the story rows,
   the j72 th_tram trâm and the comp seeds (GR_SEED above); no grItem call creates a key only at the moment of giving */
const GR_TRAM_TH="Trâm phượng Thái hậu ban";
try{GR_ARC.forEach(grArcKeys);grItem(GR_TRAM_TH,"tramngoc")}catch(e){console.error("gr eager",e)}
function grTxt(x){if(typeof x==="function"){try{return String(x.toString())}catch(e){return""}}return String(x==null?"":x)}
/* the giver token of a story (who) is read by jstip stipWho67 from the text; a row may name a giver outright (gw) */
function grArcApply(){if(typeof ARC67!=="object")return 0;let n=0;
 for(const id in ARC67){const a=ARC67[id];if(!a)continue;
  for(const bid in (a.B||{})){const B=a.B[bid];if(!B)continue;
   if(!B.gi){const t=grTxt(B.t);const row=GR_ARC.find(r=>r[0]==="b"&&r[1].test(t));if(row){const K=grArcKeys(row);if(K.length){B.gi=[K,row[3]];if(row[4])B.gw=row[4];n++;
     /* options of that beat that refuse / hand it on do not take it (jstip: o.nogi) */
     (Array.isArray(B.o)?B.o:[]).forEach(o=>{let v=null;try{v=ievVerb(grTxt(o.n))}catch(e){}if(v==="refuse"||v==="back"||v==="give")o.nogi=1})}}}
   (Array.isArray(B.o)?B.o:[]).forEach(o=>{if(!o||o.gi)return;const t=grTxt(o.rt);const row=GR_ARC.find(r=>r[0]==="o"&&r[1].test(t));if(row){const K=grArcKeys(row);if(K.length){o.gi=[K,row[3]];if(row[4])o.gw=row[4];n++}}})}
  for(const ek in (a.E||{})){const E=a.E[ek];if(!E||E.gi)continue;const t=grTxt(E.t);const row=GR_ARC.find(r=>r[0]==="e"&&r[1].test(t));if(row){const K=grArcKeys(row);if(K.length){E.gi=[K,row[3]];if(row[4])E.gw=row[4];n++}}}}
 return n}
window.grArcApply=grArcApply;
try{grArcApply()}catch(e){console.error("gr arc",e)}
/* ARC67 roads built per life (jroadc composed roads) get the same rows: re-applied after start / load and before a story choice or ending */
(function(){const W=(f,pre)=>{if(typeof window[f]!=="function")return;const o=window[f];window[f]=function(){if(pre)try{grArcApply()}catch(e){}const r=o.apply(this,arguments);if(!pre)try{grArcApply()}catch(e){}return r}};
 W("start",0);W("loadSlot",0);W("res67",1);W("end67",1)})();
/* ---------- 4. E68 hand events + the other told gifts ---------- */
/* «Hoàng thượng ban cho ngươi một con vẹt…» (empGiftOdd #0): a real pet (jpet petTake: the same pet table as every other ban); «Dâng lại Thái hậu» hands it on */
(function(){const s=typeof E68I==="object"&&E68I.empGiftOdd;if(!s||typeof s.o!=="function"||typeof petTake!=="function")return;const o0=s.o;
 s.o=function(X){const L=o0.apply(this,arguments);try{if(((X&&X.vi)|0)%((s.v||[]).length||1)===0&&Array.isArray(L))L.forEach((o,i)=>{if(i>=2||!o||typeof o.go!=="function")return;const g0=o.go;
   o.go=function(){const r=g0.apply(this,arguments);try{const e=petTake("vet","Hoàng thượng ban","emp");if(e)log(`Vẹt ngũ sắc được đem về cung ngươi nuôi.`)}catch(x){console.error("gr vet",x)}return r}})}catch(e){console.error("gr e68",e)}return L}})();
/* j72 «Đổi ơn: trâm của Thái hậu»: accepting = the trâm she hands over is really hers */
(function(){const T=typeof T72I==="object"&&T72I.th_tram;if(!T||typeof T.acc!=="function")return;const a0=T.acc;
 T.acc=function(X){const r=a0.apply(this,arguments);try{const k=grItem(GR_TRAM_TH,"tramngoc");const n=goodsGive(S,k,{from:"th",who:"Thái hậu"});if(n)log(grNote(n))}catch(e){console.error("gr th_tram",e)}return r}})();
/* origin «ch» (Thái hậu's niece): the intro says «Thái hậu gửi ra một cây trâm ngọc»; it is in her chest when she enters (once, quietly) */
(function(){if(typeof oiPanels!=="function")return;const p0=oiPanels;oiPanels=function(home){const L=p0.apply(this,arguments);try{if(!home&&S&&!S.dead&&oiK()==="ch"&&!S.grOi){S.grOi=1;invAdd(S,{k:"tramngoc",from:"th",d:S.turn,giver:"Thái hậu"})}}catch(e){console.error("gr oi",e)}return L};window.oiPanels=oiPanels})();
/* ---------- 5. notices: every ban thưởng names where the gift went ---------- */
if(typeof bestow==="function"){const b0=bestow;bestow=function(p){const isS=p===S,inv0=isS?(S.inv||[]).slice():null,q0=Q.length;const r=b0.apply(this,arguments);
  try{if(isS){const add=(S.inv||[]).filter(e=>e&&!inv0.includes(e));const m=Q.slice(q0).find(x=>x&&/^(Thánh thượng ban thưởng|Ngự tứ)$/.test(x.t||""));
   if(add.length&&m&&typeof m.h==="string"&&!/đã cất vào rương/.test(m.h))m.h+=`<p>${grNote(add.map(e=>(typeof WD_ITEMS==="object"&&WD_ITEMS[e.k]&&WD_ITEMS[e.k].n)||itm(e.k).n))}</p>`}}catch(e){console.error("gr bestow",e)}return r};window.bestow=bestow}
})();
