/* ===== K-STAND-CHIP (KK88, owner 29/11 ~18:17Z «Người nào bị cấm túc thì có chip cấm túc giống chip lãnh cung trên cái khung avatar á»; KIT §6.0c)
   ONE standing word on the avatar-frame label, the SAME part as the lãnh cung chip: rkOfFace(kind,o)[1] → «<title> · lãnh cung» (j19) and now
   «<title> · cấm túc» / «<title> · phạt quỳ» / «<title> · phạt trượng». Every frame label reads it: pframe .pfrw (pv / pMe / pServ),
   the j59 name tag + stage / focus plate (j59title → rkOfFace), the HUD rank chip #me-r (jk3 k3Hud, like lãnh cung).
   Law 1 (two-way): her and every NPC through the same state props — S.confined / v.confined (months, j13 / j54 / j3), p.pen (jface penGive, any person).
   Priority (MAIN 202): lãnh cung > giam lỏng (no such state in code) > cấm túc > others; ONE word only, so the label stays one line.
   The months / weeks left are NOT on the frame label: they live in the tap info (HUD chip «Cấm túc N tháng» j19, person card chip j15 / j63, face chip jface).
   Ends → the chip goes (read live from the state on every draw). Last module: wraps the outermost rkOfFace (after jkc / jkc2 / jselxsc / j42) and pMe (after j25 / j42). */
(function(){
 const PEN_W={quy:"phạt quỳ",truong:"phạt trượng"};
 const conf=p=>((p===S?S.confined:p&&p.confined)|0)>0;
 const penOn=p=>{try{if(!p||!p.pen||!(p.pen.until>wk()))return false;const d=window.KIT_FACEFX&&KIT_FACEFX.get&&KIT_FACEFX.get("phat");return d?KIT_FACEFX.seenOf(d,p,p.pen):p===S}catch(e){return false}};
 /* the ordered table: [id, on(p), word(p)] — lãnh cung first (j19 rkOfFace / outTitleN already writes it), giam lỏng would sit here if it ever exists */
 const STAND=[["cold",p=>!!(p===S?S.out:p&&p.out),()=>"lãnh cung"],["camtuc",conf,()=>"cấm túc"],["phat",penOn,p=>PEN_W[p.pen.k]||PEN_W.quy]];
 function kitStandOf(p){try{if(!p||typeof S==="undefined"||!S)return null;for(const s of STAND)if(s[1](p))return{id:s[0],w:s[2](p)};return null}catch(e){return null}}
 function kitStandJoin(t,p){const s=kitStandOf(p);if(!s||s.id==="cold"||!t)return t;const tail=" · "+s.w;return String(t).endsWith(tail)?t:t+tail}
 /* the person-card portrait band .pcs (j15 pcPort status — «Ở lãnh cung» / «Đã chết» there): the same standing as a band, lãnh cung keeps its own words */
 const BAND={camtuc:"Bị cấm túc",phat:p=>p.pen&&p.pen.k==="truong"?"Bị phạt trượng":"Bị phạt quỳ"};
 function kitStandBand(p){const s=kitStandOf(p);if(!s||s.id==="cold")return"";const b=BAND[s.id];return typeof b==="function"?b(p):b||""}
 window.kitStandBand=kitStandBand;window.kitStandOf=kitStandOf;window.kitStandJoin=kitStandJoin;window.KIT_STAND=STAND;
 if(typeof rkOfFace==="function"){const r0=rkOfFace;rkOfFace=function(kind,o){const g=r0.apply(this,arguments);if(!Array.isArray(g)||!o||(kind!=="consort"&&kind!=="serv"))return g;return[g[0],kitStandJoin(g[1],o)]};window.rkOfFace=rkOfFace}
 if(typeof pMe==="function"){const m0=pMe;pMe=function(){const f=m0.apply(this,arguments);if(f&&f.rw&&!S.out)f.rw=kitStandJoin(f.rw,S);return f};window.pMe=pMe}
 /* the HUD rank chip #me-r: jk3 k3Hud (private) rewrites it for lãnh cung; the other standings the same way, after every HUD writer (renderHUD j6 / render) */
 const meR=()=>{try{if(S&&!S.out&&kitStandOf(S)){const e=document.getElementById("me-r"),w=rkOfFace("consort",S)[1];if(e&&w&&e.textContent.trim()!==w)e.textContent=w}}catch(e){}};
 ["renderHUD","render"].forEach(n=>{if(typeof window[n]!=="function")return;const f0=window[n];const f=function(){const r=f0.apply(this,arguments);meR();return r};if(n==="render")render=f;else renderHUD=f});
})();
