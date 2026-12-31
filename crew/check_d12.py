import json,os,re,sys
from collections import Counter
C=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"d12.json")))
E=[];seen=set()
KEYS={"quiz":"s k q o a w","ticket":"s k who q o a w","swipe":"s k q a w","match":"s k q p w","order":"s k q i w","fact":"s k q w"}
def bad(i,m):E.append(f"#{i} {C[i]['s']} {m}: {C[i]['q'][:50]}")
for i,c in enumerate(C):
    k=c["k"]
    if set(c)-{"v"}!=set(KEYS[k].split()):bad(i,"keys")
    if c["s"] not in ["1.1","1.2","1.3"]+[f"2.{n}" for n in range(1,9)]:bad(i,"section")
    if c["q"] in seen:bad(i,"dup")
    seen.add(c["q"])
    if len(c["q"])>(70 if k=="fact" else 210):bad(i,f"q len {len(c['q'])}")
    if len(c["w"])>(260 if k=="fact" else 190):bad(i,f"w len {len(c['w'])}")
    if k in("quiz","ticket"):
        if len(c["o"])!=4 or len(set(c["o"]))!=4 or c["a"] not in range(4):bad(i,"options")
        if max(map(len,c["o"]))>60:bad(i,"option len")
        if any(re.search(r"\b(all|none) of the above\b",o,re.I) for o in c["o"]):bad(i,"above")
    elif "v" in c:bad(i,"vault kind")
    if k=="swipe" and type(c["a"]) is not bool:bad(i,"bool")
    if k=="match" and (len(c["p"])!=4 or any(len(x)>26 for p in c["p"] for x in p) or len({p[0] for p in c["p"]})<4 or len({p[1] for p in c["p"]})<4):bad(i,"pairs")
    if k=="order" and (not 4<=len(c["i"])<=6 or any(len(x)>40 for x in c["i"])):bad(i,"items")
ch=[c for c in C if "o" in c];R=[c for c in C if "v" not in c]
print("regular",len(R),Counter(c["s"][0] for c in R),Counter(c["k"] for c in R));print("sections",sorted(Counter(c["s"] for c in R).items()))
print("vault",Counter(c["s"][0] for c in C if "v" in c));print("answers",Counter(c["a"] for c in ch))
print("swipe",Counter(c["a"] for c in C if c["k"]=="swipe"))
print("right option strictly longest",sum(all(len(c["o"][c["a"]])>len(o) for j,o in enumerate(c["o"]) if j!=c["a"]) for c in ch),"of",len(ch))
print("\n".join(E) or "OK");sys.exit(bool(E))
