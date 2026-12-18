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

/* 12/18 PC 간판 줄(사장님 OK: 안2+안3): 조준경에서 신호가 퍼짐(처음 1번·로고에 마우스 올릴 때) + 내리면 간판 줄이 얇아짐.
   로고 그림 원본 그대로, 계속 깜빡이지 않음, 폭 900px 미만(폰)·움직임 줄이기 설정이면 꺼짐 */
(function(){
  if(window.__hfx)return;window.__hfx=1;
  var P='html body header.hfx',Q='@media(min-width:900px){',P2='html body header.hfx.hfx',Q2='}@media(min-width:900px){';
  var css=Q+
  P+' .hfx-shd{position:relative;display:inline-block;line-height:0;flex:none}'+
  P+' .hfx-shd i,'+P+' .hfx-shd s{position:absolute;left:49.5%;top:39.5%;border-radius:50%;pointer-events:none;opacity:0}'+
  P+' .hfx-shd i{width:22px;height:22px;margin:-11px 0 0 -11px;border:2px solid #86C9F4;box-sizing:border-box}'+
  P+' .hfx-shd s{width:16px;height:16px;margin:-8px 0 0 -8px;background:radial-gradient(#FFB020,rgba(255,176,32,0) 70%)}'+
  P+'.hfx-go .hfx-shd i{animation:hfxping 1.5s cubic-bezier(.2,.6,.3,1) both}'+
  P+'.hfx-go .hfx-shd i+i{animation-delay:.38s}'+
  P+'.hfx-go .hfx-shd s{animation:hfxcore 1.2s ease-out both}'+
  P+'.hfx-go .lgo b em{animation:hfxglow 1.6s .3s ease-out both}'+
  P+','+P+' .wrap,'+P+' .pw,'+P+' .lgo img,'+P+' .lgo b,'+P+' .lgo small,'+P+' nav a,'+P+' .tel,'+P+' .ptel,'+P+' .hkt{transition:height .3s ease,padding .3s ease,font-size .3s ease,opacity .3s ease,background-color .3s ease}'+
  P+':after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;background:linear-gradient(90deg,transparent,#86C9F4 50%,transparent);opacity:0;transition:opacity .3s ease;pointer-events:none}'+
  P+'.hfx-thin{background:rgba(8,26,51,.96)!important}'+
  P+'.hfx-thin:after{opacity:.8}'+
  P+'.hfx-thin .wrap,'+P+'.hfx-thin .pw{height:58px!important}'+
  P+'.hfx-thin .lgo img{height:32px!important}'+
  P+'.hfx-thin .lgo b{font-size:19px!important}'+
  P+'.hfx-thin .lgo small{font-size:0!important;opacity:0;margin-top:-4px}'+
  P+'.hfx-thin nav a{padding-top:4px!important;padding-bottom:4px!important}'+
  P+'.hfx-thin .tel,'+P+'.hfx-thin .ptel{padding-top:3px!important;padding-bottom:3px!important}'+
  P+'.hfx-thin .hkt{padding-top:7px!important;padding-bottom:7px!important}'+
  /* 12/18 사장님: 안3에서 원래(76px)보다 약 30% 줄임 → 칸 54px, 내리면 46px. 한글 진하게·영어 연하게 */
  Q2+P2+':not(.hfx-thin) .wrap,'+P2+':not(.hfx-thin) .pw{height:54px!important}'+
  P2+':not(.hfx-thin) .lgo img{height:30px!important}'+
  P2+' nav a{padding-top:3px!important;padding-bottom:3px!important}'+
  P2+' .tel,'+P2+' .ptel{padding-top:2px!important;padding-bottom:2px!important}'+
  P2+' .hkt{padding-top:6px!important;padding-bottom:6px!important}'+
  P2+' .yt,'+P2+' .pyt{padding-top:5px!important;padding-bottom:5px!important}'+
  P2+'.hfx-thin .wrap,'+P2+'.hfx-thin .pw{height:46px!important}'+
  P2+'.hfx-thin .lgo img{height:26px!important}'+
  P2+'.hfx-thin .lgo b{font-size:16px!important}'+
  P2+'.hfx-thin nav a{padding-top:1px!important;padding-bottom:1px!important}'+
  P2+'.hfx-thin .tel,'+P2+'.hfx-thin .ptel{padding-top:0!important;padding-bottom:0!important}'+
  P2+'.hfx-thin .hkt{padding-top:4px!important;padding-bottom:4px!important}'+
  P2+'.hfx-thin .yt,'+P2+'.hfx-thin .pyt{padding-top:3px!important;padding-bottom:3px!important}'+
  P2+' .navbtn{padding-top:5px!important;padding-bottom:5px!important}'+
  P2+'.hfx-thin .navbtn{padding-top:3px!important;padding-bottom:3px!important}'+
  P2+' nav a:not(.on) .nk{color:#EAF1F8!important;font-weight:700!important}'+
  P2+' nav .ne{opacity:.5;font-weight:500!important;font-size:8px!important;letter-spacing:1.3px!important;margin-top:2px!important}'+
  P2+' nav a.on .ne,'+P2+' nav a:hover .ne{opacity:.9}'+
  '}@media(min-width:1300px){'+P2+':not(.hfx-thin) .lgo img{height:32px!important}'+
  P2+':not(.hfx-thin) .lgo b{font-size:19px!important}'+
  P2+':not(.hfx-thin) .lgo small{font-size:8.5px!important}'+
  P2+' nav .nk{font-size:13.5px!important}'+
  P2+' a.tel span,'+P2+' a.ptel span{font-size:16px!important}'+
  P2+' a.tel small,'+P2+' a.ptel small{font-size:9.5px!important}'+
  P2+' a.tel svg{width:17px;height:17px}'+
  P2+' .hkt{font-size:13.5px!important;padding-left:13px!important;padding-right:13px!important}'+
  '}@keyframes hfxping{0%{transform:scale(.45);opacity:.95}100%{transform:scale(3.1);opacity:0}}'+
  '@keyframes hfxcore{0%{opacity:0}25%{opacity:1}100%{opacity:0}}'+
  '@keyframes hfxglow{0%,100%{text-shadow:none}35%{text-shadow:0 0 14px rgba(255,176,32,.75)}}'+
  '@media(prefers-reduced-motion:reduce){'+P+' *,'+P+',html body header.hfx:after{animation:none!important;transition:none!important}}';
  function init(){
    var h=document.querySelector('header.hd')||document.querySelector('header.pch');if(!h)return;
    var img=h.querySelector('.lgo img');if(!img)return;
    var st=document.createElement('style');st.id='hfx1218';st.textContent=css;document.head.appendChild(st);
    h.classList.add('hfx');
    var w=document.createElement('span');w.className='hfx-shd';img.parentNode.insertBefore(w,img);w.appendChild(img);
    w.insertAdjacentHTML('beforeend','<i></i><i></i><s></s>');
    var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    function pc(){return innerWidth>=900}
    function play(){if(rm||!pc())return;h.classList.remove('hfx-go');void h.offsetWidth;h.classList.add('hfx-go')}
    var lg=h.querySelector('.lgo');if(lg)lg.addEventListener('mouseenter',play);
    if(document.readyState==='complete')setTimeout(play,400);else addEventListener('load',function(){setTimeout(play,400)});
    function y(){var b=document.body,d=document.documentElement;return Math.max(window.scrollY||0,b?b.scrollTop:0,d?d.scrollTop:0)}
    var thin=false;
    function chk(){var v=y();if(!pc()){if(thin){thin=false;h.classList.remove('hfx-thin')}return}
      if(!thin&&v>60){thin=true;h.classList.add('hfx-thin')}else if(thin&&v<8){thin=false;h.classList.remove('hfx-thin')}}
    addEventListener('scroll',function(e){var t=e.target;if(t===document||t===document.body||t===document.documentElement)chk()},true);
    addEventListener('resize',chk);chk();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
