# BRIEF OD-AUDIT (MAIN CHÍNH 210, 30/11 ~02:58Z) — AUDIT ONLY, no game code
PRIORITY #1 CHECK ('ledger sweep'): OD 1 | ledger 1 | claims 0 | main 0 | review/* 0 | archive 0 → reuse the format of dev/handover/OWNER_LEDGER.md (session-8 sweep, last full sweep 15/11 — stale) and its status words.
OWNER (verbatim, 30/11 ~02:55Z, MAIN CHÍNH 210 chat): «Coi lại bữa giờ có việc nào tôi nói bạn làm hay sửa, đã làm chưa? Hay là bị quên ở đâu rồi»
18 LAWS: read '★ THE 18 LAWS — READ FIRST' at the top of dev/rules/START_CORE.md + START_WORKER.md.
YOUR RANGE = the OD line range in your session prompt (dev/OWNER_DECISIONS.md on this branch). For EVERY owner row in your range (OWNER verbatim / OWNER BUG / OWNER IDEA / OWNER: … / ruling): one row in dev/handover/reports/od-audit-<range>.md:
| OD:Lnnn | date | short ask (≤12 words, Vietnamese ok) | STATUS | proof |
STATUS = LIVE (git grep origin/main dev/build/*.js — cite file:line; "(verify)" if the exact detail is not proven) · BRANCH <review/name sha> (git ls-remote / git grep origin/review/*; say PASSED-not-landed if a reviewer PASS exists) · IN WORK <seat/session from MAIN_STATUS / FOREMAN_*_STATUS / CLAIMS last 3 days> · NOT DONE (nobody has it) · SUPERSEDED by OD:Lmmm (canon overwrite / owner changed it) · RULE (standing rule, nothing to build) · ANSWERED (question, answered).
Be strict: «LIVE» needs code proof; a MAIN «rule applied» line alone is NOT proof of build. Superseded rows → point to the newer row.
OUTPUT: the table + at the top: counts per status + the list «NOT DONE» and «PASSED-not-landed» with OD line + one-line ask. Push to the handover branch (pull --rebase first; commit ONLY your report file — never commit -a). Then send MAIN 210 the counts + NOT DONE list (≤40 lines).
