---
{
  "ordem": 8,
  "titulo": "Agente de Meta Ads",
  "sub": "Campanhas em linguagem natural",
  "cliente": "Inspirali",
  "periodo": "jun–jul/2026",
  "cats": [
    "ia"
  ],
  "status": "Em produção",
  "dificuldade": 3,
  "papelResumo": "",
  "resumo": "Agente no chat corporativo de IA (OpenWebUI) que analisa as campanhas de Meta Ads em linguagem natural.",
  "dor": "O marketing dependia de exportações manuais do Ads Manager. O MCP oficial da Meta não era compatível com a plataforma corporativa, porque a Meta recusa o registro dinâmico de cliente OAuth.",
  "finalidade": "Dar autonomia ao time de marketing para consultar desempenho de campanhas com números confiáveis.",
  "arquitetura": [
    {
      "no": "Usuário",
      "tipo": "OpenWebUI"
    },
    {
      "no": "LLM",
      "tipo": "Tool calling"
    },
    {
      "no": "4 meta-ferramentas",
      "tipo": "Orquestrador"
    },
    {
      "no": "~37 ferramentas",
      "tipo": "Somente leitura"
    },
    {
      "no": "Meta Marketing API",
      "tipo": "Token de System User"
    }
  ],
  "ramos": [
    "Gate de risco: leitura / escrita / gasto"
  ],
  "papel": [
    "Testei o MCP oficial (58 ferramentas), provei a incompatibilidade e tomei a decisão arquitetural de reimplementar as ferramentas direto na API oficial.",
    "Criei um padrão orquestrador: o modelo enxerga 4 ferramentas em vez de 37, o que economiza contexto e reduz erros.",
    "Coloquei um gate de risco por tipo de operação e execução em lote paralela.",
    "Corrigi uma subnotificação de leads."
  ],
  "resultados": [
    {
      "valor": "~42%",
      "rotulo": "dos leads subnotificados recuperados",
      "estimativa": false
    },
    {
      "valor": "2–3×",
      "rotulo": "inflação do custo por lead eliminada",
      "estimativa": false
    },
    {
      "valor": "6",
      "rotulo": "campanhas batendo exatamente com o Ads Manager",
      "estimativa": false
    }
  ],
  "resultado": "~42% dos leads recuperados",
  "stack": [
    "OpenWebUI",
    "LLM tool calling",
    "Meta Marketing API",
    "MCP (avaliação)",
    "Padrão orquestrador de ferramentas"
  ]
}
---
