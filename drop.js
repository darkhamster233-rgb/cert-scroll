// Drag the missing words into a sentence. Used by the feed and the road map. Looks live in index.html.
// Drag a word into a gap, or tap it to fill the next gap. Tap or drag a placed word to take it out.
(()=>{'use strict';
const low=s=>String(s).toLowerCase().replace(/[^a-z0-9.+-]+/g,' ').trim(),shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},num=s=>/^[\d.,]+$/.test(s);
// wrong words to go with the right ones: written ones first, then others from the same section, numbers with numbers
function bank(ans,own,pool){const right=ans.map(a=>a[0]),used=new Set(ans.flat().map(low)),want=right.length>2?1:right.length>1?2:3,out=[],take=x=>{x=String(x);if(out.length<want&&x&&!used.has(low(x))){used.add(low(x));out.push(x)}};
  (own||[]).forEach(take);const n=right.filter(num);
  if(n.length===right.length){shuf(pool.filter(num)).slice(0,1).forEach(take);for(const r of n){const v=+r.replace(/,/g,'');[v*2,v/2,v+1,v+2].filter(x=>x>0&&(Number.isInteger(x)||!Number.isInteger(v))).forEach(x=>take(+x.toFixed(2)))}}
  else shuf(pool.filter(x=>!num(x)&&x.length<30)).sort((a,b)=>Math.abs(a.length-right[0].length)-Math.abs(b.length-right[0].length)).slice(0,want+3).forEach(take);
  return shuf([...right,...out])}
// gaps in a plain list, like "2.4, 5 and 6", can be filled in any order
function judge(parts,ans,v){const ok=v.map((x,i)=>ans[i].some(a=>low(a)===low(x))),free=!/in order/i.test(parts.join(' '));
  if(free)for(let i=0;i<ans.length;){let j=i;while(j+1<ans.length&&/^\s*(,|,?\s*(and|or)|times)\s*$/.test(parts[j+1]))j++;
    if(j>i){const left=[];for(let k=i;k<=j;k++)left.push(k);for(let k=i;k<=j;k++){const h=left.findIndex(m=>ans[m].some(a=>low(a)===low(v[k])));ok[k]=h>=0;if(h>=0)left.splice(h,1)}}i=j+1}
  return ok}
// q: the heading that gets the sentence. host: where the words go. change(values or null) runs after every move
// flick(1 or -1): a quick swipe up or down that started on a word and didn't end at a gap. The feed turns the page with it
function make({q,host,parts,ans,words,change,tap,flick}){
  const gaps=[],pool=document.createElement('div'),chips=words.map((w,i)=>{const b=document.createElement('button');b.type='button';b.className='dchip';b.textContent=w;b.dataset.w=i;return b});let locked=false,skip=0;
  pool.className='dpool';pool.append(...chips);q.textContent='';parts.forEach((t,i)=>{if(i){const g=document.createElement('span');g.className='dgap';g.dataset.g=i-1;gaps.push(g);q.append(g)}q.append(t)});host.append(pool);
  const at=g=>g.querySelector('.dchip'),vals=()=>gaps.map(g=>at(g)?.textContent??null);
  const tell=()=>{gaps.forEach((g,i)=>{const c=at(g);if(c)c.setAttribute('aria-label',c.textContent+', in gap '+(i+1)+'. Tap to take it out');});chips.forEach(c=>{if(c.parentNode===pool)c.removeAttribute('aria-label')});const v=vals();change(v.every(x=>x!==null)?v:null)};
  const put=(c,g)=>{const from=c.parentNode,old=g&&at(g);if(g===from)return;if(g){if(old&&old!==c)(from.classList.contains('dgap')?from:pool).append(old);g.append(c)}else pool.append(c);tap?.();tell()};
  chips.forEach(c=>{let s=null,over=null;
    const end=e=>{if(!s)return;const moved=s.moved,x=e.clientX-s.x,y=e.clientY-s.y,fast=e.type==='pointerup'&&e.pointerType!=='mouse'&&!over&&Date.now()-s.t<450&&Math.abs(y)>70&&Math.abs(y)>1.5*Math.abs(x);s=null;c.classList.remove('dheld');c.style.transform='';over?.classList.remove('dover');if(moved){skip=Date.now();if(fast&&flick)flick(y<0?1:-1);else if(e.type==='pointerup')put(c,over)}over=null};
    c.onpointerdown=e=>{if(locked||e.button)return;s={x:e.clientX,y:e.clientY,t:Date.now(),moved:false}};
    c.onpointermove=e=>{if(!s||locked)return;const x=e.clientX-s.x,y=e.clientY-s.y;if(!s.moved){if(Math.hypot(x,y)<7)return;s.moved=true;c.classList.add('dheld');try{c.setPointerCapture(e.pointerId)}catch{}}
      c.style.transform=`translate(${x}px,${y}px) rotate(-3deg)`;let best=null,d=70;for(const g of gaps){const r=g.getBoundingClientRect(),h=Math.hypot(Math.max(r.left-e.clientX,0,e.clientX-r.right),Math.max(r.top-e.clientY,0,e.clientY-r.bottom));if(h<d){d=h;best=g}}if(best!==over){over?.classList.remove('dover');over=best;over?.classList.add('dover')}};
    c.onpointerup=end;c.onpointercancel=end;c.ondragstart=()=>false;
    c.onclick=e=>{if(locked||Date.now()-skip<350)return;if(c.parentNode===pool){const g=gaps.find(g=>!at(g));if(g)put(c,g);if(!locked&&!e.detail&&gaps.some(g=>!at(g)))pool.querySelector('.dchip')?.focus({preventScroll:true})}else{put(c,null);c.focus({preventScroll:true})}}});
  // shows which gaps were right, and writes the right word into the others
  return{show(v=vals()){locked=true;const ok=judge(parts,ans,v);gaps.forEach((g,i)=>{const c=at(g);if(c){c.disabled=true;c.classList.add(ok[i]?'ok':'no')}if(!ok[i]){const b=document.createElement('b');b.className='dfix';b.textContent=ans[i][0];g.append(b)}});chips.forEach(c=>{c.disabled=true;if(c.parentNode===pool)c.classList.add('gone')});return ok.every(Boolean)}}}
window.Drop={bank,judge,make};
})();
