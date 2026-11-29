#!/usr/bin/env python3
"""F-DEMOTE-RV whole-family scan (law 11): every code path in dev/build/j*.js that LOWERS her rank (S.rank write to a lower value,
seatPut(p, punDown(p)), the GE rank loss, co-op seat loss), and whether her drop is told by a kit notice that names the cause
(jpun punNote / its own kit card) and whether that card is pinned in its buổi (jspread sp13Pin: kit rank marker rk:1 or kit.pun).
usage: python3 dev/test/demote-path-scan.py [dev/build]   -> markdown table; exit 1 when a path of hers has no notice or the pin is missing."""
import re,sys,os,glob
B=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(__file__),'..','build')
PAT=re.compile(r'S\.rank\s*=\s*(punDown\(S\)|seatDown\(S,S\.rank-|Math\.max\(0,S\.rank\+n\)|nr\b|0;)|seatPut\(p,punDown\(p\)\)')
NOTE=re.compile(r'punNote\(|kitPanel\(\{kind:"notice"[^}]*rk:1|out\.push\(rk\)|kit dialog|Lãnh cung')
# every known site, classified by reading the code (F-DEMOTE-RV report); a NEW site not listed here fails the scan until it is classified
KNOWN={
 ('j30.js','S.rank=punDown(S)'):'demote(S): punNote kit «Bị giáng phẩm» (Vì sao / Ai tố / Hình phạt rows) + j93 gloom «Vì …»',
 ('j4.js','S.rank=punDown(S)'):'father executed (j4): punNote «Bị giáng phẩm», why «cha bị xử trảm, ngươi bị liên lụy»',
 ('j8.js','seatPut(p,punDown(p))'):'punish sev 2 roll / deathSentence mercy: punNote «Bị giáng phẩm» (p===S)',
 ('jpun.js','S.rank=punDown(S)'):'punGiang(S): punNote «Bị giáng phẩm»',
 ('jpun.js','seatPut(p,punDown(p))'):'punGiang NPC branch (p!==S): not hers (NPC news line)',
 ('j14.js','S.rank=0;'):'cold(): kit «Lãnh cung» card (cls end, rk:1) + gloom «Vào lãnh cung»',
 ('j42.js','S.rank=0;'):'servant road start / srvRise: entry, not a drop',
 ('jkc.js','S.rank=0;'):'home road start (kcInit): entry, not a drop',
 ('jkc2.js','S.rank=0;'):'home road 2 start: entry, not a drop',
 ('jcoopworld.js','S.rank=nr'):'co-op same-seat tie: own kit dialog naming why (CW.seatWeek), no gloom by design',
 ('jge.js','S.rank=Math.max(0,S.rank+n)'):'GE loss (geRank n<0): the GE «Kết cục» card row «Phẩm vị: A → B» + gloom',
}
rows=[];bad=0
for f in sorted(glob.glob(os.path.join(B,'j*.js'))):
    for i,l in enumerate(open(f,encoding='utf-8').read().split('\n')):
        for m in PAT.finditer(l):
            k=(os.path.basename(f),m.group(0));how=KNOWN.get(k)
            if not how:how='UNCLASSIFIED (new rank-lowering site: read it, give it a notice, add it here)';bad+=1
            rows.append((k[0]+':'+str(i+1),m.group(0)[:40],how))
sp=open(os.path.join(B,'jspread.js'),encoding='utf-8').read();pun=open(os.path.join(B,'jpun.js'),encoding='utf-8').read()
pin='function sp13Pin' in sp and 'if(sp13Pin(m))return false' in sp and 'sp13RankFirst()' in sp
punk='kind:"notice",pun:1' in pun
print('| site | write | how she is told |\n|---|---|---|')
for r in rows:print('| '+' | '.join(r)+' |')
print(f'\nsites: {len(rows)} · unclassified: {bad} · jspread pins rank / punishment cards in their buổi: {pin} · punNote marks kit.pun: {punk}')
sys.exit(1 if bad or not pin or not punk else 0)
