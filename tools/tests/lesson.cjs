const{chromium}=require('playwright');const ids=(process.argv[2]||'').split(',');
(async()=>{const b=await chromium.launch({channel:process.env.BROWSER_CHANNEL||(process.platform==='win32'?'msedge':'chrome'),args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
await Promise.all([['phone',390,844],['desktop',1366,820]].map(async([n,w,h])=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:n==='phone',isMobile:n==='phone'}),p=await c.newPage(),err=[];p.setDefaultTimeout(6000);p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()==='error'&&err.push(m.text()));
await p.goto('http://127.0.0.1:8123/');if(await p.locator('#hello').isVisible()){await p.fill('#hName','Test');await p.press('#hName','Enter')}
await p.locator('#nav button',{hasText:'Lessons'}).click();const out=[];out.push('rows '+await p.locator('.lrow[data-id]').count());
for(const id of ids){await p.locator('.lside .row button',{hasText:'Core '+id[4]}).click();await p.locator(`.lrow[data-id="${id}"]`).click();const v=await p.evaluate(async()=>{const v=document.querySelector('#learn video');v.muted=true;await v.play();await new Promise(r=>setTimeout(r,1500));const t=v.currentTime;v.currentTime=30;await new Promise(r=>v.onseeked=r);v.pause();return[t>1,v.duration.toFixed(1),v.videoWidth]});
const L=await p.evaluate(id=>LESSONS.find(l=>l.id===id),id);let ok=0;for(let q=0;q<3;q++){await p.locator('.lq>div').nth(q).locator(`button[data-i="${L.quiz[q].a}"]`).click();ok+=await p.locator('.lq>div').nth(q).locator('button.ok').count()}
const ov=await p.evaluate(()=>[document.documentElement.scrollWidth>innerWidth,[...document.querySelectorAll('.lread table')].some(t=>t.scrollWidth>t.parentElement.clientWidth+1)]);
out.push(id+' plays/len/w '+v+' right '+ok+'/3 overflow '+ov);if(id.includes('2.7')){await p.locator('.lread table').scrollIntoViewIfNeeded();await p.screenshot({path:`.build/app-${n}.png`})}
if(n==='phone')await p.locator('.lback').click()}
if(n==='phone'){await p.evaluate(()=>navigator.serviceWorker.ready);await p.reload();await p.waitForTimeout(800);await c.setOffline(true);await p.reload();out.push('offline lessons '+await p.evaluate(()=>window.LESSONS?.length))}
console.log(n+'\n '+out.join('\n ')+'\n errors: '+JSON.stringify(err))}));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
