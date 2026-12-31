// Offline copy. The app itself: newest from the network, saved copy when there is none. Videos: kept after the first watch.
const V='cs-app-1',M='cs-video-1',SHELL=['./','index.html','cards.js','lessons.js','art.js','friends.js','game.js','fonts/gabarito.woff2','fonts/figtree.woff2','app.webmanifest','icons/icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cs-')&&x!==V&&x!==M).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(u.pathname.endsWith('.mp4')?video(e.request,u):app(e.request))});
async function app(r){const c=await caches.open(V);try{const n=await Promise.race([fetch(r,{cache:'no-cache'}),new Promise((_,x)=>setTimeout(x,4000))]);if(n.ok)c.put(r,n.clone());return n}catch{return await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'&&await c.match('index.html'))||fetch(r)}}
// phones ask for videos in pieces, so pieces are cut from the saved copy
async function video(r,u){const c=await caches.open(M);let h=await c.match(u.pathname);if(!h){const n=await fetch(u.href);if(!n.ok)return n;await c.put(u.pathname,n.clone()).catch(()=>{});h=n}
  const g=/bytes=(\d*)-(\d*)/.exec(r.headers.get('range')||'');if(!g)return h;const b=await h.blob(),z=b.size,s=g[1]?+g[1]:Math.max(0,z-g[2]),e=g[1]&&g[2]?Math.min(+g[2],z-1):z-1;if(s>=z)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+z}});
  return new Response(b.slice(s,e+1),{status:206,headers:{'Content-Type':'video/mp4','Accept-Ranges':'bytes','Content-Range':`bytes ${s}-${e}/${z}`,'Content-Length':e-s+1}})}
