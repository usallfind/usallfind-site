(function(){
function tgOf(id){return document.querySelector('.af-tg[data-for="'+id+'"]')}
function setOpen(p,on){if(!p)return;p.classList.toggle('on',on);var t=tgOf(p.id);if(t){var ic=t.querySelector('svg');t.textContent=on?'앱 핵심 기능 닫기 ▴':'앱 핵심 기능 보기 ▾';if(ic)t.insertBefore(ic,t.firstChild);t.setAttribute('aria-expanded',on)}document.documentElement.classList.toggle('af-open',!!document.querySelector('.af-pn.on'))}
function anyOpen(){return document.querySelector('.af-pn.on')}
function closeAll(toHome){var ps=document.querySelectorAll('.af-pn.on');for(var i=0;i<ps.length;i++)setOpen(ps[i],false);if(toHome)window.scrollTo({top:0,behavior:'smooth'})}
/* 뒤로가기: 앱 핵심 기능이 열려 있으면 닫고 홈 첫 화면으로 */
addEventListener('popstate',function(){if(anyOpen())closeAll(true)});
if(location.hash==='#app'&&history.replaceState)history.replaceState(null,'',location.pathname+location.search);
document.addEventListener('click',function(e){
var c=e.target.closest&&e.target.closest('.af-cl');
if(c){var q=document.getElementById(c.getAttribute('data-for'));if(!q)return;
 if(history.state&&history.state.af){history.back();return}
 setOpen(q,false);var t=tgOf(q.id);if(t)t.scrollIntoView({behavior:'smooth',block:'center'});return}
var b=e.target.closest&&e.target.closest('.af-tg');if(!b)return;
var p=document.getElementById(b.getAttribute('data-for'));if(!p)return;
var on=!p.classList.contains('on');
if(!on){if(history.state&&history.state.af){history.back();return}setOpen(p,false);return}
setOpen(p,true);
if(history.pushState&&!(history.state&&history.state.af))history.pushState({af:1},'','#app');
p.scrollIntoView({behavior:'smooth',block:'nearest'})});
})();
