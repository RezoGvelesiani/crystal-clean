(function(){
  var yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();

  // mobile menu
  var bar=document.getElementById('navbar'),mb=document.getElementById('menu-btn'),menu=document.getElementById('menu');
  function setMenu(open){
    bar.classList.toggle('nav-open',open);
    mb.setAttribute('aria-expanded',open);
    mb.setAttribute('aria-label',open?'მენიუს დახურვა':'მენიუს გახსნა');
  }
  mb.addEventListener('click',function(){setMenu(!bar.classList.contains('nav-open'))});
  menu.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&bar.classList.contains('nav-open')){setMenu(false);mb.focus()}});
  document.addEventListener('click',function(e){if(bar.classList.contains('nav-open')&&!bar.contains(e.target))setMenu(false)});
  window.matchMedia('(min-width:981px)').addEventListener('change',function(m){if(m.matches)setMenu(false)});

  // phone service row: dots follow the swipe
  var row=document.querySelector('#services .grid4'),dots=document.querySelectorAll('#swipe-hint i');
  if(row&&dots.length){row.addEventListener('scroll',function(){
    var cards=row.querySelectorAll('.card'),step=cards.length>1?cards[1].offsetLeft-cards[0].offsetLeft:1;
    var i=Math.min(dots.length-1,Math.round(row.scrollLeft/step));
    dots.forEach(function(d,k){d.classList.toggle('on',k===i)});
  },{passive:true})}

  // reveal on scroll
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(e){io.observe(e)});
  }else{els.forEach(function(e){e.classList.add('in')})}

  // mobile call bar: show once the hero call-to-action buttons have scrolled away
  var cb=document.getElementById('callbar'),cta=document.querySelector('.hero .cta');
  if(!cb){}else if('IntersectionObserver' in window&&cta){
    new IntersectionObserver(function(es){var on=!es[0].isIntersecting&&es[0].boundingClientRect.top<0;cb.classList.toggle('show',on);document.documentElement.classList.toggle('cb-on',on)}).observe(cta);
  }else{cb.classList.add('show')}

  // quote form -> WhatsApp (pre-filled message), e-mail as the fallback
  var form=document.getElementById('quote'),status=document.getElementById('quote-status');
  if(form){
  function fields(){
    var v=function(k){return form.elements[k].value.trim()};
    return {name:v('name'),org:v('org'),phone:v('phone'),type:v('type'),msg:v('msg')};
  }
  function text(f){
    return 'გამარჯობა! შეთავაზება მაინტერესებს.\n\nსახელი: '+f.name+'\nორგანიზაცია: '+(f.org||'—')+'\nტელეფონი: '+f.phone+'\nობიექტის ტიპი: '+f.type+(f.msg?'\nდეტალები: '+f.msg:'');
  }
  form.addEventListener('submit',function(e){
    e.preventDefault();
    if(!form.reportValidity())return;
    var url='https://wa.me/995500500256?text='+encodeURIComponent(text(fields()));
    var w=window.open(url,'_blank');
    if(w){w.opener=null}else{window.location.href=url}
    status.innerHTML='WhatsApp იხსნება — დააჭირეთ „გაგზავნას“. თუ არ გაიხსნა, დაგვირეკეთ: <a href="tel:+995500500256">500 500 256</a>.';
  });
  document.getElementById('send-mail').addEventListener('click',function(){
    if(!form.reportValidity())return;
    var f=fields();
    window.location.href='mailto:crystalcleantbilisi@gmail.com?subject='+encodeURIComponent('შეთავაზების მოთხოვნა — '+(f.org||f.name))+'&body='+encodeURIComponent(text(f));
    status.innerHTML='იხსნება ელფოსტის პროგრამა. თუ არ გაიხსნა, მოგვწერეთ: crystalcleantbilisi@gmail.com';
  });
  }
  // intro pop-up: shown once per visitor, a few seconds after load; reopened from the process section
  (function(){
    var box=document.getElementById('intro');if(!box)return;
    var stage=document.getElementById('intro-stage'),cap=document.getElementById('intro-cap'),dots=document.querySelectorAll('#intro-dots i'),pauseBtn=document.getElementById('intro-pause');
    var caps=['ვაგროვებთ თქვენი ობიექტიდან','ვრეცხავთ ECOLAB-ის საშუალებებით','ვაშრობთ და ვაუთოებთ','ვკეცავთ და ვფუთავთ','ვაბრუნებთ სუფთას და მოწესრიგებულს','სისუფთავე მზადაა! ✨'];
    var STEP=2700,scene=0,timer=null,left=STEP,at=0,paused=false,closeT=null;
    var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show(n){
      scene=n;stage.setAttribute('data-scene',n);
      cap.classList.add('swap');
      setTimeout(function(){cap.textContent=caps[n-1];cap.classList.remove('swap')},still?0:180);
      dots.forEach(function(d,k){d.classList.toggle('on',k===n-1);d.classList.toggle('done',k<n-1||n===6)});
      box.classList.toggle('done',n===6);
    }
    function wait(ms){clearTimeout(timer);left=ms;at=Date.now();timer=setTimeout(step,ms)}
    function step(){if(scene<6){show(scene+1);if(scene<6)wait(STEP)}}
    function setPaused(p){
      paused=p;box.classList.toggle('paused',p);
      pauseBtn.setAttribute('aria-label',p?'გაგრძელება':'პაუზა');
      if(p){clearTimeout(timer);left=Math.max(0,left-(Date.now()-at))}else if(scene<6){wait(left)}
    }
    function play(){
      setPaused(false);clearTimeout(timer);
      if(still){show(6);return}
      stage.setAttribute('data-scene',0);scene=0;
      requestAnimationFrame(function(){step()});
    }
    function open(){
      clearTimeout(closeT);box.hidden=false;
      requestAnimationFrame(function(){box.classList.add('open');play()});
    }
    function close(){
      box.classList.remove('open');clearTimeout(timer);
      closeT=setTimeout(function(){box.hidden=true},500);
    }
    document.getElementById('intro-close').addEventListener('click',close);
    document.getElementById('intro-replay').addEventListener('click',play);
    document.getElementById('intro-go').addEventListener('click',close);
    pauseBtn.addEventListener('click',function(){setPaused(!paused)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('open'))close()});
    document.addEventListener('visibilitychange',function(){if(document.hidden&&box.classList.contains('open')&&scene<6&&!paused)setPaused(true)});
    document.querySelectorAll('[data-open-intro]').forEach(function(b){b.addEventListener('click',open)});
    var pill=document.getElementById('intro-pill'),phone=window.matchMedia('(max-width:600px)');
    if(pill){
      pill.querySelector('.pill-open').addEventListener('click',function(){pill.hidden=true;open()});
      pill.querySelector('.pill-x').addEventListener('click',function(){pill.hidden=true});
    }
    function offer(){
      try{localStorage.setItem('cc-intro-seen','1')}catch(e){}
      if(phone.matches&&pill){pill.hidden=false}else{open()}
    }
    var seen=false;
    try{seen=localStorage.getItem('cc-intro-seen')==='1'}catch(e){}
    if(location.hash==='#intro'){setTimeout(open,600)}
    else if(!seen){
      var target=document.getElementById('services');
      if(target&&'IntersectionObserver' in window){
        var once=new IntersectionObserver(function(es){if(es[0].isIntersecting){once.disconnect();setTimeout(offer,1200)}},{threshold:.25});
        once.observe(target);
      }
    }
  })();
})();
