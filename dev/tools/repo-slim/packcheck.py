# download every D/*.tar pack from ctm-img-archive, check whole-object etag, md5 every member -> json
import sys, json, io, tarfile, hashlib
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, sys.argv[1]); import cflib
d = sys.argv[2]
arch = json.load(open(d + "/archive.json"))
packs = sorted(k for k in arch if k.endswith(".tar"))
res = {}
def one(k):
    b = cflib.get("ctm-img-archive", k)
    ok = hashlib.md5(b).hexdigest() == arch[k][0]
    mem = {}
    with tarfile.open(fileobj=io.BytesIO(b)) as t:
        for m in t.getmembers():
            if m.isfile(): mem[m.name] = hashlib.md5(t.extractfile(m).read()).hexdigest()
    return k, ok, mem
with ThreadPoolExecutor(4) as ex:
    for k, ok, mem in ex.map(one, packs):
        res[k] = {"etag_ok": ok, "members": mem}
        print(k, ok, len(mem), flush=True)
json.dump(res, open(d + "/packs_checked.json", "w"))
print("DONE", len(res), sum(len(v["members"]) for v in res.values()), "bad etag", [k for k, v in res.items() if not v["etag_ok"]])
