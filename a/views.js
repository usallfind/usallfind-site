// 글 페이지: 같은 사람이 하루에 여러 번 열어도 1번만 셈. 목록: 숫자와 합계 채움.
(function(){
  var fmt=function(n){return Number(n).toLocaleString('ko-KR')};
  var id=document.body.getAttribute('data-news');
  if(id){
    var key='v_'+id, today=new Date().toISOString().slice(0,10), seen=null;
    try{seen=localStorage.getItem(key)}catch(e){}
    var req=seen===today?fetch('/api/views'):fetch('/api/views?id='+id,{method:'POST'});
    try{localStorage.setItem(key,today)}catch(e){}
    req.then(function(r){return r.json()}).then(function(d){
      var n=d.count!=null?d.count:(d.views&&d.views[id]);
      var el=document.querySelector('[data-cnt]'); if(el&&n!=null) el.textContent=fmt(n);
    }).catch(function(){});
  }else{
    fetch('/api/views').then(function(r){return r.json()}).then(function(d){
      document.querySelectorAll('[data-cnt-id]').forEach(function(el){var v=d.views[el.getAttribute('data-cnt-id')]; if(v!=null) el.textContent=fmt(v)});
      var t=document.querySelector('[data-total]'); if(t) t.textContent=fmt(d.total);
    }).catch(function(){});
  }
})();
