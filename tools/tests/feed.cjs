const{chromium}=require('playwright');(async()=>{const b=await chromium.launch({channel:process.env.BROWSER_CHANNEL||(process.platform==='win32'?'msedge':'chrome'),args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
await Promise.all([['phone',390,844],['desktop',1366,820]].map(async([n,w,h])=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:n==='phone',isMobile:n==='phone',serviceWorkers:'block'}),p=await c.newPage(),err=[],out=[];p.setDefaultTimeout(8000);p.on('pageerror',e=>err.push(e.message));p.on('response',r=>r.status()>=400&&err.push(r.status()+' '+r.url()));
// the app's code keeps its names to itself, so the test adds a door to its own copy
await p.route('**/game.js',async r=>{const x=await r.fetch(),s=await x.text(),i=s.lastIndexOf('}');await r.fulfill({response:x,body:s.slice(0,i)+';window.__in=s=>eval(s);'+s.slice(i)})});
await p.goto('http://127.0.0.1:8123/');await p.waitForTimeout(700);await p.screenshot({path:`.build/v-${n}-hello.png`});await p.fill('#hName','Test');await p.press('#hName','Enter');await p.waitForTimeout(1200);
const at=()=>p.evaluate(()=>{const f=document.getElementById('feed'),c=[...f.children].find(e=>Math.abs(e.offsetTop-f.scrollTop)<40),v=c?.querySelector('video,.toon');return v?'VIDEO '+(v.getAttribute('src')||c.dataset.id)+' playing:'+!v.paused+' loop:'+v.loop:'Q ['+[...c.querySelectorAll('.meta span')].map(x=>x.textContent).join(' | ')+'] '+c.querySelector('h2')?.textContent.slice(0,60)});
for(let i=0;i<9;i++){const s=await at();out.push(s);if(i===0)await p.screenshot({path:`.build/v-${n}-video.png`});
if(s[0]==='Q'){const wrong=i===1,did=await p.evaluate(w=>{const it=__in('items[cur]'),c=it.c,e=it.el,$=s=>[...e.querySelectorAll(s)],by=(s,x)=>$(s).find(b=>b.textContent===x&&!b.disabled&&!b.classList.contains('done'));
if(c.o)$('.ops button[data-i="'+(w?(c.a+1)%c.o.length:c.a)+'"]')[0].click();
else if(c.k==='swipe')$('.ops button')[(w?!c.a:c.a)?1:0].click();
else if(c.k==='match'){const m=$('.mt button');for(const[a,b]of c.p){m.find(x=>x.textContent===a&&!x.classList.contains('done')).click();m.find(x=>x.textContent===b&&!x.classList.contains('done')).click()}}
else if(c.k==='order')for(const x of c.i)$('.od button').find(b=>b.lastChild.textContent===x).click();
else if(c.k==='fill')for(const m of c.q.matchAll(/\[([^\]]*)\]/g))by('.dpool .dchip',m[1]).click();
return(c.k||'quiz')+' '+(it.res?'answered':'NOT ANSWERED')},wrong);out.push(' '+did);await p.waitForTimeout(350);if(i===1||i===3)await p.screenshot({path:`.build/v-${n}-q${i}.png`});await p.waitForTimeout(700);const l=p.locator('#loot button');if(await l.first().isVisible().catch(()=>0)){await p.screenshot({path:`.build/v-${n}-loot.png`});await l.first().click();await p.waitForTimeout(300)}}
await p.evaluate(()=>document.getElementById('rNext').click());await p.waitForTimeout(1100)}
for(const t of['Lessons','SIM','Bosses','My PC']){await p.locator('#nav button',{hasText:t}).click();await p.waitForTimeout(500);await p.screenshot({path:`.build/v-${n}-${t.replace(' ','')}.png`})}
await p.evaluate(()=>{document.querySelector('#rig').hidden});out.push('overflow '+await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));console.log(n+'\n '+out.join('\n ')+'\n errors '+JSON.stringify(err))}));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
