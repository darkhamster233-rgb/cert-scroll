// Runs the app tests, two at a time. Usage: node tools/test.mjs [lesson ids]. With no ids it plays the first lesson of every chapter.
import {spawn} from 'child_process';import fs from 'fs';fs.mkdirSync('.build',{recursive:true});
const win={};new Function('window',fs.readFileSync('lessons.js','utf8'))(win);const made=new Set(win.LESSONS.map(l=>l.id)),ids=process.argv.slice(2).length?process.argv.slice(2):win.COURSE.filter(c=>c.exam===1).map(c=>c.l.find(l=>made.has(l.id))?.id).filter(Boolean);
for(const i of ids)if(!made.has(i)){console.error('no finished lesson '+i);process.exit(1)}
const srv=spawn(process.execPath,['tools/serve.mjs'],{stdio:'inherit'});await new Promise(r=>setTimeout(r,800));
const run=(name,a=[])=>new Promise(r=>{const c=spawn(process.execPath,['tools/tests/'+name+'.cjs',...a]);let o='';const k=setTimeout(()=>{o+='\nTIMED OUT';c.kill()},240000);c.stdout.on('data',d=>o+=d);c.stderr.on('data',d=>o+=d);c.on('close',code=>{clearTimeout(k);r({o,code})})});
// what must and must not be in each test's answer
const both=(o,re,n)=>(o.match(re)||[]).length===n,clean=o=>both(o,/errors:? \[\]/g,2);
const jobs=[];for(let i=0;i<ids.length;i+=3){const g=ids.slice(i,i+3);jobs.push(['lesson',[g.join()],o=>clean(o)&&both(o,/plays\/len\/w true/g,2*g.length)&&both(o,/right 3\/3/g,2*g.length)&&both(o,/overflow false,false/g,2*g.length)&&o.includes('offline lessons '+made.size)])}
jobs.push(['sim',['390x844'],o=>o.includes('ALL PASS')],['sim',['1280x800'],o=>o.includes('ALL PASS')],['path',[],o=>o.includes('"bad":[]')&&/errors \[\]\s*$/.test(o)],['both',[],o=>clean(o)&&both(o,/problems \[\]/g,2)]);
jobs.push(['bench',[],o=>o.includes('ALL GOOD errors []')]);
jobs.push(['desk',[],o=>o.includes('ALL GOOD errors []')]);
jobs.push(['usage',[],o=>clean(o)&&both(o,/ALL GOOD/g,2)]);
jobs.push(['reset',[],o=>o.includes('ALL GOOD errors []')]);
jobs.push(['drop',[],o=>clean(o)&&both(o,/ALL GOOD/g,2)]);
jobs.push(['lab',[],o=>o.includes('ALL GOOD 130 labs played errors []')]);
jobs.push(['curate',[],o=>o.includes('ALL GOOD errors []')]);
jobs.push(['break',[],o=>o.includes('nothing broke in ')]);
jobs.push(['course',[],o=>clean(o)&&o.includes('next -> ')],['feed',[],o=>clean(o)&&both(o,/overflow false/g,2)&&!/playing:false|loop:false|NOT ANSWERED/.test(o)],['saving',[],o=>clean(o)&&both(o,/overflow false/g,2)&&both(o,/escape closes true/g,2)&&both(o,/lesson: loop true/g,2)]);
let bad=0;const Q=[...jobs];await Promise.all([0,1].map(async()=>{for(let j;j=Q.shift();){const[n,a,ok]=j,r=await run(n,a),good=r.code===0&&ok(r.o);console.log((good?'pass  ':'FAIL  ')+n+' '+a.join(' '));if(!good){bad++;console.log(r.o.slice(0,3000));if(process.env.GITHUB_ACTIONS)console.log('::error title='+n+'::'+(r.o.split('\n').filter(l=>/BROKE|Error|TIMED|\bfail/i.test(l)).join(' ;; ')||r.o.slice(-600)).slice(0,1500))}}}));
srv.kill();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);
