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
  /* 폰 옆 넘김: 가운데(지금 보는) 카드만 또렷, 옆에 걸친 카드만 옅게 (2210 보강) */
  function markAll(){document.querySelectorAll('.eqr3,.eqr,.hrail').forEach(function(r){
    if(!r.offsetWidth) return; var rr=r.getBoundingClientRect(), c=rr.left+rr.width/2, b=null, bd=1e9;
    [].forEach.call(r.children,function(k){var kr=k.getBoundingClientRect();if(!kr.width)return;var d=Math.abs(kr.left+kr.width/2-c);if(d<bd){bd=d;b=k}});
    if(!b) return; [].forEach.call(r.children,function(k){k.classList.toggle('act',k===b)}); r.classList.add('marked');
  })}
  document.querySelectorAll('.eqr3,.eqr,.hrail').forEach(function(r){
    r.addEventListener('scroll',function(){clearTimeout(r._m);r._m=setTimeout(markAll,60)},{passive:true});
  });
  markAll(); addEventListener('load',markAll); addEventListener('resize',markAll); setTimeout(markAll,800);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(markAll);
  /* 맨 위로 버튼: 삼성 인터넷은 자체 ↑ 버튼이 있어 우리 것은 숨김 (2개 겹침 방지) */
  if(/SamsungBrowser/i.test(navigator.userAgent)) document.documentElement.classList.add('sbr');
})();
