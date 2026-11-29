/* KK90 — TAB CARD ART, one picture per action (MAIN 203 order; source fault KK87b, owner 29/11 iPad «Thái y viện › Thái y › Y dược»: act-thai-y on two cards,
   act-xin-an-dien-h on «Xin bắt mạch», generic act-mua-hang on every «Mua thuốc …»). LAW 11 scan: dev/test/tab-card-art-scan.js (every place × every person × every group
   tab + every main tab; flags SHARED = one picture on cards with different actions, GENERIC = kit stand-in / category tile / word-rule fallback).
   PURE DATA + one lookup order, no new UI part (KIT §84 picture pipeline: kaNorm → kpOptArt → kitOptPic → kitActKey):
   (1) KIT_CARD_ART: a card name → an EXISTING painted act picture on the CDN (img/act-<slug>.webp, looked at one by one) that fits that action. It wins over the
       ACTS.json manifest entry (that entry is the one the cards SHARE) and over the word rules. A name may end in a tier tail « · nhẹ / vừa / nặng» (law 2): cut before lookup.
       Regex rows ([re, slug]) cover a family named by its object (KK87b cure cards «Mua / Xin thuốc trị mẩn · bậc» on review/kk-face-cond2).
   (2) A DOOR card (jdoor DOOR.T «Giao hảo», «Cùng chơi / Thách đấu», «Hầu chuyện» …) shows its rep member's picture (the jdoor design: rep = the member whose picture the door shows):
       kitOptPic reached the kit stand-in (KIT_PH) before the door's kitActArt route; now a stand-in / word-rule result asks kitActArt (doors → rep) first.
   Cards with no fitting painting stay on their stand-in and are listed in dev/kit/KIT_REQUESTS.md (KK90 TAB-CARD-ART) for Foreman C (Magnific gpt-2-6). */
const KIT_CARD_ART={
 /* Thái y (Thái y viện · tab «Y dược») */
 "Bài thuốc dễ thụ thai":"bai-thuoc-thu-thai-h","Mời làm thái y tâm phúc":"thai-y-tam-phuc-h","Xin bắt mạch":"thai-y","Bắt mạch, chữa bệnh":"thai-y-khac-bat-mach-h",
 /* Lễ nghi / người hầu / trò chuyện */
 "Thỉnh an Thái hậu":"thinh-an-th","Thêm cung nữ":"them-cung-nu-h","Thêm thái giám":"them-thai-giam-h","Hỏi chuyện":"hoi-chuyen-h",
 "Chọn làm cung nữ thân cận":"opt-than-can","Chào hỏi đúng lễ":"chao-hoi-dung-le-h",
 /* Kính sự phòng · tai mắt · dò la */
 "Xem sổ Kính sự phòng":"xem-so-thi-tam-h","Xem sổ thị tẩm":"xem-so-thi-tam","Mua chuộc":"mua-chuoc","Tai mắt":"nhan-lam-tai-mat-h","Dò la tin tức":"sai-di-do-la-h",
 /* person plaques (rival / npc / chest) — doors and acts that fell to the kit stand-in or a word-rule picture */
 "Cùng chơi / Thách đấu":"danh-co","Thăm lúc ốm mệt":"sang-tham-hoi-h","Hỏi lén":"nghe-len","Vu tội":"vu-oan","Bắt quỳ, vả miệng":"bi-phat-quy-h",
 "Lấy của":"gia-hoa-trom-do-h","Tố cáo":"to-giac","Mặc cả chứng cứ":"ban-chung-cu-h","Hậu lễ tạ tội":"cui-dau-nhan-loi-h","Nhờ người đứng giữa":"sai-nguoi-tang-h",
 "Rời cung":"opt-ev-roi-cung-cam","Hỏi chuyện cũ":"hoi-chuyen-cu-h",
 /* Tư trang › Việc */
 "Soát đồ":"kiem-tra-ruong-h","Kiểm tra đồ":"kiem-tra-ruong-h"/* the same card: painted under its first label, renamed «Soát đồ» after */};
const KIT_CARD_ART_RE=[
 [/^Mua thuốc giải độc\b/i,"trung-doc-thuoc-giai-h"],[/^Xin thuốc giải độc\b/i,"xin-thuoc-cho"],
 [/^Mua thuốc trị mẩn\b/i,"boc-thuoc"],[/^Xin thuốc trị mẩn\b/i,"xin-thuoc-cho-h"],
 [/^Mua thuốc Ngọc dung cao\b/i,"vet-thuong-lanh"]];
function kitCardArtKey(name){try{const t=(typeof kpPlain==="function"?kpPlain(name):String(name||"")).replace(/\s*·\s*(nhẹ|vừa|nặng)\s*$/i,"").trim();if(!t)return"";
  if(KIT_CARD_ART[t])return KIT_CARD_ART[t];for(const [re,k] of KIT_CARD_ART_RE)if(re.test(t))return k}catch(e){}return""}
if(typeof kitActKey==="function"){const k0=kitActKey;kitActKey=function(name){const k=kitCardArtKey(name);return k||k0.apply(this,arguments)};window.kitActKey=kitActKey}
if(typeof kitActArt==="function"){const a0=kitActArt;kitActArt=function(name){const r=a0.apply(this,arguments);try{const k=kitCardArtKey(name);if(k&&r)return Object.assign({},r,{src:`img/act-${k}.webp`})}catch(e){}return r};window.kitActArt=kitActArt}
if(typeof kitOptPic==="function"){const p0=kitOptPic;kitOptPic=function(title,b){const r=p0.apply(this,arguments);
  try{if(r&&!r.face&&/^(ph|rule|log|tam)$/.test(r.how||"")&&typeof kitActArt==="function"){const t=typeof kitOptPlain==="function"?kitOptPlain(title):String(title||"");
   const a=kitActArt(t),s=a&&a.src||"";if(s&&s!==r.src&&/img\/act-/.test(s)&&!/\/act-cat-/.test(s)&&(typeof kitOptOnCdn!=="function"||kitOptOnCdn(s)))return {src:s,key:"",how:"door"}}}catch(e){}return r};window.kitOptPic=kitOptPic}
window.KIT_CARD_ART=KIT_CARD_ART;window.kitCardArtKey=kitCardArtKey;
