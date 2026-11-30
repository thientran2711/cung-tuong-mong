#!/usr/bin/env python3
"""white-veil2-scan (WHITE-VEIL-2, law 11): every place in dev/build/j*.js that decodes / awaits a picture, classified.
A site that HOLDS the screen (blank / hidden) on a picture is FAIL unless listed KEEP with its owner rule. A new unknown site = FAIL (classify it here).
usage: python3 dev/test/white-veil2-scan.py [repo root]   exit 1 on FAIL."""
import re,sys,glob,os
R=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(__file__),'../..')
PAT=re.compile(r'\.decode\(\)|kitDecodeCap\(|\.decode\?')
# (file, marker in the 300 chars around the hit) -> class
K=[('jscrv.js','kitDecodeCap','KIT: the capped decode helper itself'),('jscrv.js','SCRV_KEEP','PREWARM: decoded memory, shows nothing'),
 ('jscrv.js','SCRV_P.set','KIT: wait helper of the late guard (no hold)'),('jscrv.js','scrvWaitUrl','KIT: wait helper of the late guard (no hold)'),('jscrv.js','im.addEventListener("load"','FADE-IN: late guard reveal on decode'),
 ('jscrv.js','"error",ok','KIT: wait helper of the late guard (no hold)'),
 ('jkitsel.js','kitFigLate','FIXED (WV2): kitScene fig at once on the kit ground'),('jkring.js','kitFigLate','FIXED (WV2): ring at once, re-lays on land'),
 ('jkstage.js','kstgLate','FIXED (WV2): stage figures never hidden'),('jkstage.js','I.decode','SWAP: room backdrop keeps the previous picture until the new one decodes (never blank)'),
 ('jkhand.js','i.complete&&i.naturalWidth):[]','FIXED (WV2): cards wait only on pictures already loaded'),
 ('j79.js','KPID_OK','SWAP: low picture shown first, crisp swaps in'),('j79.js','kitPickerDecode','SWAP: picker page turn waits <= 80 ms, current page stays'),
 ('j82.js','const one=im=>','KEEP (owner 24/11 ~22:02Z mirror, BAL.mgVeilMs 1500): mini-game frame veiled until her face / board decode, capped — flagged to MAIN'),
 ('j86.js','FP_PF','PREWARM'),('jbook.js','kitImgSync','SWAP: book page turn waits <= 350 ms, current page stays'),
 ('jemoseal.js','still -> out','SWAP: mood seal keeps the still until the clip decodes'),('jemoseal.js','kemo-wait','SWAP: mood seal waits on its still'),('jemoseal.js','img.decode()','COMMENT'),
 ('jflip.js','PRE[src]','PRELOAD (<= 2.5 s) before a queued scene starts; the current screen stays (no blank)'),('jflip.js','img.decode()','COMMENT'),
 ('jk2b.js','urls.forEach','KEEP (owner 11/15 «cards never shown blank»): roulette waits on a painted kit wait card, <= 8 s'),
 ('jload.js','LQN','PREWARM: life picture queue (background)'),('jtoil.js','warm her face','PREWARM'),
 ('jtoil.js','mgVeilMs','KEEP (owner 24/11 ~22:02Z «her face is IN the mirror the moment the board shows», BAL.mgVeilMs 1500) — flagged to MAIN'),
 ('jtoil.js','ktrv-pon','FADE-IN: class on load')]
rows=[];bad=0
for f in sorted(glob.glob(os.path.join(R,'dev/build/j*.js'))):
  s=open(f,encoding='utf-8').read();b=os.path.basename(f)
  for m in PAT.finditer(s):
    ln=s.count('\n',0,m.start())+1;ctx=s[max(0,m.start()-300):m.end()+300]
    c=next((c for (ff,mk,c) in K if ff==b and mk in ctx),None)
    if c is None or c.startswith('HOLD'):bad+=1;c=c or 'UNKNOWN — classify (a hold on a picture = FAIL)'
    rows.append((b,ln,c))
# the fixed doors must stay on kitFigLate (no decode wait comes back)
for b,mk in [('jkitsel.js','kitFigLate(im'),('jkring.js','kitFigLate(im'),('jkstage.js','kitFigLate(im'),('jscrv.js','function kitFigLate(')]:
  if mk not in open(os.path.join(R,'dev/build',b),encoding='utf-8').read():bad+=1;rows.append((b,0,'FAIL: '+mk+' missing'))
seen=set()
for b,ln,c in rows:
  k=(b,ln,c)
  if k in seen:continue
  seen.add(k);print(f'{b}:{ln}\t{c}')
print(f'{len(seen)} sites · {"FAIL "+str(bad) if bad else "PASS: no site holds the screen on a picture (KEEP = owner rules, flagged)"}');sys.exit(1 if bad else 0)
