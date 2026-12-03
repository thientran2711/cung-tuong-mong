/* ================= jendrevw: THE ENDING REVEAL WIRED TO EVERY ENDING (worker E2-END-REVEAL, review/e2-end-reveal; owner OD 02/12 ~13:35Z + OD 03/12 ~03:05Z «LOOK OK K-END-REVEAL») =================
   Owner ruling (OD 02/12 ~13:35Z, MAIN rec applied): after the Hồi kết choice the game first shows ONE BIG PAINTING full screen (the direction's own picture), slow fade-in
   + slight zoom, the ending title in gold («Đại kết cục · …»), one line of epilogue, soft music cue; tap → the summary card «Một kiếp nhìn lại»; E2 wires it to every ending.
   ONE choke point: every life ending of the game (176 grand + 47 road rare (+ bd_/pt_/«_11») + every closure head + home-road endings + deaths + lãnh cung for life + co-op
   seat endings) goes through over() (j32), which decides the direction (jendcard endDirOf → S.endDir, BAL.endc.dir) and queues the end card. This file wraps over() ONCE,
   AFTER the whole over() chain (it is assembled after jrebirth, the last over() wrapper), and plays the kit part kitEndReveal (jendrev, K-END-REVEAL, KIT §91.8 — used as is,
   law 9) on top of that card:
     dir   = S.endDir (the one direction table BAL.endc.dir; no direction is typed here — law 4)
     title = «<kicker> · <the ending's own name>» — the name = S.kend (jend endName, the card's own title); the kicker = BAL.endc.rev.kick (ge «Đại kết cục» · live «Kết cục» ·
             dead «Mệnh tận»), the same words the end card already prints
     line  = ONE sentence of the ending's own epilogue (the passage the card prints): its legacy line when that line NAMES a title she earned («Sử sách chép ngươi là “…”»,
             endc LEG ge / rare / stat), else its FIRST sentence (the direction's own opening: «Từ ngày ấy, ấn tín ở trong tay ngươi…»; jleave: what came after she left) —
             never the «nobody remembers» line on a triumphant ending; no passage (a plain death) → the first sentence of the card's own text t; never empty (fate last)
   Picture: the kit's chain (BAL.endc.dir[d].next = C END-DIR-ART when on the CDN → .bg the LIVE end-bg → .art). Sizes: none here (the kit part / KIT_SIZE own them).
   Never: a second over() on a dead life (was dead → nothing), a co-op stand-in life computed for the other seat (CW.ctx / quiet → nothing), robots (the kit skips). ===== */
(function(){
if(typeof over!=="function")return;
const strip=s=>String(s==null?"":s).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
const R=()=>{try{return BAL.endc.rev}catch(e){return null}};
/* sentences of a passage (a sentence ends with . ! ? … before a space and a capital / an opening quote) */
const sents=s=>strip(s).replace(/([.!?…])\s+(?=[\p{Lu}“"«])/gu,"$1\n").split("\n").map(x=>x.trim()).filter(Boolean);/* no regex lookbehind: Safari < 16.4 (webkit-syntax gate) */
function endRevArgs(h,t,fate,alive){const B=R()||{kick:{}},K=B.kick||{};
 const live=typeof overAlive==="function"?overAlive(fate,alive):alive!==false;const H=strip(h);
 const kick=K.ge&&H.indexOf(K.ge)===0?K.ge:live?K.live:K.dead;/* the grand kicker read from BAL.endc.rev.kick (law 4: no word typed here) */
 let nm=strip(S.kend||H);if(kick&&nm.indexOf(kick+" · ")===0)nm=nm.slice(kick.length+3);
 const title=kick&&nm&&nm!==kick?`${kick} · ${nm}`:(nm||kick||"");
 const ec=S.ecEp&&S.ecEp.f===S.fate?S.ecEp:null,lv=S.lvEp&&S.lvEp.f===S.fate?S.lvEp:null;
 let line="";const ex=lv||ec;/* the same passage the card prints (j32: ep || ec) */
 if(ex){const L=sents(ex.txt),z=L[L.length-1]||"";line=ex===ec&&/“[^”]+”/.test(z)?z:L[0]||""}
 if(!line)line=sents(t)[0]||"";if(!line)line=strip(fate);
 return {dir:S.endDir||(live?"giu":"tu"),title,line}}
window.endRevArgs=endRevArgs;
const o0=over;over=function(h,t,fate,alive){const was=typeof S==="undefined"||!S||S.dead;const r=o0.apply(this,arguments);
 try{if(!was&&S&&S.dead&&!(typeof CW!=="undefined"&&CW&&CW.ctx)&&typeof window.kitEndReveal==="function"){window.kitEndReveal(endRevArgs(h,t,fate,alive))}}catch(e){console.error("endrev",e)}
 return r};window.over=over;
})();
