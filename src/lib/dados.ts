import { getCollection } from "astro:content";
import { perfil } from "../data/perfil";

export const projetosOrdenados = async () => (await getCollection("projetos")).sort((a, b) => a.data.ordem - b.data.ordem);

const p = perfil.pessoa;
export const tituloHome = `${p.nomeCurto} · ${p.titulo}`;
export const descricaoHome =
  "Portfólio de Anthony Richard: agentes de IA, LLMOps, Cloud e DevOps em produção para GOL e Inspirali. Veja o mesmo conteúdo em 4 design systems.";

// Dados estruturados (schema.org) para buscadores
export const jsonldPessoa = (site: URL) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: p.nome,
  jobTitle: p.titulo,
  image: new URL(p.foto, site).href,
  url: site.href,
  address: { "@type": "PostalAddress", addressLocality: "São Paulo", addressCountry: "BR" },
  worksFor: { "@type": "Organization", name: "Alest Consultoria" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "UNIP" },
  sameAs: perfil.contato.filter((c) => c.url.startsWith("http")).map((c) => c.url),
  hasCredential: perfil.certificacoes.map((c) => ({
    "@type": "EducationalOccupationalCredential", name: c.nome, credentialCategory: "certification",
    recognizedBy: { "@type": "Organization", name: c.emissor }, url: c.url,
  })),
});
