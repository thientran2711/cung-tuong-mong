#!/usr/bin/env python3
"""ITEM-USE (a) whole-family scan (law 11, owner OD 30/11 ~19:00Z; per-act form after F-RV5): for every act of HERS that spends a consumable
piece (son phấn, dầu chải tóc, hương, trà, than, băng, vải, thuốc …) the BEFORE text (its card / button line) and the AFTER text (its result) are
read from the SAME function / expression that spends, never anywhere in the file: before = a «tốn:» part naming the piece inside that act's
card source; after = a «Hao …» / named line inside that act's result source.  A new spend site (e.u -= / inv.splice of a consumable / scBurn /
takeItem) not listed below fails the scan.
usage: python3 dev/test/item-spend-scan.py [--fail]"""
import re,glob,sys,os
R=os.path.join(os.path.dirname(__file__),'..','build')
def src(f):return open(os.path.join(R,f),encoding='utf-8').read()
def fn(f,name):
  """the text of one top-level function (or a hand-picked slice) of file f"""
  s=src(f);i=s.find(name)
  if i<0:return ""
  j=s.find("\nfunction ",i+1);return s[i:j if j>0 else len(s)]
# act, family, (file, anchor of the CARD source), before regex, (file, anchor of the RESULT source), after regex
ACTS=[
 ("Điểm trang (card · mirror · nhanh)","son phấn + dầu",("jtoil.js","function toilCard"),r"lxTonLine\(",("jtoil.js","function toilFinish"),r"lxResRows\("),
 ("  ↳ lxTonLine / lxResRows","son phấn + dầu",("jration.js","function lxTonLine"),r"tốn: ",("jration.js","function lxResRows"),r"Hao \$\{n\} lần"),
 ("Xông làm hương riêng (Tư trang)","hương",("jinv.js","data-kinvact=\"scent\""),r"tốn: .*1 hộp",("jscent.js","function scPick"),r"Hao 1 hộp"),
 ("Lò hương mỗi tháng (automatic)","hương",None,None,("jscent.js","function scMonth"),r"đốt 1 hộp .*rương còn"),
 ("Nghỉ ngơi một lát (trà) — ITEM-USE b","trà",("jrest.js","function restLat"),r"iuX\(S,\"lat\",a\.w",("jrest.js","function restLat"),r"iuSpend\(S,\"lat\"\)"),
 ("Nghỉ ngơi dưỡng sức (than / băng + thuốc bổ) — ITEM-USE b","than, băng, thuốc bổ",("jrest.js","function restDs(a)"),r"iuX\(S,\"rest\",a\.w",("jrest.js","function restDs(a)"),r"(?si)rương còn .*iuSpend\(S,\"rest\",false\)"),
 ("  ↳ iuLine / iuSpend","trà, than, băng, thuốc bổ",("jrest.js","function iuX"),r"tốn: ",("jrest.js","function iuSpend"),r"rương còn"),
 ("Pha trà mời khách (khách tới chơi)","trà",("jstip.js","if(s.fam===\"visit\""),r"tốn: 1 \$\{STIP_UNIT",("jstip.js","if(s.fam===\"visit\""),r"Hao 1 \$\{STIP_UNIT"),
 ("Uống thuốc giải trong rương","thuốc",("jface.js","the antidote is a PRICE"),r"tốn: 1 \$\{itm\(\"giaidoc\"\)",("jface.js","Uống thuốc giải trong rương"),r"uống thuốc giải"),
 ("Tư trang › Dùng (trà, than, băng, yến, sâm, thuốc bổ)","trà, than, băng, thuốc",None,None,("j8.js","function useItem"),r"dùng \$\{it\.n\}"),
 ("Tư trang › May áo (vải)","vải",None,None,("j8.js","function useItem"),r"may áo mới bằng \$\{it\.n\}"),
 ("Bị đầu độc: thuốc giải tự dùng (automatic)","thuốc",None,None,("j8.js","useAnti(t)"),r"may có thuốc giải trong rương"),
]
def slice_of(f,a):
  s=src(f);i=s.find(a)
  if i<0:return ""
  if a.startswith("function "):return fn(f,a)
  return s[i:i+2500]
bad=0;print("| act (her) | family | before (Tốn) | after (named) |\n|---|---|---|---|")
for act,fam,cs,b,rs,a in ACTS:
  bo="automatic / Tư trang item card (no act card)" if cs is None else ("YES" if re.search(b,slice_of(*cs)) else "NO")
  ao="YES" if re.search(a,slice_of(*rs)) else "NO";bad+=(bo=="NO")+(ao=="NO");print(f"| {act} | {fam} | {bo} | {ao} |")
# every spend site of a consumable must be one of the known ones (a new silent one fails)
KNOWN={"jration.js":["lxSpend","lxNpcSpend","lxFix","lxGive"]}  # lxGive: a lend / borrow / steal MOVES lượt to another chest (named by its own card), not a spend
KNOWN.update({"jallot.js":["alNpcSpend","lxSpend","alLight","alNenCull"],"jil.js":["ilUsedUp","ilStock"],
       "jscent.js":["scBurn"],"jstip.js":["S.inv.splice(j,1)"],"j8.js":["takeItem","useItem"],"jface.js":["takeItem(S,\"giaidoc\")"],"jrest.js":["restDs","iuSpend","iuUse"]})
new=[]
for p in sorted(glob.glob(os.path.join(R,"j*.js"))):
  b=os.path.basename(p)
  if b=="all.js":continue
  s=open(p,encoding='utf-8').read()
  for m in re.finditer(r"\be\.u-=|\.u-=n\b|ilUsedUp\(e|scBurn\(|takeItem\((S|p),",s):
    head=s[:m.start()];fm=list(re.finditer(r"function (\w+)",head));owner=fm[-1].group(1) if fm else ""
    line=s[head.rfind("\n")+1:s.find("\n",m.start())]
    if not (owner in KNOWN.get(b,[]) or any(k in line for k in KNOWN.get(b,[]))):new.append(f"{b}:{head.count(chr(10))+1} ({owner})")
print("\nunlisted spend sites:",", ".join(new) or "none");bad+=len(new)
print("UNSHOWN:",bad);sys.exit(1 if bad and "--fail" in sys.argv else 0)
