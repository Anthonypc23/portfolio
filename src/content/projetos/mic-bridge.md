---
{
  "ordem": 2,
  "tipo": "produto",
  "titulo": "mic-bridge",
  "sub": "O microfone do celular como microfone do PC",
  "cliente": "Produto próprio",
  "periodo": "dez/2026",
  "cats": [
    "produto"
  ],
  "status": "v0.1.0 publicada",
  "dificuldade": 4,
  "papelResumo": "Projeto pessoal, do protocolo ao instalador",
  "resumo": "Aplicativo que transforma o celular Android em microfone do PC com Windows, pelo Wi-Fi ou pelo cabo USB. O áudio chega por um cabo de áudio virtual, então funciona em qualquer programa: Discord, OBS, jogos.",
  "dor": "Criei para substituir o AudioRelay, com foco em não deixar a conexão cair. Com a tela apagada, o Android pode suspender a captura, e o IP do celular pode mudar na rede Wi-Fi.",
  "finalidade": "Um microfone sem fio estável, que se reconecta sozinho e se instala com um duplo clique no PC e um APK no celular.",
  "arquitetura": [
    {
      "no": "Celular",
      "tipo": "App Android · Kotlin + Compose"
    },
    {
      "no": "Captura",
      "tipo": "48 kHz mono, serviço em primeiro plano"
    },
    {
      "no": "Transporte",
      "tipo": "UDP no Wi-Fi · TCP no USB (adb reverse)"
    },
    {
      "no": "App do PC",
      "tipo": "Rust · ícone na bandeja"
    },
    {
      "no": "Buffer de jitter",
      "tipo": "40 ms com compensação de drift"
    },
    {
      "no": "VB-Audio Virtual Cable",
      "tipo": "Microfone para Discord, OBS, jogos"
    }
  ],
  "ramos": [
    "Descoberta automática por broadcast UDP",
    "Ping a cada 1 s e reconexão automática"
  ],
  "papel": [
    "Protocolo binário próprio (cabeçalho de 12 bytes e 8 tipos de pacote) sobre UDP no Wi-Fi e TCP no USB, com descoberta automática e checagem de versão.",
    "App Android em Kotlin + Jetpack Compose (Material 3): captura num serviço em primeiro plano, com WakeLock e WifiLock para não ser suspenso com a tela apagada.",
    "App do PC em Rust (cpal/WASAPI + tray-icon): buffer de jitter de 40 ms com compensação de drift e saída no VB-Audio Virtual Cable. Ícone na bandeja com status por cor, mudo, volume e opção de iniciar com o Windows.",
    "Robustez: ping a cada 1 s, detecção de queda em 3 s, reconexão automática, aviso de versões incompatíveis e um modo USB que não depende do Wi-Fi.",
    "Testes do protocolo e de integração Android ↔ PC (Wi-Fi/UDP e USB/TCP), mais um \"celular falso\" que envia um tom de 440 Hz para testar o PC sozinho.",
    "Distribuição: release no GitHub com instalador para Windows e APK, e documentação de instalação, uso por USB e solução de problemas."
  ],
  "resultados": [
    {
      "valor": "v0.1.0",
      "rotulo": "publicada com instalador para Windows e APK",
      "estimativa": false
    },
    {
      "valor": "3 s",
      "rotulo": "para detectar a queda e reconectar sozinho",
      "estimativa": false
    },
    {
      "valor": "~1 MB",
      "rotulo": "executável do PC em release",
      "estimativa": false
    }
  ],
  "resultado": "Reconecta sozinho em 3 s",
  "stack": [
    "Kotlin",
    "Jetpack Compose",
    "Rust",
    "cpal / WASAPI",
    "UDP / TCP",
    "adb reverse",
    "VB-Audio Virtual Cable",
    "GitHub Releases"
  ],
  "links": [
    {
      "rotulo": "Código no GitHub",
      "url": "https://github.com/Anthonypc23/mic-bridge"
    },
    {
      "rotulo": "Baixar (Windows + Android)",
      "url": "https://github.com/Anthonypc23/mic-bridge/releases/latest"
    }
  ]
}
---
