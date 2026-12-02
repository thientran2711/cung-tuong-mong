import json,re,glob,collections
exec(open('ang.py').read())
POSES={}
for l in open('poses.md'):
    m=re.match(r'^\| ([LMC]\d+) \| (.+?) \| (.+?) \|',l)
    if m: POSES[m.group(1)]=m.group(2).strip()
GRACE=["her head tilted very slightly to one side, a soft graceful line from her neck to her shoulder","her chin lifted just a little, her neck long and elegant","her head inclined gently toward the hand that holds the item, her face still toward the viewer","her shoulders soft and relaxed, one shoulder a touch lower than the other","a gentle S-curve through her body, her hips softly shifted to one side","her fingers softly and gracefully curved around the item, wrists relaxed","her elbows held softly away from her body, her arms forming soft rounded lines","her head tilted very slightly against the turn of her body, a lively graceful counter-line"]
BM="BODY AND MOTION: Natural graceful adult body proportions, healthy slender figure with natural shoulders, waist and hips. Her legs and feet follow the pose naturally: weight resting on one leg, the other knee softly bent, feet natural under the skirt hem, never both feet splayed outward, never stiff straight legs; the lower body matches the movement of the upper body. Her hands interact naturally with the item (gently presenting, turning or touching it), lively and natural, while her head stays up facing the viewer, eyes open, never looking down."
JEW="JEWELLERY: Bare earlobes, no earrings. No necklace. A jade pendant hangs from her sash at the waist; the jade pendant at her waist stays fully visible, no sleeve, robe flap or cloth over it. No text, no labels."
ITN=json.load(open('items_new.json'))
NOTFEM=r'vase|staff|plaque|almanac|seal|hanging scroll|health balls|censer|sutra|calligraphy brush|fly-whisk|painting album|painted scroll|poetry book|go stones|ruyi|edict|sceptre|hand mirror'
def skip(c,age): return c in {'L8','M8','M5','C1','C3','C6','L9','M2'} or (c in {'L3','L4'} and age not in ('a18','a26'))
LADDER=open('groups5/ladder.txt').read()
age='a18'; g=0; t=5
USED={'M9'}  # SS07 already has M9
PEOPLE=[('Alluring','QR',2),('Cold','LL',3),('Dignified','DT',4),('Gentle','DD',5),('Proud','KK',6)]
root=glob.glob('v098/All*')[0]
out=[]
for fam,pre,n in PEOPLE:
    cid=f'{pre}{n:02d}'
    src=glob.glob(f'{root}/Prompts/A18/{fam}/{cid}/*A18-SPRING-R05*')[0]
    s=open(src).read()
    k=((t-1)+(n-1)+3*g)%14
    j0=((n-1)+(t-4)+2*g)%10
    for jj in range(10):
        pose=f"M{(j0+jj)%10+1}"
        if not skip(pose,age) and pose not in USED: break
    USED.add(pose)
    gN=((t-1)+3*(n-1)+g)%8+1
    row=ITN[f'{age}|t{t}']; ki=((n-1)+(t-1)+3*g)%10
    item=next(row[(ki+j)%10] for j in range(10) if not re.search(NOTFEM,row[(ki+j)%10]))
    slots=(f"ANGLE: {ANG14[k]}; her head turns together with her shoulders and body, never back-turned, never in profile. "
      f"POSE {pose} (rank pose group VỪA): {POSES[pose].replace('{prop}','the '+item)}. Face fully visible, head turning with the body; no hand or item in front of the waist/belly; no prop except the held item named here; shoes share one perspective and ground plane. "
      f"HELD ITEM: exactly one {item}, held naturally in the hand named by the pose, at its true small hand-held size. "
      f"GRACE (pose variety, every rank its own): {GRACE[gN-1]}. "+BM+" "+JEW)
    # replace slot section
    a=s.index('ASSIGNED GAME SLOTS:'); b=s.index('FRAMING:')
    s=s[:a]+'ASSIGNED GAME SLOTS:\n'+slots+'\n\n'+s[b:]
    # held item form section
    a=s.index('HELD ITEM FORM / HAND GEOMETRY:'); b=s.index('\n\n',a)
    s=s[:a]+'HELD ITEM FORM / HAND GEOMETRY:\n'+f'One recognizable, finely crafted, feminine Chinese palace accessory: exactly one {item}, at its true small hand-held size; no extra loose tool.'+s[b:]
    # IMAGE1 = game style sample M09
    s=re.sub(r'IMAGE1 \(pink style woman\)','IMAGE1 (the style sample girl)',s)
    # hairpin ladder after HAIR section
    a=s.index('HAIR / ACTIVE RANK HEADDRESS:'); b=s.index('\n\n',a)
    s=s[:b]+'\n\n'+LADDER.strip()+s[b:]
    fn=f'groups5/CHATGPT_{cid}_A18_SPRING_R05_V098_gamemethod.txt'
    open(fn,'w').write(s)
    out.append((fam,cid,f'A{k+1}',pose,gN,item,len(s),src.split('/')[-1]))
for o in out: print(o)
