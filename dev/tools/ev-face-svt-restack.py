#!/usr/bin/env python3
"""EV-FACE-SVT restack helper (for the lander): after `git merge` of review/ev-face-svt with review/ev-face-rescan-b-rv31, -rescan-c or -rescan-e
conflicts on the one-line face strings, take THEIR version of the conflicting files (git checkout --theirs <f>) and run this from the worktree root:
    python3 dev/tools/ev-face-svt-restack.py <ev-face-svt commit> <file> [<file> ...]
It re-inserts the EV-FACE-SVT face tokens (covDeedT / covThreatT / svtEtqX / pvOan size / plot covDeedX / illbuy covDeedX + ILL_NO) and the jcover
block + hook line; a token already present is skipped (idempotent). Each step asserts its anchor exists exactly once."""
import sys,subprocess
SRC=sys.argv[1];FILES=sys.argv[2:]
def rep(p,old,new,cnt=1):
    s=open(p,encoding='utf-8').read()
    if new in s: return
    n=s.count(old);assert n==cnt,(p,n,old[:90]);open(p,'w',encoding='utf-8').write(s.replace(old,new))
CD=lambda k,pre=None:'${typeof covDeedT==="function"?covDeedT("%s"%s):""}'%(k,(',"%s"'%pre) if pre is not None else '')
TH='${typeof covThreatT==="function"?covThreatT(s):""}';ET='${typeof svtEtqX==="function"?svtEtqX(s):""}'
def j15(p):
    rep(p,'pbtn(`data-sv="hoi2" data-sid="${s.sid}"`,"Hỏi chuyện",`tốn: ${BAL.svt.k} khắc · ${svtGainX(s)}`','pbtn(`data-sv="hoi2" data-sid="${s.sid}"`,"Hỏi chuyện",`tốn: ${BAL.svt.k} khắc · ${svtGainX(s)}'+ET+'`')
    rep(p,'`${word(bribeOdds(S,s))} · tốn: ${BAL.servK} khắc · thành:','`${word(bribeOdds(S,s))} · tốn: ${BAL.servK} khắc'+CD("sbribe")+' · thành:')
    rep(p,'tốn: ${BAL.btn.svDoa.k} khắc · thành: <span class="g">${s.name} sợ, thành tai mắt của ngươi</span> · kèm: ${s.name} oán ngươi ·','tốn: ${BAL.btn.svDoa.k} khắc'+TH+' · thành: <span class="g">${s.name} sợ, thành tai mắt của ngươi</span> · kèm: ${typeof pvOan==="function"?pvOan(s,BAL.relMS.threat,`${s.name} oán ta`):`${s.name} oán ngươi`} ·')
def j10(p):
    rep(p,'>Hỏi chuyện<small>tốn: ${BAL.svt.k} khắc · ${svtGainX(s)}</small>','>Hỏi chuyện<small>tốn: ${BAL.svt.k} khắc · ${svtGainX(s)}'+ET+'</small>')
    rep(p,'>Mua chuộc<small>thành: Bạc -${nv(s,"bribeCost")} · ${word(bribeOdds(S,s))}','>Mua chuộc<small>thành: Bạc -${nv(s,"bribeCost")} · ${word(bribeOdds(S,s))}'+CD("sbribe"," · tốn: "))
    rep(p,'>Dọa tố đối thực<small>${BAL.btn.svDoa.k} khắc','>Dọa tố đối thực<small>${BAL.btn.svDoa.k} khắc'+TH)
    rep(p,'x:`${word(plantOdds(S))} · thành: người của ngươi vào cung ${v.name}','x:`${word(plantOdds(S))}'+CD("sbribe"," · tốn: ")+' · thành: người của ngươi vào cung ${v.name}')
def jsgame(p):
    rep(p,'line:w=>`Mua chuộc ${s.name} · ${w} · thành: thành tai mắt của ngươi','line:w=>`Mua chuộc ${s.name} · ${w}'+CD("sbribe"," · tốn: ")+' · thành: thành tai mắt của ngươi')
def j70(p):
    t=open(p,encoding='utf-8').read()
    if 'covDeedX("plot")' in t: return
    A="AO[1]?[R70(`ra tay mà hỏng: ${AO[1]}`)]:[])"
    rep(p,A,A+".concat(typeof covDeedX===\"function\"&&covDeedX(\"plot\")?[R70(covDeedX(\"plot\"))]:[])/* EV-FACE-SVT: newPlot70 writes the «plot» deed at the tap → jcover Đức */")
def j83(p):
    rep(p,'kèm: Đức ${balSg(BAL.rl.j83.ducIllBuy)}','kèm: ${typeof covDeedX==="function"?covDeedX("illbuy",BAL.rl.j83.ducIllBuy)/* EV-FACE-SVT: its own Đức + the jcover deed Đức (illbuy deed), one sum */:"Đức "+balSg(BAL.rl.j83.ducIllBuy)}',2)
    rep(p,'if(oc&&oc!=="obey"&&oc!=="half"){if(paid&&p===S)apply({bac:R0.cost(k)});','if(oc&&oc!=="obey"&&oc!=="half"){ILL_NO=1/* EV-FACE-SVT: refused = no purchase → jtruth undoes the illbuy deed and its Đức */;if(paid&&p===S)apply({bac:R0.cost(k)});')
def jcover(p):
    o=subprocess.run(['git','show',SRC+':dev/build/jcover.js'],capture_output=True,text=True,check=True).stdout
    blk=o[o.index('/* EV-FACE-SVT (law 3 / law 6'):o.index('/* ---- 1 + 5: the deed hook')]
    s=open(p,encoding='utf-8').read()
    if 'function covDeedN' not in s: open(p,'w',encoding='utf-8').write(s.replace('/* ---- 1 + 5: the deed hook',blk+'/* ---- 1 + 5: the deed hook',1))
    rep(p,' if(!covOwnDuc(k)&&typeof ducAdd==="function"){const n=B.duc[x];if(n)ducAdd(p,n,d.x||"việc sai trái")}',' {const n=covDeedN(k);if(n&&typeof ducAdd==="function"){const b0=+p.duc||0;ducAdd(p,n,d.x||"việc sai trái");d.dc=(+p.duc||0)-b0/* the Đức really taken (EV-FACE-SVT: deedUndo gives it back) */}}')
F={'j15':j15,'j10':j10,'jsgame':jsgame,'j70':j70,'j83':j83,'jcover':jcover}
for f in FILES:
    k=f.split('/')[-1].replace('.js','');F[k](f);print('restacked',f)
