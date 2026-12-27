// 새 글 반짝 표시: 올린 지 14일 이내면 NEW
(function(){
  var LATEST='2026-12-25', DAYS=14, now=Date.now();
  var isNew=function(d){return d && (now-new Date(d+'T00:00:00+09:00'))/864e5<=DAYS};
  document.querySelectorAll('[data-d]').forEach(function(el){
    if(isNew(el.getAttribute('data-d'))){var b=document.createElement('em');b.className='nnew';b.textContent='NEW';(el.querySelector('b')||el).appendChild(b)}
  });
  if(isNew(LATEST)) document.querySelectorAll('a[href="news.html"]').forEach(function(a){
    var bx=a.classList.contains('bx')&&a.querySelector('strong');
    if(a.closest('nav')||a.classList.contains('mi')||bx){var d=document.createElement('span');d.className='ndot';d.innerHTML='<i></i><i></i><i></i>';if(a.classList.contains('mi')&&a.querySelector('b')){d.classList.add('in');a.querySelector('b').appendChild(d)}else if(bx){d.classList.add('in');bx.appendChild(d);a.classList.add('newico')}else a.appendChild(d)}
  });
  var st=document.createElement('style');
  st.textContent='.nnew{display:inline-block;margin-left:8px;padding:1px 7px;border-radius:999px;background:#E24B4A;color:#fff;font:800 11px/1.6 sans-serif;font-style:normal;vertical-align:2px;animation:nb 1.2s ease-in-out infinite}.ndot{position:absolute;top:-3px;right:-25px;display:flex;align-items:center;height:12px}.ndot i{width:5px;height:5px;margin-right:3px;border-radius:50%;background:#ff4d4d;opacity:.15;animation:nd 1.5s ease-out infinite}.ndot i:nth-child(2){width:6px;height:6px;margin-right:4px;animation-delay:.25s}.ndot i:nth-child(3){width:7px;height:7px;animation-delay:.5s}a:has(>.ndot){position:relative}.ndot.in{position:static;display:inline-flex;margin-left:8px;vertical-align:4px}@keyframes nb{50%{opacity:.35}}@keyframes nd{0%{opacity:.15;transform:scale(.6);box-shadow:none}25%{opacity:1;transform:scale(1.15);box-shadow:0 0 8px 2px rgba(255,77,77,.9)}60%,100%{opacity:.15;transform:scale(.6);box-shadow:none}}a.bx.newico .cir{animation:icr 1.5s ease-out infinite}a.bx.newico .cir img{animation:ico 1.5s ease-in-out infinite}@keyframes ico{0%,55%,100%{transform:none}10%{transform:rotate(-10deg) scale(1.18)}22%{transform:rotate(9deg) scale(1.18)}34%{transform:rotate(-5deg) scale(1.08)}46%{transform:rotate(2deg)}}@keyframes icr{0%{box-shadow:0 0 0 0 rgba(255,77,77,.75)}60%,100%{box-shadow:0 0 0 16px rgba(255,77,77,0)}}@media (prefers-reduced-motion:reduce){a.bx.newico .cir,a.bx.newico .cir img{animation:none}}';
  document.head.appendChild(st);
})();
