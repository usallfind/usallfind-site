(function(){
 if(innerWidth<900||/[?&]scroll=1/.test(location.search))return;
 var H=document.documentElement;H.classList.add('fit');
 var st=document.createElement('style');st.textContent=
 'html.fit,html.fit body{height:100%;overflow:hidden}html.fit body{display:flex;flex-direction:column}html.fit body>*{flex:none}'+
 'html.fit .cta,html.fit .fix{display:none!important}'+
 'html.fit .pcf{margin-top:auto;padding:8px 0!important}html.fit .pcf *{margin-top:0!important;margin-bottom:0!important}html.fit .pcf p{font-size:12px!important;line-height:1.45!important}html.fit .pcf p[style*=letter-spacing]{display:none}'+
 'html.fit .ph{transform-origin:top center}'+
 '.npg{display:flex;gap:6px;justify-content:center;margin:14px 0 0}.npg button{min-width:34px;height:34px;border-radius:999px;border:1px solid #2a3240;background:#141a23;color:#cfd3da;cursor:pointer;font-size:14px}.npg button.on{background:#F28A1E;color:#1a1206;border-color:#F28A1E;font-weight:800}'+
 'html.fit .nlist{display:grid;grid-template-columns:1fr 1fr;gap:10px 18px}html.fit .nlist .nl{margin:0!important}html.fit .nlist .h3{grid-column:1/-1}';
 st.textContent+='html.fit .fc.on{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:10px 22px;align-items:start}html.fit .fc.on>details{grid-column:1;margin:0!important}html.fit .fc .ans{display:none!important}html.fit details summary{cursor:pointer}html.fit details.act summary{border-color:#F28A1E!important;color:#FFB347!important}html.fit .fpan{grid-column:2;grid-row:1/span 20;background:#141a23;border:1px solid #2a3240;border-radius:14px;padding:22px 24px;font-size:15px;line-height:1.75;color:#cfd3da}html.fit .fpan h4{margin:0 0 10px;color:#fff;font-size:19px}html.fit .fpan .ans{display:block!important}html.fit .ph{max-width:1280px!important;width:calc(100% - 120px)!important}html.fit body.wk .ph{display:block!important}html.fit body.wk .note{margin-bottom:16px!important}html.fit .grps{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;align-items:start}html.fit .grps .grp{margin:0!important}html.fit body.ab .ph{display:grid!important;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);column-gap:36px;align-items:start}html.fit body.ab .ph>*{grid-column:2!important;margin-top:0!important}html.fit body.ab .ph>.top,html.fit body.ab .ph>.hd{grid-column:1/-1!important}html.fit body.ab .ph>.gq{grid-column:1!important;grid-row:2/span 8!important;padding:22px 26px!important}html.fit body.ab .gq p{font-size:15px!important;line-height:1.7!important;margin:0 0 10px!important}html.fit body.ab .ph>.sh{margin:6px 0 4px!important}html.fit body.ab .ph>.wk{display:none!important}html.fit body.ab .tl .tli{padding-bottom:4px!important;margin-bottom:0!important}html.fit body.ab .lg{padding:12px 16px!important}html.fit body.ab .ph>.top{padding-bottom:10px!important}html.fit .fc details summary{padding-top:11px!important;padding-bottom:11px!important}html.fit .ftabs{margin-bottom:14px!important}html.fit .ph>.top{padding-top:22px!important}html.fit body.ab .tl .tli{padding-bottom:8px!important}';
 document.head.appendChild(st);
 function news(){
  var tabs=document.querySelectorAll('.ntab a');if(!tabs.length)return;
  var secs=['s1','s2','s3'].map(function(i){return document.getElementById(i)}).filter(Boolean);
  var per=6,cur=0;
  secs.forEach(function(s){s.classList.add('nlist');});
  function show(k,pg){cur=k;secs.forEach(function(s,i){s.style.display=i===k?'grid':'none'});tabs.forEach(function(a,i){a.classList.toggle('on',i===k);a.style.background=i===k?'#F28A1E':'';a.style.color=i===k?'#1a1206':''});
   var items=[].slice.call(secs[k].querySelectorAll('.nl')),n=Math.ceil(items.length/per)||1;pg=Math.min(pg||0,n-1);
   items.forEach(function(it,i){it.style.display=(i>=pg*per&&i<(pg+1)*per)?'':'none'});
   var bar=document.querySelector('.npg');if(!bar){bar=document.createElement('div');bar.className='npg';secs[secs.length-1].parentNode.insertBefore(bar,secs[secs.length-1].nextSibling)}
   bar.innerHTML='';if(n>1)for(var i=0;i<n;i++){var b=document.createElement('button');b.textContent=i+1;if(i===pg)b.className='on';(function(i){b.onclick=function(){show(cur,i)}})(i);bar.appendChild(b)}
   fit();}
  tabs.forEach(function(a,i){a.onclick=function(e){e.preventDefault();show(i,0)}});
  show(0,0);
 }
 function faq(){
  document.querySelectorAll('.fc').forEach(function(fc){
   var pan=document.createElement('div');pan.className='fpan';fc.appendChild(pan);
   var ds=fc.querySelectorAll('details');
   function sel(d){ds.forEach(function(x){x.classList.toggle('act',x===d);x.open=false});pan.innerHTML='<h4>'+d.querySelector('summary').textContent.replace(/^Q/,'Q. ')+'</h4>'+d.querySelector('.ans').outerHTML;}
   ds.forEach(function(d){d.querySelector('summary').addEventListener('click',function(e){if(!H.classList.contains('fit'))return;e.preventDefault();sel(d)})});
   if(ds[0])sel(ds[0]);
  });
 }
 function works(){var g=document.querySelectorAll('.ph>.grp');if(!g.length)return;document.body.classList.add('wk');var w=document.createElement('div');w.className='grps';g[0].parentNode.insertBefore(w,g[0]);g.forEach(function(x){w.appendChild(x)})}
 function about(){if(document.querySelector('.ph>.gq'))document.body.classList.add('ab')}
 function fit(){
  var ph=document.querySelector('.ph');if(!ph)return;ph.style.zoom=1;
  var top=0;[].slice.call(document.body.children).forEach(function(e){if(e!==ph&&!e.contains(ph)&&e.offsetParent!==null&&getComputedStyle(e).position!=='fixed')top+=e.offsetHeight});
  var av=innerHeight-top,h=ph.scrollHeight;window.__fit=[av,h];
  if(h>av){var z=av/h;if(z<.6){H.classList.remove('fit');return}ph.style.zoom=z}
 }
 function go(){news();faq();works();about();fit();document.addEventListener('click',function(){setTimeout(fit,350)});addEventListener('resize',fit)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
