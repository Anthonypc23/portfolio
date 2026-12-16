---
{
  "ordem": 9,
  "titulo": "Squad de agentes de IA: decisão de arquitetura",
  "sub": "LangGraph × Claude Agent SDK",
  "cliente": "Inspirali",
  "periodo": "ago/2026",
  "cats": [
    "ia"
  ],
  "status": "Decidido",
  "dificuldade": 3,
  "papelResumo": "Responsável pela frente",
  "resumo": "Desenho de uma squad multiagente (PM, UX, Tech Lead, Arquiteto, Dev e QA) que transforma a transcrição de uma reunião em especificação no Notion e tarefas no Monday, com um humano aprovando cada etapa.",
  "dor": "Perde-se contexto entre reunião, especificação e backlog, e não havia critério para escolher qual plataforma de agentes adotar.",
  "finalidade": "Escolher o motor de orquestração com base em evidência, não em opinião.",
  "arquitetura": [
    {
      "no": "Reunião",
      "tipo": "Transcrição"
    },
    {
      "no": "Squad de agentes",
      "tipo": "PM · UX · TL · Arquiteto · Dev · QA"
    },
    {
      "no": "Aprovação humana",
      "tipo": "Em cada etapa"
    },
    {
      "no": "Notion",
      "tipo": "Especificação"
    },
    {
      "no": "Monday",
      "tipo": "Tarefas"
    }
  ],
  "ramos": [],
  "papel": [
    "Comparei 9 plataformas (Notion Agents, LangGraph, CrewAI, Microsoft Agent Framework, Claude Agent SDK, OpenAI Agents SDK, n8n, Dify e SaaS) em 9 requisitos.",
    "Fiz o spike real: o mesmo fluxo em LangGraph e em Claude Agent SDK, com checkpoint e interrupção para aprovação humana.",
    "Escrevi o ADR-001 recomendando LangGraph.",
    "Validei os MCPs de Notion e Monday."
  ],
  "resultados": [
    {
      "valor": "~US$ 0,12",
      "rotulo": "por ciclo completo (reunião → especificação → tarefas)",
      "estimativa": false
    },
    {
      "valor": "ADR-001",
      "rotulo": "decisão arquitetural documentada",
      "estimativa": false
    }
  ],
  "resultado": "Ciclo completo por ~US$ 0,12",
  "stack": [
    "LangGraph",
    "Claude Agent SDK",
    "MCP (Notion, Monday)",
    "Human-in-the-loop",
    "ADR"
  ]
}
---
