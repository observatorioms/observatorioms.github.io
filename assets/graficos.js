/* Observatório: controles reutilizáveis para gráficos, com zoom e arraste. */
(function(){
  function ensureStyle(){
    if(document.getElementById('obs-chart-style')) return;
    const style=document.createElement('style');
    style.id='obs-chart-style';
    style.textContent=`
    .chart-scroll{overflow:auto;max-height:720px;min-width:0;cursor:grab;user-select:none}
    .chart-scroll.dragging{cursor:grabbing}
    .chart-scroll svg,.chart-scroll .chart-content{display:block;max-width:none}
    .chart-tools{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0}
    .chart-tools button{font-size:12px;padding:7px 10px}
    .chart-tools output{font-size:12px;color:#52677b}
    `;
    document.head.append(style);
  }
  function makeDraggable(wrap){
    let drag=null,moved=false;
    wrap.addEventListener('pointerdown',e=>{
      if(e.button!==0) return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:wrap.scrollLeft,top:wrap.scrollTop};
      moved=false;
    });
    window.addEventListener('pointermove',e=>{
      if(!drag || e.pointerId!==drag.id) return;
      const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
      if(!moved && Math.hypot(dx,dy)<4) return;
      moved=true; wrap.classList.add('dragging');
      wrap.scrollLeft=drag.left-dx;
      wrap.scrollTop=drag.top-dy;
      e.preventDefault();
    },{passive:false});
    function end(e){
      if(!drag || e.pointerId!==drag.id) return;
      drag=null; wrap.classList.remove('dragging');
    }
    window.addEventListener('pointerup',end); window.addEventListener('pointercancel',end);
    wrap.addEventListener('dragstart',e=>e.preventDefault());
  }
  window.ObservatorioGraficos={
    montar(id,titulo,opts={}){
      ensureStyle();
      const chart=document.getElementById(id); if(!chart) return null;
      if(chart.parentElement && chart.parentElement.classList.contains('chart-scroll')) return chart.parentElement._obsApi||null;
      const wrap=document.createElement('div'); wrap.className='chart-scroll'; wrap.tabIndex=0; wrap.setAttribute('aria-label',titulo+' — área navegável');
      chart.before(wrap); wrap.append(chart);
      const tools=document.createElement('div'); tools.className='chart-tools'; wrap.before(tools);
      let z=1;
      const status=document.createElement('output'); status.setAttribute('aria-live','polite');
      function apply(){
        if(chart.tagName.toLowerCase()==='svg') chart.style.width=(z*100)+'%';
        else chart.style.transform=`scale(${z})`, chart.style.transformOrigin='top left', chart.style.width=(100/z)+'%';
        status.textContent=Math.round(z*100)+'%';
      }
      function button(txt,fn){const b=document.createElement('button'); b.type='button'; b.textContent=txt; b.onclick=fn; tools.append(b); return b;}
      function reset(){ z=1; apply(); wrap.scrollLeft=0; wrap.scrollTop=0; if(opts.reset) opts.reset(); }
      button('Zoom +',()=>{z=Math.min(4,z*1.25);apply()});
      button('Zoom −',()=>{z=Math.max(1,z/1.25);apply()});
      button('Restaurar',reset);
      tools.append(status);
      if(opts.extra) opts.extra(tools,button,wrap,chart,()=>z,(v)=>{z=v;apply()});
      wrap.addEventListener('wheel',e=>{if(!e.ctrlKey) return; e.preventDefault(); z=Math.max(1,Math.min(4,z*(e.deltaY<0?1.25:.8))); apply();},{passive:false});
      makeDraggable(wrap);
      apply();
      const api={reset,setZoom(v){z=Math.max(1,Math.min(4,v));apply()}}; wrap._obsApi=api; return api;
    }
  };
})();
