# Analise de Desempenho de Vendas por Unidade

Dashboard executivo responsivo para acompanhar o volume de vendas de cinco unidades comerciais. O projeto consolida dados mensais, calcula metas e apresentacao de KPIs, ranking, comparacoes e insights acionaveis.

## Dashboard online

O dashboard e publicado pelo GitHub Pages sempre que as alteracoes da interface chegam a branch `main`.
Na primeira publicacao, em **Settings → Pages**, selecione **GitHub Actions** como origem de build:

**https://maribarboza.github.io/analise-vendas-lojas./**

O primeiro deploy pode levar alguns minutos. Se a publicacao ainda nao estiver ativa, confira a execucao de **Publicar dashboard** na aba **Actions** do repositorio.

## Como executar

```bash
python3 -m http.server 4173
```

Acesse `http://localhost:4173`.

Para gerar o resumo executivo no terminal:

```bash
python3 scripts/analyze.py
```

## Estrutura

- `index.html`: estrutura semantica e acessivel do dashboard
- `styles.css`: layout responsivo e estados visuais
- `app.js`: leitura dos dados, filtros e calculos no navegador
- `data/sales.csv`: base mensal utilizada pela interface
- `scripts/analyze.py`: analise reutilizavel em Python
- `tests/test_analyze.py`: testes dos indicadores principais

## Dados

Cada registro representa o volume de vendas e a meta de uma loja em um mes. Os totais consolidados correspondem ao periodo original de Jan-Mar 2025.
