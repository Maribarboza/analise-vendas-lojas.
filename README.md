# Análise de vendas por loja

Dashboard interativo e projeto de análise de dados para comparar vendas de cinco lojas. Explore indicadores, ranking, metas e insights em uma interface responsiva, ou execute o relatório analítico em Python.

**[Abrir o dashboard online](https://maribarboza.github.io/analise-vendas-lojas./)** · **[Ver código-fonte](https://github.com/Maribarboza/analise-vendas-lojas.)**

> **English:** An interactive sales analysis dashboard for comparing five stores, with KPIs, rankings, monthly filters and a Python report.

## O que você encontra

- Indicadores de vendas totais, média por loja e destaques de desempenho.
- Gráfico comparativo, ranking e detalhamento de metas por unidade.
- Filtro mensal e insights para apoiar decisões comerciais.
- Relatório reproduzível em Python e testes automatizados.
- Interface responsiva, sem dependências de build no navegador.

## Resultado consolidado

Os totais abaixo são os valores consolidados apresentados na análise original para as cinco lojas:

| Loja | Vendas no período |
| --- | ---: |
| Loja E | 21.000 |
| Loja B | 18.000 |
| Loja D | 15.000 |
| Loja A | 12.000 |
| Loja C | 9.000 |
| **Total** | **75.000** |

A média é de **15.000 por loja**. As lojas E e B concentram **52%** do total; a loja C é o principal ponto de atenção em relação à média.

## Dados e metodologia

O arquivo `data/sales.csv` contém uma distribuição mensal e metas criada para demonstrar o filtro por período e os indicadores do dashboard. A análise original fornecia apenas os totais consolidados por loja; portanto, os valores mensais e as metas **são ilustrativos e não devem ser interpretados como registros históricos reais**. Os valores são exibidos em reais (R$) no dashboard.

Para usar dados próprios, substitua o CSV mantendo as colunas `loja`, `mes`, `vendas` e `meta`. Use datas no formato `AAAA-MM` e valores numéricos sem separadores de milhar.

## Executar localmente

Requer Python 3; não há dependências externas.

```bash
python3 -m http.server 4173
```

Abra `http://localhost:4173` no navegador. Para gerar o relatório no terminal:

```bash
python3 scripts/analyze.py
```

Para rodar os testes:

```bash
python3 -m unittest discover -s tests -v
```

## Tecnologias

HTML · CSS · JavaScript · Python · CSV · GitHub Pages

## Estrutura do projeto

| Caminho | Descrição |
| --- | --- |
| `index.html`, `styles.css`, `app.js` | Interface, estilos e visualizações interativas |
| `data/sales.csv` | Dados demonstrativos de vendas e metas |
| `scripts/analyze.py` | Análise e relatório de linha de comando |
| `tests/test_analyze.py` | Testes dos cálculos e indicadores |
| `.github/workflows/pages.yml` | Publicação automática no GitHub Pages |

## English summary

This portfolio project demonstrates **sales data analysis**, **business intelligence**, and **data visualization** with an interactive store performance dashboard. It includes monthly filters, KPIs, rankings, sample CSV data, a Python CLI report, and automated tests. The monthly figures and targets are illustrative; only the consolidated store totals come from the original analysis.
