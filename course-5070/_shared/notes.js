/* Catalyze Academy · O Level 5070 interactive notes · shared engine
   Builds the table of contents, progress ticks, worked-example steppers, quick checks and the quiz.
   Works offline from file://. Progress is saved in localStorage when the browser allows it. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const KEY='catalyze-notes:'+(document.body.dataset.page||location.pathname);

/* ---------- number formatting ---------- */
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
function fmt(x,sf=3){if(!isFinite(x))return '—';if(x===0)return '0';const e=Math.floor(Math.log10(Math.abs(x)));
  if(e>=6||e<=-4){const m=x/Math.pow(10,e);return Number(m.toPrecision(sf)).toFixed(sf-1)+' × 10'+String(e).split('').map(c=>SUP[c]).join('')}
  const r=Number(x.toPrecision(sf));const dp=Math.max(0,sf-1-e);return r.toFixed(dp)}
function trim(x,sf=3){if(!isFinite(x))return '—';const s=fmt(x,sf);return s.includes('×')?s:String(Number(s))}

/* ---------- table of contents + progress ---------- */
const secs=$$('main section[id]');
const toc=$('#nt-toc-list');
let done=new Set(store.get(KEY,[]));
function save(){store.set(KEY,[...done]);paint()}
function paint(){
  secs.forEach(s=>{const li=toc&&toc.querySelector(`li[data-for="${s.id}"]`);if(li)li.classList.toggle('done',done.has(s.id));const b=s.querySelector('.nt-done button');if(b){b.classList.toggle('on',done.has(s.id));b.textContent=done.has(s.id)?'✓ Done':'Mark as done'}});
  const n=secs.filter(s=>done.has(s.id)).length,p=secs.length?Math.round(100*n/secs.length):0;
  $$('.nt-meter-i').forEach(i=>i.style.width=p+'%');$$('.nt-meter-t').forEach(t=>t.textContent=`${n} of ${secs.length} sections done`);
  $$('.nt-pct').forEach(t=>t.innerHTML=`<b>${p}%</b> done`);
}
if(toc){
  toc.innerHTML=secs.map(s=>{const h=s.querySelector('h2');const t=s.dataset.toc||(h?h.textContent:s.id);
    const subs=$$('h3[id]',s).map(h3=>`<li class="sub" data-sub="${h3.id}"><a href="#${h3.id}">${h3.dataset.toc||h3.textContent}</a></li>`).join('');
    return `<li data-for="${s.id}"><a href="#${s.id}"><span class="tk"></span><span>${t}</span></a></li>${subs}`}).join('');
}
secs.forEach(s=>{if(s.dataset.nodone!==undefined)return;const d=document.createElement('div');d.className='nt-done';d.innerHTML='<button type="button">Mark as done</button>';s.appendChild(d);
  d.firstChild.onclick=()=>{done.has(s.id)?done.delete(s.id):done.add(s.id);save()}});
/* a section ticks itself once its end has been on screen */
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const s=e.target.closest('section');if(s&&!done.has(s.id)){done.add(s.id);save()}}}),{threshold:1});
  secs.forEach(s=>{const end=s.querySelector('.nt-done');if(end)io.observe(end)});
  const links=()=>toc?$$('a',toc):[];
  const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id=e.target.id;links().forEach(a=>a.classList.toggle('cur',a.getAttribute('href')==='#'+id))}}),{rootMargin:'-90px 0px -70% 0px'});
  secs.forEach(s=>io2.observe(s));$$('main h3[id]').forEach(h=>io2.observe(h));
}
const rs=$('.nt-toc .reset');if(rs)rs.onclick=()=>{done=new Set();save()};
paint();

/* reading bar */
const bar=$('.nt-prog');
if(bar)addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(100*h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight))+'%'},{passive:true});

/* mobile drawer */
const menu=$('.nt-menu'),tocBox=$('.nt-toc');
if(menu&&tocBox){menu.onclick=()=>tocBox.classList.toggle('open');tocBox.addEventListener('click',e=>{if(e.target.closest('a'))tocBox.classList.remove('open')})}

/* ---------- worked examples: one step at a time ---------- */
$$('.nt-we').forEach(we=>{const st=$$('.nt-step',we);st.forEach((s,i)=>{s.dataset.n=s.classList.contains('ans')?'✓':i+1});
  const ctl=document.createElement('div');ctl.className='ctl';ctl.innerHTML='<button class="nt-btn pri" type="button">Show next step</button><button class="nt-btn" type="button">Show all</button><button class="nt-btn" type="button">Hide</button>';
  we.appendChild(ctl);const [nx,al,hd]=$$('button',ctl);
  const upd=()=>{const k=st.filter(s=>s.classList.contains('on')).length;nx.disabled=k===st.length;nx.textContent=k?'Show next step':'Start'};
  nx.onclick=()=>{const s=st.find(s=>!s.classList.contains('on'));if(s)s.classList.add('on');upd()};
  al.onclick=()=>{st.forEach(s=>s.classList.add('on'));upd()};hd.onclick=()=>{st.forEach(s=>s.classList.remove('on'));upd()};upd()});

/* ---------- quick checks ---------- */
$$('.nt-check').forEach(c=>{const b=document.createElement('button');b.className='nt-btn';b.type='button';b.textContent='Show answer';c.insertBefore(b,c.querySelector('.nt-ans'));
  b.onclick=()=>{c.classList.toggle('open');b.textContent=c.classList.contains('open')?'Hide answer':'Show answer'}});

/* ---------- quiz ---------- */
function quiz(host,data){
  let score=0,answered=0;const N=data.length;
  host.innerHTML=data.map((q,i)=>{
    const head=`<p><span class="qn">Q${i+1}</span>${q.q}</p>`;
    if(q.o)return `<div class="qq" data-i="${i}">${head}<div class="opts">${q.o.map((o,j)=>`<button type="button" class="opt" data-j="${j}"><b>${'ABCD'[j]}</b><span>${o}</span></button>`).join('')}</div><div class="fb"></div></div>`;
    return `<div class="qq" data-i="${i}">${head}<div class="num"><input type="text" inputmode="decimal" aria-label="Your answer to question ${i+1}" placeholder="your answer"><span class="u">${q.unit||''}</span><button type="button" class="nt-btn pri">Check</button></div><div class="fb"></div></div>`}).join('')+
    `<div class="nt-score"><span>Score: <b class="sc">0</b> / ${N} · <span class="an">0</span> answered</span><button type="button" class="nt-btn">Try again</button></div>`+
    `<div class="nt-key-print"><h3>Answers</h3><ol>${data.map(q=>`<li>${q.o?'ABCD'[q.a]+' ('+q.o[q.a]+')':q.ans+(q.unit?' '+q.unit:'')}</li>`).join('')}</ol></div>`;
  const upd=()=>{$('.sc',host).textContent=score;$('.an',host).textContent=answered};
  const mark=(box,ok,q)=>{if(box.dataset.done)return;box.dataset.done=1;answered++;if(ok)score++;const fb=$('.fb',box);fb.className='fb '+(ok?'ok':'no');fb.innerHTML=(ok?'<b>Correct.</b> ':'<b>Not quite.</b> ')+(q.x||'');upd()};
  $$('.qq',host).forEach(box=>{const q=data[+box.dataset.i];
    if(q.o)$$('.opt',box).forEach(b=>b.onclick=()=>{if(box.dataset.done)return;const j=+b.dataset.j;b.classList.add(j===q.a?'right':'wrong');$$('.opt',box)[q.a].classList.add('right');mark(box,j===q.a,q)});
    else{const inp=$('input',box),go=$('button',box);const chk=()=>{const v=parseFloat(String(inp.value).replace(/[^0-9.eE+-]/g,''));if(!isFinite(v))return;const tol=q.tol!==undefined?q.tol:0.01;const ok=Math.abs(v-q.ans)<=Math.abs(q.ans)*tol+1e-12;
      inp.style.borderColor=ok?'var(--ok)':'var(--bad)';if(!ok)$('.fb',box).dataset.a=1;mark(box,ok,{x:(ok?'':'The answer is <b>'+q.ans+(q.unit?' '+q.unit:'')+'</b>. ')+(q.x||'')})};
      go.onclick=chk;inp.addEventListener('keydown',e=>{if(e.key==='Enter')chk()})}});
  $('.nt-score .nt-btn',host).onclick=()=>quiz(host,data);
}
$$('[data-quiz]').forEach(h=>{const src=document.getElementById(h.dataset.quiz);if(src)quiz(h,JSON.parse(src.textContent))});

window.NT={$,$$,fmt,trim,store};
})();
