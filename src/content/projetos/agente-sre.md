---
{
  "ordem": 2,
  "titulo": "Agente SRE: incidentes com IA",
  "sub": "HolmesGPT + LiteLLM em AWS EKS",
  "cliente": "Inspirali",
  "periodo": "jul–out/2026",
  "cats": [
    "ia",
    "devops",
    "cloud"
  ],
  "status": "Validado",
  "dificuldade": 5,
  "papelResumo": "",
  "resumo": "Plataforma em que um agente de IA (HolmesGPT) investiga incidentes no cluster Kubernetes com acesso somente leitura e devolve a causa provável, as evidências e uma recomendação.",
  "dor": "Investigar incidentes era um trabalho manual, espalhado entre Prometheus, Grafana, Loki, Sentry e console da AWS. Os alertas chegavam sem contexto, e o tempo até o diagnóstico dependia de quem estivesse de plantão.",
  "finalidade": "Reduzir o tempo de diagnóstico do time de DevOps com um agente auditável, seguro e com custo controlado.",
  "arquitetura": [
    {
      "no": "Alertmanager",
      "tipo": "Webhook de alertas"
    },
    {
      "no": "Tela de Alertas",
      "tipo": "Lê o Loki, sem banco novo"
    },
    {
      "no": "Front",
      "tipo": "Proxy server-side que mascara PII e segredos"
    },
    {
      "no": "HolmesGPT",
      "tipo": "EKS, somente leitura"
    },
    {
      "no": "LiteLLM",
      "tipo": "Gateway com fallback Claude ↔ GPT"
    },
    {
      "no": "Observabilidade",
      "tipo": "Prometheus · Loki · Grafana · Sentry · AWS"
    }
  ],
  "ramos": [
    "Aprovação humana antes de investigar",
    "Kill switch"
  ],
  "papel": [
    "Discovery técnico: consolidei 8 frentes de IA num mapa do que estava decidido e em aberto, com dono para cada item. Isso gerou 26 decisões formais e 17 tarefas.",
    "Interface do agente: fluxo de aprovação humana, kill switch, seletor de modelo e resumo de custo, tokens e latência por investigação.",
    "Segurança e LGPD: mascaramento de segredos e de PII numa camada server-side, inclusive quando o segredo chega partido entre pacotes de rede.",
    "Governança de IA: política de autonomia, guardrails, 13 runbooks de incidentes, golden set com 14 casos e red team com 6 ataques.",
    "Sistema de alertas integrado ao Alertmanager e validado em produção.",
    "FinOps: mapeei o custo-base (US$ 161 em 395 chamadas, 92% no modelo mais caro), diagnostiquei crescimento quadrático no loop do agente e propus prompt caching.",
    "Migração da esteira do GitLab CI para o Azure Pipelines, com OIDC para AWS EKS e gates de segurança (Gitleaks, Qwiet, Orca)."
  ],
  "resultados": [
    {
      "valor": "26 → 0",
      "rotulo": "vulnerabilidades (3 críticas)",
      "estimativa": false
    },
    {
      "valor": "182",
      "rotulo": "testes automatizados",
      "estimativa": false
    },
    {
      "valor": "5 de 6",
      "rotulo": "ataques de red team bloqueados; o restante virou teste",
      "estimativa": false
    },
    {
      "valor": "61–74%",
      "rotulo": "economia projetada por consulta com caching (estimativa)",
      "estimativa": true
    }
  ],
  "resultado": "26 → 0 vulnerabilidades",
  "stack": [
    "AWS EKS/ECR",
    "HolmesGPT",
    "LiteLLM",
    "Claude/GPT",
    "Prometheus",
    "Loki",
    "Grafana",
    "Alertmanager",
    "Sentry",
    "Azure Pipelines",
    "OIDC",
    "Gitleaks",
    "Qwiet",
    "Orca",
    "Docker"
  ]
}
---
