"""Validate d45.json against BRIEF.md. Run: python3 check_d45.py"""
import json, os, sys
from collections import Counter
C = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "d45.json"), encoding="utf-8"))
SEC = {"4.1", "4.2", "5.1", "5.2", "5.3", "5.4", "5.5", "5.6"}
KEYS = {"quiz": "s k q o a w", "ticket": "s k who q o a w", "swipe": "s k q a w",
        "match": "s k q p w", "order": "s k q i w", "fact": "s k q w"}
bad = []
def need(ok, c, msg):
    if not ok: bad.append(f"{msg}: {c['q'][:70]}")
for c in C:
    k, v = c["k"], "v" in c
    need(set(c) - {"v"} == set(KEYS[k].split()), c, "keys")
    need(c["s"] in SEC, c, "section")
    need(not v or (c["v"] == 1 and k in ("quiz", "ticket")), c, "vault")
    need(0 < len(c["w"]) <= (260 if k == "fact" else 190), c, f"w length {len(c['w'])}")
    need(0 < len(c["q"]) <= (70 if k == "fact" else 210), c, f"q length {len(c['q'])}")
    need("—" not in json.dumps(c, ensure_ascii=False), c, "em dash")
    if k in ("quiz", "ticket"):
        need(len(c["o"]) == 4 == len(set(c["o"])), c, "options")
        need(all(0 < len(o) <= 60 for o in c["o"]), c, "option length")
        need(type(c["a"]) is int and 0 <= c["a"] <= 3, c, "answer")
        need(c["q"].endswith("?"), c, "no question")
        L = sorted(len(o) for o in c["o"]); need(L[-1] - L[0] <= 16, c, "uneven options")
    if k == "swipe": need(type(c["a"]) is bool, c, "bool")
    if k == "match":
        need(len(c["p"]) == 4 and all(len(p) == 2 for p in c["p"]), c, "pairs")
        need(all(0 < len(x) <= 26 for p in c["p"] for x in p), c, "side length")
        need(all(len({p[j] for p in c["p"]}) == 4 for j in (0, 1)), c, "duplicate side")
    if k == "order":
        need(4 <= len(c["i"]) == len(set(c["i"])) <= 6 and all(0 < len(x) <= 40 for x in c["i"]), c, "items")
if len({c["q"] for c in C}) != len(C): bad.append("duplicate q")
R = [c for c in C if "v" not in c]; V = [c for c in C if "v" in c]
M = [c for c in C if "o" in c]
dom = lambda X: dict(Counter(c["s"][0] for c in X))
if dom(R) != {"4": 14, "5": 32} or dom(V) != {"4": 5, "5": 13}: bad.append(f"counts {dom(R)} {dom(V)}")
if {c["s"] for c in R} != SEC: bad.append("section gap")
spread = Counter(c["a"] for c in M)
if max(spread.values()) - min(spread.values()) > 3: bad.append("answer spread")
longest = sum(len(c["o"][c["a"]]) > max(len(o) for j, o in enumerate(c["o"]) if j != c["a"]) for c in M)
if longest > len(M) * .35: bad.append("right answer too often longest")
print("regular", dom(R), Counter(c["k"] for c in R)); print("vault", dom(V), Counter(c["k"] for c in V))
print("sections", sorted(Counter(c["s"] for c in R).items())); print("answers", sorted(spread.items()))
print("right is strictly longest", longest, "/", len(M), " swipe true", sum(c["a"] is True for c in C if c["k"] == "swipe"))
print("\n".join(bad) or "OK"); sys.exit(bool(bad))
