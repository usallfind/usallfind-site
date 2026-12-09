/* 3안 움직임 (2048·2049) — 페이지 안 칸 이동을 빠르고 부드럽게. 시간은 theme3.css 의 --t-move 한 곳 */
(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var css=getComputedStyle(document.documentElement);
  var T=parseFloat(css.getPropertyValue('--t-move'))*1000||400, MAX=500;
  function ease(p){return 1-Math.pow(1-p,3)}           // 빨리 출발, 도착할 때만 감속
  function go(y){
    var from=scrollY, d=y-from; if(Math.abs(d)<2) return;
    var dur=Math.min(MAX,T*(Math.abs(d)>2000?1.15:1)), st=performance.now();
    document.documentElement.style.scrollSnapType='none';
    (function step(now){var p=Math.min(1,(now-st)/dur);scrollTo(0,from+d*ease(p));
      if(p<1)requestAnimationFrame(step);else document.documentElement.style.scrollSnapType='';})(st);
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="#"]'); if(!a) return;
    var id=a.getAttribute('href'); if(id.length<2) return;
    var el=document.querySelector(id); if(!el) return;
    e.preventDefault();
    var off=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||70;
    go(el.getBoundingClientRect().top+scrollY-off);
  });
  /* 폰 옆 넘김: 가운데 카드 표시(뒤 카드는 옅게 — 공기 원근) */
  document.querySelectorAll('.eqr3,.eqr,.hrail').forEach(function(r){
    function mark(){var c=r.scrollLeft+r.clientWidth/2,b=null,bd=1e9;
      [].forEach.call(r.children,function(k){var d=Math.abs(k.offsetLeft-r.offsetLeft+k.offsetWidth/2-c);if(d<bd){bd=d;b=k}});
      [].forEach.call(r.children,function(k){k.classList.toggle('act',k===b)});}
    r.addEventListener('scroll',function(){clearTimeout(r._m);r._m=setTimeout(mark,40)},{passive:true});mark();
  });
})();
