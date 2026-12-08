/* 폰 위쪽 '‹' 뒤로 버튼: 홈페이지 안에서 들어왔으면 '방금 보던 페이지'로 돌아가고, 바로 들어왔으면 원래대로 첫 화면으로 */
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a');if(!a)return;
  var hd=a.closest('.hd'),first=hd&&hd.querySelector('a')===a;
  var arrow=/^‹/.test((a.textContent||'').trim())&&a.getBoundingClientRect().top<160;
  if(!first&&!arrow)return;
  try{if(document.referrer&&new URL(document.referrer).origin===location.origin&&history.length>1){e.preventDefault();history.back()}}catch(_){}
},true);
