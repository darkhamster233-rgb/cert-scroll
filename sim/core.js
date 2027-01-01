// SIM: labs, help desk tickets and port games. This file holds the shell: the hub page, the full-screen player, stars and progress.
// The other files in this folder add their parts to SIMKIT. The app only uses window.makeSim(h).
(()=>{
const HERE=new URL('./',document.currentScript.src).href,BASE=new URL('../',HERE).href;
const K=window.SIMKIT={},LABS=K.LABS=[],esc=K.esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let H=null,host=null,box=null,hub=null,play=null,cur=null,tok=0,waiting=null,timers=[],row=0,ret=null;
K.lab=o=>LABS.push(o);
K.$=(s,r=play)=>r?r.querySelector(s):null;K.$$=(s,r=play)=>r?[...r.querySelectorAll(s)]:[];const $=K.$,$$=K.$$;
K.shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
K.pic=(n,c='')=>`<img class="${c}" src="${BASE}video/pics/${n}.webp" alt="" decoding="async" draggable="false">`;
K.wide=()=>(box?.clientWidth||0)>820;K.coarse=()=>matchMedia('(pointer:coarse)').matches;
K.sel=()=>{const r=host?.shadowRoot;return String((r&&r.getSelection?r.getSelection():getSelection())||'')};
// sounds: a right answer climbs, a wrong one starts over
K.beep=ok=>{if(!H)return;if(ok)H.sfx.good(row++);else{row=0;H.sfx.bad()}};K.tap=()=>H&&H.sfx.tap();
// ---- progress, all inside S.sim
const P=K.P=()=>{const s=H.S(),x=s.sim=s.sim||{};for(const k of['lab','tk','port','pn'])x[k]=x[k]||{};return x};K.S=()=>H.S();K.save=()=>H.save();
K.xp=n=>{const v=Math.round(n/2);H.addXp(v);H.save();H.hud&&H.hud();return v};K.burst=(n,x,y)=>H.burst&&H.burst(n,x,y);
K.iso=()=>{const d=new Date;return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
// ---- which sim goes with which lesson: section, then lesson number, in the order to do them
const PLAN={1:'2.1 1 p-wall|2.1 2 p-sort|2.1 3 p-guard p-rules|2.6 2 n-res n-fwd|2.7 1 t6|3.2 1 n-b n-a|3.3 2 b-ram|3.4 1 b-m2|3.5 4 b-cpu t7|3.6 2 b-psu|5.1 1 t0 b-beep|5.1 2 b-bat|5.2 1 t5|5.3 2 t4|5.4 1 t3|5.5 1 t1|5.6 2 t2 n-page',
 2:'1.3 2 w-11|1.4 1 w-disk|1.4 3 w-full|1.5 2 w-map w-sfc|1.5 3 w-drill|1.7 2 w-net w-dns|1.9 1 x-files x-exec|1.9 3 x-full x-proc|1.9 4 x-hack|1.9 5 x-dns|2.2 1 w-perm t15|2.2 2 w-ad|2.4 3 w-slow|2.5 4 t8|2.6 2 w-mal|2.8 1 t12|2.10 2 n-soho|2.11 1 w-time|3.1 1 w-bsod|3.1 2 w-boot w-print t14|3.4 2 w-pop t9|4.2 2 t11|4.6 1 t13|4.7 2 t10'};
const HOME={},AFTER={};for(const c in PLAN)for(const x of PLAN[c].split('|')){const[n,l,...ids]=x.split(' ');AFTER[c+'|'+n+'|'+(l-1)]=ids;ids.forEach(i=>HOME[i]={c:+c,n,l:l-1})}
const tks=()=>window.TICKETS||[],isT=id=>/^t\d/.test(id),isP=id=>/^p-/.test(id),listOf=id=>isT(id)?tks():isP(id)?K.GAMES:LABS,find=id=>listOf(id).find(x=>x.id==id),slot=id=>isT(id)?'tk':isP(id)?'port':'lab';
const got=id=>((H.S().sim||{})[slot(id)]||{})[id]||0;
const when=id=>{const h=HOME[id];return h?`Do this after ${h.n}, round ${h.l+1}`:'Do this any time'};
const secOf=id=>HOME[id]?.n||find(id).s?.[0]||'2.1',coreOf=id=>+(HOME[id]?.c||find(id).c||1);
// domain colours: exam 1 domain d is k(d), exam 2 goes blue, pink, orange, purple
const tint=id=>{const d=+secOf(id)[0];return `var(--k${coreOf(id)==1?d:[2,1,5,4][d-1]})`};K.tint=tint;
const PIC={'b-ram':'dimm','b-beep':'pcbeep','b-bat':'coincell','b-m2':'m2','b-psu':'psu','b-cpu':'paste','n-b':'crimper','n-a':'utp','n-soho':'routerbox','n-res':'laser','n-fwd':'poecam','n-page':'pr-line',
 'w-slow':'driveslow','w-net':'offlinepc','w-dns':'dnshouse','w-map':'smbshare','w-print':'pr-queue','w-bsod':'bluescreen','w-sfc':'corrupt','w-mal':'sandbox','w-time':'srvtime','w-pop':'siren','w-full':'drivegauge','w-disk':'drivegone','w-perm':'lockpage','w-ad':'pip-headset','w-boot':'blankmon','w-11':'tpm','w-drill':'@cmd','x-files':'scanfly','x-exec':'@script','x-full':'raidbay','x-hack':'crook-grin','x-dns':'dnsstreet','x-proc':'pchot',
 'p-wall':'portflap','p-sort':'mail','p-guard':'guard','p-rules':'firewall','p-rush':'@watch'};
K.art=n=>n[0]=='@'?K.svg(n.slice(1)):K.pic(n);const picOf=id=>isT(id)?K.bust(K.whoOf(find(id).who),'worry'):K.art(PIC[id]);K.picOf=picOf;
K.stars=(n,c='')=>`<span class="stars ${c}" role="img" aria-label="${n} of 3 stars">${[1,2,3].map(i=>`<svg viewBox="0 0 24 24" aria-hidden="true" class="${i<=n?'on':''}"><path d="M12 2.400l2.900 6.200 6.700.8-5 4.600 1.400 6.700-6-3.400-6 3.400 1.400-6.700-5-4.600 6.700-.8z"/></svg>`).join('')}</span>`;
const X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round"/></svg>';
K.top=(t,right='',prog=null)=>`<div class="ptop"><button class="x" data-a="quit" aria-label="Close">${X}</button>${t?`<h2>${esc(t)}</h2>`:prog==null?'<span class="sp"></span>':''}${prog==null?'':`<div class="prog" role="progressbar" aria-label="Progress" aria-valuenow="${Math.round(prog)}"><i style="width:${prog}%"></i></div>`}${right!==''?`<span class="count" id="pc">${esc(right)}</span>`:''}</div>`;
// after a screen is drawn again, put the keyboard focus back on the same control
K.keep=(root,draw)=>{const a=root.getRootNode().activeElement,k=a&&a!==root&&root.contains(a)?a.id?'#'+a.id:[...a.attributes].filter(x=>x.name.startsWith('data-')||x.name=='value'&&a.type=='radio').map(x=>`[${x.name}="${CSS.escape(x.value)}"]`).join(''):null;draw();const n=root.getRootNode().activeElement;if(k!==null&&(!n||!root.contains(n)))(k&&root.querySelector(k)||root.querySelector('.win button:not([data-x=closew]),button:not(:disabled)'))?.focus({preventScroll:true})};
// ---- timers that always die with the sim that started them
K.after=(f,ms)=>{const t=tok,i=setTimeout(()=>{if(t==tok)f()},ms);timers.push(i);return i};K.every=(f,ms)=>{const t=tok,i=setInterval(()=>{if(t==tok)f();else clearInterval(i)},ms);timers.push(i);return i};
const wipe=()=>{tok++;timers.forEach(i=>{clearTimeout(i);clearInterval(i)});timers=[];K.key=null};
// ---- player
const inlab=v=>document.documentElement.classList.toggle('inlab',!!v);
K.open=html=>{inlab(0);play.classList.remove('fit','one');play.hidden=false;hub.inert=true;play.innerHTML=html;play.scrollTop=0};
function start(id,o){window.Usage?.add('p|'+id+'|s');wipe();cur={id,o:o||{}};play.className='play '+({tk:'tk',port:'pt',lab:'lb'})[slot(id)];play.style.setProperty('--k',tint(id));isT(id)?K.ticket(id):isP(id)?K.startPort(id):K.startLab(id)}
K.again=()=>start(cur.id,cur.o);K.restart=K.again;
function shut(){wipe();inlab(0);const id=cur?.id;cur=null;if(!play)return;play.hidden=true;play.innerHTML='';hub.inert=false;page();const b=id&&hub.querySelector(`[data-id="${id}"]`);b&&b.focus({preventScroll:true})}
function leave(v=null){const f=cur?.o.onDone;shut();if(f)f(v)}
// the one win screen. why is html
K.win=({n,title,line,pts,why,who,whyT})=>{const id=cur.id,o=cur.o,p=P()[slot(id)];window.Usage?.add('p|'+id+'|f');p[id]=Math.max(p[id]||0,n);const v=K.xp(pts),L=listOf(id),nx=L[L.findIndex(x=>x.id==id)+1];wipe();H.sfx.win();row=0;K.burst(50,.5,.35);
 K.open(`${K.top('')}<div class="pbody done"><div class="cheer">${who||K.pic(n>1?'pip-cheer':'pip-wave')}</div><h1>${esc(title)}</h1>${K.stars(n,'big')}<p class="line">${esc(line)} <b>+${v} XP</b></p>${why?`<section class="whyb"><h2>${whyT||"Why it worked"}</h2>${why}</section>`:''}<div class="row"><button class="btn" id="re">Do it again</button><button class="btn p" id="nx">${esc(o.nextLabel||(o.onDone?'Continue':nx?'Next: '+nx.t:'Done'))}</button></div></div>`);
 $('#re').onclick=K.again;$('#nx').onclick=()=>o.onDone?leave(n):nx?start(nx.id,o):shut();$('#nx').focus({preventScroll:true})};
// ---- lab shell
K.startLab=id=>{const L=find(id);let miss=0,hints=0,over=false;
 K.open(`${K.top(L.t).replace('</div>',`<div class="row lbt"><button class="btn s" id="hint">Hint</button><button class="btn s" id="again"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7.500 7.500 0 1 0 2.600-5.700M7 2.500v4.300h4.300" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Start over</span></button></div></div>`)}<div class="lab"><div class="brief"><div class="ask1"><span class="tile">${picOf(id)}</span><div class="say">${esc(L.say)}</div></div><ol id="goals"></ol><div class="log" id="log" aria-live="polite">${L.v?`<span class="story">${esc(L.say)}</span>`:''}<span class="how">${esc(L.first||'Look around and start when you\'re ready.')}</span></div></div><div id="stage"></div></div>`);if(L.v){play.classList.add('fit');inlab(1)}
 const api={say(t,k=''){const l=$('#log');if(l){l.textContent=t;l.className='log '+k;if(k){void l.offsetWidth;l.classList.add('pop')}}},miss(t){miss++;K.beep(0);api.say(t,'bad')},ok(t){K.tap();api.say(t,'ok')},
  goals(st){const g=$('#goals');if(g)g.innerHTML=L.goals.map((x,i)=>{const d=x[1](st);return `<li class="${d?'d':''}"><i aria-hidden="true">${d?'<svg viewBox="0 0 24 24"><path d="M5 12.500l5 5L19.500 7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>':i+1}</i><span>${esc(x[0])}${d?'<span class="vh"> (done)</span>':''}</span></li>`}).join('');api.st=st;if(!over&&L.goals.every(x=>x[1](st))){over=true;K.after(win,900)}}};
 const win=()=>{const n=Math.max(1,3-Math.floor((miss+hints)/2)-(miss+hints==1?1:0));K.win({n,title:'Fixed it',line:`${miss?miss+(miss>1?' slips':' slip'):'No slips'}, ${hints} ${hints==1?'hint':'hints'}.`,pts:20+n*10,why:`<p>${esc(L.why)}</p>`})};
 $('#hint').onclick=()=>{hints++;K.tap();const g=L.goals.find(x=>!x[1](api.st));api.say(g?g[2]:'You\'re done.','tipc')};$('#again').onclick=K.again;L.mount($('#stage'),api);
 // a Windows PC, a terminal or a router page fills one phone screen, like the builds do
 if($('#stage :is(.pc,.term,.router)')){const h=$('#log .how');if(h)h.insertAdjacentHTML('beforebegin',`<span class="story">${esc(L.say)}</span> `);play.classList.add('fit','one');inlab(1)}};
// ---- hub
const card=(id,t,sub,x,note)=>`<button class="job" data-id="${id}" style="--k:${tint(id)}"><span class="tile">${picOf(id)}</span><span class="tx"><b>${esc(t)}</b><span>${esc(sub)}</span>${x?`<span class="q">${esc(x)}</span>`:''}</span><span class="st">${K.stars(got(id))}<span class="note">${esc(note||when(id))}</span></span></button>`;
const cores=()=>+(H.exam?.()||H.S().set?.exam||1)==2?[2,1]:[1,2],coreName=c=>c==1?'Core 1':'Core 2';
const SHOW={
 labs:()=>`<p class="lead">Fix parts, PCs and networks with your own hands. Slips and hints cost stars, so try it without help first.</p>`+cores().map(c=>{const a=LABS.filter(l=>coreOf(l.id)==c);return `<h2>${coreName(c)}</h2>`+[...new Set(a.map(l=>l.g))].map(g=>`<h3>${esc(g)}</h3><div class="grid">${a.filter(l=>l.g==g).map(l=>card(l.id,l.t,l.sub)).join('')}</div>`).join('')}).join(''),
 tickets:()=>`<p class="lead">Real people with real problems. Choose what you'd say or do next.</p>`+cores().map(c=>`<h2>${coreName(c)}</h2><div class="grid">${tks().filter(t=>t.c==c).map(t=>card(t.id,t.t,t.who,t.say)).join('')}</div>`).join(''),
 ports:()=>`<p class="lead">These 14 services are the port numbers on the Core 1 exam. Start with the Port hall, then play the games until every bar is full.</p><div class="grid">${K.GAMES.map(g=>card(g.id,g.t,g.sub,'',g.id=='p-rush'?K.rushNote():'')).join('')}</div>${K.know()}`};
function page(){if(!hub)return;const v=SHOW[P().tab]?P().tab:'labs',y=hub.scrollTop,n=(a)=>a.filter(x=>got(x.id)).length;
 hub.innerHTML=`<div class="wrap"><header class="hero"><div><h1>SIM</h1><p>Practice the real job on things you can't break.</p></div>${K.pic('pip-tech')}</header><div class="seg" role="group" aria-label="Kind of practice">${[['labs','Labs',LABS],['tickets','Tickets',tks()],['ports','Ports',K.GAMES]].map(x=>`<button data-sim="${x[0]}" aria-pressed="${v==x[0]}">${x[1]} <small>${n(x[2])}/${x[2].length}</small></button>`).join('')}</div><div id="simb">${SHOW[v]()}</div></div>`;hub.scrollTop=y}
const onKey=e=>{if(!cur||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.composedPath?.()[0]||e.target,txt=/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName||'');if(e.key=='Escape'){if(!t.closest?.('.con'))leave();return}if(K.key&&K.key(e,txt))return;
 if(!txt&&/^[1-9]$/.test(e.key)){const b=$$('.opt,.bins button')[e.key-1];if(b&&!b.disabled){e.preventDefault();b.click()}}};
const docKey=e=>{if(cur&&host&&!e.composedPath().includes(host)&&(e.target===document.body||e.target===document.documentElement))onKey(e)};
function mount(root){
 if(host===root&&box){if(!cur)page();return}
 wipe();cur=null;host=root;const sh=root.shadowRoot||root.attachShadow({mode:'open'});if(getComputedStyle(root).position=='static')root.style.position='relative';
 const css=document.createElement('link');css.rel='stylesheet';css.href=HERE+'sim.css';box=document.createElement('div');box.className='app';box.style.cssText='position:absolute;inset:0;visibility:hidden';
 const on=()=>{box.style.visibility=''};css.onload=on;setTimeout(on,1500);sh.replaceChildren(css,box);
 hub=document.createElement('div');hub.className='hub';play=document.createElement('div');play.className='play';play.hidden=true;box.append(hub,play);
 hub.onclick=e=>{const s=e.target.closest('[data-sim]'),j=e.target.closest('[data-id]');if(s){P().tab=s.dataset.sim;H.sfx.tap();H.save();page();hub.querySelector(`[data-sim=${s.dataset.sim}]`).focus({preventScroll:true})}else if(j){H.sfx.tap();start(j.dataset.id)}};
 play.addEventListener('click',e=>{if(e.target.closest('[data-a=quit]'))leave()});
 box.addEventListener('keydown',e=>{if(!cur)return;e.stopPropagation();onKey(e)});document.removeEventListener('keydown',docKey);document.addEventListener('keydown',docKey);
 page();if(waiting){const w=waiting;waiting=null;start(...w)}
}
window.makeSim=h=>{H=h;return{mount,
 open(id,o){if(!find(id))return false;if(!box)waiting=[id,o];else start(id,o);return true},
 close(){waiting=null;if(cur)shut()},busy:()=>!!cur,
 done:id=>got(id),
 stops:(c,n,l)=>[...(AFTER[c+'|'+n+'|'+l]||[])],
 info(id){const x=find(id);if(!x)return null;const h=HOME[id];return{id,kind:isT(id)?'ticket':isP(id)?'ports':'lab',t:x.t,sub:x.sub||x.who||'',c:coreOf(id),home:h?{...h}:null}}}};
})();
