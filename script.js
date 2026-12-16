document.documentElement.classList.remove('no-js');
(function(){
  var header=document.querySelector('.site-header');
  var toggle=document.querySelector('.nav-toggle');
  var links=document.querySelector('.nav-links');
  function onScroll(){ if(header){ header.classList.toggle('scrolled', window.scrollY>8); } }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  if(toggle&&links){
    toggle.addEventListener('click',function(){
      var open=links.classList.toggle('open');
      toggle.setAttribute('aria-expanded',open?'true':'false');
    });
    links.addEventListener('click',function(e){ if(e.target.closest('a')){ links.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); } });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ links.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); } });
  }
  var items=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
    },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    items.forEach(function(el){ io.observe(el); });
  } else { items.forEach(function(el){ el.classList.add('in'); }); }

  var form=document.querySelector('#contact-form');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var m=document.querySelector('#form-msg');
      if(m){ m.classList.add('show'); }
    });
  }
})();
