---
{
  "ordem": 6,
  "titulo": "Portal de Despacho Operacional",
  "sub": "Modernização com paridade total",
  "cliente": "GOL Linhas Aéreas",
  "periodo": "set/2026 – atual",
  "cats": [
    "cloud",
    "devops"
  ],
  "status": "Em andamento",
  "dificuldade": 5,
  "papelResumo": "Backup do sucessor técnico do projeto",
  "resumo": "Reescrita do sistema usado pelos despachantes de voo e pelo Centro de Controle Operacional: malha de voos, peso e balanceamento, briefing, documentos de voo, caixa postal e relatórios.",
  "dor": "O legado em PHP/XSL tinha 159 aplicações e 176 templates. Era difícil de manter, sem observabilidade e preso a uma infraestrutura antiga, e não podia mudar de comportamento: é um sistema crítico da operação aérea.",
  "finalidade": "Modernizar com paridade total com o legado, numa arquitetura cloud com segurança corporativa.",
  "arquitetura": [
    {
      "no": "Usuário",
      "tipo": "Despachante / CCO"
    },
    {
      "no": "Akamai WAF",
      "tipo": "Borda"
    },
    {
      "no": "Entra ID",
      "tipo": "SAML"
    },
    {
      "no": "Angular SPA + BFF .NET",
      "tipo": "Front"
    },
    {
      "no": "APIs por domínio",
      "tipo": "Oracle Cloud OKE"
    },
    {
      "no": "Dados e integrações",
      "tipo": "Oracle DB · Object Storage · Vault · IBM MQ"
    }
  ],
  "ramos": [
    "Esteira: GitHub Actions → OCIR → GitOps (dev/hom/prod)",
    "Observabilidade: Elastic/Kibana · Datadog"
  ],
  "papel": [
    "Auditei os acessos aos 8 repositórios e identifiquei uma credencial exposta.",
    "Fiz o inventário de uso do legado e o mapa de fronteiras de cada fluxo na arquitetura-alvo.",
    "Paridade com o legado em peso/ZFW, plano de voo, caixa postal e relatórios, incluindo prova de paridade visual pixel a pixel.",
    "Dados: réplica local revalidada (65 tabelas, 82 índices, 53 chaves), testes de caracterização dos drivers PostgreSQL e Oracle e inventário SQL de 2.199 fontes.",
    "Homologação: diagnostiquei a falha de login SAML no Entra ID (DNS e ingress) e um erro de credencial no Oracle; carga de cadastros com 99,96% de cobertura na tradução ICAO→IATA.",
    "Corrigi 8 bugs de homologação, otimizei a geração de Excel para streaming e validei 123 achados de QA contra o legado."
  ],
  "resultados": [
    {
      "valor": "516",
      "rotulo": "asserções de caracterização, 0 falhas",
      "estimativa": false
    },
    {
      "valor": "54/54",
      "rotulo": "harness de banco",
      "estimativa": false
    },
    {
      "valor": "15,5 → 9,2 MiB",
      "rotulo": "pico de memória do relatório",
      "estimativa": false
    },
    {
      "valor": "103 de 123",
      "rotulo": "achados de QA iguais ao legado ou melhoria",
      "estimativa": false
    }
  ],
  "resultado": "516 asserções, 0 falhas",
  "stack": [
    "Oracle Cloud (OKE, OCIR, Vault, Object Storage)",
    "GitHub Actions",
    "GitOps",
    "Docker",
    "Akamai WAF",
    "Microsoft Entra ID (SAML)",
    "Oracle DB",
    "IBM MQ",
    "Elastic/Kibana",
    "Datadog",
    "BFF"
  ]
}
---
