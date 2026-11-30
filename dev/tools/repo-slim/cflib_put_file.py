# usage: python3 -I cflib_put_file.py <dir with cflib.py> <key in ctm-img-archive> <file>  (etag must equal md5)
import sys, hashlib; sys.path.insert(0, sys.argv[1]); import cflib
b = open(sys.argv[3], "rb").read(); e = cflib.put("ctm-img-archive", sys.argv[2], b)
assert e == hashlib.md5(b).hexdigest(), "etag mismatch"; print("PUT", sys.argv[2], len(b), e)
