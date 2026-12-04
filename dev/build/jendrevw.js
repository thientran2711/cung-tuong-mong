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
     line  = ONE sentence that belongs to THIS ending (E2-END-REVEAL-2, RV-E2-84 FAIL 1): the LAST sentence of the ending's own text t (grand exit / rare / closure /
             home heads) → else the legacy line naming a title she earned → else (a death) the card's own cause row (deathChain «Nguyên do») → else the passage's
             opening (direction / jleave) → else t → else the fate; never empty; existing text only (see endRevArgs)
   Picture: the kit's chain (BAL.endc.dir[d].next = C END-DIR-ART when on the CDN → .bg the LIVE end-bg → .art). Sizes: none here (the kit part / KIT_SIZE own them).
   Never: a second over() on a dead life (was dead → nothing), a co-op stand-in life computed for the other seat (CW.ctx / quiet → nothing), robots (the kit skips). ===== */
(function(){
if(typeof over!=="function")return;
const strip=s=>String(s==null?"":s).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
const R=()=>{try{return BAL.endc.rev}catch(e){return null}};
/* sentences of a passage (a sentence ends with . ! ? … — or .” after a quoted speech — before a space and a capital / an opening quote) */
const sents=s=>strip(s).replace(/([.!?…][”"»]?)\s+(?=[\p{Lu}“"«])/gu,"$1\n").split("\n").map(x=>x.trim()).filter(Boolean);/* no regex lookbehind: Safari < 16.4 (webkit-syntax gate) */
function endRevArgs(h,t,fate,alive){const B=R()||{kick:{}},K=B.kick||{};
 const live=typeof overAlive==="function"?overAlive(fate,alive):alive!==false;const H=strip(h);
 const kick=K.ge&&H.indexOf(K.ge)===0?K.ge:live?K.live:K.dead;/* the grand kicker read from BAL.endc.rev.kick (law 4: no word typed here) */
 let nm=strip(S.kend||H);if(kick&&nm.indexOf(kick+" · ")===0)nm=nm.slice(kick.length+3);
 const title=kick&&nm&&nm!==kick?`${kick} · ${nm}`:(nm||kick||"");
 /* E2-END-REVEAL-2 (RV-E2-84 FAIL 1, law 3 + law 11): the line belongs to THIS ending, never a direction sentence shared by dozens of endings.
    ① the ending's OWN text t (grand exit e.t, rare exit, closure / home heads): its LAST sentence that says something (≥ BAL.endc.rev.minW words, not the bare
      fate / title word) = the payoff; tags, the kc «(…)» tag and «(cơ may: …)» asides stripped first;
    ② the legacy sentence of the card's passage when it NAMES a title she earned («Sử sách chép ngươi là “…”»);
    ③ a death: the card's own cause row («Nguyên do: …», j32 deathChain — the very row the card prints), else its own cause sentence t;
    ④ only then the passage's opening (direction / jleave), then t, then the fate. Existing text only — no new words (law 7). */
 const mw=B.minW||1,bare=x=>{const y=x.replace(/[.!?…\s]+$/,"");return !y||[H,strip(fate),nm].some(z=>z&&z.replace(/[.!?…\s]+$/,"")===y)};
 const own=sents(strip(t).replace(/\s*\([^()]*\)/g,"")).filter(x=>x.split(/\s+/).length>=mw&&!bare(x)&&!/(^|\s)[+\-−]\d/.test(x));/* RV-E2-85: a stat-ledger sentence («thế lực nhà X -30, … Danh -8», jpq pqClan) is the card's result row, never the epilogue line */
 const ec=S.ecEp&&S.ecEp.f===S.fate?S.ecEp:null,lv=S.lvEp&&S.lvEp.f===S.fate?S.lvEp:null;
 const ex=lv||ec,L=ex?sents(ex.txt):[];/* the same passage the card prints (j32: ep || ec) */
 const leg=ex===ec&&L.length&&/“[^”]+”/.test(L[L.length-1])?L[L.length-1]:"";
 let cause="";if(!live&&typeof deathChain==="function"){try{cause=(deathChain(fate)||[]).map(strip).find(x=>!/^[^:.]{2,26}:\s*\S/.test(x))||""}catch(e){}}/* j32 chR: an unlabelled chain line = the «Nguyên do» row */
 const line=own[own.length-1]||leg||(live?"":cause||sents(t)[0])||L[0]||sents(t)[0]||strip(fate);/* a death names its own cause before any direction passage */
 return {dir:S.endDir||(live?"giu":"tu"),title,line}}
window.endRevArgs=endRevArgs;
/* E2-END-REVEAL-3 (LE-4 bundle 8: «giu real tap on the button hit:false»; law 11 = every end path): the life-start loading cover (jload KIT §35.3 #klife
   «Sửa soạn nhập cung», z 2147483500 — above every scene .kmov 9100 and #modal) is there for the pictures of a life still to be PLAYED. When that life ENDS
   while it is up (a death / an ending right after a life starts or loads), or a dead life's end card opens under it (a save on its end card loaded), the
   cover steps aside through its OWN exit — KLIFE.go, the very flag its «Vào cung ngay» button sets (the pictures keep coming in the background, jload
   lAfter; LIFE.again does not re-run after go) — so the death ink, the reveal and the end card are never under it and their button takes the tap.
   The same moment closes the life-start day card «Ngày 1 — …» (j79 §94b #kdaytc, z 12000 over the scenes) through its own close, if it is still up.
   Wiring only: no look, no layer, no kit code changed (law 9). A dead life is never re-covered: the check runs again after every render / showModal. */
let fromS=null;/* the life a start() was called from (Luân hồi off a dead life's end card): its cover is for the NEW life, never stepped aside for the old death */
const aside=()=>{try{const L=window.KLIFE;if(L&&L.on&&!L.go&&typeof S!=="undefined"&&S&&S.dead&&S!==fromS&&!(typeof CW!=="undefined"&&CW&&CW.ctx))L.go=true}catch(e){}};
window.kitEndGateAside=aside;
const o0=over;over=function(h,t,fate,alive){const was=typeof S==="undefined"||!S||S.dead;const r=o0.apply(this,arguments);
 try{if(!was&&S&&S.dead){aside();/* the «Ngày 1 — …» day card of the life start (j79 KIT §94b #kdaytc, z 12000, taps on) never stays over its end: closed by its own close (= a tap on it) */
  const dc=document.getElementById("kdaytc");if(dc&&typeof dc.onclick==="function")dc.onclick()}}catch(e){}
 try{if(!was&&S&&S.dead&&!(typeof CW!=="undefined"&&CW&&CW.ctx)&&typeof window.kitEndReveal==="function"){window.kitEndReveal(endRevArgs(h,t,fate,alive))}}catch(e){console.error("endrev",e)}
 return r};window.over=over;
/* after jload's own render / showModal wiring (setTimeout 0, registered earlier in the bundle → this one wraps outside it): a gate that a render of a
   DEAD life starts (a loaded save on its end card) is stepped aside at once, in the same task, before it paints */
setTimeout(()=>{try{if(typeof window.start==="function"){const s0=window.start;start=window.start=function(){fromS=typeof S!=="undefined"?S:null;return s0.apply(this,arguments)}}
 ["render","showModal"].forEach(k=>{const f=window[k];if(typeof f!=="function")return;const g=function(){const r=f.apply(this,arguments);aside();return r};
 window[k]=g;if(k==="render")render=g;else showModal=g})}catch(e){console.error("endrev gate",e)}},0);
})();
