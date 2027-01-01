// Writes .build/path.html: the road map with the real page's styles and a stand-in for the rest of the app
const fs=require('fs');const css=fs.readFileSync('index.html','utf8').match(/<style>([\s\S]*?)<\/style>/)[1];
const plan=fs.readFileSync('sim/core.js','utf8').match(/PLAN=\{[\s\S]*?t10'\}/)[0].replace('PLAN=','const PLAN=')+';';
fs.writeFileSync('.build/path.html',`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><base href="../"><script>document.documentElement.dataset.look=new URLSearchParams(location.search).get('look')||'light'</script><link rel="stylesheet" href="path.css"><style>${css}</style></head><body><main id="stage"><section class="view page map" id="learn"></section><section class="view" id="other" hidden></section></main><nav id="nav"><button id="navb">Tab</button></nav>
<script src="plus.js"></script><script src="lessons.js"></script><script src="art.js"></script><script src="drop.js"></script><script src="path.js"></script><script>
${plan}
const AFTER={},HOME={};for(const c in PLAN)for(const x of PLAN[c].split('|')){const[n,l,...ids]=x.split(' ');AFTER[c+'|'+n+'|'+(l-1)]=ids;ids.forEach(i=>HOME[i]={c,n,l:+l})}
const LOG=window.LOG=[],T0=window.T0={rate:1};let X=1;const S=window.TS=JSON.parse(sessionStorage.s||'{"les":{},"set":{},"boss":{}}');
const kind=id=>/^t\\d/.test(id)?'ticket':/^p-/.test(id)?'ports':'lab';
const Toon=id=>{const e=document.createElement('div'),g=Toon.get(id);LOG.push('clip '+id);let t=0,p=true,iv=0;e.style.cssText='background:#5cb8ff;color:#1b1423;display:grid;place-items:center;font:800 20px Gabarito';e.textContent=g.title;const f=n=>e.dispatchEvent(new Event(n));
 const stop=()=>{clearInterval(iv);p=true;window.PLAYING.delete(e)};Object.defineProperties(e,{paused:{get:()=>p},ended:{get:()=>t>=g.d},duration:{get:()=>g.d},currentTime:{get:()=>t,set(v){t=v;f('timeupdate')}}});e.muted=false;
 e.play=()=>{if(t>=g.d)t=0;p=false;window.PLAYING.add(e);clearInterval(iv);iv=setInterval(()=>{t=Math.min(g.d,t+.1*T0.rate);f('timeupdate');if(t>=g.d){stop();f('ended')}},100);f('play');return Promise.resolve()};e.pause=()=>{if(!p){stop();f('pause')}};return e};window.PLAYING=new Set;
Toon.get=id=>{const m=/^up-(\\d)-([\\d.]+)(?:-i(\\d))?$/.exec(id);if(!m)return null;const s=PLUS[m[1]].find(s=>s.n==m[2]);return{title:m[3]?s.ideas[m[3]][0]:s.t,d:m[3]?12:42,kind:m[3]?'idea':'story'}};
const DN={1:'Mobile devices',2:'Networking',3:'Hardware',4:'Virtualization and cloud',5:'Troubleshooting',6:'a',7:'b',8:'c',9:'d'};
const BOSS={1:['Captain Crack'],2:['The Lag Lord'],3:['Socket the Overheated'],4:['Nimbus the Metered'],5:['The Paper Jammer'],6:['Lord Bluescreen'],7:['The Phisher King'],8:['The Endless Spinner'],9:['Red Tape']};
function show(k){PATH.close();document.getElementById('learn').hidden=k!='learn';document.getElementById('other').hidden=k=='learn';if(k=='learn'){const r=document.createElement('div');document.getElementById('learn').replaceChildren(r);PATH.mount(r)}}
const ext=(w,id,o)=>{LOG.push(w+' '+id);window.EXT={w,id,o};show('other')};
const h={S:()=>S,save(){sessionStorage.s=JSON.stringify(S)},hud(){},show,sfx:{good(){LOG.push('good')},bad(){LOG.push('bad')},tap(){},win(){}},burst(){},mascot,addXp(n){S.xp=(S.xp||0)+n},exam:()=>X,Toon,DN,BOSS,openLesson:(id,o)=>ext('lesson',id,o),openSim:(id,o)=>ext('sim',id,o),fight:(d,o)=>ext('fight',d,o),
 sim:{info:id=>({id,kind:kind(id),t:'Fix the thing '+id,sub:'Hands-on practice'}),done:id=>(S.simd||{})[id]||0,stops:(c,n,l)=>AFTER[c+'|'+n+'|'+l]||[],busy:()=>false}};
const PATH=window.PATH=makePath(h);window.setX=x=>{X=x;show('learn')};window.finishExt=v=>{const e=EXT;EXT=null;if(e.w=='lesson'){if(v!=null)S.les[e.id]=1;show('learn')}else if(e.w=='sim'&&v!=null){(S.simd=S.simd||{})[e.id]=3}else if(v!=null)S.boss[e.id]=1;e.o.onDone(v)};
show('learn');
</script></body></html>`);
