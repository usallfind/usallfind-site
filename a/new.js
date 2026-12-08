// 새 글 반짝 표시: 올린 지 14일 이내면 NEW
(function(){
  var LATEST='2026-12-08', DAYS=14, now=Date.now();
  var isNew=function(d){return d && (now-new Date(d+'T00:00:00+09:00'))/864e5<=DAYS};
  document.querySelectorAll('[data-d]').forEach(function(el){
    if(isNew(el.getAttribute('data-d'))){var b=document.createElement('em');b.className='nnew';b.textContent='NEW';(el.querySelector('b')||el).appendChild(b)}
  });
  if(isNew(LATEST)) document.querySelectorAll('a[href="news.html"]').forEach(function(a){
    if(a.closest('nav')||a.classList.contains('mi')){var d=document.createElement('span');d.className='ndot';d.innerHTML='<i></i><i></i><i></i>';if(a.classList.contains('mi')&&a.querySelector('b')){d.classList.add('in');a.querySelector('b').appendChild(d)}else a.appendChild(d)}
  });
  var st=document.createElement('style');
  st.textContent='.nnew{display:inline-block;margin-left:8px;padding:1px 7px;border-radius:999px;background:#E24B4A;color:#fff;font:800 11px/1.6 sans-serif;font-style:normal;vertical-align:2px;animation:nb 1.2s ease-in-out infinite}.ndot{position:absolute;top:-4px;right:-24px;display:flex;gap:3px;align-items:flex-end;height:14px}.ndot i{width:6px;height:6px;border-radius:50%;background:#ff4d4d;box-shadow:0 0 6px 1px rgba(255,77,77,.9);animation:nd 1.1s ease-in-out infinite}.ndot i:nth-child(2){animation-delay:.18s}.ndot i:nth-child(3){animation-delay:.36s}a:has(>.ndot){position:relative}.ndot.in{position:static;display:inline-flex;margin-left:8px;vertical-align:4px}@keyframes nb{50%{opacity:.35}}@keyframes nd{0%,60%,100%{transform:translateY(0);opacity:.7}30%{transform:translateY(-7px);opacity:1;box-shadow:0 0 10px 2px rgba(255,77,77,1)}}';
  document.head.appendChild(st);
})();
