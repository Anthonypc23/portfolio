// Interações do site. Tudo é melhoria progressiva: sem JS, os links e o conteúdo continuam funcionando.

const anuncio = document.getElementById("anuncio")!;
const anunciar = (txt: string) => { anuncio.textContent = ""; requestAnimationFrame(() => (anuncio.textContent = txt)); };

// ---------- Seletor de design system ----------
const trilha = document.getElementById("trilha");
if (trilha) {
  const toggle = trilha.querySelector<HTMLButtonElement>(".trilha__toggle")!;
  toggle.addEventListener("click", () => {
    const aberto = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!aberto));
    trilha.classList.toggle("is-aberta", !aberto);
  });

  // Ao trocar de tema, guarda a seção visível para reabrir no mesmo ponto.
  trilha.querySelectorAll<HTMLAnchorElement>(".parada").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || link.getAttribute("aria-current") === "page") {
        if (link.getAttribute("aria-current") === "page") e.preventDefault();
        return;
      }
      let melhor: HTMLElement | null = null;
      document.querySelectorAll<HTMLElement>("main section[id], main header[id]").forEach((s) => {
        if (s.getBoundingClientRect().top <= 120) melhor = s;
      });
      const destino = new URL(link.href);
      const alvo = melhor as HTMLElement | null;
      sessionStorage.setItem("portfolio.ancora", JSON.stringify({
        path: destino.pathname,
        id: alvo?.id ?? "inicio",
        offset: alvo ? alvo.getBoundingClientRect().top : 0,
        anuncio: `Design system alterado para ${link.title}.`,
      }));
    });
  });

  // Modo claro/escuro (os temas que têm os dois modos)
  const modo = trilha.querySelector<HTMLButtonElement>(".trilha__modo");
  const pintarModo = () => {
    if (!modo) return;
    const escuro = document.documentElement.dataset.modo === "dark";
    modo.setAttribute("aria-pressed", String(escuro));
    modo.innerHTML = escuro ? '<span aria-hidden="true">☾</span> Escuro' : '<span aria-hidden="true">☀</span> Claro';
  };
  pintarModo();
  modo?.addEventListener("click", () => {
    const novo = document.documentElement.dataset.modo === "dark" ? "light" : "dark";
    document.documentElement.dataset.modo = novo;
    try { localStorage.setItem("portfolio.modo", novo); } catch {}
    pintarModo();
    anunciar(`Modo ${novo === "dark" ? "escuro" : "claro"} ativado.`);
  });
}

// ---------- Filtro de projetos ----------
const botoes = [...document.querySelectorAll<HTMLButtonElement>(".filtro__btn")];
const filtrar = (b: HTMLButtonElement, foco = false) => {
  const cat = b.dataset.cat!;
  botoes.forEach((x) => {
    const on = x === b;
    if (x.hasAttribute("aria-selected")) { x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1; }
    else x.setAttribute("aria-pressed", String(on));
  });
  if (foco) b.focus();
  let n = 0;
  document.querySelectorAll<HTMLElement>(".projetos > li").forEach((li) => {
    const ok = cat === "todos" || (li.dataset.cats ?? "").split(" ").includes(cat);
    li.hidden = !ok;
    if (ok) n++;
  });
  anunciar(`${n} ${n === 1 ? "projeto" : "projetos"} em ${b.textContent?.trim()}.`);
};
botoes.forEach((b, i) => {
  b.addEventListener("click", () => filtrar(b));
  // Abas (Carbon/Geist): setas movem entre as abas, como no padrão WAI-ARIA
  if (b.getAttribute("role") === "tab") b.addEventListener("keydown", (e) => {
    const dir = ({ ArrowRight: 1, ArrowLeft: -1 } as Record<string, number>)[e.key];
    let j: number | null = dir ? (i + dir + botoes.length) % botoes.length : null;
    if (e.key === "Home") j = 0;
    if (e.key === "End") j = botoes.length - 1;
    if (j === null) return;
    e.preventDefault(); filtrar(botoes[j], true);
  });
});

// ---------- Filtro da tabela de competências (Carbon) ----------
const busca = document.querySelector<HTMLInputElement>("[data-filtro-tabela]");
busca?.addEventListener("input", () => {
  const q = busca.value.trim().toLowerCase();
  let n = 0;
  document.querySelectorAll<HTMLTableRowElement>(".tabela tbody tr").forEach((tr) => {
    const ok = !q || tr.textContent!.toLowerCase().includes(q);
    tr.hidden = !ok;
    if (ok) n++;
  });
  anunciar(`${n} ${n === 1 ? "tecnologia" : "tecnologias"}.`);
});
