"""apply the text-true rise (writer's own kinds, tier order may change) to the FLAT sets B14b's cseeds_rise re-keyed."""
import json,sys,re,ast
import os; R=os.path.join(os.path.dirname(__file__),'../../handover/content/thin/')
MAN={'j68c-serv-035':[('Nghe đến sáng, dặn nàng ở lại',{'an':1},{'suc':1}),('Bảo nàng đi nghỉ, mai kể tiếp',{'suc':2},{'rel.A':1,'tamco':1}),('Kể lại chuyện của ngươi cho nàng nghe',{'rel.A':3},{'tamco':1,'suc':2})],
     'j72c-fam-040#1':[('Cho nô tỳ uống thuốc trước',{'an':1},{'bac':1}),('Nhờ thái y xem bệnh trước khi quyết',{'danh':2},{'mat':1,'suc':1}),('Khuyên nô tỳ nhổ luôn',{'suc':3},{'an':2,'bac':1})]}
sol=dict(MAN)
for f in ('tr68.txt','tr72.txt'):
    for l in open(f,encoding='utf-8'):
        sid,st,rest=l.split(' ',2)
        if st!='SOLVED': continue
        rest=rest.split(') ',1)[1].strip(); ways=[]
        for part in rest.split('|'):
            n,eff=part.rsplit('=',1); g,lo=eff.split('/',1); ways.append((n,ast.literal_eval(g),ast.literal_eval(lo)))
        sol[sid]=ways
done=set(); rep=[]
for fn in ['j68seeds_a.md','j68seeds_b.md','j68seeds_c.md','j72seeds_b.md']:
    out=[]
    for line in open(R+fn,encoding='utf-8').read().split('\n'):
        if not line.strip().startswith('{'): out.append(line); continue
        r=json.loads(line)
        if r.get('type')=='j72':
            for i,st in enumerate(r.get('steps') or []):
                sid=f"{r['id']}#{i}"
                if sid not in sol: continue
                by={w['n']:w for w in st['opts']}; new=[]
                for n,g,lo in sol[sid]:
                    w=dict(by.pop(n)); rep.append(f"{sid}\t{n}\t{w['gain']}|{w['loss']} → {g}|{lo}"); w['gain'],w['loss']=g,lo; new.append(w)
                assert not by, (sid,by); st['opts']=new; done.add(sid)
        elif r['id'] in sol:
            by={v['text']:(k,v) for k,v in r['stances'].items()}; new={}
            for n,g,lo in sol[r['id']]:
                k,v=by.pop(n); v=dict(v); rep.append(f"{r['id']}\t{n}\t{v['gain']}|{v['loss']} → {g}|{lo}"); v['gain'],v['loss']=g,lo; new[k]=v
            assert not by; r['stances']=new; done.add(r['id'])
        out.append(json.dumps(r,ensure_ascii=False,separators=(',',':')))
    open(R+fn,'w',encoding='utf-8').write('\n'.join(out))
print(len(done),'of',len(sol)); open('textrise.tsv','w',encoding='utf-8').write('\n'.join(rep)+'\n')
