// Dados do perfil (tudo que não é projeto). Os projetos ficam em src/content/projetos/.
// Fonte: PERFIL_PROFISSIONAL.md + correções confirmadas pelo Anthony (16/12/2026).
// Confidencialidade: só clientes autorizados (GOL, Inspirali); nada de URLs ou sistemas internos.

export const perfil = {
  pessoa: {
    nome: "Anthony Richard Santos da Costa",
    nomeCurto: "Anthony Richard",
    titulo: "Engenheiro de IA, Cloud e DevOps",
    local: "São Paulo, Brasil",
    foto: "/assets/foto.jpg",
    iniciais: "AR",
    frase: "Levo projetos de IA do discovery à produção.",
    sobre: [
      "Sou desenvolvedor de software na Alest, consultoria parceira AWS, Google Cloud e ElevenLabs. Trabalho alocado em clientes enterprise como GOL Linhas Aéreas e Inspirali (grupo Ânima Educação).",
      "Meu foco é a interseção entre IA aplicada, Cloud e DevOps: agentes de voz, agentes com ferramentas, backends com LLM, governança de IA e esteiras de CI/CD seguras em cloud.",
      "Uso agentes de código como parte central do meu fluxo. Orquestro agentes e mantenho a memória e as regras de cada projeto, o que me deixa entregar mais rápido sem perder qualidade.",
    ],
    atributos: [
      { k: "Classe", v: "Engenheiro de IA" },
      { k: "Base", v: "São Paulo" },
      { k: "Guilda", v: "Alest Consultoria" },
      { k: "Especialidade", v: "IA · Cloud · DevOps" },
      { k: "Formação", v: "Ciência da Computação (UNIP)" },
    ],
  },

  hobbies: [
    { titulo: "Jogos de estratégia", texto: "Gosto de planejar alguns passos à frente, gerenciar recursos e ajustar a estratégia conforme o jogo muda. É o mesmo raciocínio de desenhar uma arquitetura.", icone: "♜" },
    { titulo: "Estudo de música", texto: "Estudo música com constância. Prática diária, evolução aos poucos e ouvido atento a detalhes.", icone: "♪" },
    { titulo: "Estética 8-bit e 2D", texto: "A estética dos jogos 2D é a minha favorita. Por isso este portfólio tem um tema 8-bit.", icone: "▣" },
  ],

  experiencia: [
    { org: "Alest Consultoria", cargo: "Desenvolvedor de Software", periodo: "set/2025 – atual", atual: true,
      texto: "IA aplicada, Cloud e DevOps em clientes enterprise.",
      frentes: [
        { cliente: "Alest (pré-venda)", periodo: "fev–mai/2026", frente: "Agentes de voz ElevenLabs e servidores MCP" },
        { cliente: "Inspirali / Ânima Educação", periodo: "jun/2026 – atual", frente: "Time de IA: agente SRE, simulado com IA, Azure DevOps, Transferência Externa" },
        { cliente: "GOL Linhas Aéreas", periodo: "set/2026 – atual", frente: "Modernização do Portal de Despacho Operacional" },
        { cliente: "GOL Linhas Aéreas", periodo: "nov/2026", frente: "Migração do agente de voz do Zoom para a ElevenLabs" },
      ] },
    { org: "Tech Blues Automações", cargo: "Técnico de Automação", periodo: "abr/2024 – abr/2025",
      texto: "Automação com JavaScript e Node.js, testes com Selenium e esteiras de CI/CD." },
    { org: "Carrefour", cargo: "Atendimento E-commerce", periodo: "2021 – 2024",
      texto: "Suporte ao cliente interno em plataformas digitais." },
  ],

  categorias: [
    { id: "todos", nome: "Todos" },
    { id: "cloud", nome: "Cloud" },
    { id: "devops", nome: "DevOps" },
    { id: "ia", nome: "IA" },
    { id: "voz", nome: "Agentes de voz" },
    { id: "produto", nome: "Produto próprio" },
  ],

  competencias: [
    { area: "Cloud AWS", itens: ["EKS", "ECR", "RDS", "S3", "Cognito", "SES", "SSM", "Secrets Manager", "IAM + OIDC"] },
    { area: "Outras clouds", itens: ["Oracle Cloud (OKE, OCIR, Vault)", "Google Cloud (Cloud Run, Functions)", "Cloudflare Workers + KV"] },
    { area: "CI/CD e GitOps", itens: ["Azure DevOps", "GitHub Actions", "GitLab CI", "Argo CD", "Helm", "Docker", "AWX/Ansible"] },
    { area: "DevSecOps", itens: ["Qwiet (SAST)", "Orca", "Gitleaks", "Saneamento de histórico git", "Rotação de credenciais"] },
    { area: "Observabilidade", itens: ["Prometheus", "Grafana", "Loki", "Alertmanager", "Sentry", "Datadog", "Elastic"] },
    { area: "IA e LLMOps", itens: ["LiteLLM", "Claude", "OpenAI", "Gemini", "RAG", "Prompt caching", "Fallback entre provedores"] },
    { area: "Agentes de IA", itens: ["ElevenLabs Agents", "LangGraph", "Claude Agent SDK", "MCP", "OpenWebUI", "Human-in-the-loop"] },
    { area: "Governança de IA", itens: ["Guardrails", "Red team", "Golden set", "Mascaramento de PII", "FinOps de LLM"] },
    { area: "Arquitetura", itens: ["ADRs", "Serverless", "BFF", "Migração com paridade", "Testes de caracterização"] },
  ],

  numeros: [
    { valor: "90/90", rotulo: "testes de paridade aprovados", projeto: "Agente de voz GOL", slug: "gol-voz" },
    { valor: "26 → 0", rotulo: "vulnerabilidades", projeto: "Agente SRE", slug: "agente-sre" },
    { valor: "12", rotulo: "repositórios migrados com OIDC", projeto: "Azure DevOps", slug: "azure-devsecops" },
    { valor: "516", rotulo: "asserções, 0 falhas", projeto: "Portal de Despacho GOL", slug: "portal-despacho" },
    { valor: "~42%", rotulo: "dos leads recuperados", projeto: "Agente Meta Ads", slug: "agente-meta-ads" },
    { valor: "111 → 201", rotulo: "testes automatizados", projeto: "Simulado ENAMED", slug: "simulado-enamed" },
  ],

  // Repositórios públicos acadêmicos (GitHub). Descrições tiradas do README e do código de cada um.
  academicos: [
    { nome: "Jogo da Lixeira Ecológica", repo: "Jogo-Lixeira-Ecologica", ano: "2026",
      texto: "Jogo educativo (APS) em que o jogador classifica 30 tipos de lixo em 6 lixeiras contra o relógio. Os níveis reduzem o tempo, e o ranking dos 5 melhores fica salvo em CSV.",
      stack: ["Java 17", "Swing", "MVC"] },
    { nome: "Calculadora de Carbono", repo: "APS-CALCULADORA-DE-CARBONO", ano: "2025",
      texto: "App desktop (APS de Ciência da Computação) que calcula emissões de CO₂ a partir de 7 fatores de consumo e sugere 8 ações de compensação, com créditos de carbono, árvores e valor em R$.",
      stack: ["Python", "CustomTkinter", "JSON"] },
    { nome: "Transcritor", repo: "Transcritor", ano: "2025",
      texto: "Interface desktop que transcreve arquivos de áudio com o modelo Whisper, da OpenAI.",
      stack: ["Python", "Whisper", "Tkinter", "FFmpeg"] },
    { nome: "Biblioteca", repo: "Biblioteca", ano: "2025",
      texto: "Backend de sistema de biblioteca com as entidades de livro, leitor e empréstimo, persistidas em MySQL.",
      stack: ["Java", "Spring Boot", "Spring Data JPA", "MySQL"] },
    { nome: "To-Do List", repo: "To-Do-List", ano: "2025",
      texto: "Lista de tarefas com API REST em Node.js (CRUD com validação em middleware), banco MySQL e front-end em JavaScript puro.",
      stack: ["Node.js", "Express", "MySQL", "JavaScript"] },
    { nome: "Lei de Ohm", repo: "NP1WEB", ano: "2025",
      texto: "Página sobre a Lei de Ohm com simuladores interativos da 1ª e da 2ª lei.",
      stack: ["HTML", "CSS", "JavaScript"] },
    { nome: "Form LED", repo: "Form-led", ano: "2023",
      texto: "Formulário de login com efeito de LED animado feito só com CSS.",
      stack: ["HTML", "CSS"] },
    { nome: "Sistema Escolar (POO)", repo: "POO_PROJETO", ano: "2022",
      texto: "Sistema escolar da disciplina de orientação a objetos: cadastro, busca, ordenação e atualização de alunos e professores, com padrão MVC e persistência em arquivo.",
      stack: ["Java", "Swing", "MVC"] },
  ],

  certificacoes: [
    { nome: "Professional Cloud Architect", emissor: "Google Cloud", ano: "2026", validade: "2028", url: "https://www.credly.com/badges/f7b2d97b-bfb8-40c0-9bd5-db3693edf141" },
    { nome: "AWS Certified Solutions Architect – Associate", emissor: "Amazon Web Services", ano: "2026", validade: "2029", url: "https://www.credly.com/badges/b68956ed-861b-4052-a4e5-b78c9b64ab1d" },
    { nome: "Associate Cloud Engineer", emissor: "Google Cloud", ano: "2026", validade: "2029", url: "https://www.credly.com/badges/0d2ece3d-346b-471d-968a-e5e1534cddfe" },
    { nome: "Generative AI Leader", emissor: "Google Cloud", ano: "2026", validade: "2029", url: "https://www.credly.com/badges/d32681f5-2914-498a-a2c6-6ef7626500c7" },
  ],

  contato: [
    { rede: "LinkedIn", url: "https://www.linkedin.com/in/anthony-richard-santos-da-costa-020a0a206/", texto: "anthony-richard-santos-da-costa" },
    { rede: "GitHub", url: "https://github.com/Anthonypc23", texto: "Anthonypc23" },
    { rede: "Credly", url: "https://www.credly.com/users/anthony-richard.7f6556c4/badges", texto: "4 certificações" },
    { rede: "E-mail", url: "mailto:anthony.richard2314@gmail.com", texto: "anthony.richard2314@gmail.com" },
  ],

} as const;

export const githubUser = "Anthonypc23";
export const badgeId = (url: string) => url.split("/").pop() as string;
