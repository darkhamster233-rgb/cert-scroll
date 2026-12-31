// Turns the study quiz, the workbook and the content desks' files into cards.js
import fs from 'fs';
import FIX from './fixes.mjs';
const out=[],D='crew/';
const st=fs.readFileSync(D+'src_study.html','utf8'),DOM=new Function(st.slice(st.indexOf('const DOM=['),st.indexOf('const L="ABCD"'))+';return DOM')();
const R=(s,n)=>Array(n).fill(s);
const MAP=[[...R('1.1',6),'1.2','1.1',...R('1.2',5),...R('1.3',10),'1.2','1.3'],
[...R('2.1',9),'2.2','2.2',...R('2.3',3),...R('2.4',4),...R('2.5',3),'2.7','2.6','2.7','2.8'],
[...R('3.1',3),...R('3.2',5),...R('3.3',3),...R('3.4',4),...R('3.5',5),'3.6','3.7',...R('3.8',3)],
[...R('4.1',15),...R('4.2',10)],
['5.1','5.3',...R('5.1',5),...R('5.2',4),...R('5.3',3),...R('5.4',4),...R('5.5',4),...R('5.6',3)]];
DOM.forEach((d,i)=>{if(MAP[i].length!==25)throw Error('map '+i+' '+MAP[i].length);d[1].forEach((q,n)=>out.push({id:`q${i+1}-${n+1}`,s:MAP[i][n],k:'quiz',q:q[0],o:q[1],a:q[2],w:q[3]}))});
// workbook
const wb=fs.readFileSync(D+'src_workbook.html','utf8').split('<script id="src" type="text/plain">')[1].split('</script>')[0];
let sec='',ex=null,EX=[];const names={};
for(const l of wb.split('\n')){if(!l.trim())continue;const k=l.split(' ')[0],v=l.slice(k.length+1).trim();
 if(k==='#'){sec=v.split(' ')[0];names[sec]=v.slice(sec.length+1)}
 else if(k==='##')EX.push(ex={s:sec,t:v,f:[],r:[],o:null,sc:[]});
 else if(k==='o')ex.o=v.split(';');else if(k==='t')ex.h=v.split(' | ');else if(k==='s')ex.sc.push(v.split(' => '));
 else if(k==='f')ex.f.push(v.split(' // '));else if(k==='r'){const[a,b]=v.split(' // ');ex.r.push(a.split(' | '))}}
const val=c=>{const m=c.match(/\{&?([^}|]*)/);return m?m[1]:null},full=c=>c.replace(/\{&?([^}|]*)[^}]*\}/g,'$1');
let n=0;const id=s=>`w${s}-${++n}`;
const INS={'Do or don\'t?':'A phone just came out of a pool. Do or don\'t?','RAID math':'RAID math: every drive is 2 TB. How much is usable?','How many drives can fail?':'How many drives can die before data is lost?'};
for(const e of EX){e.t=INS[e.t]||e.t;
 for(const[q,a]of e.sc)out.push({id:id(e.s),s:e.s,k:'recall',q,w:a});
 for(const[t,w]of e.f){const B=[...t.matchAll(/\{&?([^}|]*)[^}]*\}/g)].map(m=>m[1]);
  if(e.o&&B.length===1){const q=t.replace(/:?\s*\{[^}]*\}\.?/,'').trim();
   if(e.o[0]==='True'){out.push({id:id(e.s),s:e.s,k:'swipe',q:q+'.',a:B[0]==='True',w:w||''});continue}
   if(e.o.includes(B[0])&&t.trim().endsWith('}')){out.push({id:id(e.s),s:e.s,k:'sort',t:e.t,q,o:e.o,a:e.o.indexOf(B[0]),w:w||''});continue}}
  const own=/drill|protocol\?|^Name that/.test(e.t);
  out.push({id:id(e.s),s:e.s,k:'fill',t:e.t,q:t.replace(/\{&?([^}|]*)[^}]*\}/g,'[$1]'),w:w||''})}
 if(e.r.length){const c=e.r[0].length;
  if(e.o&&e.o[0]==='1'){const i=e.r.slice().sort((x,y)=>val(x[c-1])-val(y[c-1])).map(x=>x[0]);out.push({id:id(e.s),s:e.s,k:'order',q:e.t+'.',i,w:''});continue}
  if(/Port drill|Compare the connectors|Who owns|Who manages|T568B/.test(e.t))continue;
  let P=e.r.map(x=>[full(x[0]),full(x[/RAID chart/.test(e.t)?1:c-1])]);
  if(new Set(P.map(p=>p[1])).size<P.length){console.log('dupe',e.t);continue}
  for(let i=0;i<P.length;i+=4){let g=P.slice(i,i+4);if(g.length<3&&P.length>4)g=P.slice(-4);out.push({id:id(e.s),s:e.s,k:'match',q:e.t+'.',p:g,w:''})}}
}
out.push({id:'x3.2-568',s:'3.2',k:'order',q:'Build a T568B plug. Tap the wires from pin 1 to pin 8.',i:['White/orange','Orange','White/green','Blue','White/blue','Green','White/brown','Brown'],w:'For T568A, the orange and green pairs swap places.'});
out.push({id:'x1.3-own',s:'1.3',k:'match',q:'Match each model to who buys and who picks the phone.',p:[['BYOD','Employee buys and picks'],['COPE','Company buys and picks'],['CYOD','Company buys, employee picks']],w:'BYOD is the hardest to secure, because it is both a home and a work device.'});
// desks
for(const f of['d12','d3','d45']){if(!fs.existsSync(D+f+'.json')){console.log('missing',f);continue}JSON.parse(fs.readFileSync(D+f+'.json','utf8')).forEach((c,i)=>out.push({id:`${f}-${i+1}`,...c}))}
out.push(...JSON.parse(fs.readFileSync(D+'episodes.json','utf8')));
for(const[k,f]of Object.entries(FIX)){const i=out.findIndex(c=>c.id===k);if(i<0)throw Error('no card '+k);if(!f){out.splice(i,1);continue}
 if(f.pair){const p=out[i].p.find(x=>x[0]===f.pair[0]);if(!p)throw Error('no pair '+k);p[1]=f.pair[1]}else Object.assign(out[i],f)}
// checks
const ids=new Set();for(const c of out){if(ids.has(c.id))throw Error('dup '+c.id);ids.add(c.id);if(!names[c.s])throw Error('sec '+c.id);if(c.o&&!(c.a>=0&&c.a<c.o.length))throw Error('ans '+c.id)}
fs.writeFileSync('cards.js','// Made by crew/build.mjs. One card per line.\nwindow.SECTIONS='+JSON.stringify(names)+';\nwindow.CARDS=[\n'+out.map(c=>JSON.stringify(c)).join(',\n')+'\n];\n');
const k={};out.forEach(c=>k[c.k+(c.v?' vault':'')]=(k[c.k+(c.v?' vault':'')]||0)+1);console.log(out.length,k);
