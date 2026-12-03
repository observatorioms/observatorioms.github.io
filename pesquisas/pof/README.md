# Observatório — POF 1.0
Abra index.html no navegador. Dados locais em pof-data.js; não requer servidor. A malha geográfica é solicitada à API pública do IBGE em tempo de execução; se indisponível, usa cartograma esquemático claramente identificado. A API não pôde ser testada no ambiente de criação.
## GitHub Pages
Crie repositório público, envie os arquivos desta pasta (index.html na raiz), abra Settings > Pages > Deploy from a branch > main / root > Save. Use o endereço publicado no Google Sites: Inserir > Incorporar > URL.
## Arquitetura
index.html: interface e estilos; app.js: filtros, gráficos, mapas e exportação; pof-data.js: dados e metadados. Para nova pesquisa, crie um JS com window.RESEARCHES.push(objeto) seguindo o esquema existente e carregue antes de app.js. Pesquisas com dimensões diferentes exigirão adaptação do motor. O importador Python (openpyxl) reproduz a extração: python importar_pof.py arquivo.zip.
## Limites
Média simples, não estimativa nacional. Símbolos não numéricos preservados. Exportação SVG do mapa sem legenda externa; CSV inclui todas as colunas da rubrica filtrada. Não há dados municipais nesta fonte. Não foi executado teste visual em navegador nesta sessão.
