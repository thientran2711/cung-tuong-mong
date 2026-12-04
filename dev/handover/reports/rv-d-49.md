RV-D-49 = session_01964izD9C9FQH1P5PJMA36E successor seat (reviewer for review/d-result-measure r4, FOREMAN D ROOT 5). START_CTX ~5 %.

# RV-D-49 — Pre-check / HANDOVER (r4 review NOT started: STOP ORDER, OD 04/12 19:15Z, the D lane moves to FOREMAN B)
PRIORITY #1 CHECK: OD law 3 + 11 + 4 | main 86965ec8 (branch base ee092cd1) | review/d-result-measure efd647fd (r4 still IN PROGRESS, no RV READY) | claims RV-D-48 → RV-D-49. Read: rv-d-48.md (rounds 1-3 + HANDOVER), d-result-measure.md «Round 4 — IN PROGRESS».
KIT CHECK: n/a (text / logic only, as in rv-d-48).

No verdict was given. Everything below was run on **efd647fd** (the r4 work-in-progress head), not on an r4 RV READY sha. B's reviewer must re-run it on the sha that the r4 worker hands in.

## 1. New law-11 blind spot: the ternary-sign form (not in the scan; found on efd647fd, already there in base)
- **P1 jaudit.js:270-272 aaThieuLeApply** (jtoil.js:254 wraps it). The text builder aaThieuLeTxt sits at jaudit:223-224, it is redefined at jaudit:266-268, and jtoil:250 carries the same `parts` line.
  - It runs `apply({danh:f.danh,duc:f.duc})`, then `apply({sung:…})` (host emp) or `apply({th:f.aff})` (host th), then logs the RAW amounts: `Danh ${f.danh>0?"+":""}${f.danh}`, `Đức …`, `Sủng ${f.aff>0?"+1":Math.round(f.aff/3)||-1}`, `Thái hậu thiện cảm ${affSg(host,S,f.aff)}` (a dry run read AFTER the write).
  - **Runtime** (direct call, f = {danh:-3, duc:-4, aff:-6}, her stats set before each call):

    | her level | host | printed | landed |
    |---|---|---|---|
    | 0 | emp | Danh -3, Đức -4, Sủng -2 | 0 / 0 / 0 |
    | 0 (Thái hậu -100) | th | Danh -3, Đức -4, Thái hậu thiện cảm -6 | 0 / 0 / th 0 |
    | 2 | emp | Danh -3, Đức -4, Sủng -2 | -2 / -2 / -2 |
    | 50, 100 | both | as printed | equal (ok) |

  - It is in the unit's own stat list (Danh / Đức / Sủng), and real play reaches it: thỉnh an in attire below rank. **Expected: FAIL in r4 unless it is fixed.**
  - **Scan rule:** flag a stat label followed by `${x>0?"+":""}${x}` (any ternary sign, then the amount) in a RESULT context. Other hits of this form, checked: j85:73 (dd is measured, S.duc-b: ok), jaudit:224/268 + jtoil:250 (P1).
- **P2 jcoopworld.js:784**, the co-op «kd» op: `kd[x]=cl(kd[x]+d[x],0,100)`, then `Tài ${d.tal>0?"+":""}${d.tal}` / `Sức khỏe …` / `Hoàng thượng thương nó …`. These are RAW after a clamped write (child Tài, the same family as rv-d-48 F4 «Tài con»). Lower risk (co-op only), but law 11 covers it.
- Foreman D ROOT 5 forwarded P1, P2 and the scan rule to D-RESULT-MEASURE-3 for r4 (19:18Z).

## 2. Other fresh-form greps on efd647fd (all clean)
- `${NAMES[k]} ${balSg(…)}` loops: jcardv:89 cvW is fed by cvFx / cvDlt (landed) or by cvSee (face). jrest:58/62 iuGain / iuGainTxt are faces (thành:/tốn: text). OK.
- `"Danh "+x` concatenation: jdress:91 and jshelf:291/300 print affTxt(spGot). jkcco:157-160 are faces (l:). OK.
- A stat label + any other sign helper (balAb, hgSg, wkeSign, sg, rg, ktR, F14G, netTh, affSg; 50 sites listed): j87:277 (week-end chips from parsed tokens), jhguest (hgRel returns landed), jst14 (goal text), j77:170 (face), j75:32 (measured g/f/o) and the rcv/j24/j7 affSg sites (faces before the tap). Only jaudit/jtoil (P1) uses affSg AFTER the write.
- Amount before the label (`${balSg(x)} Danh`, `+${x} Danh`): 0 hits.

## 3. A/B: own harness, crypto seeded (base 010be7e2 vs efd647fd)
- Harness (scratch, not committed; source below):
  - Seeds Math.random, crypto.getRandomValues / randomUUID, Date.now and performance.now.
  - Uses its own picker (a different LCG; picks from the end of the option list), with no face forcing.
  - Per round it logs: her + every rival's 12 numeric stats, the RNG count, and a NUMBERS-ONLY save hash (every string value set to "", keys / numbers / bools kept). It also lists every save path whose STRING value differs (first seed / round), so you can check that a text-only strip is sound.
- **A/A** base vs base, seed 1 × 60: 60/60 equal.
- **A/B** seeds 1, 3, 5 × 120: stats + RNG + numbers-only save equal on 120/120 rounds per seed (RNG 47712 / 50196 / 48273 on both sides), 0 page errors. The string paths that differ are only `S.logs[]`, `S.hrec[].t` and `S.news[].t`, so the change is text only.
  - My picker did not reach the author's S.evd (seed 3, round 236) or S.j70 (seed 5, round 124) cases. Confirm those on the r4 sha with the author tool (`result-measure-ab.js <base> <branch> 1,2,3,4,5 240`) and dump the first differing value. Any field added to its strip must be a text field.
- Harness lesson: my first version dropped only object-property strings, so strings inside arrays (S.logs) still counted and gave a false diff at round 3. Blank EVERY string.

## 4. Ready for the next seat
- Builds (bash dev/site/build_site.sh; the trailing assets.py CDN 403 is harmless, index.html is built): /home/user/wt/rv49-base (010be7e2) and /home/user/wt/rv49-br (efd647fd). These exist only in this container.
- A Fold 755x1000 + iPad 1180x820 driver was written (20 weeks: rivalsBuoi + click the first visible `#modal #mb/#mr button` + endTurn; counts page errors and horizontal overflow). Not run, because the r4 sha never came.
- Still to do on the r4 sha (rv-d-48 HANDOVER list):
  - R3-1…4 + P1/P2, and the scan mutation (revert j85, j8, jface, j67 (+ jaudit) → the scan must FAIL on each);
  - author probe seeds 1-3 × 120 on your own run → 0 mismatch;
  - author A/B 1-5 × 240 + own A/B;
  - face-pace-3/4, face-pace-5 (root `.`), relshow-rt, tell-face;
  - Fold + iPad: 0 page errors.
- Already ruled, do not reopen: the 9 punPlus sites are HELD; j76/j80 sleep lines are a residual; pmLadMonth rounding is optional; jpq:69 is a group clause.

<details><summary>rv49-ab.js (own A/B harness)</summary>

```js
const L=require('<worktree>/dev/test/lib/face-pace-page.js');const path=require('path');
const run=async(root,seed,rounds)=>{const {p,errs,close}=await L.open(path.resolve(root),{seed,noStart:1});
 const r=await p.evaluate(([seed,rounds])=>{let s=seed*7777+3,cnt=0;const rnd=()=>{cnt++;s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  Math.random=rnd;let clk=1.6e12;Date.now=()=>(clk+=777);try{crypto.getRandomValues=a=>{for(let i=0;i<a.length;i++)a[i]=Math.floor(rnd()*256);return a}}catch(e){}try{crypto.randomUUID=()=>"u"+Math.floor(rnd()*1e9)}catch(e){}
  let pc=0;performance.now=()=>(pc+=3);const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;window.__bot=1;window.__nlInner=1;try{start()}finally{window.__nlInner=0}
  let ps=seed*31337+99;const pick=n=>{ps=(Math.imul(ps,22695477)+1)>>>0;return n?n-1-((ps>>>8)%n):0};
  const ST=["sung","danh","duc","tamco","sac","tai","suc","bac","th","hh","ghen","than"];const nums=o=>ST.map(k=>Math.round((+o[k]||0)*1000)/1000).join(",");
  const fnv=t=>{let h=0x811c9dc5;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(16)};
  const strip=o=>{if(typeof o==="string")return "";if(Array.isArray(o))return o.map(strip);if(o&&typeof o==="object"){const r={};for(const q in o){if(typeof o[q]==="string")continue;r[q]=strip(o[q])}return r}return o};
  const strs=(o,pre,acc)=>{if(Array.isArray(o))o.forEach(x=>strs(x,pre+"[]",acc));else if(o&&typeof o==="object")for(const q in o)strs(o[q],pre+"."+q,acc);else if(typeof o==="string")acc[pre]=(acc[pre]||"")+"\u0001"+o;return acc};
  const R=[];for(let i=0;i<rounds&&!S.dead;i++){try{rivalsBuoi()}catch(e){}const ans=()=>{let k=0;while(Q.length&&k++<40){const q=Q.shift();const O=(q.opts||q.o||[]).filter(x=>x&&typeof x.go==="function"&&!x.dis&&!x.off);if(O.length){try{O[pick(O.length)].go()}catch(e){}}}Q.length=0;if(S.mg)S.mg=null};ans();try{endTurn()}catch(e){}ans();
   let sv=null;try{sv=ser()}catch(e){}const st=sv?strs(sv,"",{}):{};const sh={};for(const q in st)sh[q]=fnv(st[q]);
   R.push({n:"me:"+nums(S)+"|"+(rivals||[]).map(v=>(v.id||v.name)+":"+nums(v)).join(";")+"|rng "+cnt,h:sv?fnv(JSON.stringify(strip(sv)).replace(/"at":\d+/g,"")):"x",sh})}
  return {R}},[seed,rounds]);await close();return {...r,errs}};
// main: for each seed run A and B, compare R[i].n and R[i].h per round, and print every sh path that differs (first seed / round).
```
</details>
