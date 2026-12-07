(function(){
 var pc=!(matchMedia('(pointer:coarse)').matches)&&innerWidth>=900;if(!pc)return;
 var css=document.createElement('style');css.textContent='#telpop{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.55);display:none;align-items:center;justify-content:center;font-family:Pretendard,sans-serif}#telpop .tb{background:#1c2430;border:2px solid #F28A1E;border-radius:18px;padding:26px 30px;text-align:center;color:#fff;min-width:320px;box-shadow:0 20px 50px rgba(0,0,0,.6)}#telpop .tl{font-size:14px;color:#FFB347;margin:0 0 6px}#telpop .tn{font-size:36px;font-weight:800;letter-spacing:1px;margin:0 0 6px}#telpop .ts{font-size:13px;color:#b9c0ca;margin:0 0 16px}#telpop button{border:0;border-radius:999px;padding:10px 18px;font-size:14px;font-weight:700;cursor:pointer;margin:0 4px}#telpop .tc{background:#F28A1E;color:#1a1206}#telpop .tx{background:#3a4555;color:#fff}';
 document.head.appendChild(css);
 var d=document.createElement('div');d.id='telpop';d.innerHTML='<div class="tb"><p class="tl">📞 전화 상담 · 비밀 보장</p><p class="tn">052-277-2005</p><p class="ts">휴대폰으로 위 번호에 전화 주세요</p><button class="tc">번호 복사</button><button class="tx">닫기</button></div>';
 document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(d)});if(document.body)document.body.appendChild(d);
 d.addEventListener('click',function(e){if(e.target===d||e.target.className==='tx')d.style.display='none'});
 d.querySelector('.tc').onclick=function(){var b=this;try{navigator.clipboard.writeText('052-277-2005').then(function(){b.textContent='복사됨 ✓'})}catch(e){b.textContent='052-277-2005'}};
 document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="tel:"]');if(!a)return;e.preventDefault();d.querySelector('.tc').textContent='번호 복사';d.style.display='flex'},true);
})();
