/* 12/21 체험·앱 받기 페이지 PC(900 이상)에만 다른 페이지와 같은 맨 위 줄을 붙임. 머리글은 pchead.html을 틀(iframe)로 넣어 이 페이지 모양·기능에 영향 없음. 폰은 그대로 */
(function(){
if(innerWidth<900)return;
var d=document;
function go(){
 if(d.getElementById('pch1221'))return;
 d.documentElement.classList.add('pch1221');
 var st=d.createElement('style');
 st.textContent='@media(min-width:900px){html.pch1221 body>a[href="index.html"][style*="fixed"],html.pch1221 div.hd{display:none!important}html.pch1221 body{flex-direction:column;align-items:center;padding-top:0!important}#pch1221{position:sticky;top:0;z-index:1000;display:block;width:100%;align-self:stretch;height:78px;border:0;margin:0 0 20px;background:rgba(8,26,51,.92)}}@media(max-width:899px){#pch1221{display:none!important}}';
 d.head.appendChild(st);
 var f=d.createElement('iframe');f.id='pch1221';f.src='pchead.html';f.title='메뉴';f.setAttribute('scrolling','no');
 d.body.insertBefore(f,d.body.firstChild);
 function fit(){try{var h=f.contentDocument.querySelector('header');if(!h||!h.offsetHeight)return;var o=h.classList.contains('navopen'),H=o?Math.max(h.offsetHeight,innerHeight-40):h.offsetHeight;f.style.height=H+'px';f.style.marginBottom=(20-(H-h.offsetHeight))+'px';f.style.background=h.classList.contains('navopen')?'transparent':'';if(!h._o){h._o=1;new MutationObserver(fit).observe(h,{attributes:true,attributeFilter:['class']})}}catch(e){}}
 f.addEventListener('load',function(){fit();setTimeout(fit,600);setTimeout(fit,2000)});addEventListener('resize',fit);
}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',go);else go();
})();
