// Old progress is set aside once, new progress stays, and a backup someone loads on purpose still works
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch({channel:process.env.BROWSER_CHANNEL||(process.platform==='win32'?'msedge':'chrome'),args:['--mute-audio']});
const old={v:1,cards:{'q1-1':[3,99999,1,3,0]},saved:{'q1-2':[1,1]},days:{'2026-12-29':[12,9,120]},parts:{case:1},ports:{best:14,miss:{},day:''},boss:{1:1},exam:[],les:{'core1-1.1-laptop':1},crew:{},bat:{},set:{t:1,goal:20,snd:false,off:0,name:'Test',start:'2026-12-28'}},bad=[],err=[],ok=(x,t)=>x||bad.push(t);
const c=await b.newContext({viewport:{width:390,height:844}}),p=await c.newPage();p.setDefaultTimeout(25000);p.on('pageerror',e=>err.push(e.message));
await p.addInitScript(o=>{if(!localStorage.seeded){localStorage.seeded=1;localStorage['core1-scroll']=JSON.stringify(o);localStorage['uptime-feed']='["x"]'}},old);
const get=()=>p.evaluate(()=>({s:JSON.parse(localStorage['core1-scroll']),copy:localStorage['core1-scroll-before-reset']})),go=async()=>{await p.goto('http://127.0.0.1:8123/');await p.waitForTimeout(1200)};
await go();let g=await get();ok(await p.locator('#hello').isVisible(),'no welcome screen');ok(!g.s.cards['q1-1']&&!g.s.boss[1]&&!g.s.parts.case&&!g.s.set.name,'old progress still there');ok(g.copy===JSON.stringify(old),'no safety copy');
await p.locator('#hello input').fill('Fresh');await p.locator('#hello button.dark').click();await p.waitForTimeout(400);
// an old tab writes its old save while the new app is open: it must not come back
await p.evaluate(o=>{const raw=JSON.stringify(o);dispatchEvent(new StorageEvent('storage',{key:'core1-scroll',newValue:raw}))},old);await p.waitForTimeout(200);
await go();g=await get();ok(g.s.set.name==='Fresh','new progress lost on reopen');ok(!g.s.cards['q1-1'],'old progress came back');ok(await p.locator('#hello').isHidden(),'asked for a name again');ok(g.copy===JSON.stringify(old),'safety copy changed');
await p.locator('#nav button',{hasText:'My PC'}).click();await p.locator('#rig input[type=file]').setInputFiles({name:'a.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(old))});await p.waitForTimeout(500);g=await get();ok(g.s.cards['q1-1'],'a backup does not load');
console.log(bad.length?'problems '+bad.join(', '):'ALL GOOD','errors',JSON.stringify(err));await b.close();process.exit(bad.length||err.length?1:0)})().catch(e=>{console.log(e.message);process.exit(1)});
