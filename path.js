// The road map: a circuit board of sections, the steps inside each one, and the practice player.
// Exports window.makePath(h) = {mount(root), openSection(c,n), next(c), close()}. Looks live in path.css.
(function(){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const DATA=c=>window.PLUS[c],find=(c,n)=>DATA(c).find(s=>s.n===n);
const plural=(n,w)=>n+' '+w+(n===1?'':'s');

/* ---------- questions: the same rules the practice has always used ---------- */
const NL=s=>Math.max(2,Math.min(5,Math.ceil(s.cards.length/6)));
const hash=s=>{let n=5381;for(const c of s)n=(n*33^c.charCodeAt(0))>>>0;return n.toString(36)};
function tag(q,c,n){q.c=c;q.n=n;q.id=c+'|'+n+'|'+hash(q.k+(q.p||'')+(q.steps?q.steps[0]:'')+(q.pairs?q.pairs[0]:''));return q}
// two words too close to tell apart are never offered side by side
const near2=(a,b)=>(a[3]||[]).includes(b[0])||(b[3]||[]).includes(a[0]);
function defQ(c,s,d,rev){
  let pool=s.cards.filter(x=>x!==d&&!near2(x,d));
  if(pool.length<5)pool=pool.concat(shuf(DATA(c).filter(x=>x!==s&&x.n[0]===s.n[0]).flatMap(x=>x.cards)).slice(0,8));
  const o=shuf(pool.filter(x=>x[0]!==d[0]&&x[2]!==d[2])).slice(0,3);
  return tag(rev?{k:'mc',p:'What is '+d[0]+(d[1]?' ('+d[1]+')':'')+'?',o:[d,...o].map(x=>x[2]),w:''}
    :{k:'mc',p:d[2],h:'Which term fits?',o:[d,...o].map(x=>x[0]),w:d[1]?d[0]+' stands for '+d[1]+'.':''},c,s.n)}
const typeQ=(c,s,d)=>{const m=d[0].replace(/\s*\(.*\)/,'');return tag({k:'fill',h:'Drag the right term',p:d[2]+' ____',a:[[m,d[1],...m.split(' / ')].filter(Boolean)],x:s.cards.filter(x=>near2(x,d)).map(x=>x[0]),w:d[1]?d[0]+' stands for '+d[1]+'.':''},c,s.n)};
const matchQ=(c,s,ds)=>tag({k:'match',p:'Match each term to its meaning',pairs:ds.filter((d,i)=>!ds.slice(0,i).some(e=>near2(d,e))).map(d=>[d[0],d[2]])},c,s.n);
const written=(c,s)=>s.q.map(q=>tag({...q},c,s.n));
// a question is only asked once the round that teaches it has come: q.at names the words, ideas (i0, i1) or cartoon (story) it needs
function deal(c,s){const n=NL(s),per=Math.ceil(s.cards.length/n),R=[],Q=written(c,s).map(q=>({q,r:Math.min(n-1,Math.max(0,...(q.at||[]).map(a=>a==='story'?0:/^i\d$/.test(a)?a.slice(1)%n:Math.floor(s.cards.findIndex(d=>d[0]===a)/per))))}));
  for(let i=0;i<n;i++){const can=Q.filter(x=>x.r<=i&&!x.in).sort((a,b)=>b.r-a.r),t=Math.min(i===n-1?8:6,Math.max(Math.ceil(Q.filter(x=>!x.in).length/(n-i)),can.length-6));R.push(can.slice(0,t).map(x=>{x.in=1;return x.q}))}
  return R}
function round(c,s,i){
  const n=NL(s),per=Math.ceil(s.cards.length/n),cut=s.cards.slice(i*per,(i+1)*per),cs=cut.length?cut:shuf(s.cards).slice(0,4),
    w=deal(c,s)[i]||[],out=[{k:'words',cards:cs}];
  if(cs.length>2)out.push(matchQ(c,s,cs.slice(0,5)));
  const qs=[...cs.slice(0,3).map(d=>defQ(c,s,d)),...w],ty=cs.filter(d=>d[0].length<14&&!/[ (]/.test(d[0]));
  if(ty.length)qs.push(typeQ(c,s,ty[Math.random()*ty.length|0]));
  for(const x of cs)if(out.length+qs.length<7)qs.push(defQ(c,s,x,1));
  // a small round also looks back at words from earlier rounds, never at words still to come
  for(const x of shuf(s.cards.slice(0,i*per).filter(x=>!cs.includes(x))))if(out.length+qs.length<7)qs.push(defQ(c,s,x));
  return[...out,...qs]}
function mixed(c,s,n){
  const w=shuf(written(c,s)),d=shuf(s.cards).map((x,i)=>defQ(c,s,x,i%3===2)),a=[];
  while(a.length<n&&(w.length||d.length)){if(w.length)a.push(w.pop());if(a.length<n&&d.length&&(a.length%3===2||!w.length))a.push(d.pop())}
  for(const f of[x=>typeQ(c,s,x),x=>defQ(c,s,x,1),x=>defQ(c,s,x)])for(const x of shuf(s.cards))if(a.length<n&&!a.some(q=>q.id===f(x).id))a.push(f(x));
  return shuf(a)}
const norm=s=>s.toLowerCase().replace(/&/g,'and').replace(/^\s*(the|an?)\s+(?=\S)/,'').replace(/(\d),(?=\d{3}\b)/g,'$1').replace(/[^a-z0-9.]+/g,'').replace(/\.(?!\w)/g,'').replace(/^(tcp|udp)(?=\d)/,'');
function near(a,b){if(b.length<7||/\d/.test(b)||Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;const x=a.slice(i),y=b.slice(i);
  return x.slice(1)===y.slice(1)||x.slice(1)===y||x===y.slice(1)||(x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2))}
const hit=(v,a)=>{const n=norm(v);return!!n&&a.some(x=>norm(x)===n||near(n,norm(x)))};
const answer=q=>q.k==='mc'?q.o[0]:q.k==='fill'?q.a.map(a=>a[0]).join(', '):'';

/* ---------- small drawings ---------- */
const I='#1b1423',ic=(d,x='')=>`<svg viewBox="0 0 24 24" aria-hidden="true" ${x}>${d}</svg>`;
const st=(d,w=2.600)=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,fl=d=>`<path d="${d}" fill="currentColor" fill-rule="evenodd"/>`;
const ICON={
  story:ic(fl('M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM9.500 8.500v7l6-3.500z')),
  lesson:ic(fl('M12 6C9 4 6 3.500 2.500 4v14.500c3.500-.5 6.500 0 9.500 2 3-2 6-2.500 9.500-2V4C18 3.500 15 4 12 6zM11 8v9.500C9 16.500 7 16 4.700 16.200V6.200C7 6 9 6.700 11 8z')),
  round:ic(fl('M7 2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-1V7a2 2 0 0 0-2-2H5V4a2 2 0 0 1 2-2zM5 7h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM6 11v2.200h7V11zM6 15.500v2.200h5v-2.200z')),
  quiz:ic(fl('M12 1.800l3.100 6.600 7.200.9-5.300 5 1.400 7.200L12 17.900l-6.400 3.600L7 14.300l-5.300-5 7.200-.9z')),
  lab:ic(fl('M4.500 21.500l-2-2 9-9q-1.500-5 3-7.500l1 4 3 1.500 3-3q.8 5.500-5 7z')),
  ticket:ic(fl('M3 4h18v12H11l-5 5v-5H3z')),
  ports:ic(fl('M4 3h16v18h-4v-3H8v3H4zM7 6v2.500h10V6zM7 11.500V14h10v-2.500z')),
  check:ic(st('M5 12.500l5 5L19.500 7',4)),x:ic(st('M6 6l12 12M18 6L6 18',3)),
  play:ic(fl('M7 3.500v17l14-8.500z')),pause:ic(fl('M5.500 4h4.500v16H5.500zM14 4h4.500v16H14z')),
  snd:ic(fl('M3 9v6h4l6 5V4L7 9z')+st('M16.500 8.500q3 3.500 0 7M19 5.500q5.500 6.500 0 13',2.200)),mute:ic(fl('M3 9v6h4l6 5V4L7 9z')+st('M17 9.500l5 5M22 9.500l-5 5',2.400)),
  heart:'<path d="M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z"/>'};
// a chip with pins on both sides. The ring fills with the section's progress
const chip=(p,n,next)=>`<svg class="rm-chip" viewBox="0 0 88 88" aria-hidden="true"><g fill="#e9e4f2" stroke="${I}" stroke-width="3">${[20,34,48,62].map(y=>`<rect x="3" y="${y-1}" width="14" height="8" rx="2"/><rect x="71" y="${y-1}" width="14" height="8" rx="2"/>`).join('')}</g><rect x="11" y="9" width="66" height="70" rx="14" fill="${p>=1?'#ffc93c':'#3b3050'}" stroke="${I}" stroke-width="5"/><path d="M13.500 24V20q0-8.500 8.500-8.500h44q8.500 0 8.500 8.500v4z" fill="#fff" opacity="${p>=1?.45:.14}"/>${p>=1?`<circle cx="44" cy="46" r="21" fill="${I}"/><path d="M34 46.500l7.500 7.500L55 39.500" fill="none" stroke="#ffc93c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`
  :`<circle cx="44" cy="46" r="22" fill="${I}"/><circle cx="44" cy="46" r="22" fill="none" stroke="#6d5b8c" stroke-width="7"/>${p>0?`<circle cx="44" cy="46" r="22" fill="none" stroke="#ffc93c" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(p*138.200).toFixed(1)} 200" transform="rotate(-90 44 46)"/>`:''}${next?'<path d="M38.500 36.500l15 9.500-15 9.500z" fill="#ffc93c" stroke="#ffc93c" stroke-width="3" stroke-linejoin="round"/>':`<text x="44" y="51.500" text-anchor="middle" fill="#fff" font-family="Gabarito,sans-serif" font-weight="800" font-size="${n.length>3?14:16}">${n}</text>`}`}</svg>`;
// thin traces that leave a chip on its empty side, like copper on a board
const LEAD=['M0 60h44l26-26h120M0 74h70l18 18h200M0 88h34l30 30h90','M0 60h90l22-22h190M0 74h40l34 34h120M0 88h22l40 40h230','M0 60h30l34-34h230M0 74h120l20-20h90M0 88h60l24 24h70'],PAD=[[[196,34],[294,92],[160,118]],[[308,38],[200,108],[298,128]],[[300,26],[236,54],[160,112]]];
const lead=i=>`<svg class="rm-lead" viewBox="0 0 320 148" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"><path d="${LEAD[i%3]}"/>${PAD[i%3].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="6"/>`).join('')}</g></svg>`;
// loose parts beside the path on wide screens
const PART=[
  `<svg viewBox="0 0 90 40"><path d="M2 20h86" stroke="${I}" stroke-width="6"/><rect x="16" y="5" width="58" height="30" rx="9" fill="#fff6dc" stroke="${I}" stroke-width="5"/><path d="M31 7v26M44 7v26M58 7v26" stroke="${I}" stroke-width="6"/></svg>`,
  `<svg viewBox="0 0 70 70"><circle cx="35" cy="35" r="30" fill="#e9e4f2" stroke="${I}" stroke-width="5"/><path d="M20 11a28 28 0 0 0 0 48z" fill="#5b4a78"/><circle cx="35" cy="35" r="30" fill="none" stroke="${I}" stroke-width="5"/><path d="M42 35h12M48 29v12" stroke="${I}" stroke-width="5"/></svg>`,
  `<svg viewBox="0 0 100 62"><g fill="#e9e4f2" stroke="${I}" stroke-width="4">${[14,34,54,74].map(x=>`<path d="M${x} 3h11v56H${x}z"/>`).join('')}</g><rect x="4" y="13" width="92" height="36" rx="8" fill="#5b4a78" stroke="${I}" stroke-width="5"/><circle cx="17" cy="31" r="5" fill="#ffc93c"/></svg>`];

window.makePath=h=>{
  let root=null,map=null,pan=null,G=null,clip=null,back=null,muted=null,seen=null;
  const calm=matchMedia('(prefers-reduced-motion:reduce)'),S=()=>h.S(),PR=()=>{const s=S();return s.path||(s.path={})},LS=()=>{const s=S();return s.les||(s.les={})},MISS=()=>{const s=S();return s.pathMiss||(s.pathMiss={})};
  const exam=()=>+h.exam()||1,kc=(c,d)=>+c===1?+d:[0,2,1,5,4][d],gd=(c,d)=>+c===1?+d:+d+5,toonOf=id=>h.Toon&&h.Toon.get?h.Toon.get(id):null;
  const secs=d=>d<55?Math.max(5,Math.round(d/5)*5)+'-second':Math.max(1,Math.round(d/60))+'-minute';
  const KIND={lab:'Lab',ticket:'Ticket',ports:'Ports'},simInfo=id=>(h.sim&&h.sim.info&&h.sim.info(id))||{id,kind:'lab',t:'Practice',sub:''};

  /* ---------- the steps of a section, in order ---------- */
  function steps(c,s){
    const o=[],p=PR(),L=LS(),n=s.n,id='up-'+c+'-'+n,t=toonOf(id),k=NL(s),per=Math.ceil(s.cards.length/k);
    if(t)o.push({k:'story',key:id,id,tag:'Story',t:t.title||s.t,sub:'A '+secs(t.d||40)+' cartoon',done:!!L[id]});
    for(const l of window.LESSONS||[])if(+l.exam===+c&&l.s===n)o.push({k:'lesson',key:l.id,id:l.id,tag:'Lesson',t:l.title,sub:'Video, notes and 3 questions',done:!!L[l.id]});
    for(let i=0;i<k;i++){
      o.push({k:'round',key:c+'|'+n+'|'+i,i,tag:'Practice',t:'Practice round '+(i+1),sub:s.cards.slice(i*per,i*per+3).map(x=>x[0]).join(', ')||'Go over what you know',done:!!p[c+'|'+n+'|'+i]});
      for(const x of(h.sim&&h.sim.stops&&h.sim.stops(c,n,i))||[]){const f=simInfo(x),z=+(h.sim.done&&h.sim.done(x))||0;o.push({k:'sim',key:x,id:x,sk:f.kind,after:i+1,tag:KIND[f.kind]||'Lab',t:f.t,sub:f.sub||'',stars:z,done:z>0})}
    }
    const q=+p[c+'|'+n+'|q']||0;o.push({k:'quiz',key:c+'|'+n+'|q',tag:'Quiz',t:'Section quiz',sub:'10 questions, 3 lives',best:q,done:q>=80});
    return o}
  const pct=(c,s)=>{const a=steps(c,s).filter(x=>x.k!=='sim');return a.filter(x=>x.done).length/a.length};
  const skipped=x=>!!PR()['skip|'+x.key];
  // the next thing to do in an exam. A skipped cartoon comes round again at the end, a skipped sim stays on the map
  function todo(c){let late=null;for(const s of DATA(c))for(const x of steps(c,s))if(!x.done){if(!skipped(x))return{...x,s};if(x.k!=='sim'&&!late)late={...x,s}}return late}
  // what to offer after a step
  function after(c,n,key){
    const s=find(c,n),a=steps(c,s),at=a.findIndex(x=>x.key===key),open=x=>!x.done&&!skipped(x)&&x.key!==key,x=a.slice(at+1).find(open)||a.slice(0,at).find(open);
    if(x)return{label:'Next: '+x.t,go:()=>go(c,n,x)};
    const A=DATA(c),nx=A[A.indexOf(s)+1],on=nx&&{label:'Next section: '+nx.t,go:()=>sheet(c,nx.n)};
    if(!nx||nx.n.split('.')[0]!==n.split('.')[0]){const d=n.split('.')[0];if(h.fight&&!beaten(c,d))return{label:'Fight the chapter boss',go:()=>boss(c,d),alt:on}}
    return on||{label:'Back to the map',go:()=>leave()}}
  function go(c,n,x){
    if(x.k==='story')return story(c,n,x);
    if(x.k==='round')return startRound(c,n,x.i);
    if(x.k==='quiz')return startQuiz(c,n);
    const nx=after(c,n,x.key),opt={nextLabel:nx.label.replace(/^Next: /,'')};
    remember(c,n);const from=back,list=!!pan;drop();
    // the host has drawn a new map by the time this runs. No value means they went back without finishing
    opt.onDone=v=>{h.show('learn');back=from;if(v!=null)after(c,n,x.key).go();else if(list)sheet(c,n);else refocus()};
    if(x.k==='lesson')h.openLesson(x.id,opt);else h.openSim(x.id,opt)}
  const beaten=(c,d)=>!!(S().boss||{})[gd(c,d)];
  const who=(c,d)=>((h.BOSS||{})[gd(c,d)]||['Chapter boss'])[0];
  function boss(c,d){drop();h.fight(gd(c,d),{onDone(){h.show('learn');back=`[data-boss="${d}"]`;refocus()}})}

  /* ---------- the map ---------- */
  function hero(c,td){
    const wk=Object.values(MISS()).filter(x=>x.c==h.exam()).length,left=!td&&DATA(c).some(s=>steps(c,s).some(x=>!x.done)),e=document.createElement('section');e.className='rm-hero';
    const sub=!td?(left?'The stops you skipped are still on the map.':'Keep sharp with the boss fights and the mock exam.'):td.k==='sim'?'Try what you just learned with your own hands.':td.k==='round'?'New words, then quick questions.':td.sub+'.';
    e.innerHTML=`<div class="rm-hin"><p class="rm-hk">${td?`<b class="rm-tag">${esc(td.tag)}</b><span>${td.s.n} ${esc(td.s.t)}</span>`:`<b class="rm-tag">Core ${c}</b>`}</p><div class="rm-htx"><h2 class="rm-h1">${td?esc(td.t):'You finished Core '+c}</h2><p class="rm-hs">${esc(sub)}</p></div><div class="rm-hm">${h.mascot(td?gd(c,td.s.n[0]):3,td?'':'good')}</div><div class="rm-hb">${td?'<button class="rm-btn rm-ink" data-a="cont">Continue</button>':''}${td&&td.k==='sim'?'<button class="rm-btn" data-a="skip">Skip for now</button>':''}${wk?`<button class="rm-btn" data-a="weak">Fix ${plural(wk,'weak spot')}</button>`:''}</div></div>`;
    return e}
  const XS=[.22,.36,.64,.78,.64,.36];
  function board(c,td){
    return(window.COURSE||[]).filter(x=>+x.exam===+c).map((ch,di)=>{
      const d=ch.n,L=DATA(c).filter(s=>+s.n.split('.')[0]===+d),pts=[];let y=54,full=0;
      L.forEach((s,i)=>{const a=steps(c,s),m=a.filter(x=>x.k!=='sim'),p=m.filter(x=>x.done).length/m.length,x=XS[i%6];if(p>=1)full++;if(i)y+=pts[pts.length-1].q?106:126;
        pts.push({x,y,s,p,i,on:p>=1});a.filter(q=>q.k==='sim').forEach((q,j)=>{y+=j?80:92;const prev=pts[pts.length-1];prev.lit=a.some(r=>r.k==='round'&&r.i===q.after-1&&r.done);pts.push({x,y,q,s,on:p>=1})})});
      const bt=beaten(c,d);y+=148;pts.push({x:.5,y,boss:1});const H=y+124;
      const seg=pts.slice(1).map((p,i)=>{const a=pts[i],x1=a.x*100,x2=p.x*100,dy=p.y-a.y,on=p.q?a.lit:a.on,id=c+'.'+d+'.'+i;return{on,id,d:`M${x1} ${a.y}${x1===x2?'':`V${a.y+dy*(p.boss?.46:.42)}L${x2} ${p.y-dy*(p.boss?.44:.36)}`}V${p.y}`}});
      const fresh=seg.filter(g=>g.on&&seen&&!seen.has(g.id)).map(g=>g.id);
      const nodes=pts.map(o=>{
        const l=o.x>.5,at=`style="${l?`right:calc(${100-o.x*100}% - var(--hw));max-width:calc(${o.x*100}% + var(--hw))`:`left:calc(${o.x*100}% - var(--hw));max-width:calc(${100-o.x*100}% + var(--hw))`};top:${o.y}px"`;
        if(o.boss)return h.fight?`<button class="rm-boss ${bt?'rm-won':''}" style="top:${o.y}px" data-boss="${d}" aria-label="Chapter boss: ${esc(who(c,d))}, ${esc(ch.name)}${bt?', beaten':''}"><i>${h.mascot(gd(c,d),bt?'boss bad':'boss')}</i><span><em class="rm-tag">Chapter boss</em><b>${esc(who(c,d))}</b><small>${bt?'Beaten. Fight again any time':'Ten questions, eight hits to win'}</small></span></button>`:'';
        if(o.q){const q=o.q,nx=td&&td.key===q.key;return`<button class="rm-stop rm-${q.sk} ${l?'rm-l':''} ${q.done?'rm-dn':''} ${nx?'rm-next':''}" ${at} data-stop="${esc(q.key)}" data-sec="${o.s.n}" aria-label="${esc(q.tag+': '+q.t+(q.done?', done, '+q.stars+' of 3 stars':', after practice round '+q.after)+(nx?', next up':''))}"><i>${q.done?ICON.check:ICON[q.sk]||ICON.lab}</i><span><b>${esc(q.t)}</b><small>${q.done?q.tag+' done':q.tag+', after round '+q.after}</small></span></button>`}
        const s=o.s,p=o.p,nx=!!td&&td.s===s,P=Math.round(p*100);
        return`<div class="rm-ld ${l?'rm-l':''}" style="${l?'left':'right'}:calc(${l?o.x*100:100-o.x*100}% + 36px);top:${o.y}px">${lead(o.i+di)}</div><button class="rm-node ${l?'rm-l':''} ${nx&&td.k!=='sim'?'rm-next':''}" ${at} data-node="${s.n}" aria-label="${esc(`Section ${s.n}, ${s.t}, ${p>=1?'done':P+' percent done'}${nx?', next up':''}`)}">${chip(p,s.n,nx)}<span>${nx&&td.k!=='sim'?'<em class="rm-tag">Next up</em>':''}<b>${esc(s.t)}</b><small>${s.n}${p>=1?', done':p>0?', '+P+'% done':''}</small></span></button>`}).join('');
      let parts='';for(let k=0;k<Math.floor(H/210);k++){const side=k%2?'left':'right';parts+=`<i class="rm-part" style="${side}:calc(50% + ${330+(k*137+di*61)%230}px);top:${90+k*200+(k*53)%70}px;transform:rotate(${(k+di)%2*90}deg)">${PART[(k+di)%3]}</i>`}
      return`<section class="rm-band rm-d${kc(c,d)}" aria-label="${esc(ch.name)}">${parts}<header class="rm-bh"><img src="art/ch-${c}-${d}.webp" alt="" width="64" height="64"><div><h2>${esc(ch.name)}</h2><p>${ch.w}% of the exam. ${full} of ${L.length} sections done</p></div></header><div class="rm-path" style="height:${H}px"><svg class="rm-wire" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true">${seg.map(g=>`<path class="rm-w0" d="${g.d}"/>`).join('')}${seg.map(g=>`<path class="${g.on?'rm-w2':'rm-w1'} ${fresh.includes(g.id)?'rm-lit':''}" d="${g.d}"/>`).join('')}</svg>${nodes}</div></section>`+(seg.forEach(g=>g.on&&lit.add(g.id)),'')}).join('')}
  let lit=new Set();
  function render(){
    if(!root||!map)return;const c=exam(),td=todo(c),b=document.createElement('div');b.className='rm-board';lit=new Set();
    b.innerHTML=board(c,td);seen=lit;map.replaceChildren(hero(c,td),b)}
  function tapMap(e){
    const b=e.target.closest('button');if(!b)return;const c=exam(),a=b.dataset;
    if(a.a==='cont'){const t=todo(c);if(t){back='[data-a=cont]';go(c,t.s.n,t)}return}
    if(a.a==='skip'){const t=todo(c);if(t){PR()['skip|'+t.key]=1;h.save();render();const f=map.querySelector('[data-a=cont]');f&&f.focus({preventScroll:true})}return}
    if(a.a==='weak'){back='[data-a=weak],[data-a=cont]';return weak()}
    if(a.boss)return boss(c,a.boss);
    if(a.stop){const x=steps(c,find(c,a.sec)).find(x=>x.key===a.stop);back=`[data-stop="${a.stop}"]`;if(x)go(c,a.sec,x);return}
    if(a.node){back=`[data-node="${a.node}"]`;sheet(c,a.node)}}
  const remember=(c,n)=>{if(back!=='[data-a=cont]'&&!(back||'').includes('stop'))back=`[data-node="${n}"]`};
  function refocus(){const e=back&&map&&map.querySelector(back);if(e){e.focus({preventScroll:true});const r=e.getBoundingClientRect(),w=root.closest('.view'),v=w?w.getBoundingClientRect():{top:0,bottom:innerHeight};if(r.top<v.top+8||r.bottom>v.bottom-8)e.scrollIntoView({block:'center'})}}

  /* ---------- panels: one at a time, on top of everything ---------- */
  function stopClip(){if(!clip)return;const v=clip;clip=null;window.Usage?.end();try{v.pause()}catch(e){}v.remove()}
  function drop(){stopClip();G=null;if(pan){pan.remove();pan=null}if(map)map.inert=false}
  function leave(){drop();render();refocus()}
  function panel(cls,label,c,n){
    stopClip();const d=document.createElement('div');d.className='rm-panel '+cls+' rm-d'+kc(c,n[0]);d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',label);
    if(pan)pan.replaceWith(d);else root.append(d);pan=d;if(map)map.inert=true;fit();return d}
  // cover the page this map sits in but not the app's bottom bar, and stay above a phone's keyboard
  function fit(){
    if(!pan||!root)return;const w=root.closest('.view'),r=w?w.getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight,bottom:innerHeight},v=window.visualViewport,kb=v&&v.scale<1.05&&innerHeight-v.height>120,t=kb?Math.max(r.top,v.offsetTop):r.top,b=kb?Math.min(r.bottom,v.offsetTop+v.height):r.bottom;
    Object.assign(pan.style,{left:r.left+'px',top:t+'px',width:r.width+'px',height:b-t+'px'})}
  const $=s=>pan&&pan.querySelector(s),$$=s=>pan?[...pan.querySelectorAll(s)]:[];

  function sheet(c,n){
    const s=find(c,n),a=steps(c,s),nx=a.findIndex(x=>!x.done&&!skipped(x)),m=a.filter(x=>x.k!=='sim'),dn=m.filter(x=>x.done).length;if(!root)return;
    G=null;if(!back||!back.includes('cont'))back=`[data-node="${n}"]`;
    const p=panel('rm-over','Section '+n+', '+s.t,c,n);
    p.innerHTML=`<div class="rm-sheet"><header class="rm-sh">${chip(dn/m.length,n,false)}<div><h2 tabindex="-1" class="rm-h1">${esc(s.t)}</h2><p>Core ${c}, section ${n}. ${dn===m.length?'All done':dn+' of '+m.length+' steps done'}</p></div><button class="rm-x" data-a="quit" aria-label="Close">${ICON.x}</button></header><ol class="rm-steps">${a.map((x,j)=>`<li class="${x.done?'rm-dn':''} ${j===nx?'rm-now':''} ${x.k==='sim'?'rm-sim':''}"><button data-j="${j}" ${j===nx?'aria-current="step"':''}><i>${x.done?ICON.check:ICON[x.k==='sim'?x.sk:x.k]||ICON.lab}</i><span><b>${esc(x.t)}</b><small>${esc((x.k==='story'?'Story. ':x.k==='sim'?x.tag+'. ':'')+x.sub)}</small></span><em>${x.k==='quiz'&&x.best?'Best '+x.best+'%':x.k==='sim'&&x.done?x.stars+(x.stars===1?' star':' stars'):x.done?'Done':j===nx?'Start':''}</em></button></li>`).join('')}</ol></div>`;
    p.onclick=e=>{if(e.target===p||e.target.closest('[data-a=quit]'))return leave();const b=e.target.closest('[data-j]');if(b)go(c,n,a[b.dataset.j])};
    const f=$('.rm-now button')||$('.rm-steps button');f.focus({preventScroll:true});if(nx>3)f.scrollIntoView({block:'center'})}

  /* ---------- a cartoon in a 9:16 frame with its own controls ---------- */
  function tv(id,box,near){
    const v=h.Toon(id);clip=v;if(muted===null)muted=(S().set||{}).snd===false;let told=false;
    box.innerHTML=`<div class="rm-tv"><div class="rm-frame"><button class="rm-bigplay" aria-label="Play" hidden>${ICON.play}</button></div></div><div class="rm-ctl"><button data-v="pp" aria-label="Pause">${ICON.pause}</button><input type="range" min="0" max="1000" value="0" step="1" aria-label="Move through the video"><span>0:00</span><button data-v="snd"></button></div>`;
    const fr=box.querySelector('.rm-frame'),big=fr.firstChild,pp=box.querySelector('[data-v=pp]'),sn=box.querySelector('[data-v=snd]'),rg=box.querySelector('input'),tm=box.querySelector('.rm-ctl span'),mmss=t=>Math.floor(t/60)+':'+String(Math.floor(t)%60).padStart(2,'0'),D=()=>+v.duration||(toonOf(id)||{}).d||0;
    v.classList.add('rm-clip');fr.prepend(v);v.addEventListener('play',()=>window.Usage?.watch('l',id));v.addEventListener('timeupdate',()=>window.Usage?.at('l',id,v.currentTime,v.duration));
    const face=()=>{const off=v.paused||v.ended;pp.innerHTML=off?ICON.play:ICON.pause;pp.setAttribute('aria-label',off?'Play':'Pause');big.hidden=!off},
      sound=()=>{v.muted=muted;sn.innerHTML=muted?ICON.mute:ICON.snd;sn.setAttribute('aria-label',muted?'Turn sound on':'Turn sound off')},
      done=()=>{if(told||clip!==v)return;told=true;LS()[id]=LS()[id]||Date.now();h.save();near()},
      tick=()=>{if(clip!==v||!v.isConnected||!pan||!pan.getClientRects().length){try{v.pause()}catch(e){}return}const d=D();if(!d)return;rg.value=v.currentTime/d*1000;rg.style.setProperty('--w',Math.min(100,v.currentTime/d*100)+'%');rg.setAttribute('aria-valuetext',mmss(v.currentTime)+' of '+mmss(d));tm.textContent=mmss(v.currentTime)+' / '+mmss(d);if(d-v.currentTime<1.500)done()},
      play=()=>{let p;try{p=v.play()}catch(e){}if(p&&p.then)p.then(face,face);face()},toggle=()=>v.paused||v.ended?play():(v.pause(),face());
    v.addEventListener('timeupdate',tick);v.addEventListener('ended',()=>{done();face()});v.addEventListener('play',face);v.addEventListener('pause',face);v.addEventListener('loadedmetadata',tick);
    pp.onclick=toggle;fr.onclick=toggle;sn.onclick=()=>{muted=!muted;sound()};rg.oninput=()=>{const d=D();if(d){v.currentTime=rg.value/1000*d;tick()}};v.rmToggle=toggle;sound();tick();play()}

  const top=(extra='')=>`<div class="rm-top"><button class="rm-x" data-a="quit" aria-label="Close">${ICON.x}</button>${extra}</div>`;
  function story(c,n,x){
    const nx=after(c,n,x.key);remember(c,n);G=null;const p=panel('rm-play rm-film','Story: '+x.t,c,n);let near=false;
    p.innerHTML=top(`<p class="rm-kick"><b class="rm-tag">Story</b><span>${esc(x.t)}</span></p>`)+`<div class="rm-body rm-k-clip"></div><div class="rm-foot"><div class="rm-fin"><button class="rm-btn" data-a="next">Skip</button></div></div>`;
    p.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;if(a==='quit')return leave();if(a==='all')return sheet(c,n);if(a==='next'){if(!near){PR()['skip|'+x.key]=1;h.save()}after(c,n,x.key).go()}};
    tv(x.id,p.querySelector('.rm-body'),()=>{near=true;const f=$('.rm-fin');if(f){const had=f.contains(document.activeElement);f.innerHTML=`<button class="rm-btn" data-a="all">All steps</button><button class="rm-btn rm-pop" data-a="next">${esc(nx.label)}</button>`;if(had)f.lastChild.focus()}});
    p.querySelector('[data-a=next]').focus({preventScroll:true})}

  /* ---------- the practice player ---------- */
  // mode round: a missed question comes back once at the end. quiz: three lives. weak: old misses
  function startRound(c,n,i){
    const s=find(c,n),k=NL(s),cl=[];s.ideas.forEach((d,j)=>{const id='up-'+c+'-'+n+'-i'+j;if(j%k===i&&toonOf(id))cl.push({k:'clip',id,t:toonOf(id).title||d[0]})});
    run([...cl,...round(c,s,i)],{mode:'round',c,n,key:c+'|'+n+'|'+i,name:'Practice round '+(i+1),redo:()=>startRound(c,n,i)})}
  function startQuiz(c,n){run(mixed(c,find(c,n),10),{mode:'quiz',c,n,key:c+'|'+n+'|q',name:'Section quiz',redo:()=>startQuiz(c,n)})}
  function weak(){
    const M=MISS(),qs=[];let gone=0;
    for(const[id,x]of shuf(Object.entries(M))){if(qs.length>=15)break;const s=window.PLUS[x.c]&&find(x.c,x.n);let q=null;
      if(s){q=written(x.c,s).find(q=>q.id===id);if(!q)for(const d of s.cards){if(x.k==='mc'&&x.p===d[2])q=defQ(x.c,s,d);else if(x.k==='fill'&&x.p===d[2]+' ____')q=typeQ(x.c,s,d);else if(x.k==='mc'&&x.p===defQ(x.c,s,d,1).p)q=defQ(x.c,s,d,1);if(q)break}if(!q&&x.k==='match'&&s.cards.length>2)q=matchQ(x.c,s,shuf(s.cards).slice(0,5))}
      if(q){q.id=id;qs.push(q)}else{delete M[id];gone=1}}
    if(gone)h.save();if(!qs.length)return leave();run(qs,{mode:'weak',c:qs[0].c,n:qs[0].n,name:'Weak spots',redo:weak})}
  function run(qs,o){
    if(o.mode!=='weak')remember(o.c,o.n);
    G={qs,i:0,right:0,fixed:0,lives:3,wrong:[],xp:0,row:0,total:qs.filter(q=>q.k!=='clip'&&q.k!=='words').length,...o};
    const p=panel('rm-play',o.name,o.c,o.n);
    p.innerHTML=top(`<div class="rm-prog" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="100"><i></i></div>${o.mode==='quiz'?'<div class="rm-hearts" role="img"></div>':''}`)+'<div class="rm-body"></div><div class="rm-foot"><div class="rm-fb" role="status"></div><div class="rm-fin"><button class="rm-btn rm-pop" data-a="go">Check</button></div></div>';
    p.onclick=tapPlay;show()}
  function hearts(){const e=$('.rm-hearts');if(!e)return;e.setAttribute('aria-label',plural(G.lives,G.lives===1?'life':'live')+' left');e.innerHTML=[0,1,2].map(i=>`<svg viewBox="0 0 24 24" class="${i<G.lives?'':'rm-lost'}">${ICON.heart}</svg>`).join('')}
  function show(){
    if(G.i>=G.qs.length)return finish();stopClip();const q=G.qs[G.i],b=$('.rm-body'),go=$('[data-a=go]'),w=Math.round(G.i/G.qs.length*100);
    G.ans=null;G.checked=false;$('.rm-prog i').style.width=Math.max(3,w)+'%';$('.rm-prog').setAttribute('aria-valuenow',w);hearts();
    $('.rm-fb').replaceChildren();b.className='rm-body rm-k-'+q.k;b.scrollTop=0;b.oninput=null;pan.classList.toggle('rm-film',q.k==='clip');
    go.className='rm-btn rm-pop';go.hidden=q.k==='mc'||q.k==='match';go.textContent='Check';go.disabled=true;
    VIEW[q.k](q,b);
    if(q.k==='clip'||q.k==='words'){G.checked=true;go.disabled=false;if(q.k==='clip'){go.textContent='Skip';go.classList.remove('rm-pop')}else go.textContent='Got it'}
    const f=q.k==='clip'?go:b.querySelector('input:not([type=range])')||b.querySelector('.rm-q');f&&f.focus({preventScroll:true})}
  const kick=(q,t)=>`<p class="rm-kick"><b class="rm-tag">${esc(q.again?'One more try':t)}</b>${G.mode==='weak'?`<span>${q.n} ${esc(find(q.c,q.n).t)}</span>`:''}</p>`,ask=(t,x='')=>`<h2 class="rm-q ${t.length>95?'rm-long':''}" tabindex="-1">${x||esc(t)}</h2>`;
  const VIEW={
    clip(q,b){b.innerHTML=`<p class="rm-kick"><b class="rm-tag">Big idea</b><span>${esc(q.t)}</span></p><div class="rm-hold"></div>`;tv(q.id,b.lastChild,()=>{const g=$('[data-a=go]');if(g){g.textContent='Continue';g.classList.add('rm-pop')}})},
    words(q,b){b.innerHTML=kick(q,'New words')+ask('Read these once. You’ll use them next.')+`<dl class="rm-words">${q.cards.map(c=>`<div><dt>${esc(c[0])}${c[1]?` <small>${esc(c[1])}</small>`:''}</dt><dd>${esc(c[2])}</dd></div>`).join('')}</dl>`},
    mc(q,b){q.sh=q.fix?[...q.o].sort():shuf(q.o);b.innerHTML=kick(q,q.h||'Pick one')+ask(q.p)+`<div class="rm-ops ${q.sh.every(o=>o.length<13)?'rm-two':''}">${q.sh.map((o,i)=>`<button class="rm-op" data-pick="${i}"><kbd>${i+1}</kbd><span>${esc(o)}</span></button>`).join('')}</div>`},
    fill(q,b){b.innerHTML=kick(q,q.h||'Drag the missing words')+ask(q.p);const s=find(q.c,q.n),parts=q.p.split('____'),pool=[...(q.h?[]:s.q.filter(x=>x.k==='fill').flatMap(x=>x.a.map(a=>a[0]))),...s.cards.filter(d=>!(q.x||[]).includes(d[0])).map(d=>d[0].replace(/\s*\(.*\)/,''))];G.drop=window.Drop.make({q:$('.rm-q'),host:b,parts,ans:q.a,words:window.Drop.bank(q.a,q.d,pool),tap:h.sfx.tap,change:ready})},
    order(q,b){q.pool=shuf(q.steps.map((_,i)=>i));if(q.pool.every((x,i)=>x===i))q.pool.reverse();G.seq=[];b.innerHTML=kick(q,'Put the steps in order')+ask(q.p)+'<ol class="rm-slots"></ol><div class="rm-pool"></div>';drawOrder(q)},
    match(q,b){const L=shuf(q.pairs.map((_,i)=>i)),R=shuf(q.pairs.map((_,i)=>i));G.m={sel:null,done:0,bad:0};b.innerHTML=kick(q,'Tap one on each side')+ask(q.p)+`<div class="rm-pairs">${L.map((l,i)=>`<button data-s="0" data-i="${l}" aria-pressed="false">${esc(q.pairs[l][0])}</button><button data-s="1" data-i="${R[i]}" aria-pressed="false">${esc(q.pairs[R[i]][1])}</button>`).join('')}</div>`}};
  const ready=v=>{G.ans=v;$('[data-a=go]').disabled=v==null};
  function drawOrder(q){
    $('.rm-slots').innerHTML=q.steps.map((_,i)=>G.seq[i]!=null?`<li><button data-un="${i}" aria-label="${i+1}. ${esc(q.steps[G.seq[i]])}. Tap to take it out"><i>${i+1}</i><span>${esc(q.steps[G.seq[i]])}</span></button></li>`:`<li class="rm-gap"><i>${i+1}</i></li>`).join('');
    $('.rm-pool').innerHTML=q.pool.filter(i=>!G.seq.includes(i)).map(i=>`<button data-step="${i}">${esc(q.steps[i])}</button>`).join('');ready(G.seq.length===q.steps.length?G.seq:null)}
  function judge(q){if(q.k==='mc')return G.ans===q.o[0];if(q.k==='fill')return window.Drop.judge(q.p.split('____'),q.a,G.ans).every(Boolean);if(q.k==='order')return G.seq.every((x,i)=>q.steps[x]===q.steps[i]);return G.m.bad<2}
  function check(){
    const q=G.qs[G.i],ok=judge(q),redo=q.again,M=MISS();G.checked=true;if(!redo)window.Usage?.ask('R:'+q.id,ok);
    if(ok){G.row++;G.xp+=10;h.addXp(10);if(redo)G.fixed++;else G.right++;if(redo||G.mode==='weak')delete M[q.id];h.sfx.good(G.row)}
    else{G.row=0;if(!redo){G.wrong.push(q);M[q.id]={c:q.c,n:q.n,k:q.k,p:q.p};if(G.mode!=='quiz')G.qs.push({...q,again:1})}if(G.mode==='quiz')G.lives--;h.sfx.bad()}
    h.save();hearts();
    if(q.k==='mc')$$('.rm-op').forEach(b=>{const t=q.sh[b.dataset.pick];b.disabled=true;b.classList.add(t===q.o[0]?'rm-ok':t===G.ans?'rm-no':'rm-gone')});
    // a wrong order is replaced by the right one, with your own pick under each wrong row
    if(q.k==='order')$$('.rm-slots li').forEach((l,i)=>{const mine=q.steps[G.seq[i]],y=mine===q.steps[i];l.className=y?'rm-ok':'rm-no';l.innerHTML=`<i>${i+1}</i><span>${esc(q.steps[i])}${y?'':`<small>You had: ${esc(mine)}</small>`}</span>`});
    if(q.k==='fill')G.drop.show(G.ans);
    const over=G.mode==='quiz'&&G.lives<1,a=ok?'':q.k==='order'?'<p>The list now shows the right order.</p>':q.k==='fill'?'<p>The right words are in the sentence now.</p>':q.k==='match'?'<p>You found them all, with a few wrong tries.</p>':q.w?'':`<p>Answer: ${esc(answer(q))}</p>`,
      back=!ok&&!redo&&G.mode!=='quiz'?'<p class="rm-nx">This one comes back at the end.</p>':'';
    $('.rm-fb').innerHTML=`<div class="rm-why"><i class="${ok?'rm-ok':'rm-no'}">${ok?ICON.check:ICON.x}</i><div><b>${ok?['Correct','Nice work','That’s it'][Math.random()*3|0]:'Not quite'}</b>${a}${q.w?`<p>${esc(q.w)}</p>`:''}${back}</div></div>`;
    const g=$('[data-a=go]');g.hidden=false;g.disabled=false;g.textContent=over?'See the result':'Continue';g.focus({preventScroll:true});
    const e=$('.rm-op.rm-ok')||$('.rm-slots .rm-no');e&&e.scrollIntoView({block:'nearest'})}
  function next(){if(G.mode==='quiz'&&G.lives<1)return finish();G.i++;show()}
  function finish(){
    const g=G,p=g.total?Math.round(g.right/g.total*100):100,win=g.mode!=='quiz'||g.lives>0,P=PR();let head,msg,nx,re='Go again';stopClip();
    if(g.mode==='round'){P[g.key]=1;g.xp+=15;h.addXp(15);head='Round done';msg=!g.wrong.length?'No misses. Clean run.':g.fixed?`You fixed ${g.fixed} of ${plural(g.wrong.length,'miss').replace('misss','misses')} on the second try.`:'The ones you missed are saved in your weak spots.'}
    else if(g.mode==='quiz'){const best=win?p:0;P[g.key]=Math.max(+P[g.key]||0,best);head=win?'Quiz passed':'Not yet';msg=win?`You kept ${plural(g.lives,g.lives===1?'life':'live')}.`:'You lost all three lives. Look over the misses, then try again.'}
    else{const left=Object.values(MISS()).filter(x=>x.c==h.exam()).length;head=left?'Good work':'All fixed';msg=left?`${plural(left,'weak spot')} left to fix.`:'You have no weak spots left.';nx=left?{label:'Fix more',go:weak}:{label:'Back to the map',go:()=>leave()};re=''}
    h.save();h.hud&&h.hud();nx=nx||after(g.c,g.n,g.key);
    const main=win?nx:{label:'Try again',go:g.redo},two=win?(nx.alt||(re&&{label:re,go:g.redo})):nx,W=g.wrong;
    const e=panel('rm-play rm-end',head,g.c,g.n);G=null;
    e.innerHTML=top()+`<div class="rm-body"><div class="rm-mas">${h.mascot(gd(g.c,g.n[0]),win?'good':'boss good')}</div><h2 class="rm-big" tabindex="-1">${head}</h2><p class="rm-msg">${esc(msg)}</p><div class="rm-stats"><div><b>${g.mode==='quiz'?p+'%':g.right+'/'+g.total}</b>${g.mode==='quiz'?'score':'right first time'}</div><div><b>+${g.xp}</b>XP</div></div>${W.length&&g.mode!=='weak'?`<h3>Look over these</h3><ul class="rm-miss">${W.map(q=>`<li><b>${esc(q.p.replace(/\s*____$/,'').replace(/____/g,'…'))}</b>${q.k==='order'?`<ol>${q.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:q.k==='match'?q.pairs.map(x=>`<p>${esc(x[0])}: ${esc(x[1])}</p>`).join(''):`<p>${esc(answer(q))}</p>`}${q.w?`<p>${esc(q.w)}</p>`:''}</li>`).join('')}</ul>`:''}</div><div class="rm-foot"><div class="rm-fin">${two?`<button class="rm-btn" data-a="two">${esc(two.label)}</button>`:''}<button class="rm-btn rm-pop" data-a="main">${esc(main.label)}</button></div>${g.mode==='weak'?'':'<button class="rm-lnk" data-a="all">All steps</button>'}</div>`;
    e.onclick=x=>{const b=x.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;if(a==='quit')leave();else if(a==='all')sheet(g.c,g.n);else(a==='two'?two:main).go()};
    if(win){h.sfx.win();if(!calm.matches)h.burst(60,.5,.3)}else h.sfx.bad();$('[data-a=main]').focus({preventScroll:true})}
  function tapPlay(e){
    const b=e.target.closest('button');if(!b||!G)return;const a=b.dataset,q=G.qs[G.i];
    if(a.a==='quit')return leave();if(a.a==='go')return G.checked?next():check();if(G.checked)return;
    if(a.pick!=null){G.ans=q.sh[a.pick];return check()}
    if(a.step!=null){G.seq.push(+a.step);h.sfx.tap();drawOrder(q);const f=$('.rm-pool button')||$('[data-a=go]');return f.focus({preventScroll:true})}
    if(a.un!=null){G.seq.splice(+a.un,1);h.sfx.tap();drawOrder(q);const f=$('.rm-pool button');return f&&f.focus({preventScroll:true})}
    if(a.s!=null){const m=G.m,sel=(x,v)=>{x.classList.toggle('rm-sel',v);x.setAttribute('aria-pressed',v)};if(b.classList.contains('rm-ok'))return;
      if(!m.sel||m.sel.dataset.s===a.s){m.sel&&sel(m.sel,false);if(m.sel===b){m.sel=null;return}m.sel=b;sel(b,true);return h.sfx.tap()}
      const x=m.sel;m.sel=null;sel(x,false);
      if(x.dataset.i===a.i||q.pairs[x.dataset.i][a.s]===q.pairs[a.i][a.s]){[x,b].forEach(y=>{y.classList.add('rm-ok');y.disabled=true});if(++m.done===q.pairs.length){ready(1);check()}else{h.sfx.tap();const f=$('.rm-pairs button:not(:disabled)');f&&f.focus({preventScroll:true})}}
      else{m.bad++;h.sfx.bad();[x,b].forEach(y=>y.classList.add('rm-no','rm-shake'));setTimeout(()=>[x,b].forEach(y=>y.classList.remove('rm-no','rm-shake')),450)}}}

  function keys(e){
    if(!pan||!pan.isConnected||!pan.getClientRects().length||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target,typing=t.tagName==='INPUT'&&t.type!=='range';
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();return leave()}
    if(e.key==='Tab'){const f=$$('button:not(:disabled):not([hidden]),input:not(:disabled)').filter(x=>x.getClientRects().length),i=f.indexOf(document.activeElement);if(!f.length)return;if(!pan.contains(document.activeElement)||(e.shiftKey?i===0:i===f.length-1)){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}return}
    if(e.key===' '&&clip&&clip.rmToggle&&t.tagName!=='BUTTON'){e.preventDefault();return clip.rmToggle()}
    if(e.key==='Enter'&&t.tagName!=='BUTTON'){e.preventDefault();e.stopPropagation();const g=$('[data-a=go],[data-a=main],[data-a=next]');if(!e.repeat&&g&&!g.disabled&&!g.hidden)g.click();return}
    if(e.key==='Enter'&&e.repeat)return e.preventDefault();
    if(/^[1-9]$/.test(e.key)&&!typing){e.stopPropagation();if(G&&!G.checked){const b=$$('.rm-op,.rm-pool button,.dpool .dchip')[e.key-1];b&&b.click()}}}
  document.addEventListener('keydown',keys,true);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&clip)try{clip.pause()}catch(e){}});
  addEventListener('pagehide',()=>{if(clip)try{clip.pause()}catch(e){}});
  addEventListener('resize',fit);if(window.visualViewport){visualViewport.addEventListener('resize',fit);visualViewport.addEventListener('scroll',fit)}

  return{
    // draw the map in root. Call it again whenever the page is shown, or after the exam changes
    mount(el){if(!el)return;if(root!==el||!map||map.parentNode!==el){drop();root=el;root.classList.add('path-root');map=document.createElement('div');map.className='rm-map';map.onclick=tapMap;root.replaceChildren(map)}if(!pan)render()},
    next(c){const t=todo(c);return t&&{n:t.s.n,s:t.s.t,t:t.t}},
    openSection(c,n){if(root&&window.PLUS[c]&&find(c,n)){back=null;sheet(+c,n)}},
    // stop everything and take any panel away. The map stays
    close(){const had=!!pan;drop();if(had&&root.getClientRects().length)render()}}};
})();
