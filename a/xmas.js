/* 크리스마스 꾸밈: 한국 시각 12/24~12/25에만 보이고 저절로 사라짐. 미리보기: 주소 뒤 ?xmas=1 */
(function(){
if(document.documentElement.classList.contains("stg"))return;
var k=new Date(Date.now()+324e5),on=k.getUTCMonth()===11&&(k.getUTCDate()===24||k.getUTCDate()===25);
var q="";try{q=location.search+(window.top!==window?window.top.location.search:"")}catch(e){}
if(!on&&q.indexOf("xmas=1")<0)return;
function go(){
var logo=[].filter.call(document.querySelectorAll("a,div"),function(e){return e.querySelector(":scope > .lgo,:scope > .lgt")||e.classList.contains("lgo")})[0];
if(!logo)return;
var yt=null,all=document.querySelectorAll('a[href*="youtube.com"]'),lr=logo.getBoundingClientRect();
for(var i=0;i<all.length;i++){var r=all[i].getBoundingClientRect();if(r.width&&Math.abs(r.top+r.height/2-lr.top-lr.height/2)<25){yt=all[i];break}}
var hd=logo;while(hd.parentElement&&hd.getBoundingClientRect().width<innerWidth*.95)hd=hd.parentElement;
var pc=innerWidth>=900,H=hd.getBoundingClientRect();
if(getComputedStyle(hd).position==="static")hd.style.position="relative";
var s=document.createElement("style");
s.textContent="#xmG{position:absolute;display:flex;align-items:center;justify-content:center;gap:"+(pc?12:8)+"px;white-space:nowrap;pointer-events:none}#xmG .xt{position:relative;flex:none}#xmG .xs{position:absolute;left:50%;top:11.5%;width:"+(pc?20:16)+"px;height:"+(pc?20:16)+"px;max-width:none;margin:-"+(pc?10:8)+"px;animation:xmS 3.6s ease-in-out infinite}@keyframes xmS{0%,100%{opacity:.1;transform:scale(.7)}50%{opacity:.95;transform:scale(1.1)}}#xmG b{display:block;color:#E9CF95;font-weight:500;font-size:"+(pc?15:11)+"px;letter-spacing:"+(pc?3:1)+"px;line-height:1.3}#xmG small{display:block;color:#A9BED6;font-size:"+(pc?13:11)+"px;line-height:1.35}#xmL{position:absolute;left:0;bottom:-1px;width:100%;height:1px;overflow:hidden;pointer-events:none;z-index:4;background:linear-gradient(90deg,transparent,#B8924A 25%,#B8924A 75%,transparent)}#xmL i{position:absolute;top:0;left:0;width:22%;height:1px;background:linear-gradient(90deg,transparent,#FFF3D2,transparent);animation:xmT 7s ease-in-out infinite}@keyframes xmT{0%{transform:translateX(-100%)}60%,100%{transform:translateX(460%)}}@media(prefers-reduced-motion:reduce){#xmL i,#xmG .xs{animation:none!important}}@media print{#xmL,#xmG{display:none}}";
document.head.appendChild(s);
function place(){["xmG","xmL"].forEach(function(z){z=document.getElementById(z);z&&z.remove()});lr=logo.getBoundingClientRect();H=hd.getBoundingClientRect();
/* 인사말: 로고와 유튜브 사이 빈자리 */
var L=lr.right,nav=hd.querySelectorAll("a");
for(i=0;i<nav.length;i++){r=nav[i].getBoundingClientRect();if(r.width&&(!yt||r.right<=yt.getBoundingClientRect().left)&&r.right>L&&r.top<H.bottom)L=r.right}
var R=yt?yt.getBoundingClientRect().left:H.right-16,w=R-L;
if(w>=130){var g=document.createElement("div");g.id="xmG";
g.style.cssText="left:"+(L-H.left)+"px;width:"+w+"px;top:0;height:100%;font-size:"+(pc?18:14)+"px";
g.innerHTML='<picture class="xt"><img src="a/xmas-tree3d-slow.webp?v=1" alt="" style="display:block;flex:none;max-width:none;width:'+(pc?44:w<180?36:40)+'px!important;height:'+(pc?52:w<180?42:47)+'px!important"></picture><span><b>MERRY CHRISTMAS</b><small>안심하고 보내는 성탄절</small></span>';
if(!pc&&w<180){g.style.gap="6px";g.querySelector("b").style.letterSpacing=".2px"}hd.appendChild(g)}
/* 머리글 아래 금색 실선, 빛이 천천히 한 번씩 지나감 */
var b=document.createElement("div");b.id="xmL";b.setAttribute("aria-hidden","true");b.innerHTML="<i></i>";
hd.appendChild(b)}
/* 머리글 버튼 자리가 다 잡힌 뒤에 나타나고, 자리가 바뀌면 다시 맞춤 */
function key(){var a=logo.getBoundingClientRect(),y=yt?yt.getBoundingClientRect():a;return [innerWidth,a.right,y.left,y.width].map(Math.round).join()}
var last="",same=0,shown="",n0=0;
function tick(){var k=key();same=k===last?same+1:0;last=k;if(same>=3&&k!==shown){var first=!shown;shown=k;place();var g=document.getElementById("xmG");if(first&&g&&g.animate)g.animate([{opacity:0},{opacity:1}],600)}else if(shown&&k!==shown){var o=document.getElementById("xmG");if(o)o.style.visibility="hidden"}if(++n0<60)setTimeout(tick,150)}
setTimeout(tick,900);addEventListener("resize",function(){n0=n0>=60?(setTimeout(tick,150),0):0});
}
document.readyState==="complete"?go():addEventListener("load",go);
})();
