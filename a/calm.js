/* 빛 안개 바탕: PC는 다른 스크립트가 직접 넣은 글씨 크기를 덮고, 폰은 영상 아래~상담 버튼 뒤에 바탕을 깖 (2026-12-25) */
(function(){
if(document.documentElement.classList.contains("stg"))return;
function S(q,o){document.querySelectorAll(q).forEach(function(e){for(var k in o)if(e.style.getPropertyValue(k)!==o[k]||e.style.getPropertyPriority(k)!=="important")e.style.setProperty(k,o[k],"important")})}
function pc(){S(".hero .eqa,.hero .eqb",{"font-size":"18px","line-height":"1.4","color":"#E1E7F0"});S(".hero .pcapp b",{"font-size":"18px"});S(".hero .pcapp small",{"font-size":"14.5px","line-height":"1.35","color":"#D3E0EF"});S(".hero .hsh small",{"font-size":"16px"})}
function go(){
var h=document.querySelector(".hcopy"),t=document.querySelector(".ep.epb");
if(document.querySelector(".tgo")){pc();var n=0,i=setInterval(function(){pc();if(++n>20)clearInterval(i)},250);addEventListener("resize",function(){setTimeout(pc,350)});return}
if(!h||!t)return;
var P=h.parentElement,b=document.createElement("div");b.id="calmbg";b.setAttribute("aria-hidden","true");
if(getComputedStyle(P).position==="static")P.style.position="relative";P.style.isolation="isolate";P.appendChild(b);
function fit(){var p=P.getBoundingClientRect().top,y=t.getBoundingClientRect().bottom-p,z=h.getBoundingClientRect().bottom-p;b.style.top=y+"px";b.style.height=Math.max(0,z-y)+"px"}
fit();addEventListener("load",fit);addEventListener("resize",fit);if(window.ResizeObserver)new ResizeObserver(fit).observe(P);
}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",go):go();
})();
