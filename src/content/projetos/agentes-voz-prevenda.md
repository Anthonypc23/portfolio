---
{
  "ordem": 12,
  "titulo": "Agentes de voz para pré-venda",
  "sub": "~10 agentes e versionamento de agentes",
  "cliente": "Alest e clientes",
  "periodo": "fev–nov/2026",
  "cats": [
    "voz",
    "ia",
    "cloud"
  ],
  "status": "Demos e produção",
  "dificuldade": 4,
  "papelResumo": "Ponto focal de ElevenLabs",
  "resumo": "Conjunto de cerca de 10 agentes conversacionais de voz para demonstrações comerciais e clientes: aviação, saúde, bancos, imobiliário, institucional e B2B.",
  "dor": "Os clientes queriam ver IA de voz resolvendo o processo deles (agendar, qualificar lead, autenticar cliente), e a Alest precisava de demos funcionais integradas a sistemas reais.",
  "finalidade": "Demonstrações comerciais funcionais e agentes reutilizáveis entre verticais.",
  "arquitetura": [
    {
      "no": "Ligação / site",
      "tipo": "Voz"
    },
    {
      "no": "Agente ElevenLabs",
      "tipo": "Workflow + ferramentas"
    },
    {
      "no": "Backends serverless",
      "tipo": "Cloud Functions · Cloud Run"
    },
    {
      "no": "Integrações",
      "tipo": "Make.com · Zapier MCP · Notion · Monday · Sheets"
    }
  ],
  "ramos": [
    "Servidor MCP próprio (8 ferramentas) para catálogo B2B"
  ],
  "papel": [
    "Autenticação de cliente (aviação) com MFA, refatorada de prompt único para workflow, com branch → testes → merge via API.",
    "SDR odontológico, atendente bancário com CPF + 2FA, SDR imobiliário, assistente de site com 31 testes E2E e catálogo B2B com servidor MCP próprio.",
    "Versionamento de agentes com branches: backup, refatoração, suíte de testes, merge e conferência pós-merge, tudo via API. Exemplo: alucinação de senha corrigida, de 0/2 para 3/3 nos testes.",
    "Otimização de latência com troca de modelo e turno especulativo.",
    "Documentação de enablement: stack, segurança (LGPD e BACEN) e como adaptar cada agente para outras verticais."
  ],
  "resultados": [
    {
      "valor": "~10",
      "rotulo": "agentes de voz",
      "estimativa": false
    },
    {
      "valor": "0/2 → 3/3",
      "rotulo": "testes após corrigir alucinação",
      "estimativa": false
    },
    {
      "valor": "~2,0 → ~1,2 s",
      "rotulo": "latência (estimativa)",
      "estimativa": true
    }
  ],
  "resultado": "~10 agentes de voz",
  "stack": [
    "ElevenLabs Agents",
    "Claude/GPT/Gemini",
    "MCP (próprio e Zapier)",
    "Google Cloud Functions",
    "Cloud Run",
    "Make.com",
    "Twilio",
    "Testes automatizados de agentes"
  ]
}
---
