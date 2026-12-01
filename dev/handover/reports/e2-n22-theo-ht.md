# e2-n22-theo-ht — N22 (5) C «Cùng người du ngoạn thiên hạ» = ending GROUP «theo Hoàng thượng» (worker E2-N22-CLOSURES, session_01DgYSWntV9rLmZ2e883LosP)
depth 3 · branch review/e2-n22-theo-ht (from review/e2-n22-closures 26cfa45f+, it reuses that unit's reign-end card) · parent FOREMAN E2 session_01DgYSWmRAJq5PysHVQ2MewD

PRIORITY #1 CHECK ('du ngoạn|nhường ngôi|thoái vị|thái thượng hoàng|theo hoàng thượng'): OD N22 rows 01/12 21:05Z/21:15Z/21:20Z (brief e2-n22.md verbatim) | main jreignend.js (NHƯỜNG NGÔI pressure S.re.a → end("abd") → emperorDies words «nhường ngôi, lui về làm Thái thượng hoàng»), j99succ c_abd (her own throne, not this), jgecat/cat.py (catalogue) | review/* none on abdication-with-her | claims none. REUSE: the live abdication engine (jreignend: when, who is heir, the court's pressure) + the reign-end card of unit (2) (jnotefix reEndAsk) + gen cat.py / gen_js.py / check.py (variety guard) — no side system, no new trigger.
KIT CHECK: reuses the dialog option cards (kit plaque Tốn/Được/Mất), «Tin trong cung» news, the one end screen (render = E2-N22-ENDCARD). Picture: REUSE img/act-duong-xa.webp (looked at: an imperial carriage and retinue on a mountain road, the palace far behind — symbolic, tiny figures, approved act art) — no ART REQUEST needed.

## 1 · Table before → after
| # | What | BEFORE | AFTER |
|---|---|---|---|
| 1 | Roads with a «theo Hoàng thượng» ending | 0 / 44 | 44 / 44 — one per road in cat.py `HT` (title ≤ 4 chữ + 2-sentence epilogue flavoured by the road), generated into jgecat.js `GE_HT`; check.py guards it (every road has one, unique, ≤ 4 chữ, no clash with the 352 grand titles) |
| 2 | When it is offered | never | at an ABDICATION end (jreignend end k «abd»: he is old / ill / pressed, the Thái tử is of age — the engine's own rule), on the reign-end card, when SHE fits: rank ≥ BAL.ge.ht.rank (Quý phi), Sủng ≥ BAL.ge.ht.sung, ≥ BAL.ge.ht.yrs years in the palace, the new Emperor is HER son, not in lãnh cung / not a maid |
| 3 | Her choices at that card (law 2, ONE flat set ≤ 3, stay first) | (no card when her son takes the throne) | «Theo lục cung chờ chiếu» (today: she becomes Hoàng thái hậu) · «Cùng người du ngoạn thiên hạ» (alive close, the road's HT ending). Law 3: Được / Mất before (Mất: the Thái hậu seat, the court), named ending after |
| 4 | Law 1 — he can leave her too | — | the same rule for every consort: if an NPC fits better (her son on the throne, rank, higher Sủng), he leaves with HER: «Tin trong cung» news, the NPC leaves the palace as a real person (recorded, law 6b), her road's HT title on the Bảng Thiên mệnh board (geBoardAdd) — and the player's own card then has no HT option |
| 5 | Picture | — | img/act-duong-xa.webp (reuse) |
| 6 | Direction for E2-N22-ENDCARD | — | «theo Hoàng thượng» (fate «Cùng Thái thượng hoàng du ngoạn: <title>») |

Numbers: BAL.ge.ht {on, rank, sung, yrs} (law 4). Odds: none (a sure road once offered; the chance lives in the engine's own abdication pressure). Old saves: nothing stored until the card (S.reAsk).
