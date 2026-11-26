document.documentElement.classList.add('js');
const $=s=>document.querySelectorAll(s),h=document.querySelector('header'),bar=document.querySelector('.bar');
$('.split-h').forEach(e=>{e.innerHTML=e.innerHTML.trim().split('|').map((t,i)=>`<span class="ln" style="--d:${i*.12}s"><span>${t}</span></span>`).join('')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);e.target.querySelectorAll('[data-n]').forEach(c=>{const n=+c.dataset.n,t=performance.now();(function f(x){const p=Math.min((x-t)/1800,1);c.textContent=Math.round(n*(1-Math.pow(1-p,3)))+(c.dataset.s||'');if(p<1)requestAnimationFrame(f)})(t)})}}),{threshold:0,rootMargin:'0px 0px -8% 0px'});
$('.rv,.clip,.steps,.split-h,.stats').forEach(e=>io.observe(e));
addEventListener('scroll',()=>{h.classList.toggle('s',scrollY>40);bar.style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%';
$('[data-p]').forEach(e=>e.style.transform=`translateY(${scrollY*e.dataset.p}px)`)},{passive:true});
document.querySelector('.burger').onclick=()=>document.querySelector('nav').classList.toggle('o');
$('.chips button').forEach(b=>b.onclick=()=>{$('.chips button').forEach(x=>x.classList.remove('on'));b.classList.add('on');$('.mas .ph').forEach(p=>p.style.display=(b.dataset.f==='all'||p.dataset.c===b.dataset.f)?'':'none')});
const q=[...$('.qs blockquote')],d=[...$('.dots button')];let k=0;const go=i=>{k=i;q.forEach((x,j)=>x.classList.toggle('on',j===i));d.forEach((x,j)=>x.classList.toggle('on',j===i))};
if(q.length){go(0);d.forEach((b,i)=>b.onclick=()=>go(i));setInterval(()=>go((k+1)%q.length),5500)}

setTimeout(()=>$('.rv,.clip,.steps,.split-h').forEach(e=>e.classList.add('in')),4500);
