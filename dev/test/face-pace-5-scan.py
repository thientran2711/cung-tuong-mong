#!/usr/bin/env python3
"""D-FACE-PACE-5 scan (law 11): every wrapper that changes an amount of apply / ap / affAdd / oanAdd AFTER a face was printed, and whether the
face printers fold it; plus every face site by printer. usage: python3 dev/test/face-pace-5-scan.py [build_dir=dev/build]"""
import re, sys, glob, os
B = sys.argv[1] if len(sys.argv) > 1 else 'dev/build'
src = {os.path.basename(f): open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(B, 'j*.js')))}
# 1. the wrappers that rescale an amount (o[k] / n) of the stat funnels
W = re.compile(r'(?<![A-Za-z0-9_.])(apply|ap|affAdd|oanAdd)=function\(([^)]*)\)\{(.{0,260})')
FOLD = {  # how each amount-changing wrapper reaches the faces (checked by reading each one)
 'jdh.js apply': 'addGains (gear + titles) -> jstatpace spTi (fmt / spPiece / spPart / sgSee / spSee / jffav / jhtseek), range when it rounds by chance',
 'jdh.js ap': 'addGains (gear + titles) -> spPieceOf / sgOf / sgSee (NPC), range when it rounds by chance',
 'jdh.js affAdd': 'hauX (her gHau gear + «hau» titles) -> spSeeRel per cause + affSg / affPreview (AFF_DRY takes the SP_TM end, no random draw)',
 'jcmood.js apply': 'court mood th / hh -> already in spSee / hhSee (EV-FACE-RESCAN-2)',
 'jbal2.js apply': 'poisonX on Sức during a j70 poisoning (__pz70) -> no face prints that Sức (result line only)',
 'jbal2.js ap': 'poisonX, NPC side, same',
 'j28.js affAdd': 'trust trait -> affPreview / aaMulRange (AFF-PREVIEW, earlier units)',
 'j28.js oanAdd': 'slight trait -> aaMulRange / pvOan (earlier units)',
 'jfeel.js affAdd': 'feeling vui -> affPreview (dry run of the chain)',
 'jmood.js affAdd': 'her mood bar -> affPreview (dry run of the chain)',
 'jtrong.js affAdd': 'trongMul during a witnessed deed (TR_DEED) -> affPreview when set',
 'jtrong.js oanAdd': 'trongMul during a witnessed deed -> not a stat of a title; out of scope (no title)',
 'jtalkset.js affAdd': 'talk-set cap -> affPreview',
 'jagknow.js ap': 'moves o.mat (Tai mắt) to the tai-mắt list; no stat amount rescaled',
}
rows = []
for f, s in src.items():
    for m in W.finditer(s):
        body = m.group(3)
        changes = bool(re.search(r'\bn\s*=|\bn\*=|o\s*=\s*(addGains|Object\.assign)|arguments\[2\]\s*=|n/=|o=Object', body))
        key = f'{f} {m.group(1)}'
        if changes:
            rows.append((key, FOLD.get(key, '?? NOT CLASSIFIED')))
print('## amount-changing wrappers of the stat funnels\n| wrapper | how the face sees it |\n|---|---|')
for k, v in sorted(set(rows)):
    print(f'| {k} | {v} |')
unk = [k for k, v in rows if v.startswith('??')]
# 2. face sites by printer
P = ['fmt', 'spPiece', 'spPieceOf', 'sgStat', 'sgOf', 'sgRange', 'spPart', 'spGainOr', 'affSg', 'pvQuy', 'pvOan', 'spSeeSay', 'htsDnP']
print('\n## face printers (all fold the share; count of call sites)\n| printer | sites |\n|---|---|')
for n in P:
    c = sum(len(re.findall(r'(?<![A-Za-z0-9_.])' + n + r'\(', s)) for f, s in src.items())
    print(f'| {n} | {c} |')
raw = sum(len(re.findall(r'(?<![A-Za-z0-9_.])(balSg|affTxt)\(spSee\("(rel|danh|th|hh)"', s)) for s in src.values())
print(f'\nraw `balSg|affTxt(spSee("rel|danh|th|hh", …))` sites (print one number, no share range): {raw}')
spo = [(f, m.start()) for f, s in src.items() for m in re.finditer(r'spPieceOf\(', s) if f != 'jstatpace.js']
print(f'spPieceOf sites: {len(spo)} (raw writes flagged with the 5th arg: ' + ', '.join(f for f, s in src.items() for m in re.finditer(r'spPieceOf\([^`{}]*?,1\)\}', s)) + ')')
if unk:
    print('UNCLASSIFIED:', unk); sys.exit(1)
