// Checks every lesson and writes lessons.js, the archive the app reads. Fails on anything that breaks the house format.
import fs from 'fs';
const ICONS=fs.readFileSync('video/scenes.js','utf8').split('const IC=')[1].split('};')[0];
const L=fs.readdirSync('lessons').filter(f=>f.endsWith('.json')).map(f=>JSON.parse(fs.readFileSync('lessons/'+f)));const bad=[];
// the course plan: chapters, and every lesson in order
const C=[];for(const l of fs.readFileSync('course.txt','utf8').split(/\r?\n/)){if(!l||l[0]==='#')continue;if(l.startsWith('== ')){const[k,n,w]=l.slice(3).split(' | ');C.push({exam:+k[0],n:+k[2],name:n,w:+w,l:[]});continue}const p=l.split(' | '),c=C.at(-1);if(p.length!==3||+p[0][0]!==c.n)bad.push('course.txt: '+l);c.l.push({id:`core${c.exam}-${p[0]}`,s:p[0].split('-')[0],title:p[1],covers:p[2]})}
const ORD=C.flatMap(c=>c.l.map(l=>l.id));if(new Set(ORD).size!==ORD.length)bad.push('course.txt: same id twice');
// hashtags and their meanings
const TAG={},TERM={};for(const l of fs.readFileSync('tags.txt','utf8').split(/\r?\n/)){if(!l||l[0]==='#')continue;const w=l.split(' | '),m=/^(core\d-\S+): (.+)$/.exec(l);if(m)TAG[m[1]]=m[2].split(', ');else if(w.length===2&&!TERM[w[0]]&&w[1].length<=160)TERM[w[0]]=w[1];else bad.push('tags.txt: '+l)}
for(const w in TERM)if(!Object.values(TAG).flat().includes(w))bad.push('tags.txt: no lesson uses '+w);for(const i in TAG){if(!L.some(d=>d.id===i))bad.push('tags.txt: no lesson '+i);for(const w of TAG[i])if(!TERM[w])bad.push('tags.txt: no definition for '+w)}
const need=process.argv.includes('--draft')?0:1,out=[];
// long versions of one-minute lessons: lessons/long/<id>-long.json with "of": the lesson's id. Lessons plays the long one, the feed keeps the short one
const LONG=(fs.existsSync('lessons/long')?fs.readdirSync('lessons/long'):[]).filter(f=>f.endsWith('.json')).map(f=>JSON.parse(fs.readFileSync('lessons/long/'+f)));
for(const d of[...L,...LONG]){const e=m=>bad.push(d.id+': '+m),v=`lib/${d.id}.mp4`,base=d.of||d.id;if(d.of&&(d.id!==d.of+'-long'||!d.long||!L.some(l=>l.id===d.of&&!l.long)))e('a long version is named <lesson>-long, has "long": true, and belongs to a one-minute lesson');
 if(![1,2].includes(d.exam)||!/^\d\.\d+$/.test(d.s)||!d.id.startsWith(`core${d.exam}-${d.s}-`))e('id, exam and section must agree');
 if(!ORD.includes(base))e('not in course.txt');else if(C.flatMap(c=>c.l).find(l=>l.id===base).title!==d.title)e('title differs from course.txt');
 for(const k of['title','lines','notes','quiz'])if(!d[k])e('no '+k);
 for(const l of d.lines)if(l.x.length>90)e('caption over 90 characters: '+l.x);
 if(!d.film){const o=[...new Set(d.lines.map(l=>l.s))];if(o[0]!=='hook'||o.at(-1)!=='end'||!o.includes('trap'))e('must open with hook, have a trap and close with end');for(const s of o)if(!d.scenes[s])e('no scene '+s)}
 for(const m of JSON.stringify([d.scenes,d.lines]).matchAll(/"icon":"([a-z0-9]+)"/g))if(!new RegExp(`[{,]${m[1]}:'`).test(ICONS))e('no icon '+m[1]);
 for(const m of JSON.stringify([d.scenes,d.lines]).matchAll(/"icon":"@([^"]+)"/g))if(!fs.existsSync(`video/pics/${m[1]}.webp`))e('no picture '+m[1]);
 for(const l of d.lines)for(const q of l.shots||[])for(const n of[q.bg,...(q.who||[]).map(w=>w.p)])if(!fs.existsSync(`video/pics/${n}.webp`))e('no picture '+n);
 if(!(TAG[base]?.length>=3&&TAG[base].length<=5))e('needs 3 to 5 tags in tags.txt');
 if(d.quiz.length!==3)e('needs 3 questions');
 // pictures follow the voice: one line per item, or every line says how many are out ("show")
 if(!d.film)for(const[k,z]of Object.entries(d.scenes)){const q=d.lines.filter(l=>l.s===k);if(['count','swipe','ticket','tier','race','board'].includes(z.type)&&z.items.length>1&&q.length!==z.items.length&&!q.some(l=>l.show!=null))e(`scene ${k}: ${q.length} lines for ${z.items.length} items, so give the lines "show"`)}
 // a long lesson (over a minute, 3:30 at most) stays in Lessons, so it needs shorts for the feed
 if(d.long&&!d.of&&!(d.shorts?.length>1))e('a long lesson needs at least 2 shorts for the feed');for(const h of d.shorts||[]){const z=`${d.id}-${h.id}`;if(!/^s\d$/.test(h.id)||!h.title||!h.hook||!h.end||h.hook.x.length>90||h.end.x.length>90)e('short needs id s1 to s9, title, hook and end');for(const s of h.use||[''])if(!d.scenes[s])e(h.id+': no scene '+s);if(need&&!fs.existsSync(`lib/${z}.mp4`))e('no video for short '+h.id)}
 // 2 playable ones: swipe (true or false), match, order, or fill (drag the words, right ones in [brackets], wrong ones in d)
 const PLAY=(P,w)=>{P=P||[];if(P.length!==2||P[0].k===P[1].k)e('needs 2 playable questions of different kinds');for(const q of P)if(!q.q||!q.w||!({swipe:()=>typeof q.a==='boolean',match:()=>q.p?.length>2&&new Set(q.p.map(p=>p[1])).size===q.p.length,order:()=>q.i?.length>2,fill:()=>/\[[^\]]+\]/.test(q.q)&&q.d?.length>1}[q.k]?.()))e(w+' bad playable question: '+q.q)};PLAY(d.play,'');for(const h of d.shorts||[])PLAY(h.play,h.id);
 for(const q of d.quiz)if(q.o.length!==4||!(q.a>=0&&q.a<4)||!q.w)e('bad question: '+q.q);
 for(const r of d.notes.r)if(r.length!==d.notes.c.length)e('notes row does not fit: '+r[0]);
 if(!fs.existsSync(v)){if(need)e('no video');continue}
 if(d.of){const o=out.find(o=>o.id===d.of);if(o)o.full={mp4:v,text:d.lines.map(l=>l.x),notes:d.notes,quiz:d.quiz,play:d.play};continue}
 out.push({id:d.id,exam:d.exam,s:d.s,title:d.title,mp4:v,tags:TAG[d.id],text:d.lines.map(l=>l.x),notes:d.notes,quiz:d.quiz,play:d.play,...(d.long?{long:1}:{}),...(d.shorts?{shorts:d.shorts.filter(h=>fs.existsSync(`lib/${d.id}-${h.id}.mp4`)).map(h=>({id:d.id+'-'+h.id,title:h.title,mp4:`lib/${d.id}-${h.id}.mp4`,text:[h.hook.x,...d.lines.filter(l=>h.use.includes(l.s)).map(l=>l.x),h.end.x],play:h.play}))}:{})})}
// road map questions: at = the words, ideas or cartoon that teach the answer. Cartoons: three questions each
{const w={};new Function('window',fs.readFileSync('plus.js','utf8')+';'+fs.readFileSync('story-q.js','utf8'))(w);for(const x of[1,2])for(const s of w.PLUS[x]){const e=m=>bad.push('plus.js '+x+'/'+s.n+': '+m),T=new Set(s.cards.map(c=>c[0]));for(const q of s.q){if(!q.at?.length)e('nothing teaches: '+(q.p||''));for(const a of q.at||[])if(a!=='story'&&!T.has(a)&&!(/^i\d$/.test(a)&&s.ideas[a.slice(1)]))e('no word or idea '+a);if(q.k==='fill'&&!(q.d?.length>1))e('needs wrong words (d): '+q.p)}
 const Q=w.STORYQ[x+'/'+s.n];if(Q?.length!==3)e('the cartoon needs 3 questions in story-q.js')}}
// variety: the main format of a lesson is the one most of its lines use between the hook and the ending
const PLAIN=['list','steps','duo','hook','trap','end'],look=d=>{if(d.film)return'film';if(d.look)return d.look;const n={};for(const l of d.lines)if(!['hook','trap','end'].includes(l.s)){let f=d.scenes[l.s].type;if(PLAIN.includes(f))f='plain';n[f]=(n[f]||0)+1}return Object.entries(n).sort((a,b)=>b[1]-a[1])[0][0]};
const dull=[];for(const c of C){const m=c.l.map(l=>L.find(d=>d.id===l.id)),F=m.map(d=>d&&look(d)),done=F.filter(Boolean),kinds=new Set(done),want=Math.min(5,c.l.length);if(process.argv.includes('--formats'))console.log(`${c.exam}.${c.n} ${kinds.size} formats: ${F.map((f,i)=>f&&c.l[i].id.replace(/^core\d-/,'')+'='+f).filter(Boolean).join(', ')}`);
 if(done.length===c.l.length&&kinds.size<want)dull.push(`${c.exam}.${c.n} ${c.name}: only ${kinds.size} formats, needs ${want}`);F.forEach((f,i)=>{if(f&&f===F[i-1])dull.push(`${c.l[i-1].id} and ${c.l[i].id} are both "${f}"`)});const p=done.filter(f=>f==='plain').length;if(p>2)dull.push(`${c.exam}.${c.n} ${c.name}: ${p} plain lessons, at most 2`)}
if(dull.length&&!process.argv.includes('--draft'))bad.push(...dull.map(x=>'too alike: '+x));
if(bad.length){console.error(bad.join('\n'));process.exit(1)}
out.sort((a,b)=>ORD.indexOf(a.id)-ORD.indexOf(b.id));
fs.writeFileSync('lessons.js','// Made by crew/lessons.mjs from the lessons folder. One lesson per line.\nwindow.LESSONS=[\n'+out.map(x=>JSON.stringify(x)).join(',\n')+'\n];\nwindow.TERMS='+JSON.stringify(TERM)+';\nwindow.COURSE=[\n'+C.map(x=>JSON.stringify(x)).join(',\n')+'\n];\n');console.log(out.length+' of '+ORD.length+' lessons in the archive');
