/* ================= jknstrip: kitNightStrip «DẢI ĐÊM» — THE TUẦN'S NIGHTS AS A ROW OF DAY BOXES (KIT §105) =================
   KIT REQUEST K-NIGHT-STRIP (NIGHT-TRAY, MAIN 205; KK92). Owner 29/11 19:25Z (verbatim in dev/kit/KIT_REQUESTS.md): in the thị tẩm / lật-thẻ
   result frame, a strip of small square boxes for her tuần: the night her card was turned ✓, a night it was not ✗, so she sees at a glance
   which nights of that tuần were hers. A tuần in the game = BAL.nt.days nights (10, the Kính sự phòng ledger, OD 16/11) → one box per night.
   kitNightStrip(days,{played,ky,cap,legend}) → HTML ("" when no days):
     days   = S.ledger.days ([{d, w ("me" | id | null), y}]) or any [{d, me:true|false}]
     played = index into days of the night being shown (the gold ring, like §58 «today»); default -1
     ky     = her cycle days (day numbers; jcycle cycleDaysOf) — red box + kitKyMark blood drop (card put away). Her own false report keeps the card on the tray:
              pass ky already filtered (kitNightStripNow uses jledger ldCyDay, which honours S.cyb.lie). A night she was turned shows ✓ first.
     legend = false hides the one key line under the boxes.
   kitNightStripNow() = the live tuần: S.ledger (this tuần only, jledger cur via ldOn) + ldCyDay(S,d) + the played index L.p; "" when no ledger runs.
   Box = day label («mồng 1» … «mồng 10», then «11» … «30», the jcycle dName words) + ONE mark. Sizes: KIT_SIZE.nstrip (one row of 10 on Fold 755 + iPad 1180;
   a host with a narrow card may pass {cols:KIT_SIZE.nstrip.narrowCols} for 2×5 like §58). No motion (a static strip; reduced motion needs nothing). No save data. */
(function(){
const Z=()=>(typeof KIT_SIZE==="object"&&KIT_SIZE.nstrip)||{box:40,gap:4,cols:10,narrowCols:5};
/* kitKyMark() — THE kỳ nguyệt sự mark (owner 29/11 20:15Z: «Cái ngày nào mà kỳ kinh nguyệt á là nên để màu đỏ, hoặc là để cái hình cái giọt máu ở đó…»):
   a small red blood drop, color --k-ky. ONE mark for every place that shows her kỳ days (KIT §105.1 family: this strip, §58 kitMonthCal day cell + day box, Sổ nguyệt sự). */
function kitKyMark(cls){return `<span class="kky${cls?" "+cls:""}" aria-hidden="true"><svg viewBox="0 0 12 14" focusable="false"><path d="M6 .6C4.6 3 1.4 6.4 1.4 9.1a4.6 4.6 0 0 0 9.2 0C10.6 6.4 7.4 3 6 .6z"/><path class="kky-h" d="M3.9 8.6c0 1.3.8 2.3 1.9 2.6"/></svg></span>`}
window.kitKyMark=kitKyMark;
const isMe=e=>!!e&&(e.me===true||e.w==="me");
function kitNightStrip(days,o){o=o||{};if(!Array.isArray(days)||!days.length)return"";const z=Z();const ky=new Set(o.ky||[]);const pl=o.played==null?-1:+o.played;
 const n=days.length,cols=Math.min(n,+o.cols||z.cols);
 const cells=days.map((e,i)=>{const d=+e.d||i+1,me=isMe(e),k=!me&&ky.has(d),on=i===pl;
  const mk=me?"✓":k?kitKyMark():"✗",st=me?"được lật thẻ":k?"kỳ nguyệt sự, thẻ bài tạm cất":"không được lật thẻ",lab=d<=10?`<i>mồng</i>${d}`:`${d}`;
  return `<span class="knst-d${me?" y":k?" k":" n"}${on?" on":""}" role="listitem" aria-label="${d<=10?"Mồng ":"Ngày "}${d}: ${st}${on?" (đêm này)":""}"><span class="knst-l">${lab}</span><b class="knst-m" aria-hidden="true">${mk}</b></span>`}).join("");
 const kyOn=days.some((e,i)=>!isMe(e)&&ky.has(+e.d||i+1));
 const leg=o.legend===false?"":`<small class="knst-k">✓ được lật thẻ · ✗ không${kyOn?` · ${kitKyMark()} kỳ nguyệt sự, thẻ bài tạm cất`:""}</small>`;
 return `<div class="knst" style="--knst-b:${z.box}px;--knst-g:${z.gap}px;--knst-c:${cols}">${o.cap?`<small class="knst-t">${o.cap}</small>`:""}<div class="knst-r" role="list">${cells}</div>${leg}</div>`}
function kitNightStripNow(o){try{if(typeof window.ldOn!=="function"||!window.ldOn()||!S||!S.ledger)return"";const L=S.ledger;if(typeof wk==="function"&&L.wk!==wk())return"";
 const ky=(L.days||[]).map(e=>+e.d).filter(d=>typeof window.ldCyDay==="function"&&window.ldCyDay(S,d));
 return kitNightStrip(L.days||[],Object.assign({played:L.p,ky},o||{}))}catch(e){return""}}
window.kitNightStrip=kitNightStrip;window.kitNightStripNow=kitNightStripNow;

/* ---------- kit sample page (§105): a sample tuần (no live save needed) + the live one when a ledger runs ---------- */
const demo=(base,me)=>Array.from({length:(typeof BAL==="object"&&BAL.nt&&BAL.nt.days)||10},(_,i)=>({d:base+i+1,w:me.includes(base+i+1)?"me":null}));
const fc=()=>{try{return typeof S!=="undefined"&&S&&typeof kmFace==="function"?kmFace(S,"big"):""}catch(e){return""}};/* her face, as jflip resHTML / j93 put it in .kmres */
const res=(b,t,inner)=>`<div class="kmres" style="animation:none;margin:6px 0">${fc()}<div><b>${b}</b><small>${t}</small>${inner}</div></div>`;
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push(
 {id:"§105",title:"kitNightStrip «dải đêm»: các đêm trong tuần (✓ được lật · ✗ không · kỳ · đêm đang xem viền vàng), trong khung kết quả .kmres",
  html:()=>res("Thẻ bài của ngươi được lật.","Hoàng thượng chọn ngươi hầu đêm mồng 3.",kitNightStrip(demo(0,[3,7]),{played:2,ky:[8,9,10]}))+
   res("Đêm rằm, Hoàng thượng sang cung Hoàng hậu.","Thẻ bài của ngươi không được lật tuần này.",kitNightStrip(demo(10,[]),{played:4}))+
   `<div class="kmres" style="animation:none;margin:6px 0"><div><b>Tuần này (sổ thật)</b>${kitNightStripNow()||"<small>Chưa có sổ Kính sự phòng tuần này.</small>"}</div></div>`})}catch(e){}

const st=document.createElement("style");st.id="knst-css";st.textContent=`
:root{--k-ky:#b3262e;--k-ky-bg:#fbe3e1}
.kky{display:inline-block;width:.78em;height:.92em;vertical-align:-.1em;line-height:0;flex:none}
.kky svg{display:block;width:100%;height:100%;overflow:visible}.kky path{fill:var(--k-ky)}.kky .kky-h{fill:none;stroke:#fff;stroke-opacity:.55;stroke-width:1.1;stroke-linecap:round}
.knst{display:block;margin-top:6px;max-width:100%}
.knst-t{display:block;font-size:.72rem;color:var(--dim);margin-bottom:3px}
.knst-r{display:grid;grid-template-columns:repeat(var(--knst-c),var(--knst-b));gap:var(--knst-g);justify-content:start}
.knst-d{position:relative;width:var(--knst-b);aspect-ratio:1/1;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;border:1px solid var(--k-hair,#c9b48a);border-radius:6px;background:var(--k-card,#fffaf0);color:var(--ink);line-height:1;overflow:hidden}
.knst-l{font-size:.66rem;line-height:1.1;color:var(--dim);white-space:nowrap}
.knst-l i{font-style:normal;font-size:.82em;margin-right:1px}
.knst-m{font-size:.9rem;font-weight:700;margin-top:2px;line-height:1}
.knst-d.y{background:#eef5e8;border-color:var(--k-ok,#3c6b32)}.knst-d.y .knst-m{color:var(--k-ok,#3c6b32)}
.knst-d.n .knst-m{color:#9a4a3a;opacity:.8}
.knst-d.k{background:var(--k-ky-bg);border-color:var(--k-ky)}.knst-d.k .knst-l{color:var(--k-ky)}.knst-d.k .kky{width:12px;height:14px}
.knst-d.on{border:2px solid var(--gold);box-shadow:0 0 0 2px #f0d07088}
.knst-k{display:block;font-size:.66rem;color:var(--dim);margin-top:3px}
`;document.head.appendChild(st);
})();
