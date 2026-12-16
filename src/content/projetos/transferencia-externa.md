---
{
  "ordem": 5,
  "titulo": "Transferência Externa de Medicina",
  "sub": "Arquitetura de produção + equivalência curricular com IA",
  "cliente": "Inspirali",
  "periodo": "out/2026 – atual",
  "cats": [
    "cloud",
    "ia",
    "devops"
  ],
  "status": "Em andamento",
  "dificuldade": 4,
  "papelResumo": "Lidero a frente de equivalência curricular",
  "resumo": "Plataforma que digitaliza a transferência de alunos de medicina entre 11 faculdades: inscrição, prova, documentos, pré-análise por IA, análise humana, equivalência curricular e matrícula.",
  "dor": "O processo rodava em planilhas por regional, com análise documental e curricular manual, sem padronização entre as instituições.",
  "finalidade": "Padronizar e acelerar a análise. A IA faz a leitura de documentos (OCR) e a equivalência curricular, e a decisão final fica com um humano.",
  "arquitetura": [
    {
      "no": "Portais",
      "tipo": "Candidato e Gestão (white label)"
    },
    {
      "no": "AWS EKS",
      "tipo": "API + workers assíncronos"
    },
    {
      "no": "Dados",
      "tipo": "RDS · S3 · Cognito · SES · SSM"
    },
    {
      "no": "Módulo de IA",
      "tipo": "OCR + LLM (OpenAI, fallback Anthropic)"
    },
    {
      "no": "Integrações",
      "tipo": "Cloudflare · Databricks · Oracle"
    }
  ],
  "ramos": [
    "Decisão final sempre humana"
  ],
  "papel": [
    "Desenhei a arquitetura de produção na AWS e fiz uma revisão de over-engineering pelo volume real (~178 inscritos por processo): réplicas fixas, sem multi-AZ e só dois ambientes.",
    "Escrevi o checklist do go-live.",
    "Desenvolvi módulos da plataforma: análise documental, painel da instituição, white label por instituição e etapa de análise curricular.",
    "Criei uma \"IA falsa\" determinística para testar o fluxo de ponta a ponta sem custo de LLM, permitida só em dev e test.",
    "Corrigi uma falha de fila assíncrona que derrubava todo upload e montei o deploy automático em DEV.",
    "Lidero o módulo de equivalência curricular: diagnóstico com a coordenação acadêmica e roadmap em 4 fases até o go-live."
  ],
  "resultados": [
    {
      "valor": "15",
      "rotulo": "PRs mesclados",
      "estimativa": false
    },
    {
      "valor": "Volume real",
      "rotulo": "arquitetura dimensionada sem over-engineering",
      "estimativa": false
    },
    {
      "valor": "20/01/2027",
      "rotulo": "go-live previsto",
      "estimativa": false
    }
  ],
  "resultado": "Arquitetura dimensionada pelo volume real",
  "stack": [
    "AWS EKS",
    "RDS",
    "S3",
    "Cognito",
    "SES",
    "SSM",
    "Helm",
    "Cloudflare",
    "Databricks",
    "Azure DevOps",
    "OCR + LLM",
    "Filas assíncronas"
  ]
}
---
