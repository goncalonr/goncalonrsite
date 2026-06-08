/*
 * DESIGN: "Consultoria Premium"
 * Página de Artigos com filtro por plataforma e lista completa de publicações
 */

import { useState, useEffect, useRef } from "react";
import { ExternalLink, Filter } from "lucide-react";

const HERO_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663743757445/JUfqqZk7FjJcmvmEM29gGD/hero-bg-7XiqAvgKdLrMDZtKeF4erg.webp";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll(".reveal");
            reveals.forEach((r, i) => {
              setTimeout(() => r.classList.add("visible"), i * 60);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

type Article = {
  title: string;
  excerpt: string;
  date: string;
  source: string;
  url: string;
  tag: string;
};

const articles: Article[] = [
  // Doutor Finanças
  {
    title: "Quem te avisa teu amigo é",
    excerpt: "Ao longo de mais de 4 anos, procurei neste espaço passar conhecimento e entregar ferramentas para que cada um navegue melhor no mercado imobiliário.",
    date: "14 Mar 2025",
    source: "Doutor Finanças",
    url: "https://www.doutorfinancas.pt/imobiliario/quem-te-avisa-teu-amigo-e/",
    tag: "Imobiliário",
  },
  {
    title: "Riscos na promoção imobiliária",
    excerpt: "Risco e rentabilidade andam sempre par a par. Que riscos corre um promotor imobiliário?",
    date: "19 Fev 2025",
    source: "Doutor Finanças",
    url: "https://www.doutorfinancas.pt/imobiliario/riscos-na-promocao-imobiliaria/",
    tag: "Promoção Imobiliária",
  },
  {
    title: "A criação de valor na promoção imobiliária",
    excerpt: "A obtenção de rentabilidade e criação de valor na promoção imobiliária está muito dependente da aprovação de um projeto.",
    date: "3 Fev 2025",
    source: "Doutor Finanças",
    url: "https://www.doutorfinancas.pt/imobiliario/a-criacao-de-valor-na-promocao-imobiliaria/",
    tag: "Promoção Imobiliária",
  },
  {
    title: "Imobiliário: A capacidade de negociar",
    excerpt: "A negociação está sempre presente num negócio imobiliário. Mas até que ponto é que na realidade se negoceiam os preços?",
    date: "23 Jan 2025",
    source: "Doutor Finanças",
    url: "https://www.doutorfinancas.pt/imobiliario/imobiliario-a-capacidade-de-negociar/",
    tag: "Mercado",
  },
  {
    title: "Imobiliário: O que esperar de 2025?",
    excerpt: "Num mercado em constantes máximos, ao nível de preços e vendas, o que podemos esperar para 2025?",
    date: "3 Jan 2025",
    source: "Doutor Finanças",
    url: "https://www.doutorfinancas.pt/imobiliario/imobiliario-o-que-esperar-de-2025/",
    tag: "Análise de Mercado",
  },
  {
    title: "Estratégia de investimento imobiliário oportunística",
    excerpt: "Todos querem investir no imobiliário, encontrando uma oportunidade única. Parece fácil, mas só alguns é que conseguem.",
    date: "12 Dez 2024",
    source: "Doutor Finanças",
    url: "https://www.doutorfinancas.pt/imobiliario/estrategia-de-investimento-imobiliario-oportunistica/",
    tag: "Investimento",
  },
  {
    title: "Há imóveis para todos!",
    excerpt: "Há imóveis para todos e há investidores para todos os imóveis. É necessário entender que tipo de investidores existem.",
    date: "15 Out 2024",
    source: "Doutor Finanças",
    url: "https://www.doutorfinancas.pt/imobiliario/ha-imoveis-para-todos/",
    tag: "Investimento",
  },
  {
    title: "Imobiliário: Métricas de mercado (Parte 2)",
    excerpt: "Que métricas qualitativas podem ser usadas para analisar o mercado imobiliário e de que forma podem influenciar o valor de um imóvel?",
    date: "6 Ago 2024",
    source: "Doutor Finanças",
    url: "https://www.doutorfinancas.pt/imobiliario/imobiliario-metricas-de-mercado-parte-2/",
    tag: "Análise de Mercado",
  },
  {
    title: "Imobiliário: A importância dos estudos de mercado",
    excerpt: "Será assim tão importante realizar um estudo de mercado como forma de auxiliar a tomada de decisão de um investimento imobiliário?",
    date: "22 Ago 2024",
    source: "Doutor Finanças",
    url: "https://www.doutorfinancas.pt/imobiliario/imobiliario-a-importancia-dos-estudos-de-mercado/",
    tag: "Análise de Mercado",
  },
  {
    title: "Imobiliário: Métricas de mercado (Parte 1)",
    excerpt: "Saiba que métricas podem ser usadas para analisar o mercado imobiliário e de que forma podem ajudar a tomar decisões.",
    date: "2024",
    source: "Doutor Finanças",
    url: "https://www.doutorfinancas.pt/imobiliario/imobiliario-metricas-de-mercado-parte-1/",
    tag: "Análise de Mercado",
  },
  {
    title: "Devo financiar um house flip? O efeito do tempo",
    excerpt: "Com taxas de juro em alta, devo continuar a financiar os meus investimentos em house flip? E qual o efeito do tempo na rentabilidade?",
    date: "2023",
    source: "Doutor Finanças",
    url: "https://www.doutorfinancas.pt/imobiliario/devo-financiar-um-house-flip-o-efeito-do-tempo/",
    tag: "House Flip",
  },
  {
    title: "A importância da análise de mercado na compra de habitação própria",
    excerpt: "Devo realizar uma análise de mercado num processo de compra de habitação própria e permanente?",
    date: "2023",
    source: "Doutor Finanças",
    url: "https://www.doutorfinancas.pt/imobiliario/a-importancia-da-analise-de-mercado-na-compra-de-uma-habitacao-propria-e-permanente/",
    tag: "Habitação",
  },
  // Out of the Box
  {
    title: "Investimento Imobiliário retoma em 2026",
    excerpt: "Análise sobre a retoma do investimento imobiliário em Portugal para 2026.",
    date: "3 Fev 2026",
    source: "Out of the Box",
    url: "https://outofthebox.pt/tag/goncalo-nascimento-rodrigues/",
    tag: "Mercado Imobiliário",
  },
  {
    title: "Imobiliário: bolha ou refúgio?",
    excerpt: "Reflexão sobre se o mercado imobiliário português representa uma bolha especulativa ou um refúgio de valor.",
    date: "2025",
    source: "Out of the Box",
    url: "https://outofthebox.pt/tag/goncalo-nascimento-rodrigues/",
    tag: "Mercado Imobiliário",
  },
  // Idealista
  {
    title: "Imobiliário em 2023 é um mercado em mudança que exige adaptação",
    excerpt: "Análise sobre as transformações do mercado imobiliário português em 2023 e as estratégias de adaptação necessárias.",
    date: "Jun 2023",
    source: "Idealista",
    url: "https://www.idealista.pt/news/imobiliario/habitacao/2023/06/19/58301-imobiliario-em-2023-e-um-mercado-em-mudanca-que-exige-adaptacao",
    tag: "Mercado",
  },
  // Imovirtual
  {
    title: "AproximoCast #1 — Impacto da COVID-19 no Mercado Imobiliário",
    excerpt: "Primeiro episódio do AproximoCast, onde Gonçalo Nascimento Rodrigues analisa o impacto da pandemia no mercado imobiliário português.",
    date: "2020",
    source: "Imovirtual",
    url: "https://www.imovirtual.com/noticias/relatorio-de-precos/aproximocast-1-goncalo-nascimento-rodrigues-impacto-da-covid-19-no-mercado-imobiliario-id223/",
    tag: "Mercado",
  },
  // Casafari
  {
    title: "Lógica, desafios e paixão pelo mercado imobiliário",
    excerpt: "Entrevista onde Gonçalo Nascimento Rodrigues fala sobre a sua visão do mercado imobiliário, os seus desafios e a paixão que o move.",
    date: "2022",
    source: "Casafari",
    url: "https://pt.casafari.com/insights-pt/casafari-x-goncalo-n-rodrigues-logica-desafios-e-paixao-pelo-mercado-imobiliario/",
    tag: "Entrevista",
  },
];

const sources = ["Todos", "Doutor Finanças", "Out of the Box", "Idealista", "Imovirtual", "Casafari"];

const sourceColors: Record<string, string> = {
  "Doutor Finanças": "oklch(0.45 0.15 250)",
  "Out of the Box": "oklch(0.42 0.12 145)",
  "Idealista": "oklch(0.55 0.18 30)",
  "Imovirtual": "oklch(0.48 0.18 200)",
  "Casafari": "oklch(0.42 0.15 175)",
};

export default function Artigos() {
  const [activeSource, setActiveSource] = useState("Todos");
  const listRef = useReveal();

  const filtered = activeSource === "Todos"
    ? articles
    : articles.filter((a) => a.source === activeSource);

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section
        className="relative py-28 md:py-36"
        style={{
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "rgba(27,42,74,0.88)" }}
        />
        <div className="container relative z-10 pt-20">
          <p className="section-label mb-3" style={{ color: "oklch(0.72 0.12 75)" }}>
            Publicações
          </p>
          <h1
            className="font-display text-5xl md:text-6xl font-semibold"
            style={{ color: "white" }}
          >
            Artigos Publicados
          </h1>
          <div className="w-12 h-0.5 mt-5" style={{ background: "oklch(0.72 0.12 75)" }} />
          <p
            className="font-body text-base md:text-lg mt-6 max-w-xl leading-relaxed"
            style={{ color: "rgba(255,255,255,0.8)" }}
          >
            Artigos de opinião e análise publicados no Doutor Finanças, Out of the Box,
            Idealista, Imovirtual e outras plataformas do setor imobiliário.
          </p>
        </div>
      </section>

      {/* Filter + Articles */}
      <section
        ref={listRef}
        className="py-16 md:py-24"
        style={{ background: "white" }}
      >
        <div className="container">
          {/* Filter */}
          <div className="reveal flex flex-wrap items-center gap-3 mb-12">
            <Filter size={14} style={{ color: "oklch(0.72 0.12 75)" }} />
            <span
              className="font-body text-xs font-bold tracking-widest uppercase mr-2"
              style={{ color: "oklch(0.52 0.02 250)" }}
            >
              Filtrar por:
            </span>
            {sources.map((s) => (
              <button
                key={s}
                onClick={() => setActiveSource(s)}
                className="px-4 py-1.5 font-body text-xs font-bold tracking-widest uppercase transition-all duration-200"
                style={{
                  background:
                    activeSource === s ? "oklch(0.22 0.06 250)" : "transparent",
                  color:
                    activeSource === s ? "white" : "oklch(0.42 0.02 250)",
                  border: `1px solid ${
                    activeSource === s
                      ? "oklch(0.22 0.06 250)"
                      : "oklch(0.88 0.005 250)"
                  }`,
                }}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Articles List */}
          <div className="space-y-4">
            {filtered.map((article, i) => (
              <a
                key={i}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="reveal article-card flex flex-col md:flex-row md:items-center gap-4 p-6 group"
                style={{
                  border: "1px solid oklch(0.9 0.005 250)",
                  textDecoration: "none",
                  transitionDelay: `${i * 40}ms`,
                }}
              >
                {/* Source badge */}
                <div className="flex-shrink-0">
                  <span
                    className="font-body text-xs font-bold tracking-widest uppercase px-3 py-1.5 whitespace-nowrap"
                    style={{
                      background: `${sourceColors[article.source] || "oklch(0.45 0.1 250)"}18`,
                      color: sourceColors[article.source] || "oklch(0.45 0.1 250)",
                      border: `1px solid ${sourceColors[article.source] || "oklch(0.45 0.1 250)"}40`,
                    }}
                  >
                    {article.source}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3
                    className="font-display text-lg font-semibold mb-1 group-hover:text-[oklch(0.72_0.12_75)] transition-colors duration-200"
                    style={{ color: "oklch(0.22 0.06 250)" }}
                  >
                    {article.title}
                  </h3>
                  <p
                    className="font-body text-sm leading-relaxed line-clamp-2"
                    style={{ color: "oklch(0.52 0.02 250)" }}
                  >
                    {article.excerpt}
                  </p>
                </div>

                {/* Meta */}
                <div className="flex-shrink-0 flex flex-col items-end gap-2">
                  <span
                    className="font-body text-xs"
                    style={{ color: "oklch(0.72 0.01 250)" }}
                  >
                    {article.date}
                  </span>
                  <span
                    className="font-body text-xs px-2 py-0.5"
                    style={{
                      background: "oklch(0.96 0.003 250)",
                      color: "oklch(0.52 0.02 250)",
                    }}
                  >
                    {article.tag}
                  </span>
                </div>

                <ExternalLink
                  size={14}
                  className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{ color: "oklch(0.72 0.12 75)" }}
                />
              </a>
            ))}
          </div>

          {/* External links */}
          <div className="reveal mt-12 pt-8" style={{ borderTop: "1px solid oklch(0.9 0.005 250)" }}>
            <p className="section-label mb-5">Ver Mais</p>
            <div className="flex flex-wrap gap-4">
              {[
                { label: "Doutor Finanças", url: "https://www.doutorfinancas.pt/autor/goncalo-nascimento-rodrigues/" },
                { label: "Out of the Box", url: "https://outofthebox.pt/author/goncalo-nascimento-rodrigues/" },
                { label: "Idealista", url: "https://www.idealista.pt/news/" },
                { label: "LinkedIn", url: "https://pt.linkedin.com/in/goncalonascimentorodrigues" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 font-body text-xs font-bold tracking-widest uppercase transition-all duration-200"
                  style={{
                    border: "1px solid oklch(0.88 0.005 250)",
                    color: "oklch(0.22 0.06 250)",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.borderColor = "oklch(0.72 0.12 75)";
                    el.style.color = "oklch(0.72 0.12 75)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.borderColor = "oklch(0.88 0.005 250)";
                    el.style.color = "oklch(0.22 0.06 250)";
                  }}
                >
                  <ExternalLink size={12} /> {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
