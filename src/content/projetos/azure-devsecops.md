---
{
  "ordem": 4,
  "titulo": "Esteiras Azure DevOps com DevSecOps",
  "sub": "GitLab → Azure DevOps",
  "cliente": "Inspirali",
  "periodo": "out–nov/2026",
  "cats": [
    "devops",
    "cloud"
  ],
  "status": "Concluído",
  "dificuldade": 4,
  "papelResumo": "",
  "resumo": "Migração dos repositórios e esteiras da squad de IA do GitLab para o Azure DevOps corporativo, no padrão de segurança da área de AppSec.",
  "dor": "As aplicações de IA estavam fora do padrão corporativo de esteira e segurança: chaves de nuvem estáticas, nenhum gate de segurança bloqueante e dados sensíveis no histórico de um dos repositórios.",
  "finalidade": "Colocar as aplicações de IA na esteira oficial, com deploy rastreável, sem credenciais estáticas e com análise de segurança obrigatória.",
  "arquitetura": [
    {
      "no": "Azure Repos",
      "tipo": "Código"
    },
    {
      "no": "Azure Pipelines",
      "tipo": "Build + Qwiet · Orca · Gitleaks"
    },
    {
      "no": "ECR",
      "tipo": "Imagens"
    },
    {
      "no": "Azure Releases",
      "tipo": "Aprovação manual + guards"
    },
    {
      "no": "OIDC → AWS IAM",
      "tipo": "Sem chaves estáticas"
    },
    {
      "no": "EKS",
      "tipo": "Deploy"
    }
  ],
  "ramos": [],
  "papel": [
    "Operei e tomei as decisões da migração de 12 repositórios via AWX.",
    "Esteira da aplicação de Transferência Externa: builds separados para backend e frontend, imagem única para web, worker e beat, e releases com aprovação manual.",
    "OIDC para AWS, sem chaves estáticas, e guards que barram branch, commit, tag, conta ou namespace inválidos.",
    "Probes de diagnóstico de STS, RBAC do EKS e saúde da aplicação.",
    "Qwiet SAST em modo estrito: resolvi permissão, cota e baseline, tirei o token da URL e removi o \"continua mesmo com erro\".",
    "Saneamento de histórico git com dados sensíveis, num ensaio isolado validado com git fsck.",
    "Sentry integrado em duas aplicações de IA."
  ],
  "resultados": [
    {
      "valor": "12",
      "rotulo": "repositórios migrados",
      "estimativa": false
    },
    {
      "valor": "DEV",
      "rotulo": "deploy verificado",
      "estimativa": false
    },
    {
      "valor": "All rules passed",
      "rotulo": "Qwiet em modo bloqueante",
      "estimativa": false
    }
  ],
  "resultado": "12 repositórios migrados",
  "stack": [
    "Azure DevOps",
    "AWS IAM OIDC",
    "EKS",
    "ECR",
    "Secrets Manager",
    "AWX/Ansible",
    "Qwiet",
    "Orca",
    "Gitleaks",
    "Sentry",
    "kubectl"
  ]
}
---
