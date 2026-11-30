# Every image blob (png/jpg/jpeg/webp/gif/avif) reachable from any ref of <bare repo> must have a byte-identical (MD5) copy on Cloudflare:
#   ctm-img (etag) ∪ ctm-img-archive B/* + E/* single objects (etag) ∪ D/*.tar pack members (md5 from _map.json; every member was
#   re-hashed from the downloaded packs by REPO-SLIM 30/11 14:35Z: 71/71 packs etag OK, 38 918 members; re-check: packcheck.py).
# Missing blobs are uploaded as E/<git path>~<sha12><ext> (etag = md5 checked), then everything is listed and matched again.
# usage: python3 -I cfcheck.py <dir with cflib.py> <bare repo> <work dir>     exit 0 = MISSING 0
import sys, os, json, subprocess, hashlib
D, repo, w = sys.argv[1:4]; sys.path.insert(0, D); import cflib
os.makedirs(w, exist_ok=True)
subprocess.run([sys.executable, "-I", os.path.join(D, "gitimgs.py"), repo, w + "/git_imgs.json"], check=True)
g = json.load(open(w + "/git_imgs.json"))
mp = json.loads(cflib.get("ctm-img-archive", "_map.json"))
s_D = {r[3] for r in mp["rows"] if r[1]}
def have():
    a = cflib.lst("ctm-img"); b = cflib.lst("ctm-img-archive")
    return {v[0] for v in a.values()} | {v[0] for k, v in b.items() if k[:2] in ("B/", "E/")} | s_D
H = have()
miss = {s: v for s, v in g.items() if v[0] not in H}
print(len(g), "image blobs; missing before upload:", len(miss))
if miss:
    cat = subprocess.Popen(["git", "-C", repo, "cat-file", "--batch"], stdin=subprocess.PIPE, stdout=subprocess.PIPE)
    for s, (m, n, paths) in miss.items():
        cat.stdin.write((s + "\n").encode()); cat.stdin.flush(); hdr = cat.stdout.readline().split()
        data = cat.stdout.read(int(hdr[2])); cat.stdout.read(1)
        assert hashlib.md5(data).hexdigest() == m
        p = paths[0]; base, ext = os.path.splitext(p)
        key = f"E/{base}~{s[:12]}{ext}"
        e = cflib.put("ctm-img-archive", key, data)
        assert e == m, key
    cat.stdin.close()
    H = have(); miss = {s: v for s, v in g.items() if v[0] not in H}
json.dump(miss, open(w + "/missing.json", "w"))
print("MISSING", len(miss))
sys.exit(1 if miss else 0)
