---
{
  "ordem": 10,
  "titulo": "FinOps de LLMs",
  "sub": "Custos de 3 gateways LiteLLM",
  "cliente": "Inspirali",
  "periodo": "out/2026",
  "cats": [
    "ia",
    "cloud"
  ],
  "status": "Concluído",
  "dificuldade": 2,
  "papelResumo": "",
  "resumo": "Painel de custos consolidando os 3 gateways LiteLLM da empresa.",
  "dor": "Não havia visão consolidada de quanto cada produto gastava com IA, nem de quais modelos concentravam o custo. Além disso, o filtro de datas do LiteLLM tinha um bug.",
  "finalidade": "Dar à liderança uma base de dados para decidir modelo padrão, orçamento e otimizações.",
  "arquitetura": [
    {
      "no": "3 gateways LiteLLM",
      "tipo": "Logs de consumo"
    },
    {
      "no": "Consolidação",
      "tipo": "Correção do filtro de datas"
    },
    {
      "no": "Painel",
      "tipo": "Custo por produto e por modelo"
    }
  ],
  "ramos": [],
  "papel": [
    "Consolidei o consumo dos 3 gateways e contornei o bug do filtro de datas.",
    "Analisei 3 meses de uso por produto e por modelo."
  ],
  "resultados": [
    {
      "valor": "US$ 30,6 mil",
      "rotulo": "em consumo analisado (3 meses)",
      "estimativa": false
    },
    {
      "valor": "233.936",
      "rotulo": "requisições · 40 modelos",
      "estimativa": false
    },
    {
      "valor": "83% · 65%",
      "rotulo": "do custo em um produto · em um modelo",
      "estimativa": false
    }
  ],
  "resultado": "US$ 30,6 mil analisados",
  "stack": [
    "LiteLLM",
    "FinOps",
    "Análise de consumo de LLM"
  ]
}
---
