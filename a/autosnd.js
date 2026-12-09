/* 메인 영상 소리 자동 켜기 (적당한 소리 40%)
   브라우저 규칙상 첫 방문 때 소리 자동 재생이 막히면, 방문자가 화면을 처음 누르는 순간 소리를 켠다.
   방문자가 '소리 끄기'를 누르면 다시 켜지 않는다. */
(function(){
  var v=document.getElementById('hvv')||document.getElementById('v');
  if(!v)return;
  var VOL=0.4;
  var btn=v.parentNode.querySelector('.snd')||document.getElementById('snd');
  function label(){if(btn)btn.textContent=v.muted?'🔊 소리 켜기':'🔇 소리 끄기';}
  function on(){v.volume=VOL;v.muted=false;var p=v.play();label();return p;}
  function waitTap(){
    var evs=['pointerdown','keydown','touchend'];
    function h(e){
      evs.forEach(function(n){document.removeEventListener(n,h,true);});
      if(btn&&btn.contains(e.target))return; /* 소리 버튼은 자기 동작에 맡김 */
      if(v.muted){on();}
    }
    evs.forEach(function(n){document.addEventListener(n,h,true);});
  }
  v.volume=VOL;
  try{
    var p=on();
    if(p&&p.catch){p.catch(function(){v.muted=true;v.play();label();waitTap();});}
  }catch(e){v.muted=true;label();waitTap();}
  if(btn){btn.addEventListener('click',function(){v.volume=VOL;setTimeout(label,0);});}
})();
