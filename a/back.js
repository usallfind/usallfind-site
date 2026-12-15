/* 폰 위쪽 '‹' 뒤로 버튼: 홈페이지 안에서 들어왔으면 '방금 보던 페이지'로 돌아가고, 바로 들어왔으면 원래대로 첫 화면으로 */
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a');if(!a)return;
  var hd=a.closest('.hd'),first=hd&&hd.querySelector('a')===a;
  var arrow=/^‹/.test((a.textContent||'').trim())&&a.getBoundingClientRect().top<160;
  if(!first&&!arrow)return;
  if(innerWidth>=900&&!arrow)return; /* 12/15 PC 로고·홈은 늘 첫 화면으로 */
  try{var u=new URL(a.href,location.href);if(/(^|\/)(index|m-index)?(\.html)?$/.test(u.pathname)&&/(^|\/)(index|m-index)?(\.html)?$/.test(location.pathname))return}catch(_){}
  try{if(document.referrer&&new URL(document.referrer).origin===location.origin&&history.length>1){e.preventDefault();history.back()}}catch(_){}
},true);
/* '펼쳐 보기'로 연 칸 맨 아래에 '접기' 버튼 */
document.addEventListener('DOMContentLoaded',function(){
  document.querySelectorAll('.when .wbody').forEach(function(b){
    if(b.querySelector('.wfold'))return;
    var w=b.closest('.when'),k=document.createElement('button');k.type='button';k.className='wfold';k.textContent='▲ 접기';
    k.style.cssText='display:block;width:100%;margin-top:10px;padding:9px;border-radius:10px;border:1px solid #633806;background:#121821;color:#FAC775;font:inherit;font-size:13px;font-weight:700;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,.08)';
    k.onclick=function(){w.classList.remove('open');w.scrollIntoView({behavior:'smooth',block:'start'})};
    b.appendChild(k);
  });
});
