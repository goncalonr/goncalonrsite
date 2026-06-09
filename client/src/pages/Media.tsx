/*
 * DESIGN: "Consultoria Premium"
 * Página Media com entrevistas, comentários e opinião
 */

import React, { useEffect, useRef } from "react";
import { ExternalLink, Tv, Radio, Mic, Users } from "lucide-react";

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
              setTimeout(() => r.classList.add("visible"), i * 80);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

type MediaItem = {
  title: string;
  program: string;
  description: string;
  date: string;
  url: string;
  type: "tv" | "radio" | "podcast" | "youtube";
};

const mediaItems: MediaItem[] = [
  {
    title: "SIC Notícias — Portugueses são os que menos compram casa na área metropolitana do Porto",
    program: "SIC Verifica",
    description: "Comentário sobre a situação do mercado imobiliário na área metropolitana do Porto.",
    date: "8 Jun 2026",
    url: "https://sicnoticias.pt/sicverifica/2026-06-08-portugueses-sao-os-que-menos-compram-casa-na-area-metropolitana-do-porto--2b5a533d",
    type: "tv",
  },
  {
    title: "SIC Notícias — Preço médio de casa em Lisboa aumentou 351 euros por dia",
    program: "SIC Verifica",
    description: "Análise sobre a evolução dos preços no mercado imobiliário de Lisboa.",
    date: "9 Abr 2026",
    url: "https://sicnoticias.pt/sicverifica/2026-04-09-preco-medio-de-casa-em-lisboa-aumentou-351-euros-por-dia-desde-que-pinto-luz-e-ministro--eecd7002",
    type: "tv",
  },
  {
    title: "Entrevista Remax Grupo Latina",
    program: "Canal Youtube",
    description: "Nesta Masterclass, Gonçalo Nascimento Rodrigues reflete sobre as características dos ativos imobiliários, os ciclos dos mercados globais e o futuro do investimento nas cidades.",
    date: "2020",
    url: "https://youtu.be/m9u4M3-lOjQ?si=frZfApjbBcMGdKgj",
    type: "youtube",
  },
  {
    title: "Masterclass ISCTE Executive Education",
    program: "Canal Youtube",
    description: "Masterclass sobre o efeito da dívida nos preços da habitação em Portugal.",
    date: "2022",
    url: "https://www.youtube.com/live/oWPJZrJV2ps?si=Z5HKYivpmsN8vv6V",
    type: "youtube",
  },
  {
    title: "De Pessoas para Pessoas",
    program: "Podcast",
    description: "Conversa sobre o que é ter visão no imobiliário e como crescer no setor com o apoio das pessoas certas.",
    date: "2016",
    url: "https://www.youtube.com/watch?v=QzO6pN5lyhQ",
    type: "youtube",
  },
  {
    title: "Investir em Imobiliário: arrendar em Portugal",
    program: "Doutor Finanças",
    description: "Condições para investir em arrendamento em Portugal.",
    date: "2020",
    url: "https://youtu.be/blThD5D0alU?si=XFivYbttQd_-79PD",
    type: "youtube",
  },
  {
    title: "Imobiliário: tendências e riscos em 2022",
    program: "Doutor Finanças",
    description: "Em entrevista ao Doutor Finanças, o consultor em Finanças Imobiliárias aponta a inflação como um risco latente que pode impedir a correção dos preços no setor e pôr um travão ao crescimento da compra e venda de imóveis.",
    date: "2022",
    url: "https://youtu.be/OsXpb1FhyOg?si=V5xqny3CpIBaBfAj",
    type: "youtube",
  },
  {
    title: "Em Nome da Lei",
    program: "Rádio Renascença",
    description: "Debate sobre estado do mercado imobiliário em Portugal.",
    date: "2023",
    url: "https://open.spotify.com/episode/6xbfbjVL5aVeMNMVgkPSka",
    type: "radio",
  },
  {
    title: "Ciclos do Mercado Imobiliário",
    program: "O Fundador Podcast",
    description: "Entrevista aprofundada sobre os ciclos do mercado imobiliário, as suas dinâmicas e o que os investidores devem saber.",
    date: "2025",
    url: "https://www.youtube.com/watch?v=PwAaQMR95yY",
    type: "podcast",
  },
  {
    title: "Num Piscar de Olhos",
    program: "Twinkloo",
    description: "Entrevista a Massimo Forte.",
    date: "2024",
    url: "https://open.spotify.com/episode/1Ggmg3iyeQE5g0JXEIlH0f",
    type: "podcast",
  },
  {
    title: "No Final de Contas",
    program: "Podcast Doutor Finanças",
    description: "Episódio do podcast nacional Doutor Finanças sobre temas de finanças e imobiliário.",
    date: "2025",
    url: "https://www.doutorfinancas.pt/",
    type: "podcast",
  },
  {
    title: "Lógica, desafios e paixão pelo mercado imobiliário",
    program: "Casafari Insights",
    description: "Entrevista sobre a visão do mercado imobiliário, os seus desafios e a paixão que move Gonçalo Nascimento Rodrigues.",
    date: "2022",
    url: "https://pt.casafari.com/insights-pt/casafari-x-goncalo-n-rodrigues-logica-desafios-e-paixao-pelo-mercado-imobiliario/",
    type: "youtube",
  },
  {
    title: "Impacto da COVID-19 no Mercado Imobiliário",
    program: "AproximoCast",
    description: "Primeiro episódio do AproximoCast, onde analisa o impacto da pandemia no mercado imobiliário português.",
    date: "2020",
    url: "https://www.imovirtual.com/noticias/relatorio-de-precos/aproximocast-1-goncalo-nascimento-rodrigues-impacto-da-covid-19-no-mercado-imobiliario-id223/",
    type: "podcast",
  },
];

const typeIcon: Record<string, React.ReactElement> = {
  tv: <Tv size={14} />,
  radio: <Radio size={14} />,
  podcast: <Mic size={14} />,
  youtube: <Users size={14} />,
};

const typeLabel: Record<string, string> = {
  tv: "Televisão",
  radio: "Rádio",
  podcast: "Podcast",
  youtube: "YouTube",
};

const typeColor: Record<string, string> = {
  tv: "oklch(0.55 0.18 30)",
  radio: "oklch(0.42 0.15 175)",
  podcast: "oklch(0.45 0.15 250)",
  youtube: "oklch(0.42 0.12 145)",
};

export default function Media() {
  const listRef = useReveal();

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
            Media
          </p>
          <h1
            className="font-display text-5xl md:text-6xl font-semibold"
            style={{ color: "white" }}
          >
            Entrevistas, Comentários e Opinião
          </h1>
          <div className="w-12 h-0.5 mt-5" style={{ background: "oklch(0.72 0.12 75)" }} />
          <p
            className="font-body text-base md:text-lg mt-6 max-w-xl leading-relaxed"
            style={{ color: "rgba(255,255,255,0.8)" }}
          >
            Participações em entrevistas, comentários e opinião em media português.
          </p>
        </div>
      </section>

      {/* Entrevistas & Aparições */}
      <section
        ref={listRef}
        className="py-16 md:py-24"
        style={{ background: "white" }}
      >
        <div className="container">
          <p className="reveal section-label mb-4">Aparições</p>
          <h2
            className="reveal font-display text-4xl md:text-5xl font-semibold mb-3"
            style={{ color: "oklch(0.22 0.06 250)" }}
          >
            Entrevistas e Comentários
          </h2>
          <div className="reveal w-12 h-0.5 mb-12" style={{ background: "oklch(0.72 0.12 75)" }} />

          <div className="space-y-4">
            {mediaItems.map((item, i) => (
              <a
                key={i}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="reveal article-card flex flex-col md:flex-row md:items-center gap-5 p-6 group"
                style={{
                  border: "1px solid oklch(0.9 0.005 250)",
                  textDecoration: "none",
                  transitionDelay: `${i * 80}ms`,
                }}
              >
                {/* Type badge */}
                <div className="flex-shrink-0">
                  <span
                    className="flex items-center gap-1.5 font-body text-xs font-bold tracking-widest uppercase px-3 py-1.5"
                    style={{
                      background: `${typeColor[item.type]}18`,
                      color: typeColor[item.type],
                      border: `1px solid ${typeColor[item.type]}40`,
                    }}
                  >
                    {typeIcon[item.type]} {typeLabel[item.type]}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3
                    className="font-display text-lg font-semibold mb-1 group-hover:text-[oklch(0.72_0.12_75)] transition-colors duration-200"
                    style={{ color: "oklch(0.22 0.06 250)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="font-body text-xs font-bold mb-2"
                    style={{ color: "oklch(0.52 0.02 250)" }}
                  >
                    {item.program}
                  </p>
                  <p
                    className="font-body text-sm leading-relaxed"
                    style={{ color: "oklch(0.52 0.02 250)" }}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Date */}
                <div className="flex-shrink-0 flex flex-col items-end gap-2">
                  <span className="font-body text-xs" style={{ color: "oklch(0.72 0.01 250)" }}>
                    {item.date}
                  </span>
                  <ExternalLink
                    size={14}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ color: "oklch(0.72 0.12 75)" }}
                  />
                </div>
              </a>
            ))}
          </div>

          {/* Call to Action */}
          <div className="reveal mt-12 pt-8" style={{ borderTop: "1px solid oklch(0.9 0.005 250)" }}>
            <p
              className="font-body text-base leading-relaxed"
              style={{ color: "oklch(0.42 0.02 250)" }}
            >
              Disponível para entrevistas, comentários, conferências e participações em
              programas de media sobre o mercado imobiliário português.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
