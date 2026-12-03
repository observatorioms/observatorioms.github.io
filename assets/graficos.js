/* Observatório: controles reutilizáveis para gráficos, sem dependências externas. */
window.ObservatorioGraficos={
 montar(id,titulo,opts={}){const chart=document.getElementById(id);if(!chart)return;const wrap=document.createElement('div');wrap.className='chart-scroll';wrap.tabIndex=0;wrap.setAttribute('aria-label',titulo+' — área rolável');chart.before(wrap);wrap.append(chart);
// Arraste do gráfico ampliado: desloca a janela, sem selecionar texto.
wrap.style.cursor='grab';wrap.style.userSelect='none';wrap.style.webkitUserSelect='none';
wrap.setAttribute('aria-label',titulo+' — área rolável; clique e arraste para navegar');
let drag=null, suppressClick=false;
wrap.addEventListener('pointerdown',e=>{
 if(e.button!==0||e.pointerType!=='mouse'||e.target.closest('button,a,input,select,textarea,[contenteditable]'))return;
 if(e.clientX>=wrap.getBoundingClientRect().left+wrap.clientWidth||e.clientY>=wrap.getBoundingClientRect().top+wrap.clientHeight)return;
 suppressClick=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:wrap.scrollLeft,top:wrap.scrollTop,moved:false};
});
window.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!drag.moved&&Math.hypot(dx,dy)<4)return;
 if(!drag.moved){drag.moved=true;wrap.setPointerCapture(e.pointerId);wrap.style.cursor='grabbing';}
 e.preventDefault();wrap.scrollLeft=drag.left-dx;wrap.scrollTop=drag.top-dy;
},{passive:false});
function finish(e){if(!drag||e.pointerId!==drag.id)return;suppressClick=drag.moved;drag=null;wrap.style.cursor='grab';if(wrap.hasPointerCapture(e.pointerId))wrap.releasePointerCapture(e.pointerId);}
window.addEventListener('pointerup',finish);window.addEventListener('pointercancel',finish);wrap.addEventListener('lostpointercapture',finish);
wrap.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopImmediatePropagation();suppressClick=false;}},true);
wrap.addEventListener('dragstart',e=>e.preventDefault());
const tools=document.createElement('div');tools.className='chart-tools';wrap.before(tools);let z=1;const status=document.createElement('output');status.setAttribute('aria-live','polite');function apply(){chart.style.width=(z*100)+'%';if(!opts.svg){chart.style.fontSize=(z*100)+'%';chart.style.zoom=String(Math.min(z,1.8));chart.style.width=(z/Math.min(z,1.8)*100)+'%'}status.textContent=Math.round(z*100)+'%';wrap.title=z>1?'Clique, segure e arraste para navegar':'Amplie o gráfico para navegar por arraste';}function button(t,fn){const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-label',titulo+': '+t);b.onclick=fn;tools.append(b);return b}function reset(){z=1;apply();wrap.scrollLeft=wrap.scrollTop=0;if(opts.reset)opts.reset()}button('Zoom +',()=>{z=Math.min(4,z*1.25);apply()});button('Zoom −',()=>{z=Math.max(1,z/1.25);apply()});button('Restaurar',reset);tools.append(status);if(opts.extra)opts.extra(tools,button);wrap.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();z=Math.max(1,Math.min(4,z*(e.deltaY<0?1.25:.8)));apply()},{passive:false});apply();return {reset};}
};
if(document.body.dataset.research==='pnsb'){ObservatorioGraficos.montar('ranking','Comparação por UF');ObservatorioGraficos.montar('distribution','Distribuição no território');}
