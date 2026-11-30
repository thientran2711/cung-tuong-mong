# Restore the REPO-SLIM backup bundle from the private Cloudflare bucket ctm-img-archive.
# usage: python3 -I bundle_restore.py <dir with cflib.py> <prefix e.g. git-backup/2026-11-30T1437Z> <out.bundle>
# GETs <prefix>/manifest.json, every part in order (md5 checked per part), joins them, checks the whole-bundle sha256.
# Then by hand: git bundle verify <out.bundle> ; git clone --mirror <out.bundle> restored.git
import sys, json, hashlib
sys.path.insert(0, sys.argv[1]); import cflib
prefix, out = sys.argv[2], sys.argv[3]
man = json.loads(cflib.get("ctm-img-archive", prefix + "/manifest.json"))
h = hashlib.sha256(); n = 0
with open(out, "wb") as f:
    for k, size, m in man["parts"]:
        b = cflib.get("ctm-img-archive", k)
        if len(b) != size or hashlib.md5(b).hexdigest() != m: raise SystemExit(f"part {k} bad")
        f.write(b); h.update(b); n += len(b)
ok = h.hexdigest() == man["bundle_sha256"] and n == man["bytes"]
print("RESTORED", n, "bytes sha256", h.hexdigest(), "MATCH" if ok else "MISMATCH")
sys.exit(0 if ok else 1)
