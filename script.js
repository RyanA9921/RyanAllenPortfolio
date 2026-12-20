(function(){
  var bar=document.getElementById('bar'),tl=document.getElementById('tl'),bh=document.getElementById('bhead');
  var clips=bar.querySelectorAll('.clip');
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(e){bar.classList.toggle('on',!e[0].isIntersecting)}).observe(tl);
  }
  function move(){
    var secs=document.querySelectorAll('main section'),probe=window.innerHeight*0.35,cur=null,p=0;
    for(var i=0;i<secs.length;i++){
      var r=secs[i].getBoundingClientRect();
      if(r.top<=probe){cur=secs[i];p=Math.min(1,Math.max(0,(probe-r.top)/r.height));}
    }
    if(cur&&window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2)p=1;
    clips.forEach(function(c){c.classList.toggle('cur',!!cur&&c.dataset.s===cur.id)});
    if(!cur)return;
    var clip=bar.querySelector('.clip[data-s="'+cur.id+'"]'),lane=clip.parentNode;
    bh.style.left=((clip.offsetLeft+p*clip.offsetWidth)/lane.offsetWidth*100)+'%';
  }
  window.addEventListener('scroll',move,{passive:true});
  window.addEventListener('resize',move);move();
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
