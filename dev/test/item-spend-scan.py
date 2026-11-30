#!/usr/bin/env python3
"""ITEM-USE (a) whole-family scan (law 11, owner OD 30/11 ~19:00Z): every place in dev/build/j*.js where a CONSUMABLE piece
(son phấn, dầu chải tóc, nến, trà, than, băng, vải, thuốc, hương …) is spent by HER act, and whether the act names the spend
before (a «tốn:» part / Tốn row on its card) and after (a result line naming the piece).
usage: python3 dev/test/item-spend-scan.py [--fail]   (prints the table; --fail exits 1 when a player-act site is unshown)"""
import re,glob,sys,os
R=os.path.join(os.path.dirname(__file__),'..','build')
# (file, regex of the spend call, the act, family, regex that must be on the card line (before), regex that must be in the result (after))
SITES=[
 ("jtoil.js",r"lxSit\(S,S\.toilette\)","Điểm trang (mirror / nhanh)","son phấn + dầu chải tóc",r"lxTonLine\(",r"lxResRows\("),
 ("jstip.js",r"S\.inv\.splice\(j,1\);relDo","Pha trà mời khách (khách tới chơi)","trà",r"tốn: 1 \$\{STIP_UNIT",r"Hao 1 \$\{STIP_UNIT"),
 ("jface.js",r"takeItem\(S,\"giaidoc\"\)","Uống thuốc giải trong rương","thuốc",r"tốn: 1 \$\{itm\(\"giaidoc\"\)",r"uống thuốc giải"),
 ("j8.js",r"function useItem","Tư trang › Dùng (trà, than, băng, yến, sâm, thuốc bổ, vải may áo)","trà, than, băng, thuốc, vải",r"PEND\.itarget|a===\"use\"",r"dùng \$\{it\.n\}|may áo mới bằng"),
 ("j8.js",r"function useAnti","Bị đầu độc: thuốc giải tự dùng","thuốc",None,r"may có thuốc giải trong rương"),
 ("jallot.js",r"R\.oil=\{e,n\}","Kiểu cầu kỳ: dầu chải tóc","dầu chải tóc",r"Dầu chải tóc",r"dầu chải tóc"),
]
NPC=[("jration.js",r"function lxNpcSpend","NPC month: son phấn"),("jallot.js",r"function alNpcSpend","NPC month: dầu chải tóc"),
     ("j8.js",r"useItem\(v,ui\)","NPC: dùng đồ bổ khi yếu"),("jagacts3.js",r"cx3:use","NPC agent act: dùng đồ")]
def read(f):return open(os.path.join(R,f),encoding='utf-8').read()
bad=0;print("| act (her) | family | file:line | before (Tốn) | after (named) |\n|---|---|---|---|---|")
for f,sp,act,fam,b,a in SITES:
  s=read(f);m=re.search(sp,s)
  if not m:print(f"| {act} | {fam} | {f}: NOT FOUND | – | – |");bad+=1;continue
  ln=s[:m.start()].count("\n")+1;src=s+read("jration.js")
  bo="n/a (no card: automatic)" if b is None else ("YES" if re.search(b,src) else "NO")
  ao="YES" if re.search(a,src) else "NO";bad+=(bo=="NO")+(ao=="NO")
  print(f"| {act} | {fam} | {f}:{ln} | {bo} | {ao} |")
print("\nNPC spends (law 1, no screen of hers; the same rules, at their month tick / own acts):")
for f,sp,act in NPC:
  s=read(f);m=re.search(sp,s);print(f"- {act}: {f}:{s[:m.start()].count(chr(10))+1 if m else 'NOT FOUND'}")
# every other spend of a lượt-box anywhere (a new site must be added above)
other=[]
for p in sorted(glob.glob(os.path.join(R,"j*.js"))):
  if p.endswith("all.js"):continue
  for i,l in enumerate(open(p,encoding='utf-8'),1):
    if re.search(r"\be\.u-=|\.u-=n|ilUsedUp\(e",l):other.append(f"{os.path.basename(p)}:{i}")
print("\nlượt-box spend sites (e.u -= / ilUsedUp):",", ".join(other))
print("UNSHOWN:",bad);sys.exit(1 if bad and "--fail" in sys.argv else 0)
