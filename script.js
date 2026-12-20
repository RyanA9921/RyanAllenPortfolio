(function(){
  var bar=document.getElementById('bar'),tl=document.getElementById('tl'),bh=document.getElementById('bhead');
  var clips=bar.querySelectorAll('.clip');
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(e){bar.classList.toggle('on',!e[0].isIntersecting)}).observe(tl);
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){clips.forEach(function(c){c.classList.toggle('cur',c.dataset.s===e.target.id)})}
    })},{rootMargin:'-40% 0px -55% 0px'});
    ['video','photos','websites','graphics'].forEach(function(id){io.observe(document.getElementById(id))});
  }
  function move(){
    var m=document.documentElement.scrollHeight-window.innerHeight;
    bh.style.left=(m>0?Math.min(100,Math.max(0,window.scrollY/m*100)):0)+'%';
  }
  window.addEventListener('scroll',move,{passive:true});move();
})();

(function(){
  var lb=document.getElementById('lb'),im=lb.querySelector('img'),list=[].slice.call(document.querySelectorAll('.shot img')),i=0;
  function show(n){i=(n+list.length)%list.length;im.src=list[i].src;im.alt=list[i].alt;lb.classList.add('on')}
  list.forEach(function(p,n){p.addEventListener('click',function(){show(n)})});
  lb.addEventListener('click',function(e){if(e.target!==im)lb.classList.remove('on');else show(i+1)});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;
    if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)});
})();

document.querySelectorAll('.site').forEach(function(s){
  var im=s.querySelectorAll('.browser img'),bt=s.querySelectorAll('.tabs button');
  bt.forEach(function(b,i){b.addEventListener('click',function(){
    im.forEach(function(x,j){x.hidden=j!==i});bt.forEach(function(x,j){x.setAttribute('aria-pressed',j===i)})})})
});
