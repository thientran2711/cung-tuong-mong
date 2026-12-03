#!/usr/bin/env python3
"""D-FACE-PACE scan (laws 3 + 4 + 11, whole family) over dev/build/j*.js.
FAIL rows:
  ZERO    a face prints a paced stat gain raw: balSg(spSee("tamco|danh|sung|duc|th",…)) / `+${SE(…)}` / raw `Tâm cơ +${G.tamco}` —
          the paced number can be 0 («Tâm cơ 0»); a face must use spPart / spGainOr (jstatpace) which drop a 0 piece or name the cap.
  FALLP   an oán FALL («bớt oán») printed through spSee("oan", +n): a fall lands whole, spSee paces it as a rise.
  MISLAB  a liking («quý») printed through the oán pace spSee("oan", …).
  FOLD2   a preview runs its own incident fold (opUpSee / opDnSee) and then spSee (which now runs it too) → the step twice.
  LEAK    a code comment /* … */ inside a template literal (player-visible) on a line this unit touched (D-FACE-PACE).
  D-FACE-PACE-2 (RV-D-45, whole family):
  ZEROREL a paced relation preview printed with balSg (a paced 0 prints «0» / «thiện cảm 0»): balSg(spSee("rel"|"oan", n, holder)),
          balSg(affPreview… / opDnSee…), affSg returning balSg — must read affTxt / aaSay («không đổi»), as the result line.
  RAWREL  a relation face (aaSay(KIT_REL…)) built from a raw BAL relation number (B.rel[…] / BAL.x.rel) with no paced reader on the line
          (affPreview / spSee / aaSee / affSg / spSeeRel) — the real fall runs the ghét fold + day cap + stat-pace.
  CHUNK   pvOanSet rounds a chunk × nết before the pace (Math.round(n*f)) or paces the case total once — live oanAdd paces each chunk unrounded.
  PATH    jstatpace spSee does not hand thiện cảm / oán to the ONE relation peek spSeeRel, or spSeeRel lacks the relMS branch (men / servants:
          msOanAdd / msAffAdd, no stat-pace, as live) — law 1 + law 3.
  D-FACE-PACE-3:
  PACEGAP HER stat piece typed in a FACE string — «Danh|Đức|Sủng|Tâm cơ|Sắc|Tài ${balSg(…)}» inside a template opened as a card face (x: / w: / wt / G…( /
          accX / pbtn / <small> / aoLz / ()=> …) — prints the unpaced, unclamped number; must be jstatpace spPiece (the apply() number, 0 → «không đổi»).
          Result lines (log / return / += …) and the help page (PACE_ALLOW) are not faces.
  D-FACE-PACE-3-R2 (RV-D-46 items 1–3): PACEGAP also reads the typed-sign form «Lab +${…}» / «Lab -${…}» / «Lab −${…}» and the bare form
          «Lab ${b.x}» of a BAL delta, in x: / g: / c: / duoc / risk / <small> faces; a piece whose subject is another person («nàng », «${x.name} »)
          is not hers (NPCPIECE below). PACE_ALLOW names every non-face hit (help page, status rows, kit demo page, result lines, recurring rules).
  NPCPIECE spPiece (HER pace / her clamp) printing ANOTHER person's change: right after «nàng » / «${x.name} », on a known NPC rule amount
          (NPC_AMT: the rule writes it to the target, j8 ap(t) / punPlus(t) / fall(m) / f.danh), or on a line of a person-generic card
          (p===S / me ? "ngươi" …) — must be jstatpace spPieceOf(p, …) (that person's own rule).
  PIECERES spPiece inside a RESULT line (log / r= / h: / Q.push after the tap) — a re-preview from the new state; a result names the measured
          change (jstatpace spGot, before / after the apply).
  LOADTIME a stat piece (spPiece / spPieceOf) inside a table built ONCE at load — a plain AOUT.k=[`…`] array or an act's x:`…` in A("k",…,{…}) —
          prints the state of the first second of the game forever; it must be lazy (j17 aoLz(()=>`…`), get x(){return `…`}).
  RANGE0  a signed range built by hand «${balSg(lo)} đến ${balSg(hi)}» / «+${spSee(…)} đến +${spSee(…)}» — a 0 end prints «0 đến +4»; must be j9 rgSay.
usage: python3 dev/test/face-pace-scan.py [build_dir]    exit 1 on any FAIL."""
import re, sys, os, glob
D = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..', 'build')
R = [
 ('ZERO', re.compile(r'balSg\(spSee\("(tamco|danh|sung|duc|th)",')),
 ('ZERO', re.compile(r'\+\$\{SE\("(danh|th|duc|tamco)"')),
 ('ZERO', re.compile(r'Tâm cơ \+\$\{G\.tamco\}')),
 ('FALLP', re.compile(r'bớt oán \$\{(balAb\()?spSee\("oan",(?!-)')),
 ('MISLAB', re.compile(r'quý ngươi \+?\$\{spSee\("oan"')),
 ('FOLD2', re.compile(r'opUpSee\([^)]*\)[^;]{0,80}(aaSee|spSee)\(|cap\(n\*m[lh]\)')),
 ('ZEROREL', re.compile(r'balSg\(spSee\("(rel|oan)",[^,()]*(\([^()]*\))?[^,()]*,[^()]+\)\)')),
 ('ZEROREL', re.compile(r'balSg\((-?Math\.max\(0,[^;]{0,40})?(affPreview|affPreviewRun|opDnSee)\(')),
 ('ZEROREL', re.compile(r'function affSg\(.*return balSg\(a\)\}')),
 ('CHUNK', re.compile(r'(map\(n=>|n>0\?)Math\.round\(n\*f\)')),
 ('CHUNK', re.compile(r'spSee\("oan",tot\b')),
 ('LOADTIME', re.compile(r'AOUT\.\w+\s*=\s*\[[^\n]*\$\{spPiece|\bA\("\w+",[^\n]*?[{,]x:`[^`]*\$\{spPiece')),
 ('RANGE0', re.compile(r'\$\{balSg\([^`]{0,60}\)\} đến \$\{balSg\(|\+\$\{spSee\([^`]{0,40}\)\} đến \+\$\{spSee\(')),
]
LABS = re.compile(r'(Sủng|Danh|Đức|Tâm cơ|Sắc|Tài) (?:\$\{balSg\(|[+\-−]\$\{|\$\{-?(?!S\.|N\.|Math\.)(?:BAL\.|[A-Z]\w*\.|[A-Z]\w*\(\)\.|b\.))')
FACECTX = re.compile(r'(\bx|\bw|\bg|\bc|duoc|accX|wt|risk|win|fail|gain|cost|sub|sm|lose|kem|tip)\s*:\s*\[?$|G\w*\($|\(\)=>$|pbtn\($|<small>$|aoLz\($|,\s*$|\[$')
SMALL = re.compile(r'<small>(?:(?!</small>).)*$')
SUBJ = re.compile(r'(?:\bnàng|\bcon nàng|\by|\bhắn|\$\{[\w.]+\.name\}|\$\{nm\w*\}|ghét)\s*$')
GENERIC = re.compile(r'(\bp|\bme|\bt|\bq|\ba)\s*(===\s*S)?\s*\?\s*"ngươi"|\$\{me\?"ngươi"')
NPC_AMT = re.compile(r'spPiece\("[^"]+","\w+",-?(?:BAL\.eff\.j8\.kframeDanh|BAL\.eff\.j55\.danhDadCut|BAL\.pun\.fallSung|BAL\.eff\.jtsb\.danhGo_3|C\.witFoe|BAL\.rl\.j92\.danhWdFrameResolve_2|BAL\.ty\.robDanh)\)')
PIECE = re.compile(r'spPiece\(')
RESCTX = re.compile(r'log\w*\($|\bh\s*:\s*$|ev\+=$|ev=$|\+=$|return\s*$|lwOf\([^,]*,$|say\w*\($|r\+=$|msg\w*\($|=$')
PACE_ALLOW = {'j85.js:180': 'help page: the rule table lists base amounts, not a card about to be tapped', 'j85.js:28': 'art-skill help getter (rule text)', 'j55.js:120': 'monthly result line (<p> news), not a face'}
PACE_ALLOW.update({k: v for v, ks in {
 'a goal / requirement (what she must reach), not a change': ['j67.js:1734', 'jroute.js:180'],
 'result line / result card after the apply (the «measure after» unit, not a face)': ['jdh2.js:85', 'jdh2.js:101', 'jnroadhp.js:55', 'jstory.js:137', 'jtruth.js:122', 'jty.js:117', 'jvisit.js:88', 'jact2.js:61'],
 'status / condition rows (the loss a face condition already holds, the bonus a worn item gives) — no tap lands it': ['j70.js:643', 'jface.js:180', 'jfcond.js:69', 'jfcond.js:107', 'jrash.js:52'],
 'rule / help text (base amounts of a rule table, «có khi», «trở lên»)': ['jlux.js:147', 'jty.js:43', 'jbalcore.js:121', 'jbalcore.js:125', 'jbalcore.js:126'],
 'kit sample page (dev/kit demo data, not a game card)': ['jkitpage.js:81', 'jkitpage.js:107', 'jkitpage.js:233', 'jkitpage.js:241', 'jkitpage.js:295', 'jopic.js:560'],
 'recurring grant («mỗi tháng»): paced again each month it lands — no single tap number': ['jroute.js:202', 'jpma.js:419'],
 'help page rule table (base amounts per level)': ['j85.js:173'],
 'a worn item\'s bonus while it lasts (the dress layer, not an apply)': ['jinv.js:147'],
 'another person\'s stat (a rival / the planner list), not hers; the target is not known on this text': ['jtwoway.js:118', 'jemoact.js:361'],
}.items() for k in ks})
def opener(ln, pos):
    st = []; ops = []; i = 0
    while i < pos:
        c = ln[i]; top = st[-1] if st else None
        if top in ("'", '"'):
            if c == '\\': i += 2; continue
            if c == top: st.pop()
        elif top == '`':
            if c == '\\': i += 2; continue
            if c == '`': st.pop(); ops.pop()
            elif ln.startswith('${', i): st.append('{'); i += 2; continue
        else:
            if c in ("'", '"'): st.append(c)
            elif c == '`': st.append('`'); ops.append(i)
            elif c == '{': st.append('{')
            elif c == '}' and top == '{': st.pop()
        i += 1
    return ops[-1] if ops else -1
def openers(ln, pos):
    """every template literal open at pos, innermost first (a template nested in ${…?`…`:…} sits inside its outer one)."""
    st = []; ops = []; i = 0
    while i < pos:
        c = ln[i]; top = st[-1] if st else None
        if top in ("'", '"'):
            if c == '\\': i += 2; continue
            if c == top: st.pop()
        elif top == '`':
            if c == '\\': i += 2; continue
            if c == '`': st.pop(); ops.pop()
            elif ln.startswith('${', i): st.append('{'); i += 2; continue
        else:
            if c in ("'", '"'): st.append(c)
            elif c == '`': st.append('`'); ops.append(i)
            elif c == '{': st.append('{')
            elif c == '}' and top == '{': st.pop()
        i += 1
    return ops[::-1]
def kind(ln, pos):
    """face / result / None for the text at pos: the nearest enclosing template whose opener reads as a face or a result decides."""
    ops = openers(ln, pos)
    if ops and SMALL.search(ln[ops[-1] + 1:pos]): return 'face'
    for o in ops:
        ctx = ln[max(0, o - 24):o].rstrip()
        if re.search(r'get\s+(x|w|risk|win|fail|gain|cost|sub|kem|tip)\(\)\{return\s*$', ctx): return 'face'
        if RESCTX.search(ctx): return 'result'
        if FACECTX.search(ctx): return 'face'
    return None
PAT = re.compile(r'BAL\.\w+\.(rel|aff)\b|\bB\.rel\[')
PACED = re.compile(r'affPreview|spSee|aaSee|affSg|spSeeRel')
def leaks(ln):
    """positions of /* that sit inside a template literal (simple JS lexer: strings, templates with ${} nesting)."""
    out = []; st = []; i = 0; n = len(ln)
    while i < n:
        c = ln[i]; top = st[-1] if st else None
        if top in ("'", '"'):
            if c == '\\': i += 2; continue
            if c == top: st.pop()
        elif top == '`':
            if c == '\\': i += 2; continue
            if c == '`': st.pop()
            elif ln.startswith('${', i): st.append('{'); i += 2; continue
            elif ln.startswith('/*', i): out.append(i)
        else:
            if ln.startswith('/*', i):
                j = ln.find('*/', i + 2); i = n if j < 0 else j + 2; continue
            if c in ("'", '"', '`'): st.append(c)
            elif c == '{': st.append('{')
            elif c == '}' and top == '{': st.pop()
        i += 1
    return out
rows = []
for f in sorted(glob.glob(os.path.join(D, 'j*.js'))):
    b = os.path.basename(f)
    if b == 'all.js': continue
    for i, ln in enumerate(open(f, encoding='utf8'), 1):
        for tag, rx in R:
            for m in rx.finditer(ln):
                rows.append((tag, f'{b}:{i}', ln[max(0, m.start() - 40):m.end() + 50].strip()))
        for m in LABS.finditer(ln):
            o = opener(ln, m.start()); pre = ln[o + 1:m.start()] if o >= 0 else ''
            if kind(ln, m.start()) == 'face' and not SUBJ.search(pre) and f'{b}:{i}' not in PACE_ALLOW:
                rows.append(('PACEGAP', f'{b}:{i}', ln[max(0, m.start() - 40):m.end() + 50].strip()))
        for m in PIECE.finditer(ln):
            if b == 'jstatpace.js': continue
            o = opener(ln, m.start()); ctx = ln[max(0, o - 24):o].rstrip() if o >= 0 else ''
            pre = ln[o + 1:m.start() - 2] if o >= 0 else ''
            if SUBJ.search(pre) or NPC_AMT.match(ln, m.start()) or GENERIC.search(ln):
                rows.append(('NPCPIECE', f'{b}:{i}', ln[max(0, m.start() - 50):m.end() + 50].strip()))
            if kind(ln, m.start()) == 'result':
                rows.append(('PIECERES', f'{b}:{i}', ln[max(0, m.start() - 50):m.end() + 50].strip()))
        if 'aaSay(KIT_REL.' in ln and PAT.search(ln) and not PACED.search(ln):
            m = ln.index('aaSay(KIT_REL.'); rows.append(('RAWREL', f'{b}:{i}', ln[max(0, m - 60):m + 90].strip()))
        if 'D-FACE-PACE' in ln:
            for p in leaks(ln):
                rows.append(('LEAK', f'{b}:{i}', ln[max(0, p - 50):p + 40].strip()))
sp = os.path.join(D, 'jstatpace.js')
if os.path.exists(sp):
    t = open(sp, encoding='utf8').read()
    if 'return spSeeRel(k,[n]' not in t: rows.append(('PATH', 'jstatpace.js', 'spSee does not hand rel / oán to spSeeRel'))
    m = re.search(r'function spSeeRel\([^\n]*\n(?:[^\n]*\n){0,8}', t)
    if not m or 'relMS(' not in m.group(0): rows.append(('PATH', 'jstatpace.js', 'spSeeRel missing or without the relMS branch'))
print('| verdict | file:line | text |'); print('|---|---|---|')
for r in rows: print(f'| {r[0]} | {r[1]} | {r[2].replace("|", "/")[:150]} |')
print(f'\nFAIL {len(rows)}')
sys.exit(1 if rows else 0)
