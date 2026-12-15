/* 12/15 PC 창을 좁히면: 메뉴를 '☰ 메뉴' 버튼으로 접고, 900px 아래로 줄이면 폰 화면으로 */
(function(){
  var M={'':'m-index','index':'m-index','equipment':'m-equipment','process':'m-process','service':'m-service'};
  function pg(){var p=location.pathname.split('/').pop().replace(/\.html$/,'');return p}
  var t;window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(function(){
    var m=M[pg()];if(m&&innerWidth<900)location.replace(m+'.html'+location.hash)},250)});
  function init(){
    var h=document.querySelector('header.hd')||document.querySelector('header.pch');if(!h||h.querySelector('.navbtn'))return;
    var n=h.querySelector('nav');if(!n)return;
    var b=document.createElement('button');b.type='button';b.className='navbtn';b.setAttribute('aria-label','메뉴 열기');b.innerHTML='<span>☰</span>메뉴';
    n.parentNode.insertBefore(b,n.nextSibling);
    b.onclick=function(e){e.stopPropagation();h.classList.toggle('navopen')};
    document.addEventListener('click',function(e){if(!h.contains(e.target))h.classList.remove('navopen')});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
