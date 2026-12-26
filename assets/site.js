var yr=document.getElementById('y');if(yr)yr.textContent=new Date().getFullYear();
// Contact form: sent to the inbox through FormSubmit, with an email-app fallback
var form=document.getElementById('f');
if(form)form.addEventListener('submit',function(ev){
  ev.preventDefault();
  var f=ev.target,note=document.getElementById('note'),btn=f.querySelector('button[type=submit]');
  if(!f.elements.name.value.trim()||!f.phone.value.trim()||!/\S+@\S+\.\S+/.test(f.email.value)){
    note.textContent='Please add your name, phone number and a valid email.';return;}
  var data={name:f.elements.name.value,phone:f.phone.value,email:f.email.value,'project type':f.type.value,message:f.message.value,_honey:f._honey.value,_subject:'New project enquiry',_template:'table'};
  function fail(){
    var body='Name: '+data.name+'\nPhone: '+data.phone+'\nEmail: '+data.email+'\nType: '+f.type.value+'\n\n'+data.message;
    note.textContent='Sorry, that did not send. ';
    var a=document.createElement('a');a.textContent='Email us instead';
    a.href='mailto:contact@allflurish.com?subject='+encodeURIComponent('New project enquiry')+'&body='+encodeURIComponent(body);
    note.appendChild(a);
  }
  btn.disabled=true;note.textContent='Sending...';
  fetch('https://formsubmit.co/ajax/contact@allflurish.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)})
    .then(function(r){return r.json();})
    .then(function(j){
      if(String(j.success)!=='true')return fail();
      f.reset();note.textContent='Thank you. Your details have been sent.';
    })
    .catch(fail)
    .then(function(){btn.disabled=false;});
});
// Testimonials carousel: native scroll-snap (swipe, trackpad, keys) + buttons, dots, autoplay
(function(){
  if(!document.getElementById('slides'))return;
  var sec=document.getElementById('testimonials'),
      tr=document.getElementById('slides'),
      sl=[].slice.call(tr.querySelectorAll('.slide')),
      c=document.getElementById('count'),dots=document.getElementById('dots'),
      rm=matchMedia('(prefers-reduced-motion: reduce)').matches,i=0,timer=null,paused=false;
  if(sl.length<2){sec.classList.add('single');return;}
  sl.forEach(function(el,k){
    el.setAttribute('aria-label',(k+1)+' of '+sl.length);
    var d=document.createElement('button');d.type='button';d.setAttribute('aria-label','Review '+(k+1));
    d.onclick=function(){go(k);restart();};dots.appendChild(d);
  });
  function mark(n){
    i=n;c.textContent=(i+1)+' / '+sl.length;
    [].forEach.call(dots.children,function(d,k){d.setAttribute('aria-current',k===i?'true':'false');});
  }
  function go(n){
    n=(n+sl.length)%sl.length;
    tr.scrollTo({left:n*tr.clientWidth,behavior:rm?'auto':'smooth'});
    mark(n);
  }
  var t;tr.addEventListener('scroll',function(){
    clearTimeout(t);t=setTimeout(function(){
      var n=Math.round(tr.scrollLeft/tr.clientWidth);if(n!==i)mark(Math.max(0,Math.min(sl.length-1,n)));
    },60);
  },{passive:true});
  window.addEventListener('resize',function(){tr.scrollTo({left:i*tr.clientWidth,behavior:'auto'});});
  document.getElementById('prev').onclick=function(){go(i-1);restart();};
  document.getElementById('next').onclick=function(){go(i+1);restart();};
  tr.addEventListener('keydown',function(e){
    if(e.key==='ArrowLeft'){e.preventDefault();go(i-1);restart();}
    if(e.key==='ArrowRight'){e.preventDefault();go(i+1);restart();}
  });
  function stop(){clearInterval(timer);timer=null;}
  function start(){if(rm||paused||timer)return;timer=setInterval(function(){go(i+1);},7000);}
  function restart(){stop();start();}
  ['mouseenter','focusin','touchstart'].forEach(function(ev){sec.addEventListener(ev,function(){paused=true;stop();},{passive:true});});
  ['mouseleave','focusout','touchend'].forEach(function(ev){sec.addEventListener(ev,function(){paused=false;start();},{passive:true});});
  document.addEventListener('visibilitychange',function(){document.hidden?stop():start();});
  mark(0);start();
})();

// Mobile menu
(function(){
  var h=document.querySelector('header'),b=document.getElementById('menu-btn');
  if(!h||!b)return;
  function set(o){h.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');}
  b.addEventListener('click',function(){set(!h.classList.contains('open'));});
  h.querySelector('nav').addEventListener('click',function(e){if(e.target.closest('a'))set(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('open')){set(false);b.focus();}});
  matchMedia('(min-width: 1024px)').addEventListener('change',function(){set(false);});
})();

// Numbers: set digits in the sans font inside serif headings and quotes
(function(){
  var els=document.querySelectorAll('h1,h2,h3,blockquote p');
  [].forEach.call(els,function(el){
    var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[],n;
    while((n=w.nextNode()))if(/\d/.test(n.nodeValue))nodes.push(n);
    nodes.forEach(function(t){
      var parts=t.nodeValue.split(/(\S*\d\S*)/),f=document.createDocumentFragment();
      parts.forEach(function(p,k){
        if(k%2){var s=document.createElement('span');s.className='num';s.textContent=p;f.appendChild(s);}
        else if(p)f.appendChild(document.createTextNode(p));
      });
      t.parentNode.replaceChild(f,t);
    });
  });
})();
