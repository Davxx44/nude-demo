document.documentElement.classList.remove('no-js');
(function(){
  var header=document.querySelector('.site-header');
  var toggle=document.querySelector('.nav-toggle');
  var links=document.querySelector('.nav-links');
  function onScroll(){ if(header){ header.classList.toggle('scrolled', window.scrollY>24); } }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  function closeMenu(){ if(!links) return; links.classList.remove('open'); document.body.classList.remove('menu-open'); toggle.setAttribute('aria-expanded','false'); }
  if(toggle&&links){
    toggle.addEventListener('click',function(){
      var open=links.classList.toggle('open');
      document.body.classList.toggle('menu-open',open);
      toggle.setAttribute('aria-expanded',open?'true':'false');
    });
    links.addEventListener('click',function(e){ if(e.target.closest('a')) closeMenu(); });
  }

  var items=document.querySelectorAll('.reveal,.reveal-img');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
    },{threshold:.1,rootMargin:'0px 0px -30px 0px'});
    items.forEach(function(el){ io.observe(el); });
  } else { items.forEach(function(el){ el.classList.add('in'); }); }

  /* Lightbox */
  var galleryItems=[].slice.call(document.querySelectorAll('.g-item'));
  var lb=document.querySelector('.lb');
  if(galleryItems.length&&lb){
    var lbImg=lb.querySelector('img'), lbCap=lb.querySelector('figcaption .cap'), lbCount=lb.querySelector('figcaption .count');
    var idx=0, lastFocus=null;
    function show(i){
      idx=(i+galleryItems.length)%galleryItems.length;
      var it=galleryItems[idx], im=it.querySelector('img');
      lbImg.src=im.getAttribute('src'); lbImg.alt=im.getAttribute('alt')||'';
      lbCap.textContent=(it.querySelector('figcaption')||{}).textContent||'';
      lbCount.textContent=(idx+1)+' / '+galleryItems.length;
    }
    function open(i){ lastFocus=document.activeElement; show(i); lb.classList.add('open'); lb.setAttribute('aria-hidden','false'); document.body.classList.add('lb-open'); lb.querySelector('.lb-close').focus(); }
    function close(){ lb.classList.remove('open'); lb.setAttribute('aria-hidden','true'); document.body.classList.remove('lb-open'); if(lastFocus) lastFocus.focus(); }
    galleryItems.forEach(function(it,i){
      it.setAttribute('tabindex','0'); it.setAttribute('role','button');
      it.addEventListener('click',function(){ open(i); });
      it.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); open(i); } });
    });
    lb.querySelector('.lb-close').addEventListener('click',close);
    lb.querySelector('.lb-prev').addEventListener('click',function(){ show(idx-1); });
    lb.querySelector('.lb-next').addEventListener('click',function(){ show(idx+1); });
    lb.addEventListener('click',function(e){ if(e.target===lb) close(); });
    document.addEventListener('keydown',function(e){
      if(!lb.classList.contains('open')) return;
      if(e.key==='Escape') close();
      if(e.key==='ArrowLeft') show(idx-1);
      if(e.key==='ArrowRight') show(idx+1);
    });
    var tx=null;
    lb.addEventListener('touchstart',function(e){ tx=e.changedTouches[0].clientX; },{passive:true});
    lb.addEventListener('touchend',function(e){ if(tx===null) return; var dx=e.changedTouches[0].clientX-tx; if(Math.abs(dx)>50) show(idx+(dx<0?1:-1)); tx=null; },{passive:true});
  }
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') closeMenu(); });

  /* Menu filters */
  var filters=[].slice.call(document.querySelectorAll('.menu-tabs [data-group]'));
  var sections=[].slice.call(document.querySelectorAll('.menu-section'));
  if(filters.length){
    filters.forEach(function(btn){
      btn.addEventListener('click',function(){
        var g=btn.getAttribute('data-group');
        filters.forEach(function(b){ b.setAttribute('aria-pressed', b===btn?'true':'false'); });
        sections.forEach(function(s){ s.hidden = !(g==='all' || s.getAttribute('data-group')===g); });
        document.querySelectorAll('.menu-tabs li').forEach(function(li){
          var a=li.querySelector('a'), t=document.querySelector(a.getAttribute('href'));
          li.hidden = t ? t.hidden : false;
        });
      });
    });
  }
  /* Active category highlight */
  var catLinks=[].slice.call(document.querySelectorAll('.menu-tabs ul a'));
  if(catLinks.length && 'IntersectionObserver' in window){
    var so=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){
          catLinks.forEach(function(a){ a.classList.toggle('active', a.getAttribute('href')==='#'+en.target.id); });
        }
      });
    },{rootMargin:'-35% 0px -55% 0px'});
    sections.forEach(function(s){ so.observe(s); });
  }

  var form=document.querySelector('#contact-form');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var m=document.querySelector('#form-msg');
      if(m){ m.classList.add('show'); }
    });
  }
})();
