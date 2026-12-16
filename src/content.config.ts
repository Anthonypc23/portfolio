import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

// Um arquivo por projeto, no template da seção 4 do perfil.
// Se faltar um campo obrigatório, o build falha e diz qual.
const projetos = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projetos" }),
  schema: z.object({
    ordem: z.number().int().positive(),
    titulo: z.string().min(3),
    sub: z.string(),
    cliente: z.string(),
    periodo: z.string(),
    tipo: z.enum(["cliente", "produto"]).default("cliente"),
    cats: z.array(z.enum(["cloud", "devops", "ia", "voz", "produto"])).min(1),
    status: z.string(),
    dificuldade: z.number().int().min(1).max(5),
    papelResumo: z.string().default(""),
    resumo: z.string().min(20),
    dor: z.string().min(20),
    finalidade: z.string().min(20),
    arquitetura: z.array(z.object({ no: z.string(), tipo: z.string() })).min(2),
    ramos: z.array(z.string()).default([]),
    papel: z.array(z.string()).min(1),
    resultados: z.array(z.object({ valor: z.string(), rotulo: z.string(), estimativa: z.boolean().default(false) })).min(1),
    resultado: z.string(),
    stack: z.array(z.string()).min(1),
    links: z.array(z.object({ rotulo: z.string(), url: z.url() })).default([]),
  }),
});

export const collections = { projetos };
