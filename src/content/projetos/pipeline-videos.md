---
{
  "ordem": 13,
  "titulo": "Pipeline de vídeos com IA",
  "sub": "Projeto pessoal",
  "cliente": "Pessoal",
  "periodo": "nov/2026",
  "cats": [
    "ia"
  ],
  "status": "Concluído",
  "dificuldade": 3,
  "papelResumo": "",
  "resumo": "Pipeline ponta a ponta que encontra os melhores momentos em transmissões de 6 a 11 horas e produz vídeos curtos verticais prontos para publicar.",
  "dor": "Achar trechos bons em horas de transmissão e editá-los manualmente leva muito tempo.",
  "finalidade": "Automatizar a curadoria e a edição com IA, com mínima intervenção humana.",
  "arquitetura": [
    {
      "no": "Transmissão",
      "tipo": "6 a 11 horas"
    },
    {
      "no": "Garimpo",
      "tipo": "Legendas + picos de áudio e chat"
    },
    {
      "no": "Ranking",
      "tipo": "Melhores trechos"
    },
    {
      "no": "Whisper + TTS",
      "tipo": "Transcrição e narração"
    },
    {
      "no": "ffmpeg",
      "tipo": "Vertical 60 fps"
    },
    {
      "no": "Publicação",
      "tipo": "Automação de navegador"
    }
  ],
  "ramos": [
    "7 agentes de IA em paralelo, um por fonte"
  ],
  "papel": [
    "Orquestração multiagente com Claude Code: 7 agentes em paralelo, um por fonte.",
    "Transcrição com faster-whisper, narração com Piper TTS e renderização com ffmpeg.",
    "Publicação agendada em duas plataformas via automação de navegador."
  ],
  "resultados": [
    {
      "valor": "23",
      "rotulo": "vídeos renderizados automaticamente",
      "estimativa": false
    },
    {
      "valor": "2",
      "rotulo": "plataformas com publicação agendada",
      "estimativa": false
    }
  ],
  "resultado": "23 vídeos gerados",
  "stack": [
    "Orquestração multiagente (Claude Code)",
    "faster-whisper",
    "Piper TTS",
    "ffmpeg",
    "Automação de navegador"
  ]
}
---
