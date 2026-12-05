#!/usr/bin/env python3
"""D-RESULT-MEASURE scan (laws 3 + 4 + 11): a RESULT line (text built after the tap: log / return / += / h: …, lexer of face-pace-scan.py)
that names her or another person's stat change «Sủng|Danh|Đức|Tâm cơ|Sắc|Tài ${balSg(E)}» / «±${E}» from a BAL / rule amount E instead of the
measured change (jstatpace spGot / spGotSay, sgStat / sgOf after the tap). FAIL rows:
  RAWRES  such a result site, not in ALLOW (ALLOW = file + amount → why it is not a post-tap result of this amount).
  IDRES   a stat piece printing an amount held in a name (A[0], E.x) within 400 chars after apply / ap67 / apx, no spGot between.
  LOCRES  (R2) a lowercase local amount (-${sk}, -${d}) printed within 400 chars after a write (apply / ap / stfAp / relAdd / loyAdd / .loyal= …), no measure between.
  FXRES   (R2) a go() line printing the local amount of its own option fx ({danh:-sk}): the runner (j3 chooseM / jptime / jsummon) applied it; read spFxGot.
  PREVRES (R2) a result piece printed through the pre-tap preview reader spSee / spSeeSay (the paced guess), not the landed change.
  ALIASRES (R3) a local alias of a rule amount (const d=H().danhG) printed as a post-tap result; LOCRES (R3) looks back over earlier lines and
          counts a direct property write of any stat key (v.sung = …).
  GSIGN   (R5) the same form with any label, printed after a write / clamp within 400 chars, no measure between.
  SAMEEXPR (R7, RV-MAIN-1 F2) a write of key k with expression E, then the label of k with ±${E} / ${balSg|sgn|balAb(E)} / eaN(…,label,E) within 3 lines, not measured.
  SIXONLY (R6) a before/after measure over the six-key literal only: Sức / Thái hậu / Hoàng hậu / Bạc fall to fmt (face) after the tap; use SPMK.
  SIGNRES (R5, RV-D-49) the ternary-sign form «Danh ${x>0?"+":""}${x}» (a hand-made amount printer) in ANY context, amount not measured.
  R4      a person-name expression may sit between the label and the amount («Danh ${NM(t)} ${balSg(X)}»): the next ${…} is the amount.
  CATRES  (R2) a stat label concatenated to a raw amount: "Sủng +"+x.
  R2 labels: Sủng | Danh | Đức | Tâm cơ | Sắc | Tài | Sức | Thái hậu | Hoàng hậu | thiện cảm | Thân | thù | Mẫu tử | lòng cung nhân, with up to 3 qualifier
          words («Tài con», «Thái hậu thiện cảm», «Danh nàng»); a compound amount (-${T.a+T.b}) is RAW; add(`…`) is a result opener.
  FMTRES  a result built with fmt(X) / fmtOf(p, X) / q72Fx(X) right after the same X was applied (apply / ap / ap67 / q72Ap / ap6): fmt is the
          pre-tap face printer (pace, title share range, no clamp), not the landed change.
usage: python3 dev/test/result-measure-scan.py [build_dir]   exit 1 on any FAIL"""
import re, sys, os, glob
H = os.path.dirname(os.path.abspath(__file__))
D = sys.argv[1] if len(sys.argv) > 1 else os.path.join(H, '..', 'build')
src = open(os.path.join(H, 'face-pace-scan.py'), encoding='utf8').read(); src = src[:src.index('rows = []')]
g = {'__file__': os.path.join(H, 'face-pace-scan.py')}; exec(compile(src, 'face-pace-scan', 'exec'), g)
# R2: jemoact's result collector add(`…`) is a result opener too
g['RESCTX'] = re.compile(g['RESCTX'].pattern + r'|(?<![\w.])add\($|\.replace\(/[^/]*/[a-z]*,$')
STATS = r'Sủng|Danh|Đức|Tâm cơ|Sắc|Tài|Sức|Thái hậu|Hoàng hậu|[Tt]hiện cảm|Thân|thù|Mẫu tử|lòng cung nhân'
# R2 (RV-D-48 F2c): a label may carry a qualifier of up to 3 words / ${name} pieces («Tài con», «Thái hậu thiện cảm», «Thái hậu quý ngươi», «Danh nàng»)
LAB = re.compile(r'(?<![\w\u00C0-\u1EF9])(' + STATS + r')((?: (?:[a-zà-ỹ]+|\$\{[\w.]+\})){0,3}?)(?: năng)?:? (?:\$\{balSg\(|[+\-−]\$\{|\$\{-?)')
# R2 (F2a): a compound amount (-${T.a+T.b}) is raw too: any BAL. / CONST.key piece anywhere in it, unless a measured reader wraps it
RAW = re.compile(r'BAL\.|(?<![\w.])-?[A-Z][A-Za-z0-9_]*(\.[\w\[\]]+)+')
# R4: a person-name expression (NM(t), x.name, knowWho(a), a===S?"ngươi":…)
NAMEX = re.compile(r'\.name\b|\bNMc?\(|\bNm\(|knowWho|"ngươi"|\bnm\w*\b|Name\(')
# R5: a sign-only ternary piece ${x>0?"+":""} / ${x<0?"":"+"} / ${x>=0?"+":""}
TERN = re.compile(r'^\s*[^?]{1,60}?\s*[<>]=?\s*0\s*\?\s*"\+?"\s*:\s*"\+?"\s*$')
MEAS = re.compile(r'affTxt|spGot|affGot|oanGot|sgOf|sgStat|spFxGot|rgSay|Math\.round\(')
# a person / place name or a current value (S.x), not an amount
NAMEISH = re.compile(r'(\.name|\.n|Name|\bnm\w*|NM\w*|Nm\w*|kitNumVi\([^)]*\))\)?$|^S\.|^-?\(?S\.')
# R2 (F2b): a lowercase local amount (-${sk}, -${d}, +${x.dg}) printed after a write in the same 400 chars with no measure between
LOC = re.compile(r'^-?[a-z_][\w]*(\.[a-z]\w*)?$')
# R3 (RV-D-48 r2 delta): a direct property write of any stat key counts as a write (v.sung = …), and the look-back runs over earlier lines too
WRITE = re.compile(r'(?<![\w.])(apply|ap|ap67|apx|stfAp|relAdd|affAdd|loyAdd|kmSee)\(|\.(loyal|tal|hM|th|hh|danh|suc|sung|duc|tamco|sac|tai|fond|hp)\s*=(?!=)')
# R3: a local alias of a rule amount (const d=H().danhG / =I().lostDanh / =BAL.x / =B.y) printed as the result: the write may sit in the caller (dhHieuGrant → dhHieuNotice)
ALIAS = re.compile(r'(?:const|let)\s+([a-z_]\w*)\s*=\s*([^;,{}]{1,60})')
RULEAMT = re.compile(r'BAL\.|(?<![\w.])[A-Z]\w*\(\)\.\w|(?<![\w.])(?!S\.)[A-Z][A-Za-z0-9_]*\.[a-z]\w*')
# R2 (F2d): a stat label concatenated to a raw amount: "Sủng +"+x
CAT = re.compile(r'["\'](?:' + STATS + r')\s*[+\-−]?["\']\s*\+\s*(?!affTxt|spGot)([\w.]+)')
SAMELAB = {'danh': 'Danh', 'sung': 'Sủng', 'duc': 'Đức', 'tamco': 'Tâm cơ', 'sac': 'Sắc', 'tai': 'Tài', 'suc': 'Sức', 'th': 'Thái hậu', 'hh': 'Hoàng hậu', 'bac': 'Bạc', 'tal': 'Tài', 'hp': 'Sức khỏe'}
SAMEGAIN = 'BẠC GAIN: Bạc has no pace and no upper cap (j1 apply floors her Bạc at 0 only; j8 ap adds it as is), so a Bạc rise lands in full: printed == landed'
SAMEALLOW = {  # (file, amount expression E) → why it is not a raw post-tap result (R7)
    ('jcharge.js', 'F.danh'): 'FACE: chFailTxt (the line after chFailAp) is the before-tap Mất face of a failed accusation; the post-tap miss line is jacct msItems (measured)',
    ('jcharge.js', 'F.duc'): 'FACE: chFailTxt (the line after chFailAp) is the before-tap Mất face of a failed accusation; the post-tap miss line is jacct msItems (measured)',
    ('j24.js', 'BAL.eff.j24.bacTop_2'): 'GATED BẠC COST: the line checks bac ≥ cost (or takes min(cost, bac)) before the write, so the cost lands in full (no pace on Bạc, floor 0 never bites)',
    ('j8.js', 'g'): 'GATED BẠC COST: the line checks bac ≥ cost (or takes min(cost, bac)) before the write, so the cost lands in full (no pace on Bạc, floor 0 never bites)',
    ('j83.js', 'c'): 'GATED BẠC COST: the line checks bac ≥ cost (or takes min(cost, bac)) before the write, so the cost lands in full (no pace on Bạc, floor 0 never bites)',
    ('j92.js', 'P.back'): 'GATED BẠC COST: the line checks bac ≥ cost (or takes min(cost, bac)) before the write, so the cost lands in full (no pace on Bạc, floor 0 never bites)',
    ('jil.js', 'pr'): 'GATED BẠC COST: the line checks bac ≥ cost (or takes min(cost, bac)) before the write, so the cost lands in full (no pace on Bạc, floor 0 never bites)',
    ('jpromob.js', 'n'): 'GATED BẠC COST: the line checks bac ≥ cost (or takes min(cost, bac)) before the write, so the cost lands in full (no pace on Bạc, floor 0 never bites)',
    ('jration.js', 'c'): 'GATED BẠC COST: the line checks bac ≥ cost (or takes min(cost, bac)) before the write, so the cost lands in full (no pace on Bạc, floor 0 never bites)',
    ('jveil.js', 'pr'): 'GATED BẠC COST: the line checks bac ≥ cost (or takes min(cost, bac)) before the write, so the cost lands in full (no pace on Bạc, floor 0 never bites)',
    ('j72.js', 'BAL.eff.j72.taiAcc'): 'FACE: a T7 trade offer text (tr:) shown on the card BEFORE «Nhận lời», not a post-tap result',
    ('j72.js', 'BAL.eff.j72.danhAcc'): 'FACE: a T7 trade offer text (tr:) shown on the card BEFORE «Nhận lời», not a post-tap result',
    ('j72.js', 'BAL.eff.j72.bacAcc_2'): 'GATED BẠC COST: the lender pays only when she holds ≥ 100 Bạc (rf v.bac>=100); the printed piece is HER gain (Bạc, no pace / cap)',
    ('jpromsv.js', 'keep'): 'GATED BẠC COST: the option is locked while bac < keep (lock:), so the cost lands in full',
    ('jemoact.js', 'n'): 'GROUP CLAUSE: «Sủng của mỗi người −n» names the shared amount for every consort (each lands by her own pace; same form as jpq:69), her own line is measured',
}
WHY = {
 'FACE: option text shown before the tap (thành / hỏng / có khi / tốn / gain= / fail= …), the face units own it': [
  ('j41.js', 'BAL.sneak.danh'), ('jstagehere.js', 'BAL.sneak.danh'), ('j53.js', 'KTG.'), ('j54.js', 'H54G.'), ('j71.js', 'BAL.rl.j71.danhCRun7'),
  ('j71.js', 'BAL.rl.j71.danhFxFin7'), ('j8.js', 'BAL.rl.j8.danhGo_2'), ('j8.js', 'G.'), ('j95.js', 'BAL.tw.g.accFail'), ('jaudit.js', 'E.danhDeathSentence'),
  # R2 (wider labels): option / kèm / hỏng faces before the tap
  ('j13.js', 'BAL.mort.life.cureSuc'), ('j15.js', 'BAL.tw.g.'), ('j15.js', 'BAL.ag.hh.'), ('j2.js', 'M.hh'), ('j71.js', 'J71.cost'), ('jbancung.js', '(B.fail.danh'),
  ('jcover.js', 'V.danh['), ('jgift.js', 'BAL.empDay.suc'), ('jkcco.js', 'balSg'), ('jpromsv.js', 'B.envySenior'), ('jpromsv.js', 'B.proudLoy'), ('jsrvroad.js', 'BAL.db'),
  ('jvisit.js', 'spSeeSay(balSg,"hh"'), ('jvisit.js', 'T.loss'),
  # E2-DCHAIN-1 (lc51-b act-card3 restack): chFailTxt is the before-tap Mất face of a failed accusation (AOUT accuse / j78 fail lists); the post-tap miss line is jacct missTxt / msItems (measured s0 → s1, D-ACCUSE-TIER r5)
  ('jcharge.js', 'F.duc'), ('jcharge.js', 'F.danh'),
  ('jhguest.js', 'R.danh'), ('jpet.js', 'BAL.rl.jpet.'), ('jpoison.js', 'P.duc'), ('jpq.js', 'Q.duc'), ('jrcp.js', 'BAL.eff.jrcp.danhLose'), ('jvisit.js', 'V.')],
 'HELP / RULE TEXT: a rule paragraph (base amounts), not a change': [('j20.js', 'BAL.dh.hieu.danhG')],
 'STATUS: a current value, a requirement, an item / overlay description or the kit demo page — no change is named': [
  ('j3.js', 'S.sac'), ('j65.js', 'S.'), ('j70.js', 'L.d'), ('jtsb.js', 'L.d'), ('jrash.js', 'RASH.d'), ('jinv.js', 'IT.'), ('jkc.js', 'BAL.kc2.st.kc.nuPhuTu'),
  ('jkitpage.js', 'G.hh'),
  # R2: a requirement / threshold («từ», «cần», «dưới», «không dưới»), an item description, a status word band, the kit demo page
  ('jaudit.js', 'v.suc>='), ('jgiftreal.js', 'BAL.itFx.'), ('jinv.js', 'BAL.ngocboiSung'), ('jkitpage.js', 'G.bac'), ('jkitpage.js', 'kaN('), ('jpetcare.js', 'BAL.eff.jpetcare.babySuc'),
  ('jpoison.js', 'BAL.gift.th'), ('jpq.js', 'BAL.pq.gate'), ('jstip.js', 'B.safeSung'), ('jstip.js', 'balSg'), ('jtc.js', 'BAL.loy.trust'), ('jtut.js', 'balAb(BAL.loy.warn)'),
  ('jrcp.js', 'BAL.rcp.tRel'), ('jtds.js', 'BAL.rcp.tRel'), ('j8.js', 'k.hp'), ('jpq.js', 'dn'),
  # R3 faces: ('jffav.js', 'c.suc') tốn:, ('jrcv.js', '-n') «có thể đem chuyện đi kể»
  ('jffav.js', 'c.suc'), ('jrcv.js', 'n'), ('j55.js', 'BAL.eff.j55.ccStep')],
 'PENALTY SPEC: jact2 accSneakPen returns {danh, txt} BEFORE its caller applies it (the txt is the spec of the pending penalty; named residual for the caller)': [('jact2.js', 'd')],
 'EVIDENCE COUNT: «Chứng cứ về Hoàng hậu ${name} ±n» — chứng cứ pieces, not a stat of this family (named residual for an evidence unit)': [('j67.js', 'BAL.eff.j67.evGo_'), ('jrd_cn.js', 'balAb(BAL.eff.jrd_cn.evCN_HHCLEAR)')],
 'WORD: the piece is a word from a table (QUO_W / NET_TH_TH), not an amount': [('jemoact.js', 'QUO_W['), ('jnet.js', 'tv(')],
 'MEASURED «a → b»: the line prints the real value before and after the write (jpdist, jpregroads)': [('jpdist.js', 's0'), ('jpdist.js', 'd0'), ('jpregroads.js', 'a'), ('j75.js', 'x.b'), ('jcycle.js', 'b'), ('jcycle.js', 'd'), ('j75.js', 'b'), ('jagacts.js', 'b')],
 'SLEEP LINE: the night\'s Sức gain computed from her real value and the clamp (j76 / j80), not a rule amount; not checked per call (named residual)': [('j76.js', 'g'), ('j80.js', 'g')],
 'BẠC SUM: a bạc total of a stipend / fee line (Bạc lines are outside this family, named in r1)': [('j20.js', 'net'), ('j53.js', '+n-fee'), ('j54.js', '+n-fee')],
 'DEAD FALLBACK: the branch runs only when sgStat (the landed Sủng printer) is missing; sgStat is always loaded': [('jpromob.js', 'C.thSung')],
 'HELD: paid through punPlus(p, fx, f) — jaccw may hold the penalty into the punishment record and pay it later; measuring at the line would change the order (listed for the punishment unit)': [
  ('j4.js', 'BAL.eff.j4.danhMonth_4'), ('j8.js', 'BAL.eff.j8.danhVpAccuse'), ('j8.js', 'BAL.eff.j8.danhSearch'), ('j92.js', 'BAL.eff.j92.danhWdRemark'),
  ('j92.js', 'BAL.eff.j92.danhWdAccuse'), ('j92.js', 'BAL.rl.j92.danhWdFrameResolve_2'), ('jdress.js', 'BAL.eff.j92.danhWdAccuse_3'), ('jshelf.js', 'BAL.eff.j8.danhVpAccuse')],
}
def why(f, e, at=None):
    for w, L in WHY.items():
        for ff, pre in L:
            if pre.startswith('@'):
                if at == ff + ':' + pre[1:]: return w
                continue
            if f == ff and (e.lstrip('-').startswith(pre) or (ff == 'jshelf.js' and pre in e)): return w
    return None
def close(s, i):
    d = 1; k = i
    while k < len(s) and d:
        d += {'{': 1, '}': -1}.get(s[k], 0); k += 1
    return s[i:k - 1]
rows = []; allowed = {}
for f in sorted(glob.glob(os.path.join(D, 'j*.js'))):
    b = os.path.basename(f)
    if b == 'all.js': continue
    s = open(f, encoding='utf8').read()
    off = [0]
    for L_ in s.split('\n'): off.append(off[-1] + len(L_) + 1)
    for i, ln in enumerate(s.split('\n'), 1):
        for m in LAB.finditer(ln):
            e = close(ln, m.end()); endp = m.end() + len(e) + 1
            # R5 (RV-D-49 pre-check): the ternary-sign form «Danh ${x>0?"+":""}${x}» is a hand-made amount printer: whatever the context
            # (a text builder shared by the card and the result line, a push into a result list), the amount must be measured (affTxt / spGot …)
            if TERN.match(e):
                nx = re.match(r'\$\{', ln[endp:])
                if not nx: continue
                a2 = close(ln, endp + nx.end())
                if MEAS.search(a2) or NAMEISH.search(a2): continue
                w = why(b, a2, f'{b}:{i}')
                if w: allowed.setdefault(w, []).append(f'{b}:{i}'); continue
                rows.append(('SIGNRES', f'{b}:{i}', f'{(m.group(1) + m.group(2)).strip()} ← ${{{e[:30]}}}${{{a2[:40]}}}')); continue
            if g['kind'](ln, m.start()) != 'result': continue
            if m.group(0).endswith('balSg('): e = e[:-1] if e.endswith(')') else e
            # R4 (RV-D-48 r3 delta): «Danh ${a===S?"ngươi":a.name} ${balSg(X)}» / «Tài ${k.name} ${…}»: a NAME expression between the label and the
            # amount — read the next ${…} as the amount
            if NAMEX.search(e) and not MEAS.search(e):
                nx = re.match(r'\s*(\$\{balSg\(|[+\-−]\$\{|\$\{-?)', ln[endp:])
                if not nx: continue
                e = close(ln, endp + nx.end())
                if nx.group(1).endswith('balSg('): e = e[:-1] if e.endswith(')') else e
            if MEAS.search(e) or NAMEISH.search(e): continue
            if re.search(r'\bspSee', e) and not RAW.search(e.replace('BAL.', '')): verdict = 'PREVRES'  # R2: a pre-tap preview reader (spSee / spSeeSay) printed as the result
            elif RAW.search(e): verdict = 'RAWRES'
            elif LOC.match(e):
                at = off[i - 1] + m.start(); pre = s[max(0, at - 400):at]; wm = list(WRITE.finditer(pre))
                nm = e.lstrip('-').split('.')[0]; al = [a for a in ALIAS.finditer(s[max(0, at - 600):at]) if a.group(1) == nm]
                if wm and not MEAS.search(pre[wm[-1].start():]): verdict = 'LOCRES'
                elif re.search(r'fx:\{[^{}]*\b\w+:-?' + re.escape(e.lstrip('-').split('.')[0]) + r'\b', ln[:m.start()]): verdict = 'FXRES'  # R2: the option's own fx (the runner applies it before go) printed raw in go
                elif al and RULEAMT.search(al[-1].group(2)) and not MEAS.search(al[-1].group(2)): verdict = 'ALIASRES'  # R3
                else: continue
            else: continue
            w = why(b, e, f'{b}:{i}')
            if w: allowed.setdefault(w, []).append(f'{b}:{i}'); continue
            rows.append((verdict, f'{b}:{i}', f'{(m.group(1) + m.group(2)).strip()} ← {e[:60]}'))
        for m in CAT.finditer(ln):
            if NAMEISH.search(m.group(1)) or m.group(1) in ('sg', 'hgSg'): continue
            w = why(b, m.group(1), f'{b}:{i}')
            if w: allowed.setdefault(w, []).append(f'{b}:{i}'); continue
            rows.append(('CATRES', f'{b}:{i}', m.group(0)[:70]))
    # R5 GSIGN (RV-D-49, law 11): the ternary-sign form with ANY label (Biên cương, Kho lúa, thế lực, «A và B (…)», «nàng với ngươi») printed
    # after a write in the 800 chars before (a store / clamp «x.k=cl(…)», relAdd / affAdd / spAdd / tdPowAdd / toilBack / apply …), no measure between
    for m in re.finditer(r'\$\{([^{}?]{1,40}?)\s*[<>]=?\s*0\s*\?\s*"\+?"\s*:\s*"\+?"\s*\}\$\{([^{}]{1,40})\}', s):
        x = m.group(2)
        if MEAS.search(x) or NAMEISH.search(x): continue
        pre = s[max(0, m.start() - 800):m.start()]
        wm = list(re.finditer(r'(?<![\w.])(apply|ap|relAdd|affAdd|spAdd|loyAdd|tdPowAdd|toilBack|tdRelAdd)\(|\.[a-z]\w*\s*=\s*cl[a-z]*\(', pre))
        if not wm or MEAS.search(pre[wm[-1].start():]): continue
        if re.search(r'(?<![\w.])(?:const|let)\s+' + re.escape(x.split('.')[0].strip()) + r'\s*=\s*[^;]*-\s*', pre[wm[-1].start():]): continue  # a measured diff (v = after − before)
        at = f'{b}:{s.count(chr(10), 0, m.start()) + 1}'
        w = why(b, x, at)
        if w: allowed.setdefault(w, []).append(at); continue
        rows.append(('GSIGN', at, m.group(0)[:70]))
    for m in re.finditer(r'(?<![\w.])(apply|ap67|ap6|q72Ap)\(([\w.]+)\)|(?<![\w.])ap\(([\w.]+),([\w.]+)\)|(?<![\w.])(?:apply|ap67)\(([\w.]+\[\d\])\)', s):
        x = m.group(2) or m.group(4) or m.group(5); rest = s[m.end():m.end() + 1200]
        mm = re.search(r'(?<![\w.])(fmt|fmtOf|q72Fx)\(([\w.]+,)?' + re.escape(x) + r'\)', rest)
        if mm: rows.append(('FMTRES', f'{b}:{s.count(chr(10), 0, m.start()) + 1}', f'{m.group(0)} … {mm.group(0)}'))
    for m in re.finditer(r'(?<![\w.])(?:apply|ap67|q72Ap)\(([^()]{1,40})\)', s):
        rest = s[m.end():m.end() + 500]; mm = re.search(r'(?<![\w.])(?:fmt|fmtOf)\(([^()]{1,40})\)', rest)
        if mm and 'spGotSay' not in rest[:mm.start()] and re.sub(r'[^\w]', '', m.group(1)) and set(re.findall(r'\w+', m.group(1))) <= set(re.findall(r'\w+', mm.group(1))) and not re.fullmatch(r'[\w.]+', m.group(1)) and not re.fullmatch(r'\{bac:[^{}]*\}', m.group(1)):
            rows.append(('FMTRES', f'{b}:{s.count(chr(10), 0, m.start()) + 1}', f'{m.group(0)} … {mm.group(0)}'))
    for m in re.finditer(r'(?<![\w.])(?:apply|ap67|apx)\(', s):
        rest = s[m.end():m.end() + 400]
        mm = re.search(r'(Sủng|Danh|Đức|Tâm cơ|Sắc|Tài) [+\-−]\$\{(?!S\.|p\.)([A-Za-z_]\w*(?:\[\d\]|\.[a-z]\w*))\}', rest)
        if mm and 'spGot' not in rest[:mm.start()]:
            rows.append(('IDRES', f'{b}:{s.count(chr(10), 0, m.start()) + 1}', f'{m.group(0)} … {mm.group(0)}'))
    # R6 SIXONLY (D-RESULT-MEASURE-4, probe miss j67 res67 «Thái hậu → ta: thiện cảm +2 đến +3»): a result measure over the six-key literal
    # ["sung","danh","duc","tamco","sac","tai"].filter(k=>…) leaves Sức / Thái hậu / Hoàng hậu / Bạc to fmt (the face, a range, no clamp) after the tap.
    # The measured key list is SPMK (j1); a six-only literal feeding a before/after read is a FAIL.
    for m in re.finditer(r'\["sung","danh","duc","tamco","sac","tai"\]\.filter\(k=>', s):
        rest = s[m.end():m.end() + 300]
        if re.search(r'=\s*\w+\.map\(k=>\+(?:S|p)\[k\]', rest):
            rows.append(('SIXONLY', f'{b}:{s.count(chr(10), 0, m.start()) + 1}', m.group(0) + rest[:40]))
    # R7 SAMEEXPR (RV-MAIN-1 F2): a write of key k with expression E (apply / ap / apx / ap67 {k:E}, or p.k = cl/clp/Math.max/min(p.k ± E, …)), then within
    # the same line + 2 lines the label of k printed with ±${E} / ${balSg|sgn|balAb(±E)} / eaN(…,"label",±E): the INTENDED amount, not the landed change.
    LL = s.split('\n')
    for i, line in enumerate(LL):
        W = []
        for m in re.finditer(r'(?<![\w.])(?:apply|ap|apx|ap67)\(\s*(?:[\w.\[\]]+\s*,\s*)?\{([^{}]*)\}', line):
            for kv in re.split(r',(?![^()]*\))', m.group(1)):
                mm = re.match(r'\s*(\w+)\s*:\s*(.+?)\s*$', kv)
                if mm: W.append((mm.group(1), mm.group(2), m.end()))
        for m in re.finditer(r'([\w.\[\]]+)\.(\w+)\s*=\s*(?:clp?|cl|Math\.(?:max|min))\(\s*\1\.\2\s*([+\-])\s*([^,()]+(?:\([^()]*\))?[^,()]*),', line):
            W.append((m.group(2), m.group(4), m.end()))
        for k, E, at in W:
            labs = SAMELAB.get(k)
            if not labs: continue
            E2 = re.sub(r'^\s*-\s*', '', E).strip()
            if not E2 or re.fullmatch(r'-?\d+', E2): continue
            Ex = re.escape(E2).replace(r'\ ', r'\s*')
            win = line[at:] + '\n' + '\n'.join(LL[i + 1:i + 3])
            rx = re.compile(r'(?:(?:' + labs + r')[^`\n"]{0,30}?(?:[+\-−]\s*\$\{\s*-?\(?\s*' + Ex + r'\s*\)?\s*\}|\$\{(?:balSg|sgn|balAb|sg)\(\s*-?\(?\s*' + Ex + r'\s*\)?\s*\))|\beaN\([^,]+,\s*"(?:' + labs + r')"\s*,\s*-?\(?\s*' + Ex + r'\s*\)?\s*\))')
            h = rx.search(win)
            if not h or MEAS.search(win[:h.start()].split('\n')[-1][-200:] if False else '') : pass
            if h and not re.search(r'spGot|affGot|spFxGot', win[:h.start()]):
                at2 = f'{b}:{i + 1}'
                w = SAMEALLOW.get((b, E2)) or (k == 'bac' and not E.strip().startswith('-') and SAMEGAIN)
                if w: allowed.setdefault(w, []).append(at2); continue
                rows.append(('SAMEEXPR', at2, f'{k}:{E2[:40]} … {h.group(0)[:60]}'))
print('## allowed (not a post-tap result of that amount)\n| why | sites |\n|---|---|')
for w, L in allowed.items(): print(f'| {w} | {len(L)}: {", ".join(L)} |')
print('\n| verdict | file:line | text |\n|---|---|---|')
for r in rows: print(f'| {r[0]} | {r[1]} | {r[2].replace("|", "/")} |')
print(f'\nFAIL {len(rows)}'); sys.exit(1 if rows else 0)
