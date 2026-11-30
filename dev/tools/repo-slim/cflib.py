import sys, os, json, urllib.parse
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "site"))
import cdn_sync as C
BASE = f"https://api.cloudflare.com/client/v4/accounts/{C.ACCOUNT}/r2/buckets/"
def lst(bucket, prefix=None):
    out, cur = {}, None
    while True:
        q = {"per_page": "1000"}
        if cur: q["cursor"] = cur
        if prefix: q["prefix"] = prefix
        _, b = C.req("GET", BASE + bucket + "/objects?" + urllib.parse.urlencode(q))
        j = json.loads(b)
        for o in j.get("result") or []:
            out[o["key"]] = (o["etag"].strip('"'), int(o["size"]))
        ri = j.get("result_info") or {}
        cur = ri.get("cursor")
        if not (ri.get("is_truncated") and cur): return out
def get(bucket, key):
    st, b = C.req("GET", BASE + bucket + "/objects/" + C.keyurl(key))
    if st != 200: raise SystemExit(f"GET {key} -> {st}")
    return b
def put(bucket, key, data, ctype="application/octet-stream"):
    _, b = C.req("PUT", BASE + bucket + "/objects/" + C.keyurl(key), data=data, ctype=ctype)
    j = json.loads(b)
    if not j.get("success"): raise SystemExit(f"PUT {key}: {b[:300]!r}")
    return j["result"]["etag"].strip('"')
