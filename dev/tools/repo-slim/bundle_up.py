# upload a bundle to ctm-img-archive as <prefix>/part-NNNN (90 MB) + <prefix>/manifest.json; every PUT etag must equal local md5
import sys, os, json, hashlib
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, sys.argv[1]); import cflib
path, prefix, sha256 = sys.argv[2], sys.argv[3], sys.argv[4]
PART = 90 * 1024 * 1024
size = os.path.getsize(path); n = (size + PART - 1) // PART
def up(i):
    with open(path, "rb") as f:
        f.seek(i * PART); b = f.read(PART)
    m = hashlib.md5(b).hexdigest(); k = f"{prefix}/part-{i:04d}"
    e = cflib.put("ctm-img-archive", k, b)
    if e != m: raise SystemExit(f"etag mismatch {k} {e} {m}")
    print(k, len(b), m, flush=True); return [k, len(b), m]
with ThreadPoolExecutor(3) as ex: parts = list(ex.map(up, range(n)))
man = {"note": "full git bundle (git bundle create --all) of thientran2711/cung-tuong-mong, all refs/heads/* + tags; REPO-SLIM backup before history rewrite. Restore: GET parts in order, cat > ctm-all.bundle, sha256sum, git bundle verify, git clone --mirror ctm-all.bundle", "bundle_sha256": sha256, "bytes": size, "part_bytes": PART, "parts": parts}
e = cflib.put("ctm-img-archive", prefix + "/manifest.json", json.dumps(man, indent=1).encode(), "application/json")
print("UPLOADED", n, "parts", size, "manifest etag", e)
