// Turns plus.js into feed cards: flashcards for both exams, and the questions, tickets and true or false cards Core 2 needs.
// Every id comes from the exam, the section and the words on the card. Never change how hash() works, or people lose their progress.
// A question that was reworded keeps its first id in uid.
(()=>{
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim(),had=new Set(window.CARDS.map(c=>norm(c.q||'')));
const out={1:[],2:[]},cap=s=>s[0].toUpperCase()+s.slice(1);
for(const x of[1,2])for(const s of window.PLUS[x]){const L=out[x],id=(k,t)=>`u${x}-${s.n}-${k}${hash(t)}`,add=c=>{if(!L.some(o=>o.id===c.id))L.push({s:s.n,x,up:1,...c})};
  for(const[t,long,m,not]of s.cards)add({id:id('t',t),k:'term',q:m,a:t,long:long||'',...(not?.length?{not}:{})});
  for(const q of s.q){if(q.og||had.has(norm(q.p||''))||had.has(norm((q.p||'').replace(/^[^?]*\? /,''))))continue;
    if(q.k==='mc')add({id:q.uid||id('q',q.p+q.o[0]),k:'quiz',q:q.p,o:q.o,a:0,w:q.w||''});
    else if(x===2&&q.k==='match')add({id:id('m',q.pairs.join()),k:'match',q:q.p||'Match them up',p:q.pairs,w:q.w||''});
    else if(x===2&&q.k==='order')add({id:id('o',q.steps.join()),k:'order',q:q.p,i:q.steps,w:q.w||''});
    else if(x===2&&q.k==='fill'){let n=0;add({id:id('f',q.p),k:'fill',t:'Fill the blank',d:q.d,q:q.p.replace(/_{2,}/g,()=>'['+(q.a[n++]||[''])[0]+']'),w:q.w||''})}}
  // true or false, Core 2 only: every fourth term, half of them with a neighbour's meaning
  if(x===2)s.cards.filter(d=>!d[3]).forEach(([t,,m],i,A)=>{if(i%4!==1)return;const o=A[(i+({BEC:3,SPICE:3,'Full format':3}[t]||2))%A.length],yes=parseInt(hash(t),36)%2===0||o[0]===t;add({id:id('s',t),k:'swipe',q:`${t}: ${yes?m:o[2]}`,a:yes,w:yes?'':`${t}: ${m}. What the card describes is ${o[0]}.`})})}
for(const t of window.TICKETS){const f=t.st[0],i=f.o.findIndex(o=>o[2]);out[t.c].push({id:'u-tk-'+t.id,x:+t.c,up:1,s:t.s,k:'ticket',who:t.who,q:(/^You,/.test(t.who)?t.say:'“'+t.say+'”')+' '+f.p,o:f.o.map(o=>o[0]),a:i,w:f.o[i][1]})}
// a flashcard as a pick-one question, for the practice exams
const pool={};window.PLUSDECK={cards:out,hash,ask(c){if(c.k!=='term')return c;const L=pool[c.x+c.s]=pool[c.x+c.s]||out[c.x].filter(o=>o.k==='term'&&o.s===c.s),M=L.length>4?L:out[c.x].filter(o=>o.k==='term'&&o.s[0]===c.s[0]);const o=[];for(const n of M.filter(m=>m!==c&&!c.not?.includes(m.a)&&!m.not?.includes(c.a)).map(m=>[Math.random(),m.a]).sort((a,b)=>a[0]-b[0]))if(o.length<3&&n[1]!==c.a)o.push(n[1]);return{id:c.id,s:c.s,x:c.x,k:'quiz',q:'Which term is this? '+c.q,o:[c.a,...o],a:0,w:c.long?c.a+' is '+c.long+'.':''}}};
})();
