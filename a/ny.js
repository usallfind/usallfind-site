/* 새해·설날 인사 팝업: 한국 시각 2027-01-01~01-03(새해), 2027-02-06~02-09(설 연휴)에만, 저절로 사라짐. 다음 해에는 아래 SHOW 날짜만 바꾸면 됨. 미리보기: 주소 끝에 #ny */
(function(){
var k=new Date(Date.now()+324e5),today=k.toISOString().slice(0,10),test=location.hash==='#ny';
if(!test){var SHOW=[['2027-01-01','2027-01-03'],['2027-02-06','2027-02-09']];if(!SHOW.some(function(r){return today>=r[0]&&today<=r[1]}))return;try{if(localStorage.getItem('nyHide')===today)return}catch(e){}}
var m=/m-index/.test(location.pathname),ratio=m?9/16:16/9;
var d=document.createElement('div');d.id='nyp';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','새해 인사 영상');
d.style.cssText='position:fixed;inset:0;z-index:100000;background:rgba(3,10,24,.74);display:flex;align-items:center;justify-content:center';
d.innerHTML='<div class="nyb" style="position:relative;background:#FDFCF8;border-radius:14px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.5)">'
+'<video muted autoplay loop playsinline preload="auto" style="display:block;width:100%;height:auto;aspect-ratio:'+(m?'9/16':'16/9')+'" poster="a/ny/'+(m?'h':'w')+'.webp" src="'+(m?'/ny-video?v=270101b':'a/ny/w.mp4?v=270101b')+'"></video>'
+'<button type="button" class="nyx" aria-label="닫기" style="position:absolute;right:10px;top:10px;width:40px;height:40px;border:0;border-radius:50%;background:rgba(13,30,56,.8);color:#fff;font-size:19px;cursor:pointer">✕</button>'
+'<div style="display:flex;justify-content:space-between;background:#0D1E38"><button type="button" class="nyd" style="border:0;background:none;color:#C9D6EA;font:inherit;font-size:15px;padding:14px 16px;cursor:pointer">오늘 하루 보지 않기</button><button type="button" class="nyc" style="border:0;background:none;color:#fff;font:inherit;font-weight:700;font-size:15px;padding:14px 18px;cursor:pointer">닫기</button></div></div>';
document.body.appendChild(d);
var box=d.querySelector('.nyb'),v=d.querySelector('video');
function size(){var h=innerHeight-150,w=m?Math.min(innerWidth-48,h*ratio):Math.min(880,innerWidth-48,h*ratio);box.style.width=Math.max(w,220)+'px'}
size();addEventListener('resize',size);
v.muted=true;var p=v.play();if(p)p.catch(function(){});
function key(e){if(e.key==='Escape'){e.stopImmediatePropagation();close()}}
function close(){v.pause();v.removeAttribute('src');v.load();d.remove();removeEventListener('keydown',key,true);removeEventListener('resize',size)}
addEventListener('keydown',key,true);
d.querySelector('.nyx').onclick=d.querySelector('.nyc').onclick=close;
d.querySelector('.nyd').onclick=function(){try{localStorage.setItem('nyHide',today)}catch(e){}close()};
d.onclick=function(e){if(e.target===d)close()};
})();
