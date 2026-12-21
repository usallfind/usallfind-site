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
