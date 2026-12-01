import json,re,collections
P=json.load(open('paras.json'))
exec(open('../ang.py').read())
POSES={}
for l in open('../poses.md'):
    m=re.match(r'^\| ([LMC]\d+) \| (.+?) \| (.+?) \|',l)
    if m: POSES[m.group(1)]=m.group(2).strip()
GRACE=["her head tilted very slightly to one side, a soft graceful line from her neck to her shoulder","her chin lifted just a little, her neck long and elegant","her head inclined gently toward the hand that holds the item, her face still toward the viewer","her shoulders soft and relaxed, one shoulder a touch lower than the other","a gentle S-curve through her body, her hips softly shifted to one side","her fingers softly and gracefully curved around the item, wrists relaxed","her elbows held softly away from her body, her arms forming soft rounded lines","her head tilted very slightly against the turn of her body, a lively graceful counter-line"]
BM="BODY AND MOTION: Natural graceful adult body proportions, healthy slender figure with natural shoulders, waist and hips. Her legs and feet follow the pose naturally: weight resting on one leg, the other knee softly bent, feet natural under the skirt hem, never both feet splayed outward, never stiff straight legs; the lower body matches the movement of the upper body. Her hands interact naturally with the item (gently presenting, turning or touching it), lively and natural, while her head stays up facing the viewer, eyes open, never looking down."
ITN=json.load(open('../items_new.json'))
NOTFEM=r'vase|staff|plaque|almanac|seal|hanging scroll|health balls|censer|sutra|calligraphy brush|fly-whisk|painting album|painted scroll|poetry book|go stones|ruyi|edict|sceptre|hand mirror'
G={'a18':0,'a26':1,'a36':2,'a51':3,'a65':4}
def pick(age,t):
    row=ITN[f'{age}|t{t}']; k=(6+(t-1)+3*G[age])%10
    for j in range(10):
        it=row[(k+j)%10]
        if not re.search(NOTFEM,it): return it
# rule-breaking pose codes (paste point 3/5 rules): L8 look-back, M8 book, M5 second prop, C1/C3/L9/M2 item or hands at the waist, C6 necklace; L3/L4 animal only a18/a26
def skip(c,age): return c in {'L8','M8','M5','C1','C3','C6','L9','M2'} or (c in {'L3','L4'} and age not in ('a18','a26'))
USED=collections.defaultdict(set); res=[]
for p in P:
    get=lambda pre: next((x for x in p if x.startswith(pre)),None)
    pid=get('PROMPT ID:').split(': ')[1]; m=re.search(r'A(\d\d)-SPRING-R(\d\d)',pid); age='a'+m.group(1); t=int(m.group(2)); g=G[age]; n=7
    k=((t-1)+(n-1)+3*g)%14
    gr=('L',11,1) if t<=3 else (('M',10,4) if t<=5 else ('C',10,6))
    j0=((n-1)+(t-gr[2])+2*g)%gr[1]
    for jj in range(gr[1]):
        pose=f"{gr[0]}{(j0+jj)%gr[1]+1}"
        if not skip(pose,age) and pose not in USED[age]: break
    USED[age].add(pose)
    gN=((t-1)+3*(n-1)+g)%8+1
    item=pick(age,t)
    grp={'L':'SINH ĐỘNG','M':'VỪA','C':'ĐIỀM TĨNH'}[gr[0]]
    expr=get('EXPRESSION'); face=get('FACE:'); jew=get('JEWELLERY:'); agel=get('AGE a')
    if expr and ' FACE:' in expr: expr,face=expr.split(' FACE:',1)[0],'FACE:'+expr.split(' FACE:',1)[1]
    if face and ' BODY AND MOTION:' in face: face=face.split(' BODY AND MOTION:',1)[0]
    slots=["FIXED SLOTS:",
      f"ANGLE: {ANG14[k]}; her head turns together with her shoulders and body, never back-turned, never in profile.",
      agel,
      f"POSE {pose} (rank pose group {grp}): {POSES[pose].replace('{prop}','the '+item)}. Face fully visible, head turning with the body; no hand or item in front of the waist/belly; no prop except the held item named here; shoes share one perspective and ground plane.",
      f"HELD ITEM: exactly one {item}, held naturally in the hand named by the pose, at its true small hand-held size.",
      f"GRACE (pose variety, every rank its own): {GRACE[gN-1]}.",
      expr, face, BM, jew]
    i0=p.index('FIXED SLOTS:'); i1=p.index('PAINTED STYLE AND MATERIALS:')
    rest=p[i1:]; j=rest.index('HELD ITEM FORM AND HAND GEOMETRY:')
    rest=rest[:j+1]+[f'One recognizable crafted Chinese {item}, at its true small hand-held size; no extra loose tool.']+rest[j+2:]
    txt='\n'.join(p[:i0]+slots+rest)
    res.append(dict(pid=pid,age=age,t=t,pose=pose,angle=f"A{k+1}",grace=gN,item=item,text=txt,orig='\n'.join(p)))
json.dump(res,open('game.json','w'),ensure_ascii=False)
