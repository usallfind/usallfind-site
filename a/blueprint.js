/* 설계도 화면: 다른 스크립트가 덮어쓰는 몸 배경·제목 칸 색을 다시 지정 */
(function(){var c=document.querySelector('.cat span.r'),W={'background-color':'rgb(239, 125, 76)','color':'rgb(14, 23, 66)'};
function f(e,o){for(var k in o)e.style.setProperty(k,o[k],'important')}
function run(){f(document.body,{background:'transparent'});
if(c&&(c.style.backgroundColor!==W['background-color']||c.style.color!==W.color))f(c,{background:'#EF7D4C',color:'#0E1742','-webkit-text-fill-color':'#0E1742',border:'0'})}
run();if(c)new MutationObserver(run).observe(c,{attributes:true,attributeFilter:['style','class']});
addEventListener('load',function(){run();setTimeout(run,600);setTimeout(run,2000)})})();
