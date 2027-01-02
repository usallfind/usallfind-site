/* 상시형 탐지기 점검 안내 배너(그림): 한국 시각 아래 SHOW 날짜에만 뜬다(새해·설 인사와 겹치지 않음). PC는 a/op/pc.webp, 폰은 a/op/m.webp. 미리보기: 주소 끝에 #op */
(function(){
var k=new Date(Date.now()+324e5),today=k.toISOString().slice(0,10),test=location.hash==='#op';
if(!test){var SHOW=[['2027-01-04','2027-02-05'],['2027-02-10','2027-02-28']];if(!SHOW.some(function(r){return today>=r[0]&&today<=r[1]}))return;try{if(localStorage.getItem('opHide')===today)return}catch(e){}}
var m=/m-index/.test(location.pathname),W=m?1472:3180,H=m?3020:2121;
/* 누르는 자리: 그림 크기에 대한 % [왼쪽,위,너비,높이] */
var A=m?{x:[86,.8,11.4,5.8],kk:[5.4,76.7,89.2,6.9],tel:[23,85,54,3.7],mail:[46,89.2,47,2.6],od:[3,94.6,38,4.8],cl:[83,94.6,15,4.8]}
      :{x:[93.6,1.5,5.6,8],kk:[4.5,78.6,20.8,8.5],tel:[27,78.8,22,4.8],mail:[41.8,84,18.2,3],od:[1.4,93,15,6.4],cl:[92.5,93,7,6.4]};
function pos(n){var a=A[n];return 'position:absolute;display:block;left:'+a[0]+'%;top:'+a[1]+'%;width:'+a[2]+'%;height:'+a[3]+'%;border:0;background:transparent;cursor:pointer;padding:0;margin:0;'}
function btn(n,t){return '<button type="button" class="o-'+n+'" aria-label="'+t+'" style="'+pos(n)+'"></button>'}
function lnk(n,t,u,x){return '<a class="o-'+n+'" aria-label="'+t+'" href="'+u+'"'+(x||'')+' style="'+pos(n)+'"></a>'}
var d=document.createElement('div');d.id='opp';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','관공서 화장실 상시형 몰카 탐지기 점검 안내');
d.style.cssText='position:fixed;inset:0;z-index:100000;background:rgba(3,10,24,.74);display:flex;align-items:center;justify-content:center;outline:none';
d.innerHTML='<div class="ob" style="position:relative;line-height:0"><img src="a/op/'+(m?'m':'pc')+'.webp?v=270102" width="'+W+'" height="'+H+'" alt="천장에 달린 몰카 탐지기, 제대로 울립니까? 2월 시작 예정, 상담 052-277-2005" style="display:block;width:100%;height:auto;border-radius:'+(m?'6% / 2.9%':'2% / 3%')+';box-shadow:0 20px 60px rgba(0,0,0,.5)">'
+btn('x','닫기')+lnk('kk','카톡으로 미리 문의','https://pf.kakao.com/_MvVxmX/chat',' target="_blank" rel="noopener"')+lnk('tel','전화 052-277-2005','tel:0522772005')+lnk('mail','메일 보내기','mailto:usallfind2011@gmail.com')+btn('od','오늘 하루 보지 않기')+btn('cl','닫기')+'</div>';
document.body.appendChild(d);
var box=d.querySelector('.ob');
function size(){var w=Math.min(innerWidth-24,(innerHeight-24)*W/H,m?480:1000);box.style.width=Math.max(w,240)+'px'}
size();addEventListener('resize',size);
function key(e){if(e.key==='Escape'){e.stopImmediatePropagation();close()}}
function close(){d.remove();removeEventListener('keydown',key,true);removeEventListener('resize',size)}
addEventListener('keydown',key,true);
d.querySelector('.o-x').onclick=d.querySelector('.o-cl').onclick=close;
d.querySelector('.o-od').onclick=function(){try{localStorage.setItem('opHide',today)}catch(e){}close()};
d.onclick=function(e){if(e.target===d)close()};
d.tabIndex=-1;d.focus({preventScroll:true});
})();
