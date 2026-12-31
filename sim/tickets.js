// Help desk tickets: a chat with one person. Words come from window.TICKETS in plus.js.
(()=>{
const K=window.SIMKIT,{$,esc,shuf}=K;
K.ticket=id=>{const t=window.TICKETS.find(x=>x.id==id),who=K.whoOf(t.who),st=t.st.map(s=>({p:s.p,o:shuf(s.o),x:[]}));let i=0,miss=0,mood='worry',log=`<div class="them">${esc(t.say)}</div>`;
 const draw=()=>{const s=st[i];K.open(`${K.top('','',i/st.length*100)}<div class="tick"><aside class="who">${K.bust(who,mood)}<b>${esc(t.who)}</b></aside><div class="chat"><h1>${esc(t.t)}</h1><div class="msg" aria-live="polite">${log}</div><div id="tk"><p class="ask">${esc(s.p)}</p>${s.o.map((o,j)=>`<button class="opt" data-j="${j}" ${s.x.includes(j)?'disabled':''}><kbd>${j+1}</kbd><span>${esc(o[0])}</span></button>`).join('')}</div></div></div>`);
  $('#tk').onclick=e=>{const b=e.target.closest('[data-j]');if(!b||b.disabled)return;const j=+b.dataset.j,o=s.o[j];if(o[2]){K.beep(1);mood='hi';log+=`<div class="me">${esc(o[0])}</div><p class="tip g">${esc(o[1])}</p>`;i++;if(i>=st.length)return end()}else{K.beep(0);miss++;mood='worry';s.x.push(j);log+=`<p class="tip b"><b>${esc(o[0])}</b> ${esc(o[1])}</p>`}
   draw();const p=$('#tk').parentNode.parentNode.parentNode,a=$('.msg').lastElementChild;p.scrollTop=Math.min(p.scrollHeight,a.offsetTop-70);$('#tk .opt:not(:disabled)')?.focus({preventScroll:true})};
  if(!i&&!miss)$('#tk .opt').focus({preventScroll:true})};
 const end=()=>{const n=miss?miss<3?2:1:3;K.win({n,title:'Ticket closed',line:miss?`${miss} wrong ${miss>1?'turns':'turn'}.`:'Right every time.',pts:15+n*5,why:`<ol class="wl">${t.st.map(s=>{const o=s.o.find(x=>x[2]);return `<li><b>${esc(o[0])}</b> ${esc(o[1])}</li>`}).join('')}</ol>`,who:K.bust(who,'happy')})};
 draw()};
})();
