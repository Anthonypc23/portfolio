---
{
  "ordem": 12,
  "titulo": "MCP Brasil",
  "sub": "Dados públicos de Saúde e Educação para agentes",
  "cliente": "Inspirali",
  "periodo": "jun/2026",
  "cats": [
    "ia"
  ],
  "status": "Concluído",
  "dificuldade": 2,
  "papelResumo": "",
  "resumo": "41 ferramentas que dão aos agentes de IA acesso a dados públicos brasileiros: DataSUS/CNES, ANVISA, InfoDengue, IBGE, INEP e FNDE.",
  "dor": "O marketing precisava de insights de mercado de saúde e educação, mas os dados públicos estão espalhados em APIs instáveis.",
  "finalidade": "Um agente de insights de dados públicos dentro do chat corporativo.",
  "arquitetura": [
    {
      "no": "Usuário",
      "tipo": "Chat corporativo"
    },
    {
      "no": "Agente",
      "tipo": "LLM"
    },
    {
      "no": "41 ferramentas",
      "tipo": "MCP / OpenWebUI Tools"
    },
    {
      "no": "APIs públicas",
      "tipo": "DataSUS · ANVISA · IBGE · INEP · FNDE"
    }
  ],
  "ramos": [
    "Degradação limpa quando a fonte está fora"
  ],
  "papel": [
    "Adaptei os endpoints do projeto open source MCP Brasil para ferramentas da plataforma corporativa.",
    "Auditei as fontes ao vivo: 24 estáveis, 4 instáveis e 5 fora do ar na Saúde; 8 de 8 estáveis na Educação.",
    "Implementei degradação limpa: o agente avisa quando a fonte está fora."
  ],
  "resultados": [
    {
      "valor": "41",
      "rotulo": "ferramentas",
      "estimativa": false
    },
    {
      "valor": "32 de 41",
      "rotulo": "fontes estáveis na auditoria ao vivo",
      "estimativa": false
    }
  ],
  "resultado": "41 ferramentas",
  "stack": [
    "MCP",
    "OpenWebUI Tools",
    "APIs públicas governamentais"
  ]
}
---
