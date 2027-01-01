# Speaks one lesson. Usage: voice.py lesson.json outdir modeldir
import json,sys,os,numpy as np,soundfile as sf
sys.path.insert(0,os.path.dirname(__file__))
from say import say
from kokoro_onnx import Kokoro
k=Kokoro(sys.argv[-1]+'/kokoro.onnx',sys.argv[-1]+'/voices.bin');R=24000;pad=lambda s:np.zeros(int(s*R),np.float32)
for src in sys.argv[1:-2]:
    d=json.load(open(src,encoding='utf-8'));out=sys.argv[-2]+'/'+d['id'];os.makedirs(out,exist_ok=True);P=[pad(.2)];t=.2;L=[];S=d['lines']
    for i,l in enumerate(S):
        a,_=k.create(l.get('say') or say(l['x']),voice=l.get('v','af_heart'),speed=1.02,lang='en-us');a=np.asarray(a,np.float32);n=S[i+1]['s'] if i+1<len(S) else None
        g=l['wait'] if 'wait' in l else 1.15 if n is None else .3 if n!=l['s'] else .15;L.append({**l,'a':round(t,3),'b':round(t+len(a)/R,3)});P+=[a,pad(g)];t+=len(a)/R+int(g*R)/R
    w=np.concatenate(P);sf.write(out+'/voice.wav',w/max(1,abs(w).max()/.9),R);dur=len(w)/R
    json.dump({**d,'lines':L,'dur':dur},open(out+'/timing.json','w',encoding='utf-8'),ensure_ascii=False);print(d['id'],round(dur,1),'' if (60<dur<=210 if d.get('long') else 15<=dur<=60) else 'LENGTH OUT OF RANGE')
