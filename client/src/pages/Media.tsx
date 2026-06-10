/*
 * DESIGN: "Consultoria Premium"
 * Página Media com entrevistas, comentários e opinião
 */

import React, { useEffect, useRef } from "react";
import { ExternalLink, Tv, Radio, Mic, Users, Newspaper } from "lucide-react";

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
  type: "tv" | "radio" | "podcast" | "youtube" | "article";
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
    title: "Demografia Reconfigura Habitação: Coliving e Casas Senior a Crescer",
    program: "Idealista",
    description: "Análise sobre como a demografia está a reconfigurar o mercado de habitação, com crescimento de coliving e casas para seniores.",
    date: "15 Jan 2026",
    url: "https://www.idealista.pt/news/imobiliario/habitacao/2026/01/15/73462-demografia-reconfigura-habitacao-coliving-e-casas-senior-a-crescer",
    type: "article",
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
    title: "Comprar ou Arrendar Casa em Portugal: Preços Vão Descer em 2024",
    program: "Idealista",
    description: "Análise sobre as perspetivas do mercado imobiliário português em 2024, comparando as opções de compra e arrendamento.",
    date: "4 Abr 2024",
    url: "https://www.idealista.pt/news/imobiliario/habitacao/2024/04/04/63448-comprar-ou-arrendar-casa-em-portugal-precos-vao-descer-em-2024",
    type: "article",
  },
  {
    title: "No Final de Contas",
    program: "Podcast Doutor Finanças",
    description: "Episódio do podcast nacional Doutor Finanças sobre temas de finanças e imobiliário.",
    date: "2024",
    url: "https://www.youtube.com/watch?v=vSMXeLJU-0U",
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
    title: "Em Nome da Lei",
    program: "Rádio Renascença",
    description: "Debate sobre estado do mercado imobiliário em Portugal.",
    date: "2023",
    url: "https://open.spotify.com/episode/6xbfbjVL5aVeMNMVgkPSka",
    type: "radio",
  },
  {
    title: "Imobiliário em 2023 é um Mercado em Mudança que Exige Adaptação",
    program: "Idealista",
    description: "Análise sobre o mercado imobiliário em 2023 e as mudanças que exigem adaptação dos profissionais do setor.",
    date: "19 Jun 2023",
    url: "https://www.idealista.pt/news/imobiliario/habitacao/2023/06/19/58301-imobiliario-em-2023-e-um-mercado-em-mudanca-que-exige-adaptacao",
    type: "article",
  },
  {
    title: "Lógica, desafios e paixão pelo mercado imobiliário",
    program: "Casafari Insights",
    description: "Entrevista sobre a visão do mercado imobiliário, os seus desafios e a paixão que move Gonçalo Nascimento Rodrigues.",
    date: "2022",
    url: "https://pt.casafari.com/insights-pt/casafari-x-goncalo-n-rodrigues-logica-desafios-e-paixao-pelo-mercado-imobiliario/",
    type: "article",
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
    title: "Masterclass ISCTE Executive Education",
    program: "Canal Youtube",
    description: "Masterclass sobre o efeito da dívida nos preços da habitação em Portugal.",
    date: "2022",
    url: "https://www.youtube.com/live/oWPJZrJV2ps?si=Z5HKYivpmsN8vv6V",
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
  {
    title: "Investir em Imobiliário: arrendar em Portugal",
    program: "Doutor Finanças",
    description: "Condições para investir em arrendamento em Portugal.",
    date: "2020",
    url: "https://youtu.be/blThD5D0alU?si=XFivYbttQd_-79PD",
    type: "youtube",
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
    title: "Desafio Real Estate Talks: O Presente e Futuro do Imobiliário em Debate",
    program: "Idealista",
    description: "Participação no Desafio Real Estate Talks, evento que debate o presente e futuro do setor imobiliário português.",
    date: "8 Jun 2020",
    url: "https://www.idealista.pt/news/imobiliario/habitacao/2020/06/08/43590-desafio-real-estate-talks-o-presente-e-futuro-do-imobiliario-em-debate-a-partir-de-18",
    type: "article",
  },
  {
    title: "Imobiliário em 2020",
    program: "Idealista",
    description: "Análise sobre o mercado imobiliário em 2020 e o impacto da pandemia no setor.",
    date: "27 Mar 2020",
    url: "https://www.idealista.pt/news/arquivo/2020/03/27",
    type: "article",
  },
  {
    title: "O Desafio está de Volta: Presente e Futuro do Setor Imobiliário Debatido",
    program: "Idealista",
    description: "Participação no evento O Desafio, que reúne profissionais do setor imobiliário para debater o presente e futuro do mercado.",
    date: "8 Mai 2019",
    url: "https://www.idealista.pt/news/imobiliario/habitacao/2019/05/08/39586-o-desafio-esta-de-volta-presente-e-futuro-do-setor-imobiliario-debatido-este-mes-em",
    type: "article",
  },
  {
    title: "De Pessoas para Pessoas",
    program: "Podcast",
    description: "Conversa sobre o que é ter visão no imobiliário e como crescer no setor com o apoio das pessoas certas.",
    date: "2016",
    url: "https://www.youtube.com/watch?v=QzO6pN5lyhQ",
    type: "youtube",
  },
];

const typeIcon: Record<string, React.ReactElement> = {
  tv: <Tv size={14} />,
  radio: <Radio size={14} />,
  podcast: <Mic size={14} />,
  youtube: <Users size={14} />,
  article: <Newspaper size={14} />,
};

const typeLabel: Record<string, string> = {
  tv: "Televisão",
  radio: "Rádio",
  podcast: "Podcast",
  youtube: "YouTube",
  article: "Artigo",
};

const typeColor: Record<string, string> = {
  tv: "oklch(0.55 0.18 30)",
  radio: "oklch(0.42 0.15 175)",
  podcast: "oklch(0.45 0.15 250)",
  youtube: "oklch(0.42 0.12 145)",
  article: "oklch(0.48 0.12 60)",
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
          <p
            className="font-body text-lg mt-6 max-w-2xl leading-relaxed"
            style={{ color: "oklch(0.85 0.01 250)" }}
          >
            Aparições em media português, podcasts e entrevistas sobre finanças imobiliárias.
          </p>
        </div>
      </section>

      {/* Media List */}
      <section ref={listRef} className="py-20 md:py-28">
        <div className="container">
          <div className="space-y-6">
            {mediaItems.map((item, idx) => (
              <a
                key={idx}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="reveal group block bg-white border transition-all duration-300 hover:shadow-lg"
                style={{
                  border: "1px solid oklch(0.9 0.005 250)",
                  transitionDelay: `${idx * 60}ms`,
                  textDecoration: "none",
                }}
              >
                <div className="p-6 md:p-8 flex items-start gap-6">
                  {/* Icon */}
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ background: typeColor[item.type] }}
                  >
                    <div style={{ color: "white" }}>{typeIcon[item.type]}</div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3
                        className="font-display text-lg md:text-xl font-semibold leading-snug group-hover:text-[oklch(0.72_0.12_75)] transition-colors duration-200"
                        style={{ color: "oklch(0.22 0.06 250)" }}
                      >
                        {item.title}
                      </h3>
                      <ExternalLink
                        size={16}
                        style={{ color: "oklch(0.72 0.12 75)" }}
                        className="flex-shrink-0 group-hover:translate-x-1 transition-transform duration-200"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span
                        className="inline-block px-3 py-1 rounded text-xs font-semibold"
                        style={{
                          background: typeColor[item.type],
                          color: "white",
                        }}
                      >
                        {typeLabel[item.type]}
                      </span>
                      <span
                        className="font-body text-sm"
                        style={{ color: "oklch(0.52 0.02 250)" }}
                      >
                        {item.program}
                      </span>
                      <span
                        className="font-body text-sm"
                        style={{ color: "oklch(0.72 0.01 250)" }}
                      >
                        {item.date}
                      </span>
                    </div>

                    <p
                      className="font-body text-sm leading-relaxed"
                      style={{ color: "oklch(0.52 0.02 250)" }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
