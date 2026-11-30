# every image blob (png/jpg/jpeg/webp/gif/avif, case-insensitive) reachable from ANY ref -> {sha: [md5, size, [paths]]}
import sys, subprocess, json, hashlib
repo, out = sys.argv[1], sys.argv[2]
EXT = (".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif")
rl = subprocess.Popen(["git", "-C", repo, "rev-list", "--objects", "--all"], stdout=subprocess.PIPE)
paths = {}
for line in rl.stdout:
    p = line.rstrip(b"\n").split(b" ", 1)
    if len(p) == 2 and p[1].decode("utf-8", "replace").lower().endswith(EXT):
        paths.setdefault(p[0].decode(), set()).add(p[1].decode("utf-8", "replace"))
rl.wait()
# rev-list gives one path per object; that path can be a tree too (dir named x.png) -> filter by type below
shas = sorted(paths)
cf = subprocess.Popen(["git", "-C", repo, "cat-file", "--batch"], stdin=subprocess.PIPE, stdout=subprocess.PIPE)
res = {}
for s in shas:
    cf.stdin.write((s + "\n").encode()); cf.stdin.flush()
    hdr = cf.stdout.readline().split()
    n = int(hdr[2]); data = cf.stdout.read(n); cf.stdout.read(1)
    if hdr[1] != b"blob": continue
    res[s] = [hashlib.md5(data).hexdigest(), n, sorted(paths[s])]
cf.stdin.close(); cf.wait()
json.dump(res, open(out, "w"))
print(len(res), "image blobs", round(sum(v[1] for v in res.values()) / 1e6, 1), "MB")
