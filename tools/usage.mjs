// Adds up the usage reports people sent. Usage: npm run usage -- "<folder with the reports>" [from-date]
// The reports stay on the PC, never in this repository. Only the totals it prints may be written down.
// Reports come from outside: usage.js checks every field, and anything else in a file is ignored.
import fs from 'fs';import path from 'path';
const dir=process.argv[2],since=process.argv[3]||'';if(!dir||!fs.existsSync(dir)){console.error('Usage: npm run usage -- "<folder with the reports>" [from-date, like 2027-01-03]');process.exit(1)}
if(path.resolve(dir).startsWith(path.resolve('.')+path.sep)){console.error('Keep the reports outside this repository. It is public.');process.exit(1)}
const win={};for(const f of['usage.js','cards.js','lessons.js','plus.js','story-q.js','plus-cards.js'])new Function('window',"with(window){"+fs.readFileSync(f,'utf8')+"\n}")(new Proxy(win,{has:(t,k)=>k in t||k==='addEventListener',get:(t,k)=>t[k]}));
const sim=['core','bench','pc','net','ports'].map(f=>fs.readFileSync('sim/'+f+'.js','utf8')).join('\n');
// ---- names
const Q={},T={};const put=(i,q)=>{if(q)Q[i]=Q[i]||String(q).replace(/[[\]]/g,'')};
const walk=o=>{if(!o||typeof o!=='object')return;if(typeof o.id==='string'&&(o.q||o.t))put(win.Usage.id(o.id),o.q||o.t);for(const v of Object.values(o))walk(v)};for(const k in win)if(!['LESSONS','Usage','COURSE'].includes(k))walk(win[k]);
for(const l of win.LESSONS){T[l.id]=l.title;(l.quiz||[]).forEach((q,i)=>put('v-'+l.id+(i?'-'+(i+1):''),q.q));(l.play||[]).forEach((q,i)=>put('v-'+l.id+'-p'+(i+1),q.q));for(const h of l.shorts||[]){T[h.id]=h.title;(h.play||[]).forEach((q,i)=>put('v-'+h.id+'-p'+(i+1),q.q))}if(l.full){l.full.quiz.forEach((q,i)=>put('v-'+l.id+'-full'+(i?'-'+(i+1):''),q.q));l.full.play.forEach((q,i)=>put('v-'+l.id+'-f'+(i+1),q.q))}}
// road map questions are named by a hash of their text, the same one path.js makes
const hash=s=>{let n=5381;for(const c of s)n=(n*33^c.charCodeAt(0))>>>0;return n.toString(36)};
for(const c of[1,2])for(const s of win.PLUS[c]){const r=(x,t)=>put(`R:${c}:${s.n}:${hash(x)}`,t);for(const q of s.q)r(q.k+(q.p||'')+(q.steps?q.steps[0]:'')+(q.pairs?q.pairs[0]:''),q.p);for(const d of s.cards){r('mc'+d[2],d[2]+' ('+d[0]+')');const w='What is '+d[0]+(d[1]?' ('+d[1]+')':'')+'?';r('mc'+w,w);r('fill'+d[2]+' ____',d[2]+' ____ ('+d[0]+')')}}
const sims={};for(const t of win.TICKETS||[])sims[t.id]=t.t;for(const m of sim.matchAll(/id:'([a-z]-[\w]+)'[^}]{0,160}?\bt:'((?:\\'|[^'])+)'/g))sims[m[1]]=m[2];for(const m of sim.matchAll(/\('([bnwx]-\w+)',\[[^\]]*\],'((?:\\'|[^'])+)'/g))sims[m[1]]=m[2].replace(/\\'/g,"'");for(const m of sim.matchAll(/\['(p-\w+)','([^']+)'/g))sims[m[1]]=m[2];
const name=(k,i)=>k==='q'?(Q[i]||'Unknown question').slice(0,140)+' ['+i+']':k==='v'||k==='l'?(T[i]||i)+' ['+i+']':k==='p'?(sims[i]||i)+' ['+i+']':i;
// ---- reports
const seen=new Set(),R=[];let bad=0,old=0,twice=0;
for(const f of fs.readdirSync(dir)){if(!/\.(txt|json)$/i.test(f))continue;const s=fs.readFileSync(path.join(dir,f),'utf8');let x=null;try{x=win.Usage.check(JSON.parse(s.slice(s.indexOf('{'),s.lastIndexOf('}')+1)))}catch{}
  if(!x){bad++;continue}if(x.to<since){old++;continue}const k=JSON.stringify(x);if(seen.has(k)){twice++;continue}seen.add(k);R.push(x)}
console.log(`Reports: ${R.length}. Left out: ${bad} unreadable, ${old} from before ${since||'the start'}, ${twice} sent twice.`);
if(!R.length)process.exit(0);
const C={},who={};for(const x of R)for(const[k,n]of Object.entries(x.counts)){C[k]=(C[k]||0)+n;who[k]=(who[k]||0)+1}
console.log(`From ${R.map(x=>x.from).sort()[0]} to ${R.map(x=>x.to).sort().pop()}. Days used per report: ${R.map(x=>x.days).sort().join(', ')}.`);
if(R.length<5)console.log('That is only a few reports. Don’t read much into them, and don’t publish anything that shows what one person did.');
for(const[h,L]of win.Usage.read(C,name)){console.log('\n'+h);L.slice(0,25).forEach(x=>console.log('  '+x));if(L.length>25)console.log('  and '+(L.length-25)+' more')}
// misses are only worth a look when enough people tried
const miss={};for(const k in C){const m=k.match(/^q\|(.+)\|([rw])$/);if(m){const o=miss[m[1]]=miss[m[1]]||{r:0,w:0};o[m[2]]+=C[k]}}const hard=Object.entries(miss).filter(([,o])=>o.r+o.w>=3&&o.w>=o.r).sort((a,b)=>b[1].w-a[1].w);
if(hard.length){console.log('\nMissed at least half the time, with 3 or more answers');hard.slice(0,20).forEach(([i,o])=>console.log(`  ${o.w} of ${o.r+o.w} wrong, in ${who['q|'+i+'|w']} reports: ${name('q',i)}`))}
const un=win.LESSONS.filter(l=>!C['l|'+l.id+'|s']&&!C['v|'+l.id+'|s']&&!(l.shorts||[]).some(h=>C['v|'+h.id+'|s']));console.log(`\nLessons nobody started: ${un.length} of ${win.LESSONS.length}`);const dead=Object.keys(sims).filter(i=>!C['p|'+i+'|s']);console.log('Labs, tickets and port games nobody started: '+(dead.length?dead.map(i=>name('p',i)).join(', '):'none'));
