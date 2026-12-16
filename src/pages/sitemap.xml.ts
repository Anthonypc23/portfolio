import type { APIRoute } from "astro";
import { projetosOrdenados } from "../lib/dados";
import { TEMA_PADRAO } from "../data/temas";

// Só as URLs canônicas: o mesmo conteúdo existe nos 4 temas.
export const GET: APIRoute = async ({ site }) => {
  const urls = ["/", ...(await projetosOrdenados()).map((p) => `/${TEMA_PADRAO}/projetos/${p.id}/`)];
  const corpo = urls.map((u) => `<url><loc>${new URL(u, site).href}</loc></url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${corpo}</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
