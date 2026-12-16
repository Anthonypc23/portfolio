# Portfólio · Anthony Richard

Portfólio de Engenheiro de IA, Cloud e DevOps, com **o mesmo conteúdo em 4 design systems**: 8-bit, Material 3, Geist (padrão) e IBM Carbon. O visitante escolhe o tema no seletor fixo; a escolha fica salva e a página reabre na mesma seção.

**Stack:** Astro 7 (site 100% estático) · TypeScript · CSS por tema com tokens · fontes hospedadas no próprio site · Cloudflare Pages.

## Como funciona

| Peça | Onde |
|---|---|
| Projetos (1 arquivo por projeto, validado por schema) | `src/content/projetos/*.md` + `src/content.config.ts` |
| Perfil, experiência, certificações, contato | `src/data/perfil.ts` |
| Registro dos temas (rótulos e variantes de layout) | `src/data/temas.ts` |
| Marcação das páginas | `src/components/Home.astro`, `Projeto.astro` |
| Layout, SEO, restauração de posição | `src/layouts/Base.astro` |
| Estilo estrutural (comum) | `src/styles/base.css`, `trilha.css` |
| Visual de cada design system + fontes | `public/themes/<tema>/` |

Rotas: `/` (Geist; quem já escolheu outro tema vai direto para ele), `/<tema>/` e `/<tema>/projetos/<slug>/`. São 58 páginas geradas. Cada página baixa **só** o CSS e as fontes do tema dela.

## Comandos

```bash
npm install
npm run dev       # desenvolvimento em http://localhost:4321
npm run check     # checagem de tipos e do conteúdo
npm run testar    # build + preview com /teste-responsivo.html?tema=geist (auditoria em 5 larguras; rode auditar() no console)
npm run deploy    # check + build + publica no Cloudflare Pages
```

No ar: **https://anthony-richard.pages.dev**

O deploy lê `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID` do ambiente (nunca do repositório).

## Adicionar um projeto

Crie `src/content/projetos/<slug>.md` com os campos do schema (o que é, dor, finalidade, arquitetura, papel, resultados, stack). Se faltar algo, `npm run check` diz o quê. A página aparece nos 4 temas automaticamente.

## Commits

O histórico segue [Conventional Commits 1.0.0](https://www.conventionalcommits.org/): `<tipo>(escopo): descrição`, com os tipos `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore` e `revert`, e `!` ou `BREAKING CHANGE:` para mudanças incompatíveis. O hook `.githooks/commit-msg` valida a mensagem; para ativá-lo depois de clonar:

```bash
git config core.hooksPath .githooks
```

## Qualidade (16/12/2026)

- Lighthouse: desempenho 96–100, acessibilidade 100, boas práticas 100, SEO 100 (4 temas + páginas de projeto).
- Responsividade auditada em 360, 390, 768, 1024 e 1440 px, sem overflow nem texto cortado.
- Acessibilidade: link "pular para o conteúdo", foco visível, abas com setas (padrão WAI-ARIA), anúncios para leitor de tela, `prefers-reduced-motion`, contraste AA.
- Segurança: cabeçalhos em `public/_headers` (CSP, HSTS, X-Frame-Options, nosniff).
