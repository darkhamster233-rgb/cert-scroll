// Checks every lesson and writes lessons.js, the archive the app reads. Fails on anything that breaks the house format.
import fs from 'fs';
const L=fs.readdirSync('lessons').filter(f=>f.endsWith('.json')).map(f=>JSON.parse(fs.readFileSync('lessons/'+f)));const bad=[];
const need=process.argv.includes('--draft')?0:1,out=[];
for(const d of L){const e=m=>bad.push(d.id+': '+m),v=`lib/${d.id}.mp4`;
 if(![1,2].includes(d.exam)||!/^\d\.\d+$/.test(d.s)||!d.id.startsWith(`core${d.exam}-${d.s}-`))e('id, exam and section must agree');
 for(const k of['title','lines','notes','quiz'])if(!d[k])e('no '+k);
 for(const l of d.lines)if(l.x.length>90)e('caption over 90 characters: '+l.x);
 if(!d.film){const o=[...new Set(d.lines.map(l=>l.s))];if(o[0]!=='hook'||o.at(-1)!=='end'||!o.includes('trap'))e('must open with hook, have a trap and close with end');for(const s of o)if(!d.scenes[s])e('no scene '+s)}
 if(d.quiz.length!==3)e('needs 3 questions');for(const q of d.quiz)if(q.o.length!==4||!(q.a>=0&&q.a<4)||!q.w)e('bad question: '+q.q);
 for(const r of d.notes.r)if(r.length!==d.notes.c.length)e('notes row does not fit: '+r[0]);
 if(!fs.existsSync(v)){if(need)e('no video');continue}
 out.push({id:d.id,exam:d.exam,s:d.s,title:d.title,mp4:v,text:d.lines.map(l=>l.x),notes:d.notes,quiz:d.quiz})}
if(bad.length){console.error(bad.join('\n'));process.exit(1)}
const n=s=>s.s.split('.').reduce((a,b)=>a*100+ +b,0);out.sort((a,b)=>a.exam-b.exam||n(a)-n(b));
fs.writeFileSync('lessons.js','// Made by crew/lessons.mjs from the lessons folder. One lesson per line.\nwindow.LESSONS=[\n'+out.map(x=>JSON.stringify(x)).join(',\n')+'\n];\n');console.log(out.length+' lessons in the archive');
