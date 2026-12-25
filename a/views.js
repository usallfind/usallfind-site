// 글 페이지: 같은 사람이 하루에 여러 번 열어도 1번만 셈. 목록: 숫자와 합계 채움.
(function(){
  var fmt=function(n){return Number(n).toLocaleString('ko-KR')};
  // 실제 조회가 30 미만인 글은 '조회 0'처럼 작은 숫자를 보이지 않고 숨김 (숫자를 꾸미지 않음)
  var MIN=30;
  function put(el,v){
    var p=el.previousSibling, show=Number(v)>=MIN;
    if(p&&p.nodeType===3){ if(p._o==null)p._o=p.nodeValue; p.nodeValue=show?p._o:p._o.replace(/\s*·?\s*조회\s*$/,''); }
    el.style.display=show?'':'none'; if(show) el.textContent=fmt(v);
  }
  document.querySelectorAll('[data-cnt-id],[data-cnt]').forEach(function(el){put(el,String(el.textContent).replace(/[^0-9]/g,'')||0)});
  var id=document.body.getAttribute('data-news');
  if(id){
    var key='v_'+id, today=new Date().toISOString().slice(0,10), seen=null;
    try{seen=localStorage.getItem(key)}catch(e){}
    var req=seen===today?fetch('/api/views'):fetch('/api/views?id='+id,{method:'POST'});
    try{localStorage.setItem(key,today)}catch(e){}
    req.then(function(r){return r.json()}).then(function(d){
      var n=d.count!=null?d.count:(d.views&&d.views[id]);
      var el=document.querySelector('[data-cnt]'); if(el&&n!=null) put(el,n);
    }).catch(function(){});
  }else{
    var t0=document.querySelector('[data-total]'), last=0; try{last=Number(localStorage.getItem('v_total'))||0}catch(e){}
    if(t0&&last>Number(t0.textContent.replace(/[^0-9]/g,'')))t0.textContent=fmt(last);
    fetch('/api/views').then(function(r){return r.json()}).then(function(d){
      document.querySelectorAll('[data-cnt-id]').forEach(function(el){var v=d.views[el.getAttribute('data-cnt-id')]; if(v!=null) put(el,v)});
      var t=document.querySelector('[data-total]'); if(t){var sum=0;for(var k in d.views){sum+=Number(d.views[k])||0}sum=Math.max(sum,last);t.textContent=fmt(sum);try{localStorage.setItem('v_total',sum)}catch(e){}}
    }).catch(function(){});
  }
})();
// 뒤로 가기로 목록에 돌아오면 숫자를 새로 받음
addEventListener('pageshow',function(e){if(e.persisted&&!document.body.getAttribute('data-news'))location.reload()});
