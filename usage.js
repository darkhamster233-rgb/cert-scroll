// Usage counts: what gets opened, finished, skipped and missed, so the app can improve from real use.
// They stay on this device, apart from progress. Nothing is ever sent from here: a person opens My PC, reads the report and sends it themself.
// Never add names, friends, a device or a person's id, or anything typed in. tools/usage.mjs reads reports with the same check().
// Keys: s|screen  t|feed tab  n|swipe  v|feed video|how  l|lesson video|how  q|question|r w k  p|lab or ticket|s f  b|boss or exam|s w l f  e|error
// how: s started, 0 to 3 left in that quarter, f saw at least 90%. r right, w wrong, k swiped past, l lost
(()=>{
const KEY='uptime-usage',KEEP=35,OK=/^(s\|[a-z]{2,10}|t\|[a-z]{2,10}|n\|swipe|[vl]\|[\w.:-]{1,70}\|[s0-3f]|q\|[\w.:-]{1,70}\|[rwk]|p\|[\w.-]{1,20}\|[sf]|b\|[bx]\d{1,2}\|[swlf]|e\|[\w .,:;()…@-]{1,140})$/,DAY=/^\d{4}-\d\d-\d\d$/;
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),back=n=>{const d=new Date();d.setDate(d.getDate()-n);return iso(d)};
const counts=o=>Object.fromEntries(Object.entries(o&&typeof o==='object'&&!Array.isArray(o)?o:{}).filter(([k,v])=>OK.test(k)&&Number.isInteger(v)&&v>0).slice(0,3000).map(([k,v])=>[k,Math.min(v,9999)]));
// a report from outside: only the known fields and known kinds of counts get through
function check(x){if(!x||x.app!=='uptime-usage'||x.v!==1||!DAY.test(x.from)||!DAY.test(x.to)||!Number.isInteger(x.days)||x.days<0||x.days>7)return null;return{app:'uptime-usage',v:1,from:x.from,to:x.to,days:x.days,counts:counts(x.counts)}}
const load=()=>{try{const x=JSON.parse(localStorage.getItem(KEY));return Object.fromEntries(Object.entries(x?.v===1&&x.d&&typeof x.d==='object'?x.d:{}).filter(([k])=>DAY.test(k)&&k>=back(KEEP)).map(([k,v])=>[k,counts(v)]))}catch{return{}}};
let buf={},T=0;
// two tabs share one store, so each write adds to what is there now
function flush(){clearTimeout(T);T=0;if(!Object.keys(buf).length)return;const d=load();for(const[day,o]of Object.entries(buf)){const t=d[day]=d[day]||{};for(const k in o)t[k]=(t[k]||0)+o[k]}buf={};try{localStorage.setItem(KEY,JSON.stringify({v:1,d}))}catch{}}
function add(k){if(!OK.test(k))return;const o=buf[iso(new Date())]=buf[iso(new Date())]||{};o[k]=(o[k]||0)+1;if(!T)T=setTimeout(flush,1500)}
const id=x=>String(x).replace(/[^\w.:-]/g,':').slice(0,70);
// one video at a time. Where it was left is written down when the next thing starts
let N=null;const end=()=>{if(N)add(N.k+'|'+(N.m>=.9?'f':Math.min(3,Math.floor(N.m*4))));N=null},
 watch=(k,i)=>{k+='|'+id(i);if(N?.k===k)return;end();N={k,m:0};add(k+'|s')},
 at=(k,i,t,d)=>{if(N&&d>0&&N.k===k+'|'+id(i))N.m=Math.max(N.m,t/d)};
// the card on screen in the feed
let I=null;function card(it,items){if(it===I)return;const was=I;I=it;if(was&&items.includes(was)){add('n|swipe');if(was.c&&!was.only&&!was.res&&!was.vid&&was.c.k!=='fact')add('q|'+id(was.c.id)+'|k')}if(it?.only)watch('v',it.c.id.slice(2));else end()}
// an error keeps its kind and its place in the code. Quoted parts can hold what somebody typed, so they go
function err(m,at=''){m=String(m).replace(/["'`“‘].*["'`”’]/g,'…').replace(/\S*:\/\/\S*/g,'').replace(/[^\w .,:;()…@-]/g,' ').replace(/\s+/g,' ').trim().slice(0,90);if(m)add('e|'+(m+(at?' @ '+at:'')).slice(0,140))}
const place=s=>{const m=String(s||'').match(/([\w.-]+\.js)[^\s:)]*:(\d+):(\d+)/);return m?m[1]+':'+m[2]+':'+m[3]:''};
if(typeof document!=='undefined'){
 addEventListener('error',e=>{if(e.message&&String(e.filename).startsWith(location.origin))err(e.message,place(e.filename+':'+e.lineno+':'+e.colno))});
 addEventListener('unhandledrejection',e=>{const r=e.reason;if(r instanceof Error&&!['AbortError','NotAllowedError'].includes(r.name)&&String(r.stack).includes(location.origin))err(r.message,place(r.stack))});
 addEventListener('pagehide',()=>{end();I=null;flush()});document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()})}
function report(){flush();const d=load(),from=back(6),to=back(0),c={};let days=0;for(const k in d)if(k>=from&&k<=to&&Object.keys(d[k]).length){days++;for(const q in d[k])c[q]=(c[q]||0)+d[k][q]}return{app:'uptime-usage',v:1,from,to,days,counts:Object.fromEntries(Object.entries(c).sort(([a],[b])=>a<b?-1:1))}}
// the same counts as plain sentences, grouped. name(kind,id) turns an id into a title
const plural=(n,w)=>n+' '+w+(n===1?'':'s');
function read(c,name){const G={},sum=k=>Object.entries(c).filter(([x])=>x.startsWith(k)).reduce((a,[,v])=>a+v,0);for(const[k,n]of Object.entries(c)){const i=k.indexOf('|'),a=k.slice(0,i),r=k.slice(i+1);if('vlqpb'.includes(a)){const j=r.lastIndexOf('|'),o=(G[a]=G[a]||{}),w=r.slice(0,j);(o[w]=o[w]||{})[r.slice(j+1)]=n}else(G[a]=G[a]||{})[r]=n}
 const L=o=>Object.entries(o||{}),simple=(a)=>L(G[a]).sort((x,y)=>y[1]-x[1]).map(([k,n])=>name(a,k)+': '+n),vid=a=>L(G[a]).sort((x,y)=>(y[1].s||0)-(x[1].s||0)).map(([k,o])=>{const q=['first','second','third','last'].map((w,i)=>o[i]?'left in the '+w+' quarter'+(o[i]>1?' '+o[i]+' times':''):'').filter(Boolean);return name(a,k)+': started '+(o.s||0)+', finished '+(o.f||0)+(q.length?', '+q.join(', '):'')});
 return[['Screens opened',simple('s')],['Feed tabs',simple('t')],['Feed',c['n|swipe']?[plural(c['n|swipe'],'swipe')]:[]],['Videos in the feed',vid('v')],['Videos in Lessons',vid('l')],
  ['Questions you missed',L(G.q).filter(([,o])=>o.w).sort((x,y)=>y[1].w-x[1].w).map(([k,o])=>name('q',k)+': wrong '+o.w+', right '+(o.r||0))],['All questions',[['right','r'],['wrong','w'],['swiped past','k']].map(([t,x])=>[t,L(G.q).reduce((a,[,o])=>a+(o[x]||0),0)]).filter(x=>x[1]).map(([t,n])=>n+' '+t)],
  ['Labs, tickets and port games',L(G.p).map(([k,o])=>name('p',k)+': started '+(o.s||0)+', finished '+(o.f||0))],['Bosses and exams',L(G.b).map(([k,o])=>name('b',k)+': started '+(o.s||0)+(k[0]==='b'?', won '+(o.w||0)+', lost '+(o.l||0):', finished '+(o.f||0)))],['Errors',simple('e')]].filter(x=>x[1].length)}
// the window behind "Share usage report": everything in it is on screen before anything can be sent
function sheet({el,btn,name,open,close}){const r=report(),raw=JSON.stringify(r),b=el('div',null,'use'),file=()=>new File([raw],'uptime-usage-'+r.to+'.txt',{type:'text/plain'}),day=s=>new Date(s+'T00:00').toLocaleDateString('en-US',{month:'long',day:'numeric'}),note=el('p');note.setAttribute('role','status');
 b.append(el('h2','Your usage report'),el('p','This is everything in it, from '+day(r.from)+' to '+day(r.to)+'. It doesn’t say who you are, and it leaves out your friends. Nothing is sent until you send it. Scroll the list to see all of it.'));const box=el('div',null,'usel');box.tabIndex=0;box.setAttribute('role','region');box.setAttribute('aria-label','What is in the report');
 box.append(el('p','You used Uptime on '+plural(r.days,'day')+' out of 7.'));for(const[h,L]of read(r.counts,name)){const u=el('ul');L.forEach(x=>u.append(el('li',x)));box.append(el('h3',h),u)}const d=el('details'),pre=el('p',raw,'raw');d.append(el('summary','The exact text that gets sent'),pre);box.append(d);b.append(box);
 const g=el('div',null,'ops'),phone=matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[file()]});
 const copy=async()=>{try{await navigator.clipboard.writeText(raw);note.textContent='Copied. Paste it in a message to the person who collects the reports.'}catch{d.open=true;getSelection().selectAllChildren(pre);note.textContent='Copy the selected text above.'}};
 g.append(phone?btn('Choose who to send it to',()=>navigator.share({files:[file()]}).then(()=>{note.textContent='Done. Thank you.'}).catch(e=>{if(e.name!=='AbortError')copy()}),'dark'):btn('Save it as a file to send',()=>{const a=el('a');a.href=URL.createObjectURL(file());a.download='uptime-usage-'+r.to+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);note.textContent='Saved in your downloads. Send that file to the person who collects the reports.'},'dark'),btn('Copy the text',copy));
 const del=btn('Delete these counts',()=>{if(!del.dataset.s){del.dataset.s=1;del.textContent='Delete them? Your progress stays';return}buf={};N=null;try{localStorage.removeItem(KEY)}catch{}close()});g.append(del,btn('Close',close));b.append(note,g);open(b)}
window.Usage={add,card,watch,at,end,err,report,check,read,sheet,id,flush,screen:k=>add('s|'+k),tab:k=>add('t|'+k),ask:(i,ok)=>add('q|'+id(i)+'|'+(ok?'r':'w'))};
})();
