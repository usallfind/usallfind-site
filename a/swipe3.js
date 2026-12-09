/* 3안 폰 넘김 "살짝 걸림" (2044) — 폰에서만, 무료 순수 자바스크립트
   세기 조절은 아래 숫자만 바꾸면 됨 */
(function(){
  var NEED=0.25;      // 카드 폭의 몇 배를 끌어야 넘어가나 (0.25 = 1/4)
  var FAST=0.4;       // 이 속도(픽셀/밀리초)보다 빠르게 휙 넘기면 바로 넘어감
  var BACK=0.6;       // 넘어갈 때 살짝 지나쳤다 돌아오는 세기 (0 = 탄력 없음)
  var TIME=(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--t-card'))*1000)||300;       // 넘어가는 시간 (밀리초)
  if(!matchMedia('(max-width:899px)').matches) return;
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rails=document.querySelectorAll('.eqr3,.eqr,.rail,.hrail');
  rails.forEach(function(r){
    var kids=function(){return [].filter.call(r.children,function(c){return c.offsetWidth>0})};
    var x0=0,y0=0,s0=0,t0=0,dir=0,busy=false;
    r.addEventListener('touchstart',function(e){
      if(busy) return; var t=e.touches[0]; x0=t.clientX;y0=t.clientY;s0=r.scrollLeft;t0=Date.now();dir=0;
    },{passive:true});
    r.addEventListener('touchmove',function(e){
      if(dir) return; var t=e.touches[0],dx=Math.abs(t.clientX-x0),dy=Math.abs(t.clientY-y0);
      if(dx>6||dy>6) dir=dx>dy?1:2;   // 1 = 옆으로, 2 = 위아래 (위아래면 손대지 않음)
    },{passive:true});
    r.addEventListener('touchend',function(e){
      if(dir!==1||busy) return;
      var t=e.changedTouches[0],moved=x0-t.clientX,v=Math.abs(moved)/Math.max(1,Date.now()-t0);
      var ks=kids(); if(!ks.length) return;
      var rl=r.getBoundingClientRect().left, cur=0,best=1e9;
      ks.forEach(function(k,i){var d=Math.abs(k.offsetLeft-r.offsetLeft-s0);if(d<best){best=d;cur=i}});
      var w=ks[cur].offsetWidth, go=cur;
      if(Math.abs(moved)>w*NEED||v>FAST) go=cur+(moved>0?1:-1);
      go=Math.max(0,Math.min(ks.length-1,go));
      var k=ks[go], target=k.offsetLeft-r.offsetLeft-(r.clientWidth-k.offsetWidth)/2;
      target=Math.max(0,Math.min(r.scrollWidth-r.clientWidth,target));
      busy=true; var from=r.scrollLeft, snap=r.style.scrollSnapType;
      r.style.scrollSnapType='none'; r.style.overflowX='hidden';   // 손가락 관성 멈춤
      var dur=calm?1:TIME, st=performance.now(), c=calm?0:BACK;
      function ease(p){p=p-1;return 1+(c+1)*p*p*p+c*p*p}            // 살짝 지나쳤다 돌아옴
      (function step(now){
        var p=Math.min(1,(now-st)/dur); r.scrollLeft=from+(target-from)*ease(p);
        if(p<1) requestAnimationFrame(step);
        else{ r.style.overflowX=''; r.style.scrollSnapType=snap; busy=false; r.dispatchEvent(new Event('scroll')); }
      })(st);
    },{passive:true});
    r.style.overscrollBehaviorX='contain';
  });
})();
