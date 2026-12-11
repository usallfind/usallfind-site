/* 12/11 폰 메뉴: 메뉴에서 들어간 페이지에서 뒤로 오면 메뉴가 열린 채로 / 메뉴가 열려 있을 때 뒤로 버튼은 메뉴만 닫음 */
(function(){var n=document.getElementById('mnav');if(!n)return;var KEY='mnavBack',silent=false,pushed=false;
function open(){return n.classList.contains('open')}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v)}catch(_){}}
new MutationObserver(function(){
  if(silent)return;
  if(open()&&!pushed){pushed=true;try{history.pushState({mnav:1},'')}catch(_){}}
  else if(!open()&&pushed){pushed=false;try{if(history.state&&history.state.mnav){silent=true;history.back();setTimeout(function(){silent=false},250)}}catch(_){}}
}).observe(n,{attributes:true,attributeFilter:['class']});
addEventListener('popstate',function(){if(open()){silent=true;pushed=false;n.classList.remove('open');setTimeout(function(){silent=false},250)}});
n.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';if(/^(tel:|https?:|#|javascript)/i.test(h))return;ss(KEY,location.pathname)},true);
function restore(){var R=document.documentElement;if(ss(KEY)!==location.pathname){R.classList.remove('mnrs');return}ss(KEY,null);if(!open()){silent=true;pushed=true;n.classList.add('open');setTimeout(function(){silent=false},250)}setTimeout(function(){R.classList.remove('mnrs')},300)}
addEventListener('pageshow',function(e){var t='';try{t=performance.getEntriesByType('navigation')[0].type}catch(_){}
  if(e.persisted||t==='back_forward')restore();else{ss(KEY,null);document.documentElement.classList.remove('mnrs')}});
})();
