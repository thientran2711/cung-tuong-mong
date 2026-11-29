# CONC-UP2b — fix of RV-198 FAIL on review/conc-up2 (law 9 kit, X06)
PRIORITY #1 CHECK ('seasonConc|Có thai \(năm\)|oddsChip|conc-up'): OD 1 | ledger 0 | claims 0 | main 15 | review/* 3 (conc-up, conc-up-rv198, conc-up2) | archive 0 — reused conc-up2 source as is.
Session session_018GAZkCNWqUXuF8zP2Yg4HF (child of MAIN 203). START_CTX ≈ 5 % (estimate; context_usage read 0).
Branch review/conc-up2b = LIVE origin/main c019fcef + merge review/conc-up-rv198 d88bb49c + conc-up2 source (bcc6c8c9 + report b43cdcf8) + this fix.

## Decision: the year chance uses the SIDE-CHANCE scale, not the act ladder
- RV-198 FAIL: j6 Hành sự `Có thai trong năm: <b>${seasonConcW()}</b>` printed a bare ladder word («Mong manh») → kit-std-scan X06 (LIVE 16 → 18).
- Brief said «render it with the kit odds chip». Tried it first (oddsChip/kitOdds meter in all 5 places): X06 back to LIVE, BUT
  (a) owner OD:L221 (03:05Z): «the Liều…Nắm chắc ladder is only for the act's own success/failure odds; side chances (pregnancy, reward, card turned…) use Rất thấp/Thấp/Vừa/Cao/Rất cao like the status cells»; KIT §160 + §617 say the same (ladder meter = the act's own odds only; side chances + HUD use chanceW/chanceLvl); j64 head comment (owner 11/14) too. «Có thai (năm)» is a standing side chance → the 7 ladder words there break an owner rule (law 16), chip or no chip.
  (b) Fold still: the meter made the Ân sủng row «Có thai (năm)» wrap to 3 lines.
- So: `seasonConcW(p) = chanceLvl(seasonConcCh(p))` (jledger). Same year maths, same places, kit words of the side-chance scale; no custom markup. MAIN 203 told (heads-up, 29/11).
  Spread (worker's probe of conc-up2, age 19): Sủng 25 ≈ 15 → Thấp · Sủng 60 ≈ 34 → Vừa · Sủng 98 Sắc 99 ≈ 55 → Cao · + Cầu tự → Rất cao. Still a real spread (the reason MAIN wanted a year).
- VANPHONG row for «Có thai (năm)» rewritten in place (canon overwrite): side-chance scale, `seasonConcW` = `chanceLvl`.

## Law 11 — every place that shows a conception chance (scan: git grep conceiveCh|seasonConc in dev/build/j*.js)
| place | before (conc-up2) | after |
|---|---|---|
| j6 Hành sự line | `<b>`ladder word`</b>` (X06) | `<b>`chanceLvl word`</b>` |
| j2 Cầu tự note (Thành) | ladder word lowercased | side-chance word lowercased |
| jcycle Ma ma notice (Sổ ghi) | ladder word lowercased | side-chance word lowercased |
| j64 HUD «Có thai (năm):» | ladder word | side-chance word |
| jk3 Ân sủng row «Có thai (năm)» | ladder word (did not fire: column folded in scan) | side-chance word |
| j19:102 renderHud2 base `c("con","Thai",word(conceiveCh()))` + `c("dem",…,word(nightCh()))` (LIVE, overwritten by j64 at once, never seen) | ladder words | same as j64: seasonConcW / chanceLvl(nightCh) |
| j2 stealX / j79 stealX / j8 night / j24 j35 jdh jmort wrappers | numbers only (no word) | unchanged |
Per-night wording (Tranh sủng / stolen night chanceW) unchanged.

## Gates
- kit-std-scan (Fold 755x1000 + iPad 1180x820), REPORT_ONLY: branch 16 FAIL (X06 12) = LIVE c019fcef 16 (X06 12); FAIL lines IDENTICAL (diff empty).
- ledger.js ALL PASS · preg-rate: only «peak notice not logged» = pre-existing on LIVE (RV-198 noted) · stills 0 page errors.
- Built: bash dev/site/build_site.sh → index.html + sw.js; assets.json = LIVE (unchanged).
- Stills (outside git, looked at): scratchpad/stills/{755x1000,1180x820}-act.png (Ân sủng column «Có thai (năm) Vừa» one line, Fold + iPad), 1180x820-cautu.png (Cầu tự card «(nay có thai trong năm: rất thấp)»), *-log.png.
- Note (pre-existing, not changed): the Cầu tự note is a deal-time snapshot (as LIVE's chanceW was); in my still it reads «rất thấp» while the row reads «Vừa» because the probe raised Sủng after the deal.
