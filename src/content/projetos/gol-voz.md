---
{
  "ordem": 1,
  "titulo": "Migração do agente de voz da GOL",
  "sub": "Zoom Virtual Agent → ElevenLabs",
  "cliente": "GOL Linhas Aéreas",
  "periodo": "nov/2026",
  "cats": [
    "ia",
    "voz",
    "cloud"
  ],
  "status": "Concluído",
  "dificuldade": 5,
  "papelResumo": "Projeto conduzido por mim do início ao fim",
  "resumo": "Réplica do agente de voz da central de atendimento da GOL que informa ao cliente os seus próximos voos, migrada de plataforma com o mesmo comportamento e as mesmas integrações.",
  "dor": "O agente de produção estava preso ao Zoom Virtual Agent. Migrar um agente com 22 habilidades, 21 ferramentas e um prompt de cerca de 30 mil caracteres, sem documentação e sem quebrar nenhuma jornada do cliente, era um risco alto.",
  "finalidade": "Provar que a migração para a ElevenLabs entrega paridade de comportamento, com mais qualidade de voz e menor latência, e servir de demonstração para a diretoria.",
  "arquitetura": [
    {
      "no": "Ligação",
      "tipo": "Twilio"
    },
    {
      "no": "Agente ElevenLabs",
      "tipo": "Workflow de 19 nós + RAG"
    },
    {
      "no": "Webhooks",
      "tipo": "Chamadas de ferramenta"
    },
    {
      "no": "Cloudflare Workers",
      "tipo": "Camada que imita o runtime do Zoom"
    },
    {
      "no": "KV",
      "tipo": "Sessão isolada"
    },
    {
      "no": "APIs GOL / Sabre",
      "tipo": "Homologação"
    }
  ],
  "ramos": [
    "Agente de pesquisa de satisfação",
    "Transferência para atendente humano"
  ],
  "papel": [
    "Engenharia reversa somente leitura do agente de produção e dos fluxos do Contact Center, com um gerador de documentação que remove segredos automaticamente e falha se sobrar algum.",
    "Agente como código: workflow de 19 nós e 53 arestas publicado pela API, com uma jornada por nó (login, reserva, check-in, situação de voo, reembolso e outras).",
    "Backend serverless em Cloudflare Workers + KV que roda sem alteração os scripts originais do Zoom. Os tokens da GOL nunca chegam à ElevenLabs, que só recebe um id de sessão. Logs sem dados pessoais. Deploy pela API, sem wrangler.",
    "RAG com 94 documentos da base de conhecimento, depois de remover conteúdo repetido de 132 artigos.",
    "Qualidade: verificador de grafo, simulador com 31 cenários e suíte de testes de paridade versionada, rodando pela API."
  ],
  "resultados": [
    {
      "valor": "90/90",
      "rotulo": "execuções aprovadas (100%) na suíte de paridade (30 testes × 3)",
      "estimativa": false
    },
    {
      "valor": "14 → 1",
      "rotulo": "arestas redundantes no grafo do workflow",
      "estimativa": false
    },
    {
      "valor": "Real",
      "rotulo": "transferência para atendente humano validada em ligação real",
      "estimativa": false
    }
  ],
  "resultado": "90/90 testes de paridade",
  "stack": [
    "ElevenLabs Agents",
    "Cloudflare Workers + KV",
    "Serverless",
    "RAG",
    "Webhooks",
    "Twilio",
    "Zoom Contact Center",
    "Testes automatizados de agentes"
  ]
}
---
