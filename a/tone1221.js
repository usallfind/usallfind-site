/* 12/21 색 통일: 주황(로고 색)은 전화 버튼에만 남기고, 글자 주황 → 숫자는 상아색·글은 차분한 금색, 주황 바탕·테두리 → 짙은 금색, 색 있는 빛 번짐(그림자) → 무광. 사진·영상·노란 아이콘·카톡 노랑·경보 빨강은 그대로. 첫 화면(index, toneb)은 이미 적용돼 있어 건너뜀 */
(function(){
var D=document.documentElement;if(D.classList.contains('toneb'))return;D.classList.add('tn1221');
var GOLD='#D9C08C',IVORY='#ECE4D3';
function hsl(c){var m=c&&c.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);if(!m)return null;if(m[4]!==undefined&&+m[4]<.15)return null;var r=m[1]/255,g=m[2]/255,b=m[3]/255,x=Math.max(r,g,b),n=Math.min(r,g,b),l=(x+n)/2,h=0,s=0;if(x!==n){var d=x-n;s=l>.5?d/(2-x-n):d/(x+n);h=x===r?(g-b)/d+(g<b?6:0):x===g?(b-r)/d+2:(r-g)/d+4;h*=60}return{h:h,s:s,l:l}}
function org(c){var k=hsl(c);return !!(k&&k.h>=18&&k.h<=44&&k.s>=.55&&k.l>=.38&&k.l<=.8)}
function cols(v){return (v&&v.match(/rgba?\([^)]*\)/g))||[]}
function sp(e,k,v){e.style.setProperty(k,v,'important')}
function one(e){
  var t=e.tagName;if(t==='IMG'||t==='VIDEO'||t==='CANVAS'||t==='IFRAME'||t==='SOURCE'||t==='PICTURE')return;
  if(e.closest('a[href^="tel:"],.b1,.m1'))return;
  var cs=getComputedStyle(e),inSvg=(t!=='svg'&&!!e.closest('svg'));
  if(inSvg){if(org(cs.fill))sp(e,'fill',GOLD);if(org(cs.stroke))sp(e,'stroke',GOLD);return}
  if(org(cs.color)){var tx=(e.textContent||'').replace(/\s/g,''),num=/\d/.test(tx)&&/^[\d,.+%~\-]+[가-힣]{0,3}\+?$/.test(tx);sp(e,'color',num?IVORY:GOLD);if(org(cs.webkitTextFillColor))sp(e,'-webkit-text-fill-color',num?IVORY:GOLD)}
  var bi=cs.backgroundImage,grad=bi&&bi!=='none'&&/gradient/.test(bi)&&!/url\(/.test(bi);
  if(grad&&cs.webkitBackgroundClip==='text'){if(cols(bi).some(org)){sp(e,'background','none');sp(e,'-webkit-text-fill-color',GOLD);sp(e,'color',GOLD)}}
  else if(org(cs.backgroundColor)||(grad&&cols(bi).some(org))){sp(e,'background','#2E2818');sp(e,'color','#E8D3A2');sp(e,'-webkit-text-fill-color','#E8D3A2');sp(e,'border-color','#6B5A36')}
  ['top','right','bottom','left'].forEach(function(s){if(parseFloat(cs.getPropertyValue('border-'+s+'-width'))>0&&org(cs.getPropertyValue('border-'+s+'-color')))sp(e,'border-'+s+'-color','#6B5A36')});
  if(cs.boxShadow&&cs.boxShadow!=='none'&&cols(cs.boxShadow).some(function(c){var k=hsl(c);return k&&k.l>.3&&k.s>.25}))sp(e,'box-shadow','none');
  if(cs.textShadow&&cs.textShadow!=='none'&&cols(cs.textShadow).some(org))sp(e,'text-shadow','none');
}
function go(){var a=document.body?document.body.querySelectorAll('*'):[];for(var i=0;i<a.length;i++){try{one(a[i])}catch(x){}}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
addEventListener('load',function(){setTimeout(go,400);setTimeout(go,2500)});
})();
/* 12/21 PC 맨 위 줄: 인스타 버튼 넣고, 메뉴 '홈' 왼쪽을 로고 방패 왼쪽 + 145px(첫 화면과 같은 자리)에 맞춤. 버튼과 겹치면 줄임. 폰 페이지·900 미만은 손대지 않음 */
(function(){
if(/\/m-[^\/]*$/.test(location.pathname))return;
var SVG='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="igg" cx="30%" cy="107%" r="150%"><stop offset="0" stop-color="#fdf497"/><stop offset=".05" stop-color="#fdf497"/><stop offset=".45" stop-color="#fd5949"/><stop offset=".6" stop-color="#d6249f"/><stop offset=".9" stop-color="#285AEB"/></radialGradient></defs><rect x="1" y="1" width="22" height="22" rx="6" fill="url(#igg)"/><rect x="5.5" y="5.5" width="13" height="13" rx="4" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="3.2" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="16.4" cy="7.6" r="1.1" fill="#fff"/></svg>';
function hdr(){return document.querySelector('header.hd,header.pch')}
function ig(h){var y=h.querySelector('.yt,.pyt');if(!y||h.querySelector('.ig'))return;var a=document.createElement('a');a.className=y.className.split(' ')[0]+' ig';a.href='https://www.instagram.com/usallfind/';a.target='_blank';a.rel='noopener';a.title='인스타그램';a.innerHTML=SVG+(y.querySelector('span')?'<span>인스타그램</span>':'인스타그램');y.parentNode.insertBefore(a,y.nextSibling)}
function al(){var h=hdr();if(!h)return;var n=h.querySelector('nav');if(!n)return;
 if(innerWidth<1024){n.style.removeProperty('margin-left');return}
 var im=h.querySelector('.lgo img'),k=n.querySelector('.nk'),y=h.querySelector('.yt:not(.ig),.pyt:not(.ig)');if(!im||!k)return;
 n.style.setProperty('margin-left','56px','important');
 var m=56+(im.getBoundingClientRect().left+145)-k.getBoundingClientRect().left;
 if(m<16)m=16;n.style.setProperty('margin-left',Math.round(m)+'px','important');
 if(y){var o=n.getBoundingClientRect().right+12-y.getBoundingClientRect().left;if(o>0)n.style.setProperty('margin-left',Math.max(16,Math.round(m-o))+'px','important')}}
function run(){var h=hdr();if(!h||innerWidth<900)return;ig(h);al()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
addEventListener('load',run);addEventListener('resize',run);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(run);
})();

/* 12/29 PC 맨 위 줄: '탐지 서비스'에 마우스를 올리면 울산 탐지 3쪽이 펼쳐짐(기존 메뉴처럼 한글+영어). 메뉴가 ☰로 접힌 좁은 창과 폰은 제외 */
(function(){
if(/\/m-[^\/]*$/.test(location.pathname))return;
function go(){var h=document.querySelector('header.hd,header.pch'),l=h&&h.querySelector('nav a[href="service.html"]');if(!l)return;
var d=document.createElement('div');d.id='sdd1229';d.innerHTML='<a href="ulsan-camera.html">울산 몰카 탐지<small>HIDDEN CAMERA</small></a><a href="ulsan-gps.html">울산 위치추적기 탐지<small>GPS TRACKER</small></a><a href="ulsan-wiretap.html">울산 도청 탐지<small>WIRETAP</small></a>';
var s=document.createElement('style');s.textContent='#sdd1229{position:fixed;z-index:60;display:none;min-width:200px;padding:8px;border:1px solid #2A5A8E;border-radius:12px;background:#0F2A50;box-shadow:0 18px 36px -16px rgba(1,6,16,.85)}#sdd1229 a{display:block;padding:11px 14px;border-radius:8px;color:#EAF1F8;font-size:15px;text-decoration:none;white-space:nowrap}#sdd1229 small{display:block;margin-top:2px;font-size:11px;letter-spacing:1.5px;color:#8FB4D8}#sdd1229 a:hover,#sdd1229 a:focus{background:#1A4078}';
document.head.appendChild(s);document.body.appendChild(d);var t;
function on(){clearTimeout(t);var r=l.getBoundingClientRect(),b=h.getBoundingClientRect();if(innerWidth<900||!r.width||r.bottom>b.bottom+2)return;d.style.display='block';d.style.left=Math.round(r.left+r.width/2-d.offsetWidth/2)+'px';d.style.top=Math.round(b.bottom-4)+'px'}
function off(){clearTimeout(t);t=setTimeout(function(){d.style.display='none'},180)}
[l,d].forEach(function(e){e.addEventListener('mouseenter',on);e.addEventListener('mouseleave',off);e.addEventListener('focusin',on);e.addEventListener('focusout',off)});addEventListener('scroll',off,{passive:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
