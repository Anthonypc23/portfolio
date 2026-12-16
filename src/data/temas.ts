// Registro dos design systems. Cada tema tem rotas próprias e só o CSS dele é baixado.

export type TemaId = "8bit" | "material" | "geist" | "carbon";

const labelsBase = {
  sobre: "Sobre mim", hobbies: "Fora do trabalho", experiencia: "Experiência", projetos: "Projetos",
  academicos: "Projetos acadêmicos", competencias: "Competências", numeros: "Números-chave", certificacoes: "Certificações", contato: "Contato",
  cta: "Ver projetos", contatoCta: "Vamos conversar", voltar: "Voltar para o início", verProjeto: "Ver projeto",
};

const layoutBase = { hero: "split", projetos: "cards", competencias: "chips", numeros: "stats", experiencia: "timeline", filtro: "chips" };

export interface Tema {
  id: TemaId; letra: string; nome: string; nomeLongo: string; ref: string; refNome: string;
  dark: boolean; cor: string; labels: typeof labelsBase; layout: typeof layoutBase;
}

const t = (o: Omit<Tema, "labels" | "layout"> & { labels?: Partial<typeof labelsBase>; layout?: Partial<typeof layoutBase> }): Tema =>
  ({ ...o, labels: { ...labelsBase, ...o.labels }, layout: { ...layoutBase, ...o.layout } });

export const temas: Tema[] = [
  t({ id: "8bit", letra: "A", nome: "8-bit", nomeLongo: "8-bit / retrô", cor: "#1d2b53",
    ref: "https://nostalgic-css.github.io/NES.css/", refNome: "NES.css + 8bitcn/ui", dark: false,
    labels: { sobre: "Ficha do personagem", hobbies: "Side quests", experiencia: "Mapa do mundo", projetos: "Fases", academicos: "Fases de treino",
      competencias: "Inventário", numeros: "Status", certificacoes: "Conquistas", contato: "Continue?",
      cta: "Press start", contatoCta: "Sim! Continuar", voltar: "◄ Voltar ao mapa", verProjeto: "Jogar fase ►" },
    layout: { hero: "title", projetos: "missions", competencias: "inventory", numeros: "hp", experiencia: "map", filtro: "buttons" } }),
  t({ id: "material", letra: "B", nome: "Material 3", nomeLongo: "Material Design 3", cor: "#141218",
    ref: "https://m3.material.io/", refNome: "m3.material.io", dark: true }),
  t({ id: "geist", letra: "C", nome: "Geist", nomeLongo: "Geist (Vercel)", cor: "#0a0a0a",
    ref: "https://vercel.com/geist/introduction", refNome: "vercel.com/geist", dark: true,
    labels: { projetos: "Deployments", academicos: "Repositórios acadêmicos", competencias: "Stack", numeros: "Métricas", hobbies: "Atividades", cta: "Ver deployments" },
    layout: { hero: "console", projetos: "deployments", competencias: "mono", numeros: "metrics", filtro: "segmented" } }),
  t({ id: "carbon", letra: "D", nome: "IBM Carbon", nomeLongo: "IBM Carbon Design System", cor: "#161616",
    ref: "https://carbondesignsystem.com/", refNome: "carbondesignsystem.com", dark: true,
    layout: { projetos: "tiles", competencias: "table", numeros: "tiles", experiencia: "progress", filtro: "tabs" } }),
];

export const TEMA_PADRAO: TemaId = "geist"; // aprovado pelo Anthony em 16/12/2026
export const temaPorId = (id: string) => temas.find((x) => x.id === id);
