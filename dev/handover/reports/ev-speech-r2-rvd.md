# RV-D-EVSPEECH: reviewer of review/ev-speech-r2 56afed28 (FOREMAN D session_01964izEvxzmAV45g9pjeUpY)
Session session_01964izDT89RP4fWh5QdKyPA. START_CTX ~5 %; stopped well under the roll line.
PRIORITY #1 CHECK: OD L2845 + L2849 (+ L2897) read | main 1a63f5e8 (LIVE; base 98d3566b) | review/ev-speech-r2 56afed28, base review/ev-speech-rv210 5a06ea29 (RV-210 FAIL) | claims: this reviewer only.
KIT CHECK: reuses kitScene §93, kitDialogue §95, kitDlgDock §95.3, kpanel head, kit option rows §6.2 (kitOptTier / kitOptPersonEq §6.2d, k3OptCols §31.16), §7 result card, §95.5 kitDhSpeaks; KIT_CHECKLIST via kit-std-scan.

## VERDICT: HOLD — design overwritten OD 30/11 ~12:55Z
FOREMAN D 13:28Z: owner canon overwrite OD 30/11 ~12:55Z, so the ev-speech-r2/r3 design is wrong and on HOLD (never land). The review stopped there. (When this report was written the OD row was not yet on the handover branch; it was relayed by FOREMAN D.) No PASS/FAIL is given. The results below are for the record only.

## Merge
review/ev-speech-r2-rvd **5f58f964** = 56afed28 + LIVE origin/main 1a63f5e8 (04c5e1f1; only index.html + sw.js conflicted, both build files; rebuilt with build_site.sh offline: the CDN is blocked here (403), so curl was stubbed from LIVE sw.js's img/*.json list and assets.py skipped; the sw.js diff vs LIVE is the V hash only) + 5f58f964 KIT §95.3 doc fix (the fit steps + BAL.dlgs.dock pref/colMin/maxH2 were not described; one sentence had no separator). origin/main is an ancestor. 0 file deletions vs main. Tier: SMALL (new BAL keys are layout knobs only).
KEEPER OK: B-KIT-ROWS-4 session_01N1tNP3KVjvYeuK9RHggtNZ, FOREMAN_B_STATUS L800 (30/11 11:55Z). (send_message to the B-KIT-ROWS-3 id 4m5ukwGq failed: «not found» from this account.)

## Results (Fold 755x1000 + iPad 1180x820, STUB_CDN=1)
- (1) RV-210 FAIL 1: the real j71c «Tết Đoan ngọ» card (3 options) shows all 3 rows inside the box, no scroll, on both devices (Fold 2 columns 2+1; iPad 2 columns; looked at the shots). DOCK=1 PICK=1 family scan DLGS_STEP=5: STOPPED on the HOLD order (Fold all families done, iPad up to j7). Dock fails were ALL cards with ≥4 options: Fold j7-055 (5), rd:rc-bd-o01#open (6), rd:cn_chu#5, rd:dtq_vu#8, rd:rc-muoi-o16#open, rd:tt_thu#4 (5), rd:td_tha#11 (4); iPad j68c-myst-035 (5), 25 j70 cards (7), j7-005…065 (4–5). No card with ≤3 options failed on Fold in this scan. The 5th-step sample did not hit the 5 long-story rd cards. 32 «no scene resolved» = cast-only fails (kid / random cast, same family as on LIVE).
- (2) Long-story rd cards (rd:cnv_ban#6, rd:nc_vuong#10, rd:pt_tang#7, rd:tt_mat#11; Fold rd:cnv_ban#6): not fixed here (EV-SPEECH-3 item); not re-measured.
- (3) The 4–7-option cards are a content family for MAIN (law 2 ≤ 3 tiers): see the list above.
- (4) KIT: one part (jkdvch.js), no private chip/row/frame; keeper OK in.
- (5) §95.5 person speaks kept: ev-speech PART 2 PASS, looked at the Fold «Lời nhận xét» shot (one tag with the portrait, strip clean).
- (6) ev-speech ALL PASS 32 · kk81-dhcap-strip ALL OK (fixture y05 copied, not committed) · one-core-guard PASS · kit-std-scan branch 16 = LIVE 16 (X06 12 · X08 4) · old save LIVE→merge (oldsave-r1, 755x1000 / 1180x820 / 1366x1024) 16/16, no page errors, no overflow. Perf smoke: NOT RUN (stopped).
- (7) 0 deletions. (8) Wording: the only new player text is «Chạm để tiếp ▸» (the §95 hint) and the kit-page sample; no %.
Shots: /home/user/wt/rvd-out (scratch, not in git, not on CDN).
