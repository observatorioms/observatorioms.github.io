(()=>{
  const base=document.body.dataset.base||'./';
  const current=document.body.dataset.research||'';
  const items=window.PESQUISAS||[];
  const nav=document.createElement('div');
  nav.className='portal-nav';
  nav.innerHTML=`<a class="brand" href="${base}index.html">◫ &nbsp; Observatório de Indicadores</a><nav><a href="${base}index.html">Início</a><select aria-label="Alternar pesquisa" id="portal-research"><option value="">Selecione</option>${items.map(p=>`<option value="${p.id}" ${p.id===current?'selected':''}>${p.sigla}</option>`).join('')}</select></nav>`;
  document.body.prepend(nav);
  nav.querySelector('select').onchange=e=>{if(e.target.value)location.href=base+'pesquisas/'+e.target.value+'/index.html'};
  const footer=document.createElement('div');
  footer.className='portal-footer'; footer.id='sobre';
  footer.innerHTML='<strong>Responsável:</strong> Igor Andrade<br><strong>Cargo:</strong> Analista de Planejamento, Gestão e Infraestrutura em Informações Geográficas e Estatísticas — Equipe SDI/SES-MS<br><strong>Contato:</strong> <a href="mailto:igor.andrade@ibge.gov.br">igor.andrade@ibge.gov.br</a><br><strong>Fonte dos dados:</strong> IBGE.<br><em>Este portal não é um canal oficial do IBGE nem representa o posicionamento institucional do órgão. Trata-se de uma iniciativa independente, desenvolvida com o objetivo de otimizar a visualização e facilitar a interpretação dos resultados estatísticos, sem vínculo formal com a administração central da instituição.</em>';
  document.body.append(footer);
})();
