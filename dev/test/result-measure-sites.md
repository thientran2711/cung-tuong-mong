# D-RESULT-MEASURE site table (every result-kind site read, per group; rows marked fixed/kept)

Note: rows that say a punPlus site was split are superseded: all 8 splits were reverted (HELD, see dev/handover/reports/d-result-measure.md).

# D-RESULT-MEASURE — group 1 (j92 / j8 / j3 / j4 / j9)

Measured with `spGot` (jstatpace); text prints `affTxt(landed)`; Sủng stays on `sgOf` / `sgStat` (SG_LAND). `punPlus(p,fx,f)` sites: an agent first split them into spGot + punPlus(p,null,f); that was REVERTED (jaccw's punPlus may hold the penalty into the punishment record and pays fx after f), so they stay `punPlus(p,fx,f)` with the BAL amount and are classed HELD in the scan. No amount, roll or apply order changed. All edited files pass `new Function(...)`.

| file:line | label | class | action |
|---|---|---|---|
| j92.js:271 | Danh WD.festOkDanh | RES-NPC | fixed: `gWf=spGot({danh},null,p)` → `affTxt(gWf.danh)` |
| j92.js:272 | Danh danhWdRemark | RES-NPC | fixed: `gWr=spGot({danh,sung},null,p)` + `punPlus(p,null,…)`; Sủng kept sgOf |
| j92.js:291 | Danh danhWdAccuseFalse | RES-NPC | fixed: `gWa1` (accuser a) |
| j92.js:291 | Danh danhWdAccuseT | RES-NPC | fixed: `gWa2` (target t) |
| j92.js:295 | Danh danhWdAccuse_3 | RES-NPC | fixed: `gWa4` + `punPlus(t,null,…)` |
| j92.js:296 | Danh danhWdAccuse_4 | RES-NPC | fixed: `gWa5` |
| j92.js:297 | Danh danhWdAccuse | RES-NPC | fixed: `gWa6` + `punPlus(t,null,…)`; Sủng kept sgOf |
| j92.js:358 | Danh danhWdFrameResolve_3 | RES-NPC | fixed: `gFr1` (a) |
| j92.js:363 | Danh danhGuilty_2 | RES-NPC | fixed: `gFr2` (t) |
| j92.js:365 | Danh danhWdFrameResolve | RES-ELSEWHERE | fixed: applied inside wdFrameClear (ap(cu,danh); relAdd/evA/punish don't touch danh) → `let n=0;gFr3=spGot("danh",()=>{n=wdFrameClear(t,cu)},cu)` |
| j92.js:367 | Danh danhWdFrameResolve_2 | RES-NPC | fixed: `gFr4` + `punPlus(t,null,()=>caseVerdict…)`; Sủng kept sgOf |
| j92.js:375 (×2) | Danh danhWdFrameResolve | RES-ELSEWHERE | fixed: her PEND clear → `gFr5=spGot("danh",()=>{n=wdFrameClear(S,cu)},cu)`, used in card + log |
| j92.js:400 | Danh -WD.sellDanh | RES-NPC | fixed: `gSl1`, «Danh -X» → «Danh ${affTxt}» |
| j92.js:405 | Danh -WD.sellDanh | RES-NPC | fixed: `gSl2` |
| j92.js:432 | Danh J.danhGo | RES-NPC | fixed: `gNt=spGot({sung,danh},null,p)`; Sủng kept sgOf |
| j8.js:140 | Danh danhDeathSentence | RES-NPC | fixed: `gDs` (deathSentence mercy) |
| j8.js:249 | Danh danhVpAccuse | RES-NPC | fixed: `gVa` + `punPlus(t,null,()=>chPunish…)` |
| j8.js:338 | Danh danhUseItem | RES-NPC | fixed: `gBn` (tgt) |
| j8.js:399 | Danh danhSearch | RES-NPC | fixed: `gSr` + `punPlus(p,null,…)` |
| j8.js:407 | Danh BAL.dh.hieu.danhG | RES-ELSEWHERE | fixed: applied in dhHieuGrant (jdh2) → in bestow `gHi=spGot("danh",()=>{tt=dhHieuGrant(…)},p)`; «Danh +X» → «Danh ${affTxt(gHi)}» |
| j8.js:447 | Danh danhGo_2 | FACE | left: night option text (« · thành: … · kèm: … (nếu đang đeo)») |
| j8.js:490 | Danh danhGo_2 | RES-HER | fixed: nightVp `gNv=spGot({danh})` |
| j8.js:514 (×6) | Sủng G.hit / Danh G.susp[1] / Sủng G.dg[0] / Danh G.dg[1] / Sủng G.fail / Danh G.danhF | FACE | left: n2SlX option text (word · thành: … · hỏng: …) |
| j8.js:722 | Danh tw.g.reward[2] | RES-HER (p may be her; text only if p===S) | fixed: `gRw=spGot({danh},null,p)` |
| j8.js:728 | Danh festDanh | RES-HER | fixed: `gFe=spGot({sung,danh},null,w)` (measured before bestow, which may add hiệu Danh of its own); Sủng kept sgStat |
| j8.js:741 | Danh confNo.danh (+ Thái hậu confNo.th) | RES-ELSEWHERE | fixed: applied in confJewel (jpun) → nested `gCf1=spGot("danh",()=>{gCf2=spGot("th",()=>{n=confJewel(S,v)})})`; text `Danh ${affTxt(gCf1)}, Thái hậu ${affTxt(gCf2)}` (`const n` → `let n=""`) |
| j3.js:236 | Sắc S.sac | STATUS | left: prints the current value «(Sắc N)», not a change |
| j4.js:40 | Danh danhMonth_4 | RES-HER | fixed: `gCn=spGot({danh,sung})` + `punPlus(S,null,…)`; Sủng kept sgStat |
| j9.js:180 | Danh danhTrip | RES-NPC | fixed: `gTr=spGot({danh},null,t)` |

## Same fault found outside the list (fixed)

| file:line | label | class | action |
|---|---|---|---|
| j92.js:270 | Danh -(underDanh+festUnderDanh) | RES-NPC | fixed: `gWu` |
| j92.js:292 | Danh danhWdAccuse_2 | RES-NPC | fixed: `gWa3` (a) |
| j92.js:378 | Danh danhWdFrameResolve_2 (her theft verdict card) | RES-HER | fixed: `gFr6=spGot({danh,sung})` replaces `apply(…)` |
| j8.js:192 | Danh ${NM(t)} -${d} (framed) | RES-ELSEWHERE | fixed: framed() applies; `let d=0;gFm1=spGot("danh",()=>{d=framed(t,…)},t)` |
| j8.js:215 | Tài -talF (kid học sa sút) | RES-NPC (kid, cl 0..100) | fixed: `gKt=spGot("tal",()=>{k.tal=cl(…)},k)` |
| j8.js:396 | Danh -${d} (bùa search) | RES-ELSEWHERE | fixed: `gFm2=spGot("danh",()=>{d=framed(p,…)},p)` inside the try |
| j8.js:602 | Danh danhBirthP | RES-HER (person-generic) | fixed: `gBp` + `punPlus(p,null,…)` |
| j8.js:643 | Danh maidMonthP | RES-HER (person-generic) | fixed: the text printed the relation amount (maidMonthP) while the code applies danh -10 → `gMm=spGot({danh:-10},null,p)` |
| j3.js:170 | Danh kid.heirDanh | RES-ELSEWHERE | fixed: applied in jkidlife's setHeir wrap → `gHd=spGot("danh",()=>setHeir(k,v))` |

## Seen and left
- j8.js:507 n2AskG (Đức / Danh / Bạc J.*) — FACE (pillow-ask option words).
- j8.js:785 «Đang mặc: Sắc +… Danh +…» — STATUS (worn gear).
- j4.js:96 «Cần Danh …» — requirement.
- Bạc lines (j92 399/404/406/448, j8 343/648/793/795, j4 51) — Bạc is not a paced stat and not in this unit's label set; left.
# D-RESULT-MEASURE — group 2 results

| file:line | label | class | action |
|---|---|---|---|
| j71.js:113 | Danh danhCRun7 | FACE | left: `gain=` «thành:» card option text |
| j71.js:113 | Danh danhCRun7_2 | FACE | left: `lose=` «hỏng:» card text |
| j71.js:197 | Danh danhNpc | RES-NPC | fixed: `const gq7=spGot({bac,danh,duc},null,v)` → `Danh ${affTxt(gq7.danh)}` |
| j71.js:197 | Đức ducNpc | RES-NPC | fixed: same, `Đức ${affTxt(gq7.duc)}` |
| j71.js:291 | Danh danhNpc_2 | RES-NPC | fixed: `gh7=spGot({danh,duc:2},null,v)` → `affTxt(gh7.danh)` |
| j71.js:299 | Danh danhNpc_3 | RES-NPC | fixed: `gt7=spGot({suc,danh,th},null,v)` → `affTxt(gt7.danh)` |
| j71.js:340 | Danh danhCRun7 | FACE | left: card `gain=` |
| j71.js:340 | Danh danhCRun7_2 | FACE | left: card `lose=` |
| j71.js:392 | Danh danhFxFin7 | FACE | left: card `lose=` |
| jshelf.js:287 | Danh falseDanhA | RES-NPC | fixed: `fa=spGot({danh},null,a).danh` → `Danh ${affTxt(fa)}` |
| jshelf.js:287 | Danh falseDanhT | RES-NPC | fixed: `ft=spGot(...,null,t).danh`; «Danh +${…}» → `Danh ${affTxt(ft)}` |
| jshelf.js:293 | Đức ducT | RES-NPC | fixed: `gx=spGot({duc,danh},null,t)` → `affTxt(gx.duc)` |
| jshelf.js:293 | Danh danhT | RES-NPC | fixed: `affTxt(gx.danh)` |
| jshelf.js:304 | Danh vpDanhT / danhVpAccuse | RES-NPC (part) / RES-ELSEWHERE (part) | vpDanhT branch fixed: `vd=spGot({danh:B.vpDanhT},null,t).danh` → `affTxt(vd)`; danhVpAccuse branch left: paid through punPlus, which jaccw overrides to HOLD the penalty into the punishment record (may be paid later), so it cannot be measured here without changing logic |
| jshelf.js:330 | Danh B.danh (Thái hậu quở) | RES-NPC | fixed: `gr=spGot({th,danh},null,t)` → `Thái hậu thiện cảm ${affTxt(gr.th)}, Danh ${affTxt(gr.danh)}` |
| jdress.js:75 | Danh danhWdAccuse_2 | RES-NPC | fixed: `wa=spGot({danh},null,a).danh` → `affTxt(wa)` |
| jdress.js:77 | Danh danhWdAccuse_3 | RES-ELSEWHERE | left: applied via punPlus (jaccw may hold it into the punishment record) |
| jdress.js:90 | Danh falseDanhA | RES-NPC | fixed: `fa=spGot(...,null,a).danh` → `affTxt(fa)` |
| jdress.js:90 | Danh falseDanhT | RES-NPC | fixed: `ft=spGot(...,null,t).danh`; «+${}» → `affTxt(ft)` |
| jdress.js:94 | Đức ducT | RES-NPC | fixed: `gx=spGot({duc,danh},null,t)` → `affTxt(gx.duc)` |
| jdress.js:94 | Danh danhT | RES-NPC | fixed: `affTxt(gx.danh)` |
| j55.js:62 | Danh danhTdAsk_2 | RES-NPC | fixed: `d2=spGot({danh},null,a).danh` → `affTxt(d2)` |
| j55.js:75 | Danh danhDadCut (×2) | RES-NPC | fixed (tdLeak): `dn=spGot({danh},null,t).danh` → `affTxt(dn)`; also «nhà mẹ đẻ» (t.dad clamped 0..100) measured `dg=Math.round(t.dad-dq)` → `affTxt(dg)` |
| j55.js:119 | Danh danhSoMonth | RES-NPC (group) | fixed: `MG=M.map(p=>spGot({danh},null,p).danh)` (same order as forEach ap) → `Danh ${rgSay(min,max)}` (one number when all equal) |
| j55.js:140 | Danh danhDadCut | RES-NPC | fixed (tdImpeach): same as :75 (dg, dn) |
| j54.js:175 | Danh H54G.good/top | FACE | left: h54GainTxt = card gain text |
| j54.js:189 | Danh H54G.good/top/poor | HELP | left: «past» legend paragraph = rule table (the per-row result is in eff(), fixed below) |
| j53.js:132 | Danh KTG.ex/top | FACE | left: ktGain card text |
| j53.js:133 | Danh KTG.poor | FACE | left: ktLoss card text |
| j53.js:161 | Danh KTG.ex/poor | HELP | left: «past» legend paragraph (per-row result in eff(), fixed below) |
| j10.js:125 | Danh danhServAct (×2) | RES-NPC | fixed: `pay({danh})` → `dc=spGot({danh},null,m).danh` (pay = me?apply:ap(m)) → `affTxt(dc)` in both branches |
| j20.js:28 | Danh dh.hieu.danhG | HELP | left: awCard rule text |
| j29.js:117 | Danh danhServTraitMonth | RES-NPC | fixed: `db=spGot({danh},null,p).danh` → `affTxt(db)` in her log + NPC news |
| j30.js:29 | Danh danhF | RES-NPC | fixed (f result, not the spPiece face): `df=spGot({danh},null,a).danh` → `affTxt(df)` |

## Same fault found outside the list (fixed)
| file:line | what | action |
|---|---|---|
| jshelf.js:290 | shelfAccuse waive «Danh "+B.waveDanhA» | `wa=spGot({danh},null,a).danh` → `affTxt(wa)` |
| jshelf.js:298 | shelfVpAccuse waive, same | same |
| jdress.js:92 | xxAccuse waive «Danh "+B.waveDanhA» | same |
| j54.js:184-186 | h54Run result rows eff(): «thương con», «Sủng mẹ +g.sung», «Danh (mẹ) g.danh» | `x.d=spGot(o,null,x.p)`, `x.gf`=measured kid fond (clamped) → `affTxt(x.gf)`, `Sủng mẹ ${affTxt(x.d.sung)}`, `Danh ${affTxt(x.d.danh)}`; her Sủng stays sgStat |
| j54.js:68-69 | h54Titles «Danh +${d}» | `dh=spGot({danh:d},null,p).danh` (only when h54Live) → `affTxt(dh)` |
| j53.js:151/155 | kid exam result rows eff(): «thương con», «Danh» | `x.gd=spGot("danh",()=>ktApply(...),p)`, `x.gf` measured fond → `affTxt` |
| j71.js:100/105 | cRun7 head `pz7(pz)` after `ap(w,pz)` | `gpz=spGot(pz,null,w)` → `pz7(gpz)` |
| j71.js:376/378 | cFin7 log `pz7(pz)` | same |
| j71.js:140 | gift7 «khen … ${pz7(praise)}», «${pz7(small)}» | `gp=spGot(praise[,null,w])`, `gs=spGot(small)` (only if i<2) → pz7(gp)/pz7(gs) |
| j71.js:330 | brbTick7 «Danh balSg(danhBrbTick7)» | `db7=spGot({danh}).danh` → `affTxt(db7)` |
| j71.js:382-384, 416-418 | fxFin7 + festival wrapper «Danh +${win7().danh}» | `gw=spGot(win7(),null,w)` → `Danh ${affTxt(gw.danh)}` (Sủng stays sgStat/sgOf) |
| j29.js:80/87 | fireServ «Danh -${harsh?3:1}» (hard-coded, not even BAL) | `dfs=spGot({danh:…},null,p).danh` → `Danh ${affTxt(dfs)}` |

Notes: every spGot call replaces exactly one ap/apply/pay of the same object, in the same place (spGot(obj,null,p) = apply(obj) if p===S else ap(p,obj), same as ap's own p===S branch); no roll / amount / order changed. pz7 with measured objects prints statTxt of the landed value (Sủng too, a real number). Left untouched: Bạc lines (not paced), Sức j30:28, sgOf/sgStat Sủng results (already SG_LAND).
All 10 files pass `new Function(...)`.
# D-RESULT-MEASURE grp3 — results

| file:line | label | class | action |
|---|---|---|---|
| jtsb.js:43 | Sắc | RES-HER | fixed: `gPm=spGot("sac",()=>{p.sac=Math.max(5,…)},p)` (direct write with clamp 5); text `Sắc ${affTxt(gPm)}` |
| jtsb.js:58 | Sắc | STATUS | left: `L.d` = scar overlay "tới khi lành" (t.scar.d), not a stat write |
| jtsb.js:58 | Danh | RES-ELSEWHERE→fixed | ap is inside tsbScar/scar70; measured around the call: `let L;const gTs=spGot("danh",()=>{L=tsbScar(t,sev,a)},t)`; text `Danh ${affTxt(gTs)}` (Sủng already sgOf) |
| jtsb.js:105 | Danh | RES-NPC | fixed: `gBn=spGot({danh,suc},null,t)` (ap(S,o)===apply(o)); Danh and Sức printed with affTxt |
| jpet.js:25 | Danh | FACE | left: pet `bad` text |
| jpet.js:34 | Sắc | FACE | left: pet `use` text |
| jpet.js:34 | Danh | FACE | left: pet `bad` text |
| jpet.js:158 | Danh | RES-HER | fixed: `gOm=spGot({danh:T.omen[1]})`; `(Danh ${affTxt(gOm.danh)})` |
| j41.js:36 | Danh | FACE | left: accSneakLine «hỏng:» |
| j41.js:53 | Danh | RES-HER | fixed: `const gSk=spGot({danh:-BAL.sneak.danh})`; `Danh ${affTxt(gSk.danh)}` |
| j41.js:54 | Danh | RES-HER | fixed: modal reuses gSk.danh (same function scope) |
| j41.js:72 | Danh | RES-HER | fixed: `gSn=spGot({danh:-BAL.sneak.seen})`; both log and S.visit.msg use affTxt(gSn.danh) |
| jlux.js:162 | Đức | RES-HER | fixed: `gLx1=spGot({duc:B.lanhDuc})`; `Đức ${affTxt(gLx1.duc)}` |
| jlux.js:164 | Danh | RES-HER | fixed: `gLx2=spGot({danh:B.repDanh})`; Thái hậu (th) part left as is (relation, not in scope) |
| jlux.js:167 | Đức | RES-HER | fixed: `gLx3=spGot({duc:B.edictDuc})`; th part left |
| jkc.js:586 | Sắc | RES-HER | fixed: `gFs=spGot("sac",()=>{S.sac=Math.max(0,…)})` (direct write, clamp 0) |
| jkc.js:586 | Danh | RES-HER | fixed: `gFd=spGot("danh",()=>{S.danh=Math.max(0,…)})`; same order |
| jkc.js:616 | Tài | STATUS | left: requirement «Cần Tài …» |
| jemoact.js:445 | Danh | RES-NPC | fixed: `if(t===S)apply(..);else ap(t,..)` → `gRd=spGot({danh:-F.rd},null,t)` (identical: ap(S)=apply); `Danh ${affTxt(gRd.danh)}` |
| jemoact.js:524 | Danh | RES-ELSEWHERE→fixed | the loss is pay() in eaDo "cham"; pay now returns the measured map, passed as `eaHitMe(p,"cham",{d:gCh.danh})`; text `Danh ${o.d!=null?affTxt(o.d):−F.danh}` |
| jemoact.js:576 | Danh | RES-HER | fixed: `gXm=spGot({danh:-X.danh})`; `past=Danh ${affTxt(gXm.danh)}` |
| j95.js:444 | Danh | FACE | left: `const lose=` option text |
| j95.js:462 | Danh | RES-HER | fixed: `gAw=spGot({danh:BAL.m95.accWin.danh})`; modal `Danh ${affTxt(gAw.danh)}` |
| j95.js:463 | Danh | RES-HER | fixed: `gAf=spGot({danh:-accFail[0]})` (before punish, as before) |
| jvisit.js:70 | Sủng | FACE | left: option `x:` text |
| jvisit.js:70 | Danh | FACE | left: option `x:` text |
| jtruth.js:103 | Danh | RES-NPC | fixed: `gXd=spGot("danh",()=>ap(a,…),a)` |
| jtruth.js:103 | Đức | RES-NPC | fixed: `gXu=spGot("duc",()=>{ducAdd…/ap…},a)` |
| jstagehere.js:35 | Danh | FACE | left: stayPrice (warning text) |
| jstagehere.js:134 | Danh | RES-HER | fixed: `const gOv=spGot({danh:-BAL.sneak.danh})` |
| jroute.js:124 | Danh | RES-HER | fixed: `gAc=spGot(BAL.route.accused)` (same object to apply); Sủng stays sgStat |
| jroute.js:380 | Danh | RES-HER | fixed: `gNw=spGot(BAL.route.ngWin)`; Sủng stays sgStat |
| jrash.js:19 | Sắc | STATUS | left: rash overlay RASH.d (no stat write; «khi chưa khỏi») |
| jrash.js:68 | Sắc | STATUS | left: same overlay. Note (not this unit): if she already has an equal/worse rash, rashGive returns "" yet this line still says a new rash |
| jpoison.js:65 | Sắc | RES-NPC | fixed: `gPh=spGot({sac:…},null,t)`; `(Sắc ${affTxt(gPh.sac)})` |
| jpoison.js:79 | Đức | FACE | left: odds/«tốn:» option line |
| j34.js:34 | Danh | RES-NPC | fixed: `gSb=spGot("danh",()=>ap(a,{danh,sung}),a)` (one ap kept); Sủng stays sgOf |
| j65.js:91 | Sủng | STATUS | left: current-value log prefix strip (S.sung) |
| j65.js:91 | Danh | STATUS | left: same (S.danh) |
| j67.js:199 | Danh | RES-HER | fixed: `gHn=spGot(W)`; `Danh ${affTxt(gHn.danh)}` |

## Extra result lines in these files with the same fault (fixed)

| file:line | label | class | action |
|---|---|---|---|
| jstagehere.js:140 | Danh ×2 | RES-HER | fixed: kitNotice line + text reuse gOv.danh (same block as :134) |
| jemoact.js:229 | Danh | RES-HER | fixed: vent go `gVd=spGot({danh:-c.danh})` |
| jemoact.js:418 (pay) | all keys | RES-HER/NPC | fixed: pay measures via spGot (her: only when !r.fxPaid, else BAL kept as before); her line `${lb} ${affTxt(g[k])}`, NPC eaN(p,lb,g[k]); returns g |
| jemoact.js:457 | Sủng (NPC) | RES-NPC | fixed: NPC branch `gNo=spGot("sung",()=>ap(t,…),t)` into eaN (eaN prints NPC Sủng raw); her branch unchanged (sgStat) |
| jemoact.js:459 | Danh (NPC) | RES-NPC | fixed: `gQd=spGot({danh:-dn},null,t)` |
| jemoact.js:464 | Sủng (NPC) | RES-NPC | fixed: as :457 (gNg) |
| jemoact.js:589 | Danh (NPC) | RES-NPC | fixed: `gXg=spGot({danh:-X.danh},null,p)` |
| jvisit.js:88 | Danh | RES-HER | fixed: L built before apply → `L[1]` set after `gVs=spGot({sung,danh})` (sgStat L[0] still computed first, same call order) |
| jtruth.js:120,122 | Danh | RES-HER | fixed: `d=spGot("danh",()=>framed(S,why))` (d is only used by these two texts; total landed incl. punish); `Danh ${affTxt(d)}` |
| j67.js:1726 | Danh | RES-HER | fixed: `gIg=spGot("danh",()=>ap67(W))` |

## Seen, left (outside the six stats / not clean)
- jpoison.js:64,66,67 and jemoact.js:467 print Sức after ap — Sức not in this unit's stat list; jemoact.js:456/525 Bạc +F.bac (Bạc, clamp only on loss).
- jlux 164/167, jemoact 459 Thái hậu (th) amounts — relation, not in scope.
- All other scanner hits in these files are faces / item descriptions / requirement rows / help text.

All 14 edited files pass `new Function(...)`. No Math.random/roll added or removed, no amount or apply order changed (spGot only wraps the same call). all.js not rebuilt (shared).
# D-RESULT-MEASURE grp4 — results

| file:line | label | class | action |
|---|---|---|---|
| jne.js:228 | Danh A.warmDanh | RES-ELSEWHERE (measurable) | fixed: apply at :221 wrapped `const dW=spGot("danh",…)`, passed as 4th arg to rcpReg card neMornCard (saved as data); card prints `affTxt(dd)`, old saves without dd fall back to balSg(BAL) |
| jne.js:231 | Danh A.coldDanh | RES-ELSEWHERE (measurable) | fixed: same, `dC` at :223 |
| jmline.js:71 | Danh B.caughtDanh | RES-HER (apply inside mlCaught) | fixed: `let d;const gF=spGot("danh",()=>{d=mlCaught(…)},p)`; `Danh ${affTxt(gF)}` |
| jmline.js:86 | Danh B.caughtDanh | RES-HER (apply inside mlCaught) | fixed: same, `gP` |
| jlost.js:150 | Danh LO.thief.danh | RES-NPC | fixed: `ap(h,LO.thief)` → `const gT=spGot(LO.thief,null,h)` (ap(S,o)===apply(o), identical); `Danh ${affTxt(gT.danh)}` |
| jlost.js:150 | Sủng LO.thief.sung | RES-NPC | fixed: `Sủng ${LO.thief.sung}` → `${sgOf(h,LO.thief.sung)}` |
| jlost.js:149 (extra) | Danh LO.thief.danh (her line) | RES-HER | fixed: `affTxt(gT.danh)` (sgStat kept) |
| jinv.js:280 | Danh IT.ngocboi.w.danh | ITEM | left: item description |
| jinv.js:281 | Sắc IT.tuithom.w.sac | ITEM | left: item description |
| jexam.js:131 | Danh B.quyen.danh | RES-HER | fixed: `const gQ=spGot({danh:-B.quyen.danh})`; `(Danh ${affTxt(gQ.danh)})` |
| jexam.js:155 | Danh B.quyen.hitDanh | RES-HER | fixed: `const gQ2=spGot({sung:…,danh:…})`; Danh `affTxt(gQ2.danh)`, sgStat kept for Sủng |
| jecon.js:88 (x:) | Đức BAL.dutySkip.duc | FACE | left (option text spPiece) |
| jecon.js:88 (go log) | Đức BAL.dutySkip.duc | RES-HER (ducAdd inside econDoDuty) | fixed: `const gDu=spGot("duc",()=>econDoDuty(S,false,true))`; `Đức ${affTxt(gDu)}` |
| jecon.js:88 (go log) | Danh -${sk} | RES-ELSEWHERE | left: Danh applied by the option fx engine (pre=true), not in go; not cleanly measurable here. Same for :87 «Danh +${x.dg}» / «Danh -${x.dn}» (pre path, fx applies) |
| jecon.js:197 | Danh BAL.eff.jecon.danhF | RES-NPC | fixed: `const gE=spGot({danh:…},null,a)`; `affTxt(gE.danh)` |
| jecon.js:217 (extra) | Danh -${n} (watchRank) | RES-NPC | fixed: `const gWr=spGot({danh:-n},null,a)`; `affTxt(gWr.danh)` |
| jcmaid.js:122 | Danh B.secDanh | RES-HER | fixed: `const gS=spGot({danh:-B.secDanh})`; `affTxt(gS.danh)` |
| jcmaid.js:136 | Danh B.tdDanh | RES-HER | fixed: `const gTd=spGot({danh:…,th:…})`; Danh + Thái hậu thiện cảm via affTxt |
| jaccw.js:71 | Danh -B.foeDanh | RES-NPC | fixed: `const gA=spGot({danh:-B.foeDanh},null,a)`; `affTxt(gA.danh)` |
| jaccw.js:199 | Danh -Sh.foeDanh | RES-NPC | fixed: `let k=0,gA2=0;…gA2=spGot({danh:…},null,al).danh`; `affTxt(gA2)` |
| j77.js:52 | Danh P.danh | RES-HER | fixed: `const g77=spGot({danh:P.danh})`; `affTxt(g77.danh)` |
| j77.js:53 | Danh P.danh | RES-HER (card, same flow) | fixed: `affTxt(g77.danh)` |
| j70.js:588 | Sắc L.d | STATUS | left: scar effSac penalty «khi còn sẹo» (status mechanic, not a stat apply) |
| j70.js:588 | Danh L.danh | RES-NPC (apply inside scar70) | fixed: `let L;const g70=spGot("danh",()=>{L=scar70(…)},t)`; `affTxt(g70)` |
| jveil.js:121 | Danh VL.outDanh | RES-NPC/generic | fixed: `const gV=spGot({danh:-VL.outDanh},null,p)`; `affTxt(gV.danh)` |
| jstory.js:135 | Danh BAL.dl67Pen | RES-HER | fixed: `const g67=spGot({danh:-BAL.dl67Pen})`; log + the :137 card row «Thể diện» use `affTxt(g67.danh)` (:160 is help, left) |
| jsrvroad.js:73 (c:) | Danh H.upDanh | FACE | left (option cost) |
| jsrvroad.js:73 (log) | Danh H.upDanh | RES-HER | fixed: `const gR=spGot({bac:…,danh:…})`; Bạc + Danh via affTxt |
| jsrvroad.js:52,57 (extra) | Bạc/Danh srFireMaid | RES-HER | fixed: `gFb=spGot({bac:…})`, `gFd=spGot({danh:…})`; both return lines use affTxt |
| jrcp.js:183 | Danh danhLose | FACE | left: `const fail` is option text (x: «hỏng:») |
| jpq.js:126 | Đức Q.duc | FACE | left: «tốn:» option text |
| jpq.js:69 (extra) | Danh -${Q.danh} (her share) | RES-HER | fixed: per member `const gPm=spGot({danh:-Q.danh},null,m)`, hers kept in gPq; «ngươi cũng chung nhà: Danh ${affTxt(gPq)}». Group clause «các phi tần nhà … Danh -Q.danh» left (many people, a summary) |
| jmoment.js:141 | Danh B.rumorDanh | RES-HER (S.danh+=) | fixed: `const gM=spGot("danh",()=>{S.danh=…})`; `affTxt(gM)` |
| jkitpage.js:92 | Tâm cơ G.hh | STATUS (kit demo page) | left |
| jkidlife.js:60 | Danh B.ward.danh | RES-HER (f===S) | fixed: `const gK=spGot({danh:…},null,f)`; `affTxt(gK.danh)` |
| jhguest.js:123 | Danh R.danh | FACE | left: o.x option text |
| jcard.js:177 | Danh E.danhDeathSentence | RES-NPC/generic | fixed: `ap(P,{…})` → `const gC=spGot({danh:…,sung:…},null,P)`; `affTxt(gC.danh)`, sgOf kept |
| jaudit.js:137 | Danh E.danhDeathSentence | FACE/HELP | left: aaDeathTxt is a preview of the j8 sentence |
| j83.js:122 | Danh danhWkSell | RES-NPC/generic | fixed: `const g83=spGot({danh:…},null,p)`; `affTxt(g83.danh)` |
| j72.js:494 | Tài taiFn | RES-NPC | fixed: `const g72=spGot({tai:…},null,X.A.o)`; `affTxt(g72.tai)` |

Notes: every edit only wraps an existing apply/ap/assignment (same object, same key order, same call order; ap(S,o) is apply(o) so spGot's p===S branch is identical). No roll/random added. All 18 edited files pass `new Function(...)`.
Other «Bạc -${…}» lines seen in these files (jveil 113/120/172, jrcp 255/304, j70 353/501…) are mostly faces or guarded spends; not touched.
# D-RESULT-MEASURE unit 5 — fmt-after-apply sites

Pattern used at every site (no new helper; same apply call, same order; reads only):
`const r6k=[six stats in X],r6b=r6k.map(k=>+P[k]||0); <original call unchanged>; text = spGotSay(landed of r6k[,P]) · fmt(X without r6k)`
(fmtOf(p,…) where the site used fmtOf; q72 sites: spGotSay pieces + q72Fx(rest) as a list).

| file:line | result/face | action |
|---|---|---|
| j2:256 addArt level-up log | result | measured: spGotSay(landed) + fmt(rest) |
| j42:218 srvTellNow | result | measured (r6t) |
| j42:220 srvBesideNow (same family, not in grep list) | result | measured (r6t) |
| j67:1725 end67 log + card «Thay đổi» | result | measured once after ap67(E.fx), both uses -> r6t |
| j67:1766 msCheck67 | result | measured after ap67(d.fx) |
| j72:225 q72Call | result | q72Fx list -> spGotSay pieces (split) + q72Fx(rest incl. Ân tình) |
| j72c:46 j72cTwist | result | same as j72 (relations q72Rel kept) |
| j8:340 useItem (+ its return line 342) | result | measured on p, spGotSay(g,p) + fmtOf(p,rest); line 342 had to change to print it |
| j83:101 gift to Emperor | result | her branch measured; NPC branch «Sủng +raw» left (not fmt) |
| j83:103 gift to Thái hậu | result | her branch measured |
| j83:124 wkShow | result | measured |
| j83:139 wkFinishLesson fin | result | measured |
| j85:154 monthly arts gain | result | measured |
| jagknow:268 scout go | result | measured |
| jexam:230 runOpt exam cost | result | measured (a.c may be undefined: guarded) |
| jgenpc:129 res.help | result | measured |
| jrd_cnv:598/599/907/908 matSrv/matCon/lmmSrv/lmmCon | result | measured inside each |
| jrd_thd:77 go | result | measured |
| jrest:76 iuUse | result | measured on p (spGotSay(g,p)); rest via fmt as before |
| jroad:240 refusal B.noC | result | measured |
| jroad:246 sabotage Đức | result | measured |

No FACE among the listed sites. All 15 files pass `new Function(...)`.
Not done (noted): j83:104 maid gift prints raw `+ev.fx.maid`; j83:101 NPC branch raw `Sủng +ev.fx.sung` — not fmt, outside brief.
Backups: /tmp/claude-0/rm/*.js.bak5 ; edit script /tmp/claude-0/rm/ed5.py
