// Plays the draggable PC builds in the real app, like a person: a finger on phones, a mouse on a computer.
// Before every step the thing to touch must be fully on screen with nothing on top of it, and nothing may need scrolling.
// Add every new draggable build to PLAY. SHOTS=1 saves a picture of each step in .build/bench. Look at them before you push.
const{chromium}=require('playwright'),fs=require('fs');
const PLAY={'Upgrade the memory':[['tap','cord'],['tap','power'],['tap','panel'],['drag','strap','case',.5,.985],['drag','ddr5b','ram-B2'],['says',/Tap the slot to open/],['tap','ram-B2'],['drag','ddr5b','ram-B2'],['tap','ram-B2'],['says',/Click/],['tap','panel'],['tap','cord'],['tap','power'],['says',/16 GB, dual/]]};
(async()=>{const b=await chromium.launch({channel:process.env.BROWSER_CHANNEL||(process.platform==='win32'?'msedge':'chrome'),args:['--mute-audio']}),bad=[],err=[];if(process.env.SHOTS)fs.mkdirSync('.build/bench',{recursive:true});
await Promise.all([[390,664,1],[360,640,1],[430,932,1],[1280,720,0]].map(async([w,h,touch])=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:!!touch,isMobile:!!touch}),p=await c.newPage(),cdp=await c.newCDPSession(p);p.setDefaultTimeout(15000);p.on('pageerror',e=>err.push(e.message));
await p.goto('http://127.0.0.1:8123/');await p.locator('#hello input').fill('Test');await p.locator('#hello button.dark').click();await p.waitForTimeout(500);await p.locator('#nav button',{hasText:'SIM'}).click();
for(const[name,steps]of Object.entries(PLAY)){let n=0;const at=()=>`${w}x${h} ${name}, step ${n}`;await p.getByText(name).first().click();await p.waitForTimeout(300);
// where to touch, and what is wrong with it
const spot=async(sel,fx=.5,fy=.5)=>{const r=await p.locator(sel).first().evaluate((e,[fx,fy])=>{const r=e.getBoundingClientRect(),x=r.left+r.width*fx,y=r.top+r.height*fy,own=e.closest('[data-p],[data-h]'),top=e.getRootNode().elementFromPoint(x,y),hit=top?.closest?.('[data-p],[data-h]');let q=document.elementFromPoint(x,y);return{x,y,w:r.width,h:r.height,out:r.left<-1||r.top<-1||r.right>innerWidth+1||r.bottom>innerHeight+1,cover:hit!==own&&own.dataset.p!=='case'||!q?.shadowRoot}},[fx,fy]);if(r.out)bad.push(at()+': '+sel+' is off the screen');if(r.cover)bad.push(at()+': something covers '+sel);if(r.w<22||r.h<22)bad.push(at()+': '+sel+' is too small, '+Math.round(r.w)+'x'+Math.round(r.h));return r};
const P=k=>`[data-p=${k}] .hl`,ev=(t,x,y)=>touch?cdp.send('Input.dispatchTouchEvent',{type:t,touchPoints:t==='touchEnd'?[]:[{x,y}]}):t==='touchStart'?p.mouse.move(x,y).then(()=>p.mouse.down()):t==='touchMove'?p.mouse.move(x,y):p.mouse.up();
for(const[k,a,z,fx,fy]of steps){n++;if(k==='says'){const t=await p.locator('#log').textContent();if(!a.test(t))bad.push(at()+': it says "'+t+'"');continue}
if(k==='tap'){const s=await spot(P(a));touch?await p.touchscreen.tap(s.x,s.y):await p.mouse.click(s.x,s.y)}
else{const f=await spot(`[data-h=${a}]`),t=await spot(P(z),fx,fy);await ev('touchStart',f.x,f.y);for(let i=1;i<=8;i++){await ev('touchMove',f.x+(t.x-f.x)*i/8,f.y+(t.y-f.y)*i/8);await p.waitForTimeout(16)}if(process.env.SHOTS)await p.screenshot({path:`.build/bench/${w}-${String(n).padStart(2,'0')}-hold.png`});await ev('touchEnd')}
await p.waitForTimeout(250);if(process.env.SHOTS)await p.screenshot({path:`.build/bench/${w}-${String(n).padStart(2,'0')}.png`});
if(await p.locator('#log').evaluate(e=>{const s=e.closest('.play');return s.scrollTop>0||s.scrollHeight>s.clientHeight+1||e.scrollHeight>e.clientHeight+1}))bad.push(at()+': something needs scrolling')}
await p.waitForTimeout(1300);if(!await p.getByText('No slips, 0 hints').isVisible())bad.push(at()+': no three stars at the end');if(!await p.locator('#nav').isVisible())bad.push(at()+': the menu did not come back');
// leaving half way brings the menu back too
await p.locator('.play .x').click();await p.waitForTimeout(200);await p.getByText(name).first().click();await p.waitForTimeout(200);await p.locator('.play .x').click();if(!await p.locator('#nav').isVisible())bad.push(at()+': the menu is gone after leaving')}
await c.close()}));
console.log(bad.length?'problems\n'+[...new Set(bad)].join('\n'):'ALL GOOD','errors',JSON.stringify(err));await b.close();process.exit(bad.length||err.length?1:0)})().catch(e=>{console.log(e.message);process.exit(1)});
