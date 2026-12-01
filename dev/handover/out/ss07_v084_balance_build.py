import json,re
P=json.load(open('paras.json'))
exec(open('../ang.py').read())  # ANG14
POSES={}
for l in open('../poses.md'):
    m=re.match(r'^\| ([LMC]\d+) \| (.+?) \| (.+?) \|',l)
    if m: POSES[m.group(1)]=(m.group(2).strip(),m.group(3).strip())
GRACE=["her head tilted very slightly to one side, a soft graceful line from her neck to her shoulder","her chin lifted just a little, her neck long and elegant","her head inclined gently toward the hand that holds the item, her face still toward the viewer","her shoulders soft and relaxed, one shoulder a touch lower than the other","a gentle S-curve through her body, her hips softly shifted to one side","her fingers softly and gracefully curved around the item, wrists relaxed","her elbows held softly away from her body, her arms forming soft rounded lines","her head tilted very slightly against the turn of her body, a lively graceful counter-line"]
FIX={'fni ely':'finely','fliigree':'filigree','kingfsiher':'kingfisher'}
ACT=[ # position-neutral handling (the POSE line decides where the item is)
(r'round fan',"ITEM ACTION: her fingers curl around the fan handle with the wrist softly bent, the painted face of the fan tilted toward the viewer, the tassel swinging free; the fan never covers any part of her face."),
(r'folding fan',"ITEM ACTION: the folding fan is half open, her fingertips spread along its ribs so the painted leaf faces the viewer, the tassel hanging loose; the fan never covers any part of her face."),
(r'hair ornament|hair comb',"ITEM ACTION: she turns the ornament delicately in her fingertips, its shining details catching the light, as if about to set it into her hair; it never covers her face."),
(r'flower basket',"ITEM ACTION: the basket handle hooks over her bent wrist while her free fingers straighten one fresh blossom, a few petals spilling over the rim."),
(r'sachet|drawstring pouch|pendant',"ITEM ACTION: she holds it up by its cord between her fingertips so it dangles and turns in the air, the tassel swinging."),
(r'embroidery hoop',"ITEM ACTION: the half-finished flower on the hoop faces the viewer while her other hand draws a threaded needle away from it, the silk thread making a fine line in the air."),
(r'painted scroll',"ITEM ACTION: the scroll is partly unrolled, a section of the painting showing, her fingers holding its roller with soft curved wrists."),
(r'incense box|jewel casket|powder box',"ITEM ACTION: the small lidded box rests on her open fingers while her other hand lifts its lid a little, as if showing what is inside."),
(r'handkerchief',"ITEM ACTION: the folded handkerchief drapes over her fingers, one corner lifting and floating lightly."),
(r'calligraphy brush',"ITEM ACTION: she holds the brush poised upright between her fingers as if about to write, her wide sleeve gathered back from that wrist."),
(r'fly-whisk',"ITEM ACTION: her fingers hold the whisk handle loosely, its soft horsehair falling in a graceful curve over her other forearm."),
(r'hand censer',"ITEM ACTION: she carries the hand censer by its handle, a thin curl of incense smoke rising beside her."),
(r'embroidered ball|tú cầu',"ITEM ACTION: the embroidered ball rests lightly on her fingers as if about to be tossed, its tassels swinging."),
(r'walking staff',"ITEM ACTION: one hand rests lightly on the top of the staff, set slightly out to her side, her weight leaning gently toward it; calm, dignified and relaxed, never stiff."),
(r'plaque',"ITEM ACTION: the carved face of the plaque turns toward the viewer, her fingers holding its edge with soft curved wrists."),
(r'spray of|branch|chrysanthemum',"ITEM ACTION: her fingers hold the stems loosely, the blooms tilted toward the viewer, one blossom nodding with the motion; the flowers never cover her face."),
(r'hand warmer',"ITEM ACTION: she cradles the small hand warmer in her palm, the fingers of her other hand resting on its silk cover as if warming them."),
(r'incense ball',"ITEM ACTION: she holds the openwork incense ball up by its cord so it turns and sways, a faint curl of fragrance drifting from it."),
(r'pipa',"ITEM ACTION: the small pipa rests against her shoulder and forearm, her fingertips lightly on the strings as if about to pluck a note."),
(r'parasol',"ITEM ACTION: the closed parasol rests lightly against her shoulder, her fingers curled around its handle, its tassel swinging."),
(r'peony',"ITEM ACTION: she turns the silk peony slowly by its stem between her fingers, admiring it, the bloom tilted toward the viewer."),
(r'lotus lamp',"ITEM ACTION: she carries the small lotus lamp on her open palm, its soft glow lighting her fingers."),
(r'comb box',"ITEM ACTION: the small comb box rests on her open fingers while her other hand lifts its lid a little."),
(r'potted orchid',"ITEM ACTION: the small potted orchid rests on her open palm while the fingertips of her other hand lift one orchid bloom toward the viewer."),
(r'hand bell',"ITEM ACTION: she lifts the small hand bell by its handle between her fingers, tilting it as if about to ring it softly, its tassel swinging."),
(r'lantern',"ITEM ACTION: the small lantern hangs from its stick and sways gently with her gesture, its tassel swinging."),
(r'flute',"ITEM ACTION: her fingers rest lightly on the flute holes as if she has just stopped playing; it never covers her face."),
]
ITN=json.load(open('../items_new.json'))
NOTFEM=r'staff|plaque|almanac|seal|hanging scroll|health balls|censer|sutra|calligraphy brush|fly-whisk|painting album|painted scroll|poetry book|go stones|ruyi|edict|sceptre|hand mirror'
def pick(age,t):
    row=ITN[f'{age}|t{t}']; g={'a18':0,'a26':1,'a36':2,'a51':3,'a65':4}[age]
    k=((7-1)+(t-1)+3*g)%10
    for j in range(10):
        it=row[(k+j)%10]
        if not re.search(NOTFEM,it): return it
    raise SystemExit('no feminine item '+age+str(t))
def action(item):
    for rx,a in ACT:
        if re.search(rx,item): return a
    return "ITEM ACTION: her hand truly grips the item and uses it naturally (presenting, turning or touching it) at chest or shoulder height."
def group(t): return 'SINH ĐỘNG' if t<=3 else ('VỪA' if t<=5 else 'ĐIỀM TĨNH')
BEAR={'SINH ĐỘNG':"Rank 1–3 movement: light and lively in the arms, hands, head and sleeves; the feet stay planted.",
'VỪA':"Rank 4–5 movement: elegant and flowing in the arms and sleeves; one clear graceful gesture, the body steady.",
'ĐIỀM TĨNH':"Rank 6–8 movement: composed and dignified, smaller and slower gestures — but calm is NEVER stiff: the body turn, the soft line of the shoulders and head and the two different arm heights stay clearly visible."}
AGEB={'a18':"","a26":"","a36":" At 36 the gestures are a little more measured.","a51":" At 51 the gestures are slower and more measured, the bearing mature and gracious, still with the soft turn and curve.","a65":" At 65 the gestures are slow, gentle and gracious, the bearing serene, still with a soft turn of the body — never rigid."}
PRIORITY="POSE PRIORITY (read first): this figure must look ALIVE and GRACEFUL, like a painted court beauty in a natural moment — not a costume catalogue plate — and she stands securely balanced. The two arms are at DIFFERENT heights doing DIFFERENT things and one hand is visibly using the held item. NEVER: a stiff symmetrical frontal stance, both arms hanging down, hands clasped or folded together in front of the body, hands hidden inside the sleeves at the waist; NEVER a leaning, tipping or off-balance body."
def block(t,age,ang,pose,item,graceN,expr,face,jew,agel,bodym):
    ptxt,_=POSES[pose]; ptxt=ptxt.replace('{prop}','the '+item)
    ptxt=ptxt.replace(' in the other hand at her waist',' in the other hand, held a little out at her side at hip height, never in front of the belly').replace(' held near her waist',' held a little out at her side at hip height, never in front of the belly')
    ptxt=ptxt[0].upper()+ptxt[1:]
    g=group(t)
    frontal=' Even when the angle is frontal she is never flat: a gentle tilt of the head and shoulders and asymmetric arms give the grace, while her body stays balanced and upright.' if 'FULLY FRONTAL' in ang else ''
    out=["FIXED SLOTS:",
    f"ANGLE: {ang}; her head turns together with her shoulders and body, never back-turned, never in profile.{frontal}",
    agel,
    f"POSE {pose} (rank pose group {g}): {ptxt}. Face fully visible, head turning with the body; no hand or item in front of the waist/belly; no prop except the held item named here; shoes share one perspective and ground plane.",
    f"HELD ITEM: exactly one {item}, held naturally in the hand named by the pose, at its true small hand-held size, the hand really gripping it.",
    action(item),
    f"GRACE (pose variety, every rank its own): {GRACE[graceN-1]}.",
    "STANCE AND BALANCE: she stands securely on the ground, realistic and balanced: her head and upper body stay vertically above the supporting foot; the supporting leg is firm under the hip; both feet rest flat on one ground plane a natural small distance apart, the other knee only slightly relaxed under the skirt. The grace comes from the shoulders, arms, wrists, neck and head, with only a gentle settle of the hip and a light counter-tilt of the shoulders — the whole body never leans sideways, forward or back, and nothing looks like slipping, twisting an ankle or about to fall. Unless the pose names both hands on the item, the two arms do different things at different heights; the free hand stays soft and alive (touching a sleeve edge, hair ornament or the scarf), never hanging straight and never hidden. Sleeves, phi bạch scarf ends and hair pendants follow the arm gesture with soft motion. "+BEAR[g]+AGEB[age],
    expr, face, jew,
    "BEARING AND FACE (replaces any other pose or facial-acting wording): the face acts ONLY as EXPRESSION and FACE say; eyes meet the viewer while the head follows the body angle; lips fully closed in one fine seam, no teeth. Her personality shows in the gaze and the small smile, never by making the body rigid."]
    return [x for x in out if x]
BM="BODY AND MOTION: Natural graceful adult body proportions, healthy slender figure with natural shoulders, waist and hips. Her legs and feet follow the pose naturally: weight resting on one leg, the other knee softly bent, feet natural under the skirt hem, never both feet splayed outward, never stiff straight legs; the lower body matches the movement of the upper body. Her hands interact naturally with the item (gently presenting, turning or touching it), lively and natural, while her head stays up facing the viewer, eyes open, never looking down."
FINAL="FINAL POSE CHECK (most important after the costume): the figure is turned as the ANGLE says and stands balanced — head above the supporting foot, feet flat and planted — with graceful asymmetric arms, one hand clearly using the held item as ITEM ACTION describes, the face showing the EXPRESSION. WRONG and to be redrawn (keep the costume): a stiff frontal stance with both hands together at the waist, OR a body leaning or tipping so she looks about to fall."
res=[]
USED={}
for i,p in enumerate(P):
    get=lambda pre: next((x for x in p if x.startswith(pre)),None)
    pid=get('PROMPT ID:'); m=re.search(r'A(\d\d)-SPRING-R(\d\d)',pid); age='a'+m.group(1); t=int(m.group(2))
    n=7; g={'a18':0,'a26':1,'a36':2,'a51':3,'a65':4}[age]
    k=((t-1)+(n-1)+3*g)%14; ang=ANG14[k].replace('her weight and the item on the LEFT side of the picture','the held item on the LEFT side of the picture')
    G=('L',11,1) if t<=3 else (('M',10,4) if t<=5 else ('C',10,6))
    SKIP={'L8','M8','M5','C1','C3','C6'}|({'L3','L4'} if age not in ('a18','a26') else set())
    j0=((n-1)+(t-G[2])+2*g)%G[1]
    for jj in range(G[1]):
        pose=f"{G[0]}{(j0+jj)%G[1]+1}"
        if pose not in SKIP and pose not in USED.setdefault(age,set()): break
    USED[age].add(pose)
    item=pick(age,t)
    for a,b in FIX.items(): item=item.replace(a,b)
    gN=((t-1)+3*(n-1)+g)%8+1
    expr=get('EXPRESSION'); face=get('FACE:'); jew=get('JEWELLERY:'); agel=get('AGE a')
    bm_in=None
    if expr and ' FACE:' in expr: expr,face='FACE:'.join(expr.split(' FACE:',1)[:1]),'FACE:'+expr.split(' FACE:',1)[1]
    if face and ' BODY AND MOTION:' in face: face,bm_in=face.split(' BODY AND MOTION:',1); bm_in='BODY AND MOTION:'+bm_in
    bodym=get('BODY AND MOTION:') or bm_in or BM
    # assemble
    i0=p.index('FIXED SLOTS:'); i1=p.index('PAINTED STYLE AND MATERIALS:')
    new=p[:i0]
    # priority after FRESH GENERATION
    fg=new.index(get('FRESH GENERATION:'))
    new=new[:fg+1]+[PRIORITY]+new[fg+1:]
    new+=block(t,age,ang,pose,item,gN,expr,face,jew,agel,bodym)
    rest=p[i1:]
    j=rest.index('HELD ITEM FORM AND HAND GEOMETRY:')
    j=rest.index('HELD ITEM FORM AND HAND GEOMETRY:')
    rest[j+1]=f'One recognizable, finely crafted, feminine Chinese palace accessory: exactly one {item}, at its true small hand-held size; no extra loose tool or second object.'
    rest.append(FINAL)
    txt='\n'.join(new+rest)
    for a,b in FIX.items():
        if a in txt and a not in ''.join(p[:0]): txt=txt  # wardrobe typos stay verbatim
    res.append(dict(pid=pid.split(': ')[1],age=age,t=t,pose=pose,angle=f"A{k+1}",grace=gN,item=item,text=txt,orig='\n'.join(p)))
json.dump(res,open('new.json','w'),ensure_ascii=False)
for r in res: print(r['pid'],r['angle'],r['pose'],len(r['orig']),len(r['text']))
