# Observatório 2.3

Atualização: banner da home, cartões compactos, rodapé e zoom de gráficos. Base 2.1 + cartogramas 2.2 preservados.

# Observatório de Indicadores 2.0
Projeto pessoal independente de Igor Andrade. Não é canal oficial do IBGE.

## Publicação gratuita
1. Extraia o ZIP completo. Dentro da pasta, selecione index.html, assets, malhas, pesquisas e README.md. Não envie o ZIP fechado.
2. No GitHub, crie um repositório público chamado painel-ibge (ou use o existente). Em Code > Add file > Upload files, arraste os arquivos E as pastas mantendo a estrutura. Clique Commit changes. Se já existiam arquivos da versão anterior, o index.html da raiz deve ser substituído; arquivos antigos soltos não são utilizados pela nova versão.
3. Settings > Pages > Source: Deploy from a branch > main > / (root) > Save. Abra o endereço exibido em Pages quando a publicação terminar.
4. Teste os cartões POF e PNSB, o menu Pesquisas, o mapa municipal e a exportação. A PNSB carrega JSON via HTTP; abrir index.html diretamente no Windows não basta para testar a PNSB. Use o endereço publicado. Não é necessário Google Sites.

## Estrutura e manutenção
- index.html: página inicial, arte SVG temática original.
- assets/catalogo.js: lista de pesquisas. Adicionar novo registro ao incluir módulo.
- assets/estilo.css: identidade visual compartilhada.
- assets/navegacao.js: navegação e rodapé compartilhados.
- pesquisas/pof/: módulo anterior com navegação integrada, dados e malha estadual.
- pesquisas/pnsb/: módulo 2024, painel.js, dados municipais e tabelas MAP/MRS.
- malhas/: caminhos SVG municipais derivados da malha oficial 2025 (Brasil e UFs), simplificados a 1.800 m em projeção EPSG:5880; não são arquivos GIS de precisão.

## Dados e limitações
MAP: 525 variáveis, 5.570 registros, 118 tabelas. MRS: 735 variáveis, 5.570 registros, 170 tabelas. Todos os 5.570 códigos de cada base encontram correspondência na malha, que contém 5.573 geometrias. Três códigos adicionais (5101837, 4300001, 4300002) permanecem sem dados. Não foram fornecidos módulos de água e esgoto. O mapa destaca a resposta escolhida, não representa automaticamente medidas contínuas. As comparações calculadas incluem todos os registros da base no denominador; não equivalem necessariamente aos universos oficiais. Tabelas oficiais preservam valores, títulos e notas, mas não a formatação e mesclagem originais. Exportação SVG/PNG inclui somente a geometria e cores (legenda externa não incluída). O acesso ao navegador de teste via HTTP foi bloqueado pelo ambiente; sintaxe JS e integridade de dados verificadas, teste final após publicação necessário.


## Versão 2.1 — correção PNSB
A PNSB agora carrega dados e malhas por scripts locais, sem fetch, permitindo abrir index.html diretamente no Windows. Corrigido o índice da coluna UF. Para publicar, envie o conteúdo completo do ZIP, mantendo as pastas. Os antigos JSON podem permanecer no GitHub, mas não são usados pela PNSB.
