// 새 글 반짝 표시: 올린 지 14일 이내면 NEW
(function(){
  var LATEST='2026-12-06', DAYS=14, now=Date.now();
  var isNew=function(d){return d && (now-new Date(d+'T00:00:00+09:00'))/864e5<=DAYS};
  document.querySelectorAll('[data-d]').forEach(function(el){
    if(isNew(el.getAttribute('data-d'))){var b=document.createElement('em');b.className='nnew';b.textContent='NEW';(el.querySelector('b')||el).appendChild(b)}
  });
  if(isNew(LATEST)) document.querySelectorAll('a[href="news.html"]').forEach(function(a){
    if(a.closest('nav')||a.classList.contains('mi')){var d=document.createElement('i');d.className='ndot';a.appendChild(d)}
  });
  var st=document.createElement('style');
  st.textContent='.nnew{display:inline-block;margin-left:8px;padding:1px 7px;border-radius:999px;background:#E24B4A;color:#fff;font:800 11px/1.6 sans-serif;font-style:normal;vertical-align:2px;animation:nb 1.2s ease-in-out infinite}.ndot{position:absolute;top:4px;right:-8px;width:8px;height:8px;border-radius:50%;background:#E24B4A;box-shadow:0 0 0 0 rgba(226,75,74,.7);animation:nd 1.6s infinite}a:has(>.ndot){position:relative}@keyframes nb{50%{opacity:.35}}@keyframes nd{70%{box-shadow:0 0 0 8px rgba(226,75,74,0)}100%{box-shadow:0 0 0 0 rgba(226,75,74,0)}}';
  document.head.appendChild(st);
})();
