/* ================= jendcard: THE END CARD — two titles + time-skip epilogue + picture BY DIRECTION (N22 unit (1) A; worker E2-N22-ENDCARD, review/e2-n22-endcard) =================
   Owner (verbatim, 01/12 ~21:20Z, OD): «Có bao nhiêu cái kết thì bây giờ mình tổng hợp nó lại theo những cái nào mà giống cái kết nào tựa nhau thì mình vẽ cái hình tượng trưng
   cho nó ... hướng kết là giữ phận, nắm quyền, rời cung và theo người ... cái kết nào rơi vô những cái hướng nào thì mình sẽ bỏ cái hình của cái chỗ đó».
   Owner (01/12 ~21:00Z / ~21:05Z): GO on reports/trungsinh.md §3 A — a two-title end card + a 3–4 sentence time-skip epilogue; MAIN 21:15Z: on ALL 176 + 47 endings + every alive closure.
   This file adds NO screen and NO kit part: j32 over() (the ONE life end card, jend kitEndScreen) asks it for
     endDirOf(h,t,fate,live,ep)   → the direction key of the ending (BAL.endc.dir: giu · quyen · roi · theo · ht · tu)
     endTitles(h,t,fate,live,nm,dir) → [cause title, legacy title] (kit title plates in kit rows, K-GE-3)
     endEpiFor(h,t,fate,live,dir)  → the «Về sau» time-skip of an ending that jleave does not write (in-palace, theo Hoàng thượng, lãnh cung for life),
                                     or the «Hậu thế» of a life that died after earning a grand / rare ending; null otherwise.
   Leave endings keep jleave's «Về sau» (lpvEpiFor, reused, law 13). Numbers = BAL.endc / BAL.leave (law 4). Words cổ trang (VANPHONG), no %.
   Drawn once per life and kept on S.ecEp (saved), like S.lvEp. ===== */
(function(){
const EB=()=>BAL.endc;
const strip=s=>String(s==null?"":s).replace(/<[^>]+>/g,"").trim();
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* ---------- (1) direction ---------- */
/* closure heads (the h over() receives, KIT_END.names keys) whose direction is not read from a jleave kind */
const HEAD_DIR={"Thái phi":"giu","Ma ma":"giu","Một đời an nhiên":"giu","Lãnh cung":"tu","Tuổi xuân tàn trong lãnh cung":"tu",
 "Tân đế đăng cơ":"quyen","Ban hoa":"roi",
 /* sibling N22 units, mapped here so they land right whichever merges first (FOREMAN E2 00:15Z; MAIN rec in reports/e2-n22-closures.md §5):
    review/e2-n22-closures «Một đời nơi lãnh cung» (she chose to live on quietly) + «Xin dời ra biệt cung» → giữ phận;
    review/e2-n22-theo-ht «Theo Hoàng thượng · <title>» → ht by HT_RE (head + fate «Cùng Thái thượng hoàng du ngoạn: …») */
 "Một đời nơi lãnh cung":"giu","Xin dời ra biệt cung":"giu",
 /* j99succ — ALL 13 heads of SUCC_END (rv67 #1: no ruling empress falls to «rời cung»); a SUCC_END head missing here → quyen by succDir, never a fall-through */
 "Hoàng thái hậu":"quyen","Mẫu hậu Hoàng thái hậu":"quyen","Thái hoàng thái hậu":"quyen","Thái hậu bị giam lỏng":"tu",
 "Nhiếp chính Thái hậu":"quyen","Thái hậu chấp chính":"quyen","Nhị thánh lâm triều":"quyen","Bị ép trả rèm":"tu",
 "Nữ đế":"quyen","Nữ đế thoái vị":"giu"/* Thái thượng hoàng, lives on in the palace by the lotus lake */,"Thiên cổ nhất đế":"quyen","Nữ đế bị phế":"tu","Mưu nghịch bất thành":"tu",
 /* home-life endings (jkc / jkc2, she never entered the palace; rv67 #2) */
 "Ở lại quê nhà":"giu","Nữ phu tử":"giu","Công chúa ở lại cố quốc":"giu","Làm người ở nhà lý trưởng":"giu",
 "Làm thiếp nhà phú hộ":"theo","Chính thất hầu phủ":"theo","Gả xa":"theo","Làm thiếp nhà quyền quý":"theo","Vợ quan thanh liêm":"theo",
 "Bỏ trốn":"theo"};/* the 6 home rare endings (kcR1–R6) read BAL.endc.rare via S.r97 (one table) */
/* the opening pool of an ending whose words differ from its direction's (Từ Ninh cung under guard is not lãnh cung) */
const HEAD_OPEN={"Thái hậu bị giam lỏng":"giam","Bị ép trả rèm":"giam"};
const succDir=H=>{try{if(typeof SUCC_END==="object")for(const k in SUCC_END)if(SUCC_END[k]&&SUCC_END[k].h===H)return HEAD_DIR[H]||"quyen"}catch(e){}return""};
const isHome=()=>{try{return !!(S&&S.kc&&!S.kc.inPal)}catch(e){return false}};
window.END_HEAD_DIR=HEAD_DIR;
const KIND_DIR={phu:"roi",que:"roi",tu:"roi",tron1:"roi",vuong:"roi",other:"roi",day:"giu",hon:"theo",thiep:"theo",tron:"theo",hoa:"theo",dan:"tu",duoi:"tu"};
const HT_RE=/du ngoạn|theo Hoàng thượng|cùng Hoàng thượng rời|Thái thượng hoàng/i;
function geHit(){try{const g=S&&S.ge,r=g&&g.res;if(!r||!r.ok||typeof GE_CAT!=="object"||!GE_CAT[g.b])return null;const e=GE_CAT[g.b].e[r.i];return e?{b:g.b,i:r.i,sh:r.sh,ti:r.ti,fork:e[3],e}:null}catch(e){return null}}
function rareHit(){try{const L=S&&S.r97;return L&&L.length?L[L.length-1]:null}catch(e){return null}}
const forkDir=f=>EB().fork[f]||"giu";
/* a rare ending's direction (BAL.endc.rare; «<road>_11» → its road's unless listed; unknown → giu) */
const rareDir=a=>{const T=EB().rare;return T[a]||T[String(a||"").replace(/_11$/,"")]||"giu"};
function endDirOf(h,t,fate,live,ep){const H=strip(h),F=strip(fate);
 if(!live)return"tu";
 if(/^Đại kết cục/.test(H)){const g=geHit();if(g)return forkDir(g.fork)}
 if(HT_RE.test(`${H} · ${F}`))return"ht";
 /* a rare ending's own exit (j97 r97 exit): jend's over() wrapper is OUTSIDE j32 over(), so S.kesT = KIT_END.next ("rare") is already set here (rv67 #5: live, scan row «rare exit · neutral head») */
 if(S&&S.kesT==="rare"){const r=rareHit();if(r)return rareDir(r.a)}
 if(isHome()){const r=rareHit();if(r&&/^kcR\d/.test(r.a||"")&&EB().rare[r.a])return EB().rare[r.a]}
 if(HEAD_DIR[H])return HEAD_DIR[H];{const d=succDir(H);if(d)return d}
 if(/lãnh cung/i.test(`${H} · ${F}`))return"tu";
 /* biệt cung after the reign change (E2-N22-CLOSURES unit (2), «Dời ra biệt cung sau quốc tang» / «Dưỡng thai nơi biệt cung»): she stays, set apart → giữ phận */
 if(/biệt cung/i.test(`${H} · ${F}`))return"giu";
 const k=ep&&ep.k?ep.k:(typeof lpvKindOf==="function"?lpvKindOf(h,fate,t,live):"");if(k&&KIND_DIR[k])return KIND_DIR[k];
 let ty="";try{ty=typeof kesLife==="function"?kesLife(h,fate,live):""}catch(e){}
 return ty==="exile"?"tu":ty==="throne"?"quyen":ty==="leave"?"roi":"giu"}
window.endDirOf=endDirOf;window.endRareDir=rareDir;
const dirRow=d=>EB().dir[d]||EB().dir.giu;
/* ---------- (2) titles ---------- */
function statVal(k){if(k==="kids")return (S.kids||[]).filter(x=>x&&x.alive).length;const v=S[k];return typeof v==="number"?v:0}
function legacyOf(skip){const B=EB(),g=geHit(),r=rareHit();
 if(g&&g.ti&&g.ti!==skip)return{name:g.ti,tier:B.tier.ge,sh:g.sh,src:"ge",why:`Đại kết cục kiếp này · ${GE_CAT[g.b].n}`};
 if(r&&r.ti&&r.ti!==skip)return{name:r.ti,tier:B.tier.rare,src:"rare",why:`Cơ duyên hiếm · ${r.tag||""}`.replace(/ · $/,"")};
 let best=null,bs=0;const hm=isHome();for(const [k,st,from,n0,w,nh] of B.legacy){const n=hm&&nh?nh:n0;/* a home life's own title where the palace one names the palace (RV-E2-72) */const v=statVal(st);if(v>=from&&v/from>bs&&n!==skip){bs=v/from;best={name:n,tier:B.tier.stat,src:k,why:`${w} ${v}`}}}
 if(best)return best;const home=!!(S.kc&&!S.kc.inPal);return{name:B.none[home?"home":"pal"],tier:B.tier.none,src:"none",why:home?"chưa từng vào cung":"không để lại dấu gì lớn"}}
function endTitles(h,t,fate,live,nm,dir){const B=EB(),H=strip(h),g=/^Đại kết cục/.test(H)?geHit():null;
 const c={name:strip(nm)||H||B.dir.tu.n,tier:g?B.tier.ge:(B.tier[dir]||B.tier.none),sh:g?g.sh:"",src:"cause",why:`${dirRow(dir).n} · ${strip(fate)}`};
 return [c,legacyOf(c.name)]}
window.endTitles=endTitles;
/* the kit row «Danh hiệu» (first row of «Một kiếp nhìn lại»): the two kit title plates side by side (iPad 1180x820: the card must fit with no clip, so no extra section) */
function endTitlesRow(T){if(!T||!T.length)return null;
 const pl=x=>typeof kitTitlePlate==="function"?kitTitlePlate({id:"endc-"+x.src,name:x.name,tier:x.tier,sh:x.sh||""},{id:false,cls:"kend-tp"}):`«${esc(x.name)}»`;
 return ["Danh hiệu",T.map(pl).join(" "),"t kend-ti"]}/* ONE value: the plates wrap as a pair, never a stray «·» opening a line (kitRows) */
window.endTitlesRow=endTitlesRow;

/* ---------- (3) epilogue words (cổ trang; {me} her name, {k} eldest living child, {n} children alive, {y} years, {a} age, {t2} legacy title) ---------- */
const OPEN={
 quyen:["Từ ngày ấy, ấn tín ở trong tay ngươi; lời ngươi nói ra, lục cung không ai dám trái.","Ngươi ngồi sau rèm châu nghe chính sự; triều thần tâu việc gì cũng phải ngoảnh về phía ngươi.","Cung điện của ngươi đèn sáng đến khuya; sổ sách, ấn tín, người ra kẻ vào đều qua tay ngươi."],
 giu:["Ngươi ở lại cung, giữ phận mình như giữ ngọn đèn trước gió.","Ngươi không tranh thêm, cũng không lùi bước; ngày tháng trong cung trôi đi như nước dưới cầu.","Cung của ngươi yên ắng, sớm tụng kinh, chiều chăm hoa; người mới vào cung gọi ngươi là bậc tiền bối."],
 ht:["Hoàng thượng truyền ngôi cho Thái tử, rồi cùng ngươi rời kinh thành trên một cỗ xe không cờ.","Ngươi theo người du ngoạn thiên hạ: mùa xuân ngắm hoa Giang Nam, mùa thu nghe sóng Động Đình.","Không còn chầu triều, không còn lục cung; chỉ còn hai người và những con đường chưa đi."],
 tu:["Cửa lãnh cung khép lại sau lưng ngươi; năm này qua năm khác chỉ có tiếng gió lùa qua song.","Ngươi sống những ngày còn lại trong gian phòng lạnh, áo cũ, cơm nguội, không ai đoái hoài.","Người đưa cơm thay mấy lượt; chẳng ai trong cung còn nhớ ngươi từng được sủng."],
 roi:["Ngươi rời bức tường son, bắt đầu một cuộc đời không ai ghi vào sổ cung.","Ngoài cung, ngày dài hơn và đêm yên hơn; ngươi sống như người thường."],
 giam:["Cửa Từ Ninh cung khóa then từ bên ngoài; cấm quân thay ca canh giữ ngày đêm.","Ngươi vẫn mang danh Thái hậu, nhưng mỗi bước ra khỏi điện đều có người theo sau.","Thân tín của ngươi bị đổi đi hết; người hầu mới chỉ cúi đầu, không ai nói với ngươi một câu thật lòng."],
 theo:["Ngươi theo người ấy đi, không ngoái lại nhìn cửa cung.","Từ nay nhà ngươi là nơi có người ấy; gian phòng nhỏ mà ấm."]};
const KIDS={y:["{k} lớn lên khôn ngoan; mỗi lần đến thỉnh an đều quỳ rất lâu trước mặt ngươi.","Con cháu ngươi {n} người, ngày mừng thọ quỳ kín cả thềm điện.","Ngươi tự tay dạy {k} đọc sách, dạy cả điều nên tránh trong cung."],
 ht:["{k} ở lại kinh thành gánh việc nước; thư nhà gửi theo mỗi trạm dịch.","Mỗi năm một lần, {k} sai người tìm cha mẹ giữa đường xa để dâng áo ấm."],
 n:["Ngươi không có con; mấy cung nữ cũ là người thân duy nhất bên ngươi.","Không con cái, ngươi nhận nuôi mấy đứa trẻ mồ côi trong cung, dạy chúng chữ và nghề.","Không có con nối dõi, ngươi coi những người hầu trung thành như ruột thịt."],
 ytu:["{k} bị cấm gặp ngươi; mỗi năm chỉ một lá thư lén gửi qua người đưa cơm.","Ngươi chỉ nghe tin {k} qua lời người đưa cơm, rồi ngồi lặng đến tối."],
 /* guarded Thái hậu (giam lỏng / bị ép trả rèm, HEAD_OPEN giam): the eldest child may be the very Emperor who shut her in — no «bị cấm gặp» (RV-E2-72, law 6) */
 ygiam:["{k} ít khi đến thỉnh an; mỗi lần đến chỉ đứng ngoài rèm nói vài câu lễ nghi rồi lui.","Ngày mừng thọ, con cháu đến lạy trước điện; cấm quân đứng chật hai bên thềm."],
 yout:["{k} thỉnh thoảng sai người mang quà ra thăm; ngươi giữ từng lá thư trong rương.","Con cháu {n} người, ngày tết về đông đủ trong gian nhà nhỏ."],
 nht:["Hai người không có con; nơi nào dừng chân, nơi ấy là nhà.","Không con cái theo hầu, chỉ có một lão thái giám già đánh xe cho hai người."],
 ntu:["Không con cái, không người thân đến thăm; chỉ có con mèo hoang nằm bên bậc cửa.","Không ai đứng ra xin cho ngươi; ngươi đã không còn ai trên đời này."],
 nout:["Ngươi không có con; láng giềng tốt bụng là người thân duy nhất."]};
const SKIP={_:["{y} năm sau, ngươi mất năm {a} tuổi, ra đi trong giấc ngủ một đêm cuối thu.","Ngươi sống thêm {y} năm nữa, đến năm {a} tuổi mới nhắm mắt.","Năm {a} tuổi, sau {y} năm như thế, ngươi trút hơi thở cuối cùng giữa tiếng chuông chiều."],
 tu:["{y} năm sau, ngươi mất năm {a} tuổi, bên ngọn đèn dầu đã cạn.","Ngươi chịu đựng thêm {y} năm; năm {a} tuổi, một sáng mùa đông người ta thấy ngươi đã lạnh."],
 ht:["{y} năm sau, hai người dừng chân ở một thôn nhỏ ven sông; năm {a} tuổi ngươi mất ở đó, tay vẫn nắm tay người.","Đi hết {y} năm đường xa, ngươi mất năm {a} tuổi, được chôn bên một rặng mai không tên."]};
const LEG={ge:["Sử sách chép ngươi là “{t2}”; người đời sau còn kể mãi.","Danh “{t2}” theo ngươi vào sử sách, con cháu đọc đến còn ngẩn người."],
 rare:["Người trong cung còn nhắc danh “{t2}” của ngươi nhiều năm sau.","Danh “{t2}” được ghi vào sổ cung, kẻ đến sau đọc mà kính phục."],
 duc:["Người đời nhớ ngươi là bậc hiền đức; tên ngươi được khắc lên bia một ngôi chùa."],bac:["Của cải ngươi để lại nuôi được ba đời con cháu."],
 tamco:["Người ta kể về ngươi bằng giọng dè chừng: một nữ nhân tâm cơ chẳng ai đoán thấu."],tai:["Thơ và nét chữ của ngươi được chép lại, truyền tay trong giới văn nhân."],
 sung:["Người đời sau vẫn kể chuyện ân sủng ngươi từng có, như kể một giấc mộng."],danh:["Tên ngươi còn được nhắc trong kinh thành nhiều năm sau."],kids:["Con cháu đầy nhà, giỗ ngươi năm nào cũng đông đủ."],
 none:["Sử cung chép tên ngươi chỉ một dòng; rồi cũng chẳng mấy ai còn nhớ.","Ngươi đi qua đời này lặng lẽ như một cánh hoa rơi trong vườn cung."]};
const POST={giu:["Cung cũ của ngươi được giữ nguyên; mỗi năm đến ngày giỗ lại có người thắp hương.","Những người ngươi từng che chở còn ở lại cung, kể cho kẻ mới đến nghe về ngươi."],
 quyen:["Những phép tắc ngươi đặt ra, lục cung còn giữ đến mấy đời vua sau.","Ấn tín ngươi từng cầm được cất vào kho, không ai dám dùng lại."],
 roi:["Người ngoài cung kể về ngươi như kể một truyền thuyết.","Nơi ngươi từng đi qua, người ta dựng một tấm bia nhỏ."],
 theo:["Người ấy giữ trọn lời hẹn, đến cuối đời vẫn nhắc tên ngươi.","Câu chuyện của ngươi và người ấy thành khúc hát trong dân gian."],
 ht:["Thiên hạ kể mãi chuyện vị phi theo Hoàng thượng đi khắp non sông."],tu:["Ngươi đi rồi, nhưng chuyện về ngươi còn ở lại."]};
const POST0=["Ngươi đi rồi, nhưng chuyện về ngươi còn ở lại.","Hương tàn khói lạnh, mà người đời chưa quên ngươi.","Mộ ngươi cỏ đã xanh, tên ngươi vẫn còn người nhắc."];/* the legacy line (LEG) names the title once */
/* HOME LIFE (rv67 #2): a life that closed at home before she ever entered (jkc / jkc2; S.kc && !S.kc.inPal) and that jleave's lpvKc passage does not write —
   no palace word (cung · lục cung · Hoàng thượng · tường son) in any of these lines */
const OPEN_H={giu:["Ngươi ở lại quê nhà; sớm hôm bên cha mẹ, chiều ra bờ ruộng dâu.","Ngày tháng nơi quê cũ trôi chậm như nước dưới chân cầu tre.","Chuyện tuyển tú năm nào chỉ còn là câu kể bên bếp lửa mỗi tối mùa đông."],
 theo:["Kiệu hoa đưa ngươi về nhà chồng; chuyện tuyển tú năm nào chỉ còn là câu kể cho con cháu.","Từ nay nhà ngươi là nơi có người ấy; gian phòng nhỏ mà ấm.","Ngươi theo người ấy đi, không ngoái lại nhìn ngõ nhà cũ."],
 roi:["Ngươi rời quê nhà ra đi; đường xa dặm dài, không quay về căn nhà cũ nữa.","Ngươi đi một con đường không nữ nhân nào trong họ từng đi."],
 quyen:["Sổ sách, thuyền buôn, người làm công đều qua tay ngươi; cả vùng phải nể mặt.","Lời ngươi nói ra, cả họ không ai dám trái; việc lớn việc nhỏ đều hỏi ý ngươi."],
 tron:["Ngươi theo người ấy xuống phương Nam; hai người sống trong ngôi nhà nhỏ bên sông, không ai biết họ là ai.","Từ đêm ấy, ngươi không còn là tiểu thư nhà ai; chỉ là vợ của một người thường."],
 thiep:["Ngươi về làm thiếp, ở gian phòng phía tây, sau chính thất.","Nhà ấy cũng có hậu viện, có thứ bậc; ngươi là người đến sau cùng."],
 o:["Ngươi ở nhà lý trưởng trừ nợ; sớm gánh nước, tối xay lúa.","Nợ nhà trả dần từng mùa; ngươi quen với tiếng chủ nhà gọi từ lúc gà chưa gáy."],
 co:["Ngươi ở lại cố quốc, giữa non nước quen thuộc từ thuở nhỏ.","Người khác đi hòa thân thay ngươi; mỗi năm ngươi thắp hương cầu bình an cho người ấy."]};
/* a home ending's own opening (else its direction's): jleave's Trả thẻ bài lines are reused where they fit with no partner name (law 13: LPV_OPEN_KC tu / day / hoa) */
const HOME_OPEN={"Bỏ trốn cùng người thương":"tron","Làm thiếp nhà phú hộ":"thiep","Làm thiếp nhà quyền quý":"thiep","Làm người ở nhà lý trưởng":"o","Công chúa ở lại cố quốc":"co",
 "Xuất gia":"kc:tu","Nữ phu tử":"kc:day","Hòa thân thay công chúa":"kc:hoa"};
const homeOpen=(H,dir)=>{const k=HOME_OPEN[H]||"";if(/^kc:/.test(k)){try{const L=LPV_OPEN_KC[k.slice(3)];if(L&&L.length)return L}catch(e){}}return OPEN_H[k]||OPEN_H[dir]||OPEN_H.giu};
const KIDS_H={y:["{k} lớn lên khỏe mạnh; ngày tết dắt cháu về quỳ lạy ngươi.","Con cháu ngươi {n} người, ngày mừng thọ đông kín sân nhà.","Ngươi tự tay dạy {k} đọc sách, dạy cả điều nên tránh ở đời."],
 n:["Ngươi không có con; mấy đứa cháu trong họ là người thân bên ngươi lúc tuổi già.","Không con cái, ngươi nhận nuôi một đứa trẻ mồ côi trong làng, dạy nó chữ và nghề."]};
const LEG_H={ge:["Người trong vùng còn nhắc danh “{t2}” của ngươi nhiều năm sau."],rare:["Người trong vùng còn nhắc danh “{t2}” của ngươi nhiều năm sau.","Danh “{t2}” được chép vào gia phả, con cháu đọc mà kính phục."],
 sung:["Người trong vùng vẫn kể chuyện ngươi thuở xuân thì, như kể một giấc mộng."],
 none:["Gia phả chép tên ngươi một dòng; rồi cũng chẳng mấy ai còn nhớ.","Ngươi đi qua đời này lặng lẽ như một cánh hoa rơi bên giậu cúc quê nhà."]};
const pk=L=>L[Math.floor(Math.random()*L.length)];
const fill=(x,o)=>String(x).replace(/\{(\w+)\}/g,(m,k)=>o[k]!=null?o[k]:m);
function endEpiFor(h,t,fate,live,dir){if(!S)return null;if(S.ecEp&&S.ecEp.f===fate)return S.ecEp;
 const B=EB(),L=BAL.leave,leg=legacyOf(strip(typeof endName==="function"?endName(h,t,fate,live):h));
 const kids=(S.kids||[]).filter(x=>x&&x.alive),k0=kids[0],o={me:S.name,n:kids.length,k:k0?(k0.name||"con ngươi"):"",t2:leg.name};
 let ep=null;
 if(live){const age=S.age||20,suc=typeof S.suc==="number"?S.suc:60,R=B.yrs[dir]||B.yrs.giu,H=strip(h),home=isHome();
  const y=Math.max(1,Math.round((R[0]+Math.floor(Math.random()*(R[1]-R[0]+1)))*(L.sucA+suc/L.sucD)));const a=Math.max(age+1,Math.min(L.maxAge,age+y));o.y=a-age;o.a=a;
  const P=home?[pk(homeOpen(H,dir)),pk(kids.length?KIDS_H.y:KIDS_H.n),pk(SKIP._),pk(LEG_H[leg.src]||LEG[leg.src]||LEG_H.none)]
   :[pk(OPEN[HEAD_OPEN[H]]||OPEN[dir]||OPEN.giu),pk(kids.length?(dir==="ht"?KIDS.ht:HEAD_OPEN[H]==="giam"?KIDS.ygiam:dir==="tu"?KIDS.ytu:dir==="roi"||dir==="theo"?KIDS.yout:KIDS.y):(dir==="ht"?KIDS.nht:dir==="tu"?KIDS.ntu:dir==="roi"||dir==="theo"?KIDS.nout:KIDS.n)),pk(SKIP[dir]||SKIP._),pk(LEG[leg.src]||LEG.none)];
  /* the heading: the direction's name; an ALIVE «tu» ending (lãnh cung for life, giam lỏng) never says the death word «Mệnh tận» (rv67 #3) → the ending's own name */
  const ti=dir==="tu"?(strip(typeof endName==="function"?endName(h,t,fate,live):"")||H||B.dir.tu.live):home?(dirRow(dir).nh||dirRow(dir).n):dirRow(dir).n;
  ep={f:fate,k:"endc",kind:"after",ti,dir,age:a,yrs:o.y,kids:kids.length,home:home?1:0,txt:P.map(x=>fill(x,o)).join(" ")}}
 else{const g=geHit(),r=rareHit();if(!g&&!r)return null;const gd=g?forkDir(g.fork):rareDir(r.a);
  const P=[pk(POST0),pk(POST[gd]||POST.tu),pk(LEG[leg.src]||LEG.none)];
  ep={f:fate,k:"endc",kind:"post",ti:"Hậu thế",dir:gd,txt:P.map(x=>fill(x,o)).join(" ")}}
 S.ecEp=ep;return ep}
window.endEpiFor=endEpiFor;
/* the kit rows j32 prints under «Một kiếp nhìn lại» for an endc passage (jleave lpvRows prints its own) */
function endEpiRows(ep){if(!ep||ep.kind!=="after")return[];return [["Về sau",`${ep.yrs} năm sau · mất năm ${ep.age} tuổi · ${ep.kids?`${ep.kids} người con`:"không con"}`,"t"]]}
window.endEpiRows=endEpiRows;
/* ---------- (4) the full-screen picture (kitEndScreen bg) by direction: the life end card and the Hồi kết nhánh result ---------- */
function curDir(){try{const m=typeof Q!=="undefined"?Q[0]:null;if(!m||!S)return"";
 if(m.pid==="geR"){const g=S.ge&&S.ge.res;if(!g)return"";if(!g.ok)return"tu";const h=geHit();return h?forkDir(h.fork):""}
 if(m.kend&&S.dead&&S.endDir)return S.endDir;
 if(m.endDir&&/\bkes-t-rare\b/.test(String(m.cls||"")))return m.endDir}catch(e){}return""}
const KE=window.KIT_END;if(KE&&typeof KE.bg==="function"){const b0=KE.bg;KE.bg=function(t){const d=curDir();const r=d&&EB()&&EB().dir[d];return r&&r.bg?r.bg:b0.apply(this,arguments)}}
/* a rare ending's result card (jend marks it kes-t-rare): its direction (BAL.endc.rare); no painted picture of its own → the direction picture */
if(typeof r97Take==="function"){const r0=r97Take;r97Take=function(){const before=new Set(typeof Q!=="undefined"?Q:[]);const r=r0.apply(this,arguments);
 try{const A=typeof th67==="function"?th67(arguments[0]):null;const d=A&&A.a?rareDir(A.a):"";
  if(d)(Q||[]).forEach(m=>{if(m&&!before.has(m)&&/\bkes-t-rare\b/.test(String(m.cls||""))){m.endDir=d;if(!m.art)m.art=dirRow(d).art}})}catch(e){console.error("endc",e)}return r};window.r97Take=r97Take}
/* the Hồi kết nhánh result card: a grand ending with no scene picture of its own (jge GE_ART) shows its direction picture; a fail = tu */
if(typeof PEND==="object"&&typeof PEND.geR==="function"){const g0=PEND.geR;PEND.geR=function(){const d=g0.apply(this,arguments);try{if(d&&!d.art){const r=S.ge&&S.ge.res,h=geHit();const k=r&&r.ok&&h?forkDir(h.fork):"tu";d.art=dirRow(k).art}}catch(e){console.error("endc",e)}return d}}
})();
