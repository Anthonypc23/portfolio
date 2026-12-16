---
{
  "ordem": 5,
  "titulo": "Simulado ENAMED com IA",
  "sub": "Backend de simulados em produção",
  "cliente": "Inspirali",
  "periodo": "ago–dez/2026",
  "cats": [
    "ia",
    "devops",
    "cloud"
  ],
  "status": "Em produção",
  "dificuldade": 4,
  "papelResumo": "Responsável técnico",
  "resumo": "Backend que gera, com IA, simulados para o ENAMED (exame nacional dos egressos de medicina), com referências científicas e painel de desempenho por área e tema.",
  "dor": "O produto não seguia a matriz oficial do INEP. Não havia desempenho por tema, a busca de referências no PubMed falhava e as estatísticas tinham bugs (questão em branco contada como erro).",
  "finalidade": "Deixar o preparatório fiel ao exame oficial e dar ao aluno um diagnóstico de onde ele precisa estudar.",
  "arquitetura": [
    {
      "no": "App",
      "tipo": "Aluno"
    },
    {
      "no": "API",
      "tipo": "AWS EKS"
    },
    {
      "no": "LLM",
      "tipo": "Claude, com fallback para OpenAI"
    },
    {
      "no": "PubMed",
      "tipo": "Referências, com controle de concorrência"
    },
    {
      "no": "PostgreSQL",
      "tipo": "RDS"
    }
  ],
  "ramos": [
    "Esteira: GitLab CI → Helm → Argo CD → develop → test → release → produção"
  ],
  "papel": [
    "Analisei o sistema herdado, mapeei a infraestrutura e diagnostiquei a falha do PubMed: limite de requisições estourado por chamadas em paralelo sem controle.",
    "Pesquisei o edital e as notas técnicas do INEP e descobri que a matriz tem 7 áreas e que a nota usa TRI. Isso mudou o escopo do produto.",
    "Conduzi o alinhamento com o cliente, defini a cadência ágil e criei o backlog via API do Monday.",
    "Entreguei simulados de 20 a 100 questões, taxonomia oficial de temas e painel de desempenho com consultas otimizadas.",
    "Recusei implementar a TRI com justificativa arquitetural (não existe banco de itens calibrável) e propus alternativas.",
    "Operação em produção: diagnostiquei via Grafana uma falha de ambiente, corrigi truncamento por limite de tokens, migrei um LLM aposentado que passou a responder 404 e adicionei fallback entre provedores."
  ],
  "resultados": [
    {
      "valor": "Produção",
      "rotulo": "deploy com QA aprovado",
      "estimativa": false
    },
    {
      "valor": "111 → 201",
      "rotulo": "testes automatizados",
      "estimativa": false
    },
    {
      "valor": "4",
      "rotulo": "ambientes na esteira",
      "estimativa": false
    }
  ],
  "resultado": "Testes de 111 para 201",
  "stack": [
    "AWS EKS/ECR/RDS/SSM",
    "Helm",
    "Argo CD",
    "GitLab CI",
    "Grafana",
    "Claude + OpenAI (fallback)",
    "PubMed API",
    "Monday API"
  ]
}
---
