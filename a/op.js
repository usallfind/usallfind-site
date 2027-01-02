/* 상시형 탐지기 작동 점검 안내 팝업: 한국 시각 아래 SHOW 날짜에만 뜬다(새해·설 인사와 겹치지 않음). 미리보기: 주소 끝에 #op */
(function(){
var k=new Date(Date.now()+324e5),today=k.toISOString().slice(0,10),test=location.hash==='#op';
if(!test){var SHOW=[['2027-01-04','2027-02-05'],['2027-02-10','2027-02-28']];if(!SHOW.some(function(r){return today>=r[0]&&today<=r[1]}))return;try{if(localStorage.getItem('opHide')===today)return}catch(e){}}
var s=document.createElement('style');s.textContent=
'#opp{position:fixed;inset:0;z-index:100000;background:rgba(3,10,24,.74);display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box}'
+'#opp .ob{position:relative;width:100%;max-width:880px;max-height:calc(100dvh - 40px);overflow:auto;border-radius:16px;background:linear-gradient(135deg,#14376C,#0D2446 58%,#0A1B36);box-shadow:0 20px 60px rgba(0,0,0,.5);color:#F3F7FC}'
+'#opp .oc{display:grid;grid-template-columns:1.55fr 1fr;align-items:center}'
+'#opp .ot{padding:38px 8px 36px 44px}'
+'#opp .oe{display:inline-block;margin:0 0 16px;padding:6px 12px;border-radius:5px;background:rgba(134,201,244,.14);color:#9AD3F7;font-size:15px;font-weight:700;letter-spacing:0}'
+'#opp h2{margin:0 0 16px;font-size:37px;line-height:1.32;color:#fff;word-break:keep-all}#opp h2 em{font-style:normal;color:#FFB45E!important;-webkit-text-fill-color:#FFB45E!important}'
+'#opp .op{margin:0 0 14px;font-size:17px;line-height:1.7;color:#D5E2F1;word-break:keep-all}#opp .op b{color:#fff;font-weight:700}#opp .ol{margin:0 0 14px;padding:14px 16px;border-radius:10px;background:rgba(6,18,38,.5);color:#F1F6FC;font-size:16px;line-height:1.6;word-break:keep-all}#opp .ol b{display:block;color:#9AD3F7;font-size:15px;margin-bottom:4px}#opp .ol small{display:block;margin-top:6px;font-size:14px;line-height:1.45;color:#B9CADF}'
+'#opp .og{margin-top:22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}'
+'#opp a.ok{display:inline-block;padding:14px 22px;border-radius:10px;background:#FEE500;color:#191600;font-size:17px;font-weight:700;text-decoration:none}'
+'#opp .on{font-size:15px;line-height:1.45;color:#C3D3E6}#opp .on b{display:block;font-size:19px;color:#fff}'
+'#opp svg{display:block;width:100%;height:auto}'
+'#opp .ox{position:absolute;right:10px;top:10px;z-index:2;width:44px;height:44px;border:0;border-radius:50%;background:rgba(6,18,38,.72);color:#fff;font-size:19px;cursor:pointer}'
+'#opp .of{display:flex;justify-content:space-between;background:#08172F}#opp .of button{border:0;background:none;color:#C9D6EA;font:inherit;font-size:15px;padding:14px 18px;cursor:pointer}#opp .of .oz{color:#fff;font-weight:700}'
+'@media(max-width:760px){#opp .ob{max-width:380px}#opp .oc{grid-template-columns:1fr}#opp .oi{order:-1}#opp .oi svg{max-height:17dvh}#opp .ot{padding:4px 24px 24px;text-align:center}#opp .oe{font-size:14px;margin-bottom:12px}#opp h2{font-size:28px;margin-bottom:12px}#opp .op{font-size:16px;line-height:1.55;margin-bottom:12px}#opp .ol{text-align:left;padding:12px 14px;font-size:15px;line-height:1.55}#opp .og{margin-top:16px}#opp .oi{padding-top:12px}#opp .og{flex-direction:column;gap:12px}#opp a.ok{display:block;width:100%;box-sizing:border-box}#opp .on b{display:inline;margin-right:6px}}'
+'@media(max-width:760px) and (max-height:720px){#opp .oi{display:none}#opp .ot{padding:52px 18px 14px}#opp h2{font-size:25px}#opp .ol small{display:none}#opp .op{font-size:15px}#opp .og{margin-top:12px;gap:8px}}'
+'@media(prefers-reduced-motion:no-preference){#opp .w{animation:opw 2.6s ease-out infinite}#opp .w2{animation-delay:.65s}#opp .w3{animation-delay:1.3s}@keyframes opw{0%{opacity:.15}35%{opacity:1}100%{opacity:.15}}}';
document.head.appendChild(s);
var art='<svg viewBox="0 0 440 400" role="img" aria-label="천장에 달린 상시형 탐지기를 점검하는 그림"><defs><linearGradient id="opb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9AD3F7" stop-opacity=".34"/><stop offset="1" stop-color="#9AD3F7" stop-opacity="0"/></linearGradient></defs>'
+'<path d="M40 78H400" stroke="#4C76A8" stroke-width="3" stroke-linecap="round"/><path d="M186 104L92 330H348L254 104Z" fill="url(#opb)"/>'
+'<path d="M164 78h112v12a16 16 0 0 1-16 16h-80a16 16 0 0 1-16-16z" fill="#EEF4FB"/><circle cx="220" cy="100" r="9" style="fill:#FF9A3C!important"/>'
+'<g fill="none" stroke="#9AD3F7" stroke-width="4" stroke-linecap="round"><path class="w" d="M196 128a34 34 0 0 0 48 0"/><path class="w w2" d="M178 146a60 60 0 0 0 84 0"/><path class="w w3" d="M160 164a86 86 0 0 0 120 0"/></g>'
+'<g><rect x="146" y="206" width="148" height="164" rx="12" fill="#F7FAFD"/><rect x="190" y="194" width="60" height="26" rx="8" fill="#3E6DA6"/>'
+'<g fill="none" stroke="#2F9E6E" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M166 252l8 8 14-16"/><path d="M166 292l8 8 14-16"/></g><circle cx="177" cy="334" r="9" fill="none" stroke="#9DB2CB" stroke-width="4"/>'
+'<g stroke="#9DB2CB" stroke-width="7" stroke-linecap="round"><path d="M206 253h64"/><path d="M206 293h64"/><path d="M206 334h44"/></g></g></svg>';
var d=document.createElement('div');d.id='opp';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','oph');
d.innerHTML='<div class="ob"><button type="button" class="ox" aria-label="닫기">✕</button><div class="oc"><div class="ot"><p class="oe">관공서 화장실 상시형 몰래카메라 탐지기 점검</p><h2 id="oph">천장에 달린 몰카 탐지기,<br><em>오늘도 울립니까?</em></h2>'
+'<p class="op">상시형 탐지기는 화장실 천장에서 24시간 몰래카메라를 찾는 기기입니다.</p><blockquote class="ol"><b>공중화장실 등에 관한 법률 제12조</b>“안전관리 시설의 오작동 및 오인신고 등 운영실태, 유지·관리에 관한 사항을 점검하여야 한다.”<small>2027. 2. 12. 시행 · 안전관리 시설: 비상벨, 불법촬영 탐지시스템 등</small></blockquote><p class="op">제대로 작동하는지 탐지 전문 업체가 객관적으로 확인하고, 결과서로 남겨 드립니다. <b>2월 시작 예정, 미리 상담받고 있습니다.</b></p>'
+'<div class="og"><a class="ok" href="https://pf.kakao.com/_MvVxmX/chat" target="_blank" rel="noopener">카톡으로 미리 문의</a><span class="on"><b>052-277-2005</b>평일 10~17시</span></div></div><div class="oi">'+art+'</div></div>'
+'<div class="of"><button type="button" class="od">오늘 하루 보지 않기</button><button type="button" class="oz">닫기</button></div></div>';
document.body.appendChild(d);
function key(e){if(e.key==='Escape'){e.stopImmediatePropagation();close()}}
function close(){d.remove();removeEventListener('keydown',key,true)}
addEventListener('keydown',key,true);
d.querySelector('.ox').onclick=d.querySelector('.oz').onclick=close;
d.querySelector('.od').onclick=function(){try{localStorage.setItem('opHide',today)}catch(e){}close()};
d.onclick=function(e){if(e.target===d)close()};
d.tabIndex=-1;d.style.outline='none';d.focus({preventScroll:true});
})();
