import json,os,collections as K
C=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"d3.json")))
bad=[];L=0;Q=0
def e(c,m):bad.append((c["s"],c["k"],c["q"][:50],m))
keys={"quiz":"skqoaw","ticket":"skqoaw","swipe":"skqaw","match":"skqpw","order":"skqiw","fact":"skqw"}
for c in C:
    k=c["k"];x=set(c)-{"v"}
    if x!=set(keys[k])|({"who"} if k=="ticket" else set()):e(c,"keys")
    if c["s"] not in ["3.%d"%i for i in range(1,9)]:e(c,"section")
    if len(c["q"])>(70 if k=="fact" else 210):e(c,"q %d"%len(c["q"]))
    if len(c["w"])>(260 if k=="fact" else 190):e(c,"w %d"%len(c["w"]))
    if "v" in c and (c["v"]!=1 or k not in("quiz","ticket")):e(c,"v")
    if k in("quiz","ticket"):
        o=c["o"];l=[len(z) for z in o];Q+=1
        if len(set(o))!=4 or len(o)!=4 or max(l)>60 or c["a"] not in range(4):e(c,"options")
        L+=l[c["a"]]==max(l) and l.count(max(l))==1
    if k=="swipe" and type(c["a"]) is not bool:e(c,"bool")
    if k=="match" and (len(c["p"])!=4 or any(len(z)>26 for p in c["p"] for z in p) or len({z for p in c["p"] for z in p})!=8):e(c,"pairs")
    if k=="order" and (not 4<=len(c["i"])<=6 or any(len(z)>40 for z in c["i"])):e(c,"items")
if len({c["q"] for c in C})!=len(C):bad.append("dup q")
R=[c for c in C if "v" not in c]
print("regular",len(R),K.Counter(c["k"] for c in R),sorted(K.Counter(c["s"] for c in R).items()))
print("vault",len(C)-len(R));print("answers",K.Counter(c["a"] for c in C if "o" in c),"swipe",K.Counter(c["a"] for c in C if c["k"]=="swipe"))
print("correct is longest",L,"of",Q);print("ERRORS",bad)
raise SystemExit(bool(bad))
