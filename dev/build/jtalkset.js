/* ================= jtalkset: ONE MATTER = ONE FLAT SET of ≤ 3 buttons, one per tier (worker TALK-MERGE, MAIN CHÍNH 210) =================
   Owner (verbatim, 30/11 ~01:41Z): «cùng là một cái option nói chuyện với một người thì có thể là hầu chuyện, nó là mức nhẹ, rồi cái mức vừa là một cái nút
   gì đó, rồi nút nặng là một cái nút gì đó. Chứ không phải rằng là mình cho hay là hầu chuyện làm nhẹ vừa nặng, rồi một cái option khác rồi cũng nhẹ vừa
   nặng» → START_CORE law 2. Plan + table: dev/PROGRESS_talk-merge.md (MAIN 210 OK 30/11 ~02:03Z: Q1–Q5).
   The doors (jdoor «talk» / «hc» / «gh» / «tq» / «hau» / «pho» / «tk») already hold ONE button per tier (jone ONE mode: the best member runs its own road).
   This file only (1) gives every button of a set its tier word in the title, kit form «<việc> · nhẹ|vừa|nặng» (KIT §7.1 / §123 option titles), and
   (2) puts the buttons of one set side by side, nhẹ → vừa → nặng. No act is rewritten, no number typed (law 4); the raw list (negative keys) is kept.
   Law 1: an NPC's act of the same name sits in the same set (TS.tierOf(name, kind) is the one reading). ================================================ */
(function(){if(typeof talkOpts!=="function")return;
const txt=h=>String(h==null?"":h).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
/* the sets: [set id, kinds, [[tier, door key | RegExp on the button name], …]] */
const SETS=[
 ["noi",["rival","hh"],[["nhẹ","talk"],["nhẹ","hc"],["vừa","gh"],["nặng","tq"]]],                    /* talk with her: Trò chuyện / Hầu chuyện · Giúp đỡ nàng · Tặng quà */
 ["xin",["rival","hh"],[["nhẹ",/^(Mượn son phấn|Xin son phấn)/],["vừa",/^Nhờ giúp đỡ/],["nặng",/^Xin Hoàng hậu che chở/]]],/* ask her (MAIN 210 Q3) */
 ["choi",["rival","hh"],[["nhẹ",/^Cùng chơi/],["vừa",/^Thách đấu/]]],                                  /* play (MAIN 210 Q2: own matter, flat) */
 ["hau",["emp"],[["nhẹ","hau"],["vừa","pho"],["nặng","tk"]]],                                          /* the Emperor: Hầu chuyện · Hiến nghệ · Hầu ngài tiêu khiển */
 ["ai",null,[["nhẹ",/^Chào hỏi$/],["vừa",/^Hỏi người hầu: đó là ai\?$/]]],                             /* who is she: greet · ask a servant */
 ["hoi",["npc","elder"],[["nhẹ",/^Hỏi chuyện$/],["vừa",/^Hỏi lén$/],["nặng",/^Biếu$/]]]                /* open talk · covert talk (OD 24/11 ~07:58Z) · gift */
];
const TS={on:1,SETS};window.TS=TS;
/* the tier + set of one option (door option: its door key; plain option: its name) */
TS.of=function(a,kind){if(!a)return null;const n=txt(a.n);for(const [id,K,L] of SETS){if(K&&kind&&!K.includes(kind))continue;
  for(const [t,m] of L){if(typeof m==="string"?a.door===m:(!a.door&&m.test(n)))return {set:id,tier:t}}}return null};
TS.tierOf=(name,kind)=>{const r=TS.of({n:name},kind);return r&&r.tier};
const ORD={"nhẹ":0,"vừa":1,"nặng":2};
function decorate(p,A){if(!Array.isArray(A)||!A.length)return A;const kind=p&&p.kind;
 const tag=A.map(a=>{const r=TS.of(a,kind);if(r&&a)a.tsw=r.tier;return r});
 if(!tag.some(Boolean))return A;
 /* side by side: each set sits where its first button stood, its buttons nhẹ → vừa → nặng (stable) */
 /* the sets first, in table order (each set one run nhẹ → vừa → nặng: the 3-column card grid shows a set as one row), then the other buttons as they stood */
 const out=[];for(const [id] of SETS)A.map((x,i)=>[x,tag[i],i]).filter(z=>z[1]&&z[1].set===id).sort((u,v)=>ORD[u[1].tier]-ORD[v[1].tier]||u[2]-v[2]).forEach(z=>out.push(z[0]));
 A.forEach((a,j)=>{if(!tag[j])out.push(a)});
 for(const k of Object.keys(A))if(+k<0)out[k]=A[k];/* the raw list (jdoor negative keys) stays reachable */
 return out}
TS.decorate=decorate;
const t0=talkOpts;talkOpts=function(p){const A=t0.apply(this,arguments);if(!TS.on||(typeof DOOR==="object"&&DOOR&&DOOR.raw>0))return A;try{return decorate(p,A)}catch(e){console.error("jtalkset",e);return A}};
window.talkOpts=talkOpts;
/* the title of a button: «<việc> · <tier>» in plain text — the SAME title form as the kit tier rows of a ONE door (jone tierRows «<way> · <tier>»);
   RV-214 r1 item 4 (law 9): no own span / class (the r1 «ktw» part is gone); readers of the bare name strip the tier word (TS.bare) */
TS.title=a=>a&&a.tsw?`${a.n} · ${a.tsw}`:(a?a.n:"");
TS.bare=n=>String(n==null?"":n).replace(/ · (nhẹ|vừa|nặng)$/,"");
/* the place of an option in the sets (focus view order, RV-214 r1 item 3): set index · tier; -1 = not in a set */
TS.rank=(a,kind)=>{const r=TS.of(a,kind);if(!r)return -1;return SETS.findIndex(x=>x[0]===r.set)*3+ORD[r.tier]};
})();
