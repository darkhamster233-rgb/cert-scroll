// the feed's choices: follows studying, random order, something new after a refresh, no long videos, related ones only in place
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch({channel:process.env.BROWSER_CHANNEL||(process.platform==='win32'?'msedge':'chrome'),args:['--mute-audio']});
const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}),p=await c.newPage(),err=[],bad=[],t=(x,m)=>{if(!x)bad.push(m)};p.on('pageerror',e=>err.push(e.message));
await p.route('**/game.js',async r=>{const x=await r.fetch(),s=await x.text(),i=s.lastIndexOf('}');await r.fulfill({response:x,body:s.slice(0,i)+';window.__in=s=>eval(s);'+s.slice(i)})});await p.route('**/*.mp4',r=>r.abort());const E=(f,a)=>p.evaluate(([s,a])=>__in('('+s+')')(a),[f.toString(),a]);
await p.goto('http://127.0.0.1:8123/');await p.fill('#hName','Test');await p.press('#hName','Enter');await p.waitForTimeout(400);
// n videos in a row, as if each one was watched
const run=(x,stu,n=60)=>E(([x,stu,n])=>{exam(x);S.stu=stu;S.path={};S.les={};localStorage.removeItem('uptime-feed');vPlan=[];vSeen=[];vAt=0;vRel=false;retry=[];const o=[];while(o.length<n){const i=nextVid();if(i.only){const id=i.c.id.slice(2),l=FLS[X].find(l=>l.id===id);o.push({id,s:l?.s,rel:i.rel,long:!!l?.long});sawV(id);S.les[id]=1}}return o},[x,stu,n]);
const secs=o=>[...new Set(o.filter(v=>!v.rel).map(v=>v.s))].sort().join();
for(const x of[1,2]){const o=await run(x,{});t(secs(o)===(x===1?'1.1,1.2,1.3':'1.1,1.2,1.3,1.4,1.5'),'new person '+x+': '+secs(o));t(!o.some(v=>v.rel),'nothing related before studying');t(new Set((await Promise.resolve(o)).slice(0,5).map(v=>v.id)).size===5,"first five differ")}
// further along: only studied sections, the next one, and related ones right after their own subject
const k=await E(()=>FLS[1].filter(l=>!l.toon&&['1.1','2.2','3.3'].includes(l.s)).reduce((o,l,i)=>({...o,[l.id]:1000+i}),{}));const o=await run(1,k,200);t(secs(o)==='1.1,2.2,3.3,3.4','pool '+secs(o));const R=o.map((v,i)=>[v,o[i-1]]).filter(([v])=>v.rel);t(R.length>3,'related ones show up: '+R.length);t(R.every(([v,w])=>w.s===v.rel),'related follows its subject');
t(await E(R=>R.every(([a,b])=>kin(a,b)),R.map(([v])=>[v.s,v.rel])),'really related');t(o.every((v,i)=>!i||v.id!==o[i-1].id),'never twice in a row');t(!o.some(v=>v.long),'no long video');
// random order: two runs differ, and it isn't the course order
const q=[];for(let i=0;i<5;i++)q.push((await run(1,k,8)).map(v=>v.id).join());t(new Set(q).size>3,'random order');
t(await E(()=>[1,2].every(x=>!FLS[x].some(l=>l.long)&&SH.filter(l=>l.exam===x).every(l=>FLS[x].includes(l)&&VQ[l.id].length===2))),'shorts are in, long ones are out');
// refreshing
await E(()=>{S.stu={};S.les={};save();localStorage.removeItem('uptime-feed')});const first=[];for(let i=0;i<6;i++){await p.reload();await p.waitForTimeout(350);first.push(await E(()=>items[0].c.id))}t(first.every((v,i)=>!i||v!==first[i-1])&&new Set(first).size>=5,'refresh '+first);
// a video watched in the feed isn't studying, opening a lesson is
t(await E(()=>!Object.keys(S.stu).length),'feed is not studying');await p.unroute('**/*.mp4');await E(()=>{const l=LES.find(l=>l.s==='3.1');openLesson(l.id)});await p.waitForTimeout(300);await p.evaluate(()=>document.querySelector('#learn video').dispatchEvent(new Event('play')));t(await E(()=>reach().now==='3.1'&&reach().open.has('3.2')),'opening a lesson moves the feed');
// old progress from before the list existed still counts
t(await E(()=>Object.keys(tidy({v:1,les:{a:5}}).stu).join()==='a'&&Object.keys(tidy({v:1,les:{a:5},stu:{}}).stu).length===0),'old progress');
// no internet: only videos this phone has
t(await E(()=>{const a=FLS[1].slice(3,6);KEPT=new Set(a.map(l=>new URL(l.toon?`voice/${l.exam}-${l.s}.mp3`:l.mp4,location.href).pathname));const on=Object.getOwnPropertyDescriptor(Navigator.prototype,'onLine');Object.defineProperty(navigator,'onLine',{value:false,configurable:true});exam(1);const r=[];for(let i=0;i<12;i++){const l=pickVid().l;r.push(a.some(z=>z.s===l.s));vSeen.push(l.id)}delete navigator.onLine;KEPT=null;return r.every(Boolean)}),'offline only saved ones');
await E(()=>{S.les={};start('vids')});await p.waitForTimeout(300);await p.screenshot({path:'.build/curate.png'});
console.log((bad.length?'BAD '+bad.join(' ; '):'ALL GOOD')+' errors '+JSON.stringify(err));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
