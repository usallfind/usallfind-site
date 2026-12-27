/* 첫 화면 날씨 배경(수묵): 울산 실제 날씨(MET Norway)에 따라 맑음·흐림·눈·비·밤. 미리보기: 주소 뒤 #wx-sun / #wx-cloud / #wx-snow / #wx-rain / #wx-night */
(()=>{
if(document.documentElement.classList.contains('stg'))return;
const PC=!/m-index/.test(location.pathname);const D=Math.min(window.devicePixelRatio||1,2);let W=innerWidth,H=innerHeight,kind,cv,g,R=12345;
const rnd=()=>(R=(R*16807)%2147483647)/2147483647,P=[],mod=(a,n)=>((a%n)+n)%n;
const off=(w,h,f)=>{const c=document.createElement('canvas');c.width=w*D;c.height=h*D;const x=c.getContext('2d');x.setTransform(D,0,0,D,0,0);f(x);return c};
const soften=(x,blur,color,draw)=>{x.save();x.shadowColor=color;x.shadowBlur=blur*2*D;x.shadowOffsetX=20000*D;x.translate(-20000,0);x.fillStyle=x.strokeStyle='#000';draw();x.restore()};
// 번지는 산 능선: 위는 진하고 아래로 물처럼 풀림
const ridge=(base,amp,a,snow,blur)=>off(W+80,240,x=>{
 const pk=[];let s=R;for(let i=0;i<=W+80;i+=4){const u=i/(W+80);pk.push([i,base-amp*(Math.max(0,1-Math.abs(u-.22)*3.4)+.75*Math.max(0,1-Math.abs(u-.74)*3)+.3*Math.max(0,1-Math.abs(u-.48)*4))+4*Math.sin(i*.07+s)+2*Math.sin(i*.19)+(rnd()-.5)*3])}
 const path=()=>{x.beginPath();x.moveTo(0,240);pk.forEach(p=>x.lineTo(p[0],p[1]));x.lineTo(W+80,240)};
 const fill=(al,f)=>{const c=off(W+80,240,y=>{soften(y,f,'rgb(175,205,240)',()=>{y.beginPath();y.moveTo(0,240);pk.forEach(p=>y.lineTo(p[0],p[1]));y.lineTo(W+80,240);y.fill()});const q=y.createLinearGradient(0,base-amp,0,base+55);q.addColorStop(0,`rgba(0,0,0,${al})`);q.addColorStop(1,'rgba(0,0,0,0)');y.globalCompositeOperation='destination-in';y.fillStyle=q;y.fillRect(0,0,W+80,240)});x.drawImage(c,0,0,W+80,240)};
 fill(a*.55,blur*3);fill(a,blur);
 for(let i=1;i<pk.length;i++){const lw=.4+rnd()*1.6;if(rnd()<.8)soften(x,.8,`rgba(200,222,250,${a*.7})`,()=>{x.lineWidth=lw;x.beginPath();x.moveTo(...pk[i-1]);x.lineTo(...pk[i]);x.stroke()})}
 if(snow){for(const p of pk){if(p[1]<base-amp*.35){const d=(base-amp*.35-p[1])*.6,al=.10+rnd()*.10,h=d*(.4+rnd());soften(x,2,`rgba(240,247,255,${al})`,()=>x.fillRect(p[0]-2,p[1],5,h))}}}
});
const soft=(r,col)=>off(r*2,r*2,x=>{const q=x.createRadialGradient(r,r,0,r,r,r);q.addColorStop(0,`rgba(${col},1)`);q.addColorStop(1,`rgba(${col},0)`);x.fillStyle=q;x.fillRect(0,0,r*2,r*2)});
let far,near,top,mist,flake;
const img=(c,x,y,a=1,w,h)=>{g.globalAlpha=a;g.drawImage(c,x,y,w||c.width/D,h||c.height/D);g.globalAlpha=1};
// 수묵 원: 가장자리가 불규칙하게 번짐

const init=k=>{kind=k;R=12345;
 cv=document.createElement('canvas');cv.width=W*D;cv.height=H*D;cv.style.cssText=`position:fixed;left:0;top:0;width:100%;height:${H}px;pointer-events:none;z-index:99999;opacity:.46`;cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);g=cv.getContext('2d');
 const snow=k==='snow';far=ridge(150,95,.16,snow,4);near=ridge(185,75,.20,snow,1.6);top=ridge(175,55,.14,snow,2);
 mist=soft(130,'190,215,245');flake=soft(12,'240,248,255');
 
 for(let i=0;i<400;i++)P.push({x:rnd()*W,y:rnd()*H,z:rnd(),p:rnd()*6.28});};
const many=()=>Math.min(Math.max(W*H/(390*780)*.6,1),4);
const draw=t=>{g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);
 // 헤더 뒤 먼 산 + 아래 산
 img(top,-40+Math.sin(t*.15)*6,-118,.75);
 img(far,-40+Math.sin(t*.10)*26,H-232,.9);img(near,-40-Math.sin(t*.13)*26,H-195,.9);
 [[0,H-205,1],[200,H-90,.8],[90,20,.6]].forEach(([x,y,a],i)=>img(mist,mod(x+t*(9+i*4),W+320)-260,y-40,.10*a,320,80));
 if(kind==='sun'){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'rgba(130,185,255,.095)');q.addColorStop(.6,'rgba(110,165,250,.065)');q.addColorStop(1,'rgba(130,185,255,.08)');g.save();g.beginPath();g.rect(0,0,W,H);for(const [sel,rad] of (PC?[['video',12]]:[['.hero',12],['.fix.fx4',30]])){const e=document.querySelector(sel);if(e){const r=e.getBoundingClientRect();g.roundRect?g.roundRect(r.left,r.top,r.width,r.height,rad):g.rect(r.left,r.top,r.width,r.height)}}g.clip('evenodd');g.fillStyle=q;g.fillRect(0,0,W,H);g.restore();img(mist,150,-90,.14,300,240);
   for(let i=0;i<12;i++){const p=P[i];img(flake,p.x+10*Math.sin(t*.5+p.p),mod(p.y-t*(5+p.z*8),H),.08+.10*Math.sin(t+p.p)**2,7,7)}}
 if(kind==='snow'){for(const p of P.slice(0,Math.round(90*many()))){const s=3+p.z*p.z*9;img(flake,mod(p.x+Math.sin(t*.37+p.p)*14+t*3.7,W),mod(p.y+t*(10.5+p.z*22),H),.18+p.z*.3,s,s)}}
 if(kind==='rain'){g.lineCap='round';for(const p of P.slice(0,Math.round(50*many()))){const y=mod(p.y+t*(220.5+p.z*191),H+60)-30,x=mod(p.x-t*40,W),L=16+p.z*24;const q=g.createLinearGradient(x,y,x-L*.16,y+L);q.addColorStop(0,'rgba(190,220,245,0)');q.addColorStop(1,`rgba(190,220,245,${.0618+p.z*.1236})`);g.strokeStyle=q;g.lineWidth=.6+p.z*1.1;g.beginPath();g.moveTo(x,y);g.lineTo(x-L*.16,y+L);g.stroke()}
   img(mist,mod(t*14,W+300)-280,H-260,.12,360,120)}
 if(kind==='night'){img(mist,mod(120+t*16,W+200)-100,14,.12,150,34);
   for(let i=0;i<30;i++){const p=P[i],s=2+p.z*3;img(flake,p.x,p.y,.10+.25*Math.abs(Math.sin(t*(.6+p.z)+p.p)),s,s)}}
};
const start=k=>{
 if(!['sun','cloud','snow','rain','night'].includes(k))return;
 init(k);
 const still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 let t0=performance.now(),last=0;
 const frame=now=>{if(!still)requestAnimationFrame(frame);if(now-last<40)return;last=now;
  const m=document.getElementById('mnav');const hide=m&&m.classList.contains('open');cv.style.display=hide?'none':'';if(!hide)draw((now-t0)/1000)};
 requestAnimationFrame(frame);
 addEventListener('resize',()=>{if(innerWidth===W&&Math.abs(innerHeight-H)<120)return;W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;cv.style.height=H+'px';R=12345;const sn=kind==='snow';far=ridge(150,95,.16,sn,4);near=ridge(185,75,.20,sn,1.6);top=ridge(175,55,.14,sn,2);if(still)draw(0)});
 // 출처 표시(MET Norway 이용 조건)
 const f=document.querySelector('.fi2');
 const pf=!f&&document.querySelector('footer.ftx');
 if(pf){const p=document.createElement('span');p.style.cssText='color:#7C90AC;margin-left:8px';p.innerHTML='날씨 <a href="https://api.met.no/weatherapi/locationforecast/2.0/documentation" target="_blank" rel="noopener" style="color:inherit">MET Norway</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener" style="color:inherit">CC BY 4.0</a>';(pf.querySelector('.ft2')||pf).appendChild(p)}
 if(f){const p=document.createElement('p');p.style.cssText='margin:8px 0 0;font-size:11px;color:#7C90AC';p.innerHTML='날씨 정보: <a href="https://api.met.no/weatherapi/locationforecast/2.0/documentation" target="_blank" rel="noopener" style="color:inherit">MET Norway</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener" style="color:inherit">CC BY 4.0</a>';f.after(p)}
};
addEventListener('hashchange',()=>{if(/^#wx-/.test(location.hash))location.reload()});
const m=/^#wx-(\w+)$/.exec(location.hash);
if(m)start(m[1]);
else fetch('/wx').then(r=>r.ok?r.json():null).then(j=>{if(j&&j.k)start(j.k)}).catch(()=>{});
})();
