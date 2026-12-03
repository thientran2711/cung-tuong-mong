#!/usr/bin/env python3
"""D-SPY-EMPTY scan (law 11 whole family; laws 3 + 6a): every spy / dò la / nghe lén / nghe ngóng / rình / tai mắt «lén báo tin» /
scout line in dev/build/j*.js that (a) PRINTS an evidence gain after the act, or (b) PROMISES one before it.
  AFTER  rows: an evA / chSearch call whose printed gain is not gated on what it really added → UNGATED (FAIL), else GATED.
  BEFORE rows (card / preview text x: wt: AOUT gain / thành / được): the promised «chứng cứ +N» must carry a condition
         («nếu …») because a spy road only adds evidence when the target really did a wrong (law 6a) → UNCOND (FAIL), else COND.
usage: python3 dev/test/spy-empty-scan.py [build_dir]   exit 1 on any FAIL row."""
import re, sys, os, glob
D = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..', 'build')
FAM = re.compile(r'dò la|nghe lén|nghe ngóng|dò hỏi|rình nghe|lén báo tin|Lén báo tin|tai mắt|Tai mắt|nghe bạn|spyFind|spyMaid|maidSpy|AOUT\.spyk?\b|def\("spy"|"spy"|\bspy:|spyk|scout', re.I)
GAIN_TXT = re.compile(r'chứng cứ[^`"]{0,40}(\$\{(balSg|evSg)\(|\+\$\{|\+\d)|\$\{evSg\(|nắm (thêm )?\$\{bal(Ab|Word)\(|nắm (thêm )?\$\{balWord|thêm \$\{balWord\(balAb\(BAL\.eff\.jtruth|"\+evSg\(|nắm \$\{SRVA\.spy\.ev\} chứng cứ')
COND = re.compile(r'nếu')
SKIP_FILES = {'all.js'}
# rows of OTHER families the wide keyword net catches (not a spy / dò la road): listed, never a FAIL here
OTHER = {'evPlantServ': 'plant a servant: the planting itself is the wrong (sbribe deed)', 'searchEv())} về kẻ ấy': 'counter-spy search preview: a found tai mắt = a real bribeServ deed',
 'evF_3)}) hoặc cung nữ': 'Mua chuộc cung nữ (bribe family)', 'nàng nắm ${balAb(BAL.ag.ev.one)} chứng cứ`),block': 'bribe caught (the bribe is the wrong)', 'evF_5)} chứng cứ': 'other act caught',
 'evMonth)} chứng cứ với': 'father case story (j4)', 'tdLeakSay': 'court leak (j55)', 'evCaught)} chứng cứ': 'caught framer (j8)', 'evF_3)} chứng cứ. `}return `Cung nữ': 'bribe a maid, gated by schemes>0',
 'evGo)}`:""} · hỏng: nàng bắt gặp': 'jagent «Nghe lén»: shown only when harm (her act IS the wrong)', 'evSg(C.ev)} tội mua chuộc': 'tai mắt confesses the briber (bribe deed)',
 'chứng cứ về nàng +${ev}': 'jmen «Núp nghe lén»: the tryst seen is the wrong', 'ch("Thiện cảm",-5)': 'kit size sample page', 'evN)})`:`sổ sách': 'jstip ledger (own family)',
 'evGo_4)} chứng cứ của ngươi': 'jtsb take-a-tai-mắt offer (bribe family)', 'chứng cứ của ngươi, oán ngươi': 'jtsb (bribe family)', 'evGo_4)} chứng cứ của ngươi, oán': 'jtsb',
 'evF)} chứng cứ, thù': 'AOUT.rumor caught (rumour family, same j17 line as AOUT.spy)', 'chứng cứ, thù ${balSg(BAL.eff.j8.f_4)}': 'AOUT.rumor', 'chứng cứ`];AOUT.blockf': 'jecon AOUT bribe-family caught line'}
rows = []
for f in sorted(glob.glob(os.path.join(D, 'j*.js'))):
    if os.path.basename(f) in SKIP_FILES: continue
    for i, ln in enumerate(open(f, encoding='utf8'), 1):
        if not FAM.search(ln) or not GAIN_TXT.search(ln): continue
        # cut the line into statements around each gain text; look at each gain template's context
        for m in GAIN_TXT.finditer(ln):
            a = max(0, m.start() - 260); ctx = ln[a:m.end() + 80]
            before = re.search(r'(line:w=>|\bx:|\bwt:|G70\(|aoLz\(|def\("spy|\bgain[=:]|get use|thành: |được: |\[\["Tâm sự")', ln[max(0, m.start() - 400):m.start()])
            is_log = re.search(r'(log\(|return |ev\+=|\?`|:`)', ln[max(0, m.start() - 160):m.start()])
            kind = 'BEFORE' if before and not re.search(r'log\(`[^`]*$', ln[max(0, m.start() - 160):m.start()]) else 'AFTER'
            if kind == 'BEFORE':
                tail = ln[m.start():m.end() + 70]
                ok = bool(COND.search(tail)) or bool(COND.search(ln[max(0, m.start() - 60):m.start()]))
                verdict = 'COND' if ok else 'UNCOND'
                # RV-D-44: a code comment written INSIDE the template is printed to the player (j17/jaudit/jecon/jagknow «nếu tìm ra/* … */»)
                if re.search(r'nếu[^`]{0,80}?/\*', tail + ln[m.end() + 70:m.end() + 200].split('`')[0]): verdict = 'LEAK'
            else:
                pre = ln[max(0, m.start() - 420):m.start()]
                gated = bool(re.search(r'(\bn\?|\bn>0|n&&|\(n\?|if\(n\)|\?`[^`]*$|&&chSearch\(|if\(x&&chSearch|evA\([^;]*\)\?`|\bok\?|\bnb\b|if\(v&&evA|evSg\(n|&&n\)|evA\([^;]*\)&&|d>0|n[fEP]>0|\+\$\{d\})', pre+ln[m.start():m.end()+5]))
                verdict = 'GATED' if gated else 'UNGATED'
            txt = ln[max(0, m.start() - 40):m.end() + 60]
            if any(k in txt for k in OTHER): verdict = 'OTHER'
            rows.append((os.path.basename(f), i, kind, verdict, re.sub(r'\s+', ' ', ln[m.start():m.end() + 60])[:110]))
fails = [r for r in rows if r[3] in ('UNCOND', 'UNGATED', 'LEAK')]
print('| file:line | kind | verdict | text |'); print('|---|---|---|---|')
for r in rows: print(f'| {r[0]}:{r[1]} | {r[2]} | {r[3]} | {r[4].replace("|", "/")} |')
print(f'\nrows {len(rows)} · FAIL {len(fails)}')
sys.exit(1 if fails else 0)
