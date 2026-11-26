const h=document.querySelector('header');addEventListener('scroll',()=>h.classList.toggle('s',scrollY>40));
document.querySelector('.burger').onclick=()=>document.querySelector('nav').classList.toggle('o');
document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.chips button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
document.querySelectorAll('.mas .ph').forEach(p=>p.style.display=(b.dataset.f==='all'||p.dataset.c===b.dataset.f)?'':'none')});
