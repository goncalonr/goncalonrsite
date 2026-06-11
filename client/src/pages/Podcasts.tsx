/*
 * DESIGN: "Consultoria Premium"
 * Página Podcasts com IA – Imobiliário Alavancado e Mais Valia (histórico)
 */

import React, { useEffect, useRef } from "react";
import { ExternalLink, Mic, Play, Music } from "lucide-react";

const PODCAST_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663743757445/JUfqqZk7FjJcmvmEM29gGD/podcast-bg-UG7SeC6t644RNw2v4jjJ2w.webp";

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

const iaEpisodes = [
  {
    ep: "Ep. 8",
    title: "Mercado Imobiliário em Transformação",
    description: "Análise das tendências e desafios do mercado imobiliário em 2026.",
    date: "2026",
    url: "https://open.spotify.com/episode/1I00a2NkAwklHiT7j3Nhw9",
  },
  {
    ep: "Ep. 7",
    title: "O Mercado de Habitação Premium em Portugal",
    description: "Análise do mais recente estudo da Porta da Frente | Christie's sobre o mercado high-end de habitação em Portugal.",
    date: "2026",
    url: "https://open.spotify.com/episode/7uNX4Ny2eh2z0bV4IFQ2Qv",
  },
  {
    ep: "Ep. 6",
    title: "Estudos de Mercado",
    description: "Como se deve realizar um estudo de mercado imobiliário e a sua importância na análise de projetos de investimento.",
    date: "2026",
    url: "https://open.spotify.com/episode/2apPWA85a3zk5gjeGj1USS",
  },
  {
    ep: "Ep. 5",
    title: "Como angariar FSBO's?",
    description: "Como angariar FSBO's – For Sale By Owners – e qual a importância da partilha na mediação imobiliária.",
    date: "2026",
    url: "https://open.spotify.com/episode/5SHAYym42f5nuJ3KxaDiNm",
  },
  {
    ep: "Ep. 4",
    title: "Investimento em Buy-to-Let",
    description: "Análise dos principais aspetos do investimento em habitação para arrendamento e as regras essenciais a seguir.",
    date: "2026",
    url: "https://open.spotify.com/episode/7Gk5CGZmgtHaTlMzdrvl2V",
  },
  {
    ep: "Ep. 3",
    title: "Inflação e Imobiliário",
    description: "Como reage o mercado imobiliário em momentos de inflação elevada e qual o impacto das taxas de juro.",
    date: "2026",
    url: "https://open.spotify.com/episode/0B6k4TLnihw9nmaWjOAqQ7",
  },
  {
    ep: "Ep. 2",
    title: "Habitação: oferta vs. procura",
    description: "Debate sobre a evolução da oferta e procura habitacional em Portugal e os seus efeitos no mercado.",
    date: "2026",
    url: "https://open.spotify.com/episode/1k7RxPgXRhXK6y6pZiOr9B",
  },
  {
    ep: "Ep. 1",
    title: "Habitação Social ou Subsídios de Renda?",
    description: "Qual a melhor forma de providenciar habitação a segmentos de mercado com menos recursos económicos.",
    date: "2026",
    url: "https://open.spotify.com/episode/4U6y8ahHdGoY77YC1Udh8U",
  },
];

const maisValiaEpisodes = [
  {
    ep: "Ep. 6",
    title: "Fundos de Investimento Imobiliário",
    guest: "Frederico Arruda Moreira, Partner e CEO da Sociedade Gestora Refundos",
    description: "Conversa sobre os diferentes tipos de fundos, regime fiscal e regulatório de um tipo de investimento em crescimento.",
    date: "2026",
    url: "https://open.spotify.com/episode/0VrDXSPAhGX51GoCYwR6YA",
  },
  {
    ep: "Ep. 5",
    title: "A Crise de Acessibilidade na Habitação",
    guest: "Víctor Reis, arquiteto e consultor técnico sénior no IHRU",
    description: "Reflexão sobre as políticas que levaram à atual crise de habitação e possíveis soluções.",
    date: "2026",
    url: "https://open.spotify.com/episode/7pDsOBi2fNpZtkQxl2H1vX",
  },
  {
    ep: "Ep. 4",
    title: "Habitação de Segmento Alto",
    guest: "João Cília, EO Porta da Frente / Christie's",
    description: "Análise das categorias affluent, premium e luxo, desafios e oportunidades num segmento em crescimento.",
    date: "2026",
    url: "https://open.spotify.com/episode/6Qy6jdGdFwU0ZZmfvfzjuM",
  },
  {
    ep: "Ep. 3",
    title: "Tecnologia no Imobiliário",
    guest: "Gonçalo Abreu, co-Founder da Alfredo AI",
    description: "Conversa sobre o papel da tecnologia no desenvolvimento do setor e as tendências da inteligência artificial.",
    date: "2025",
    url: "https://open.spotify.com/episode/3qRmnr681wprBQsdGVosxY",
  },
  {
    ep: "Ep. 2",
    title: "Mediação Imobiliária",
    guest: "Sérgio Ângelo, Broker da Remax ExpoGroup",
    description: "Temas relacionados com a evolução do mercado, tendências e desafios do setor imobiliário.",
    date: "2025",
    url: "https://open.spotify.com/episode/4DCYuSkjrfjKSrJdRbwUqk",
  },
  {
    ep: "Ep. 1",
    title: "Tendências de Mercado",
    guest: "Patrícia Barão, partner para a área residencial na DILS",
    description: "Conversa sobre a evolução do mercado, principais tendências e desafios do setor imobiliário.",
    date: "2025",
    url: "https://open.spotify.com/episode/6X0E6RDUHYgpUgcHH4YI2a",
  },
];

export default function Podcasts() {
  const iaRef = useReveal();
  const maisValiaRef = useReveal();
  const youtubeRef = useReveal();

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section
        className="relative py-28 md:py-36 flex items-end"
        style={{
          backgroundImage: `url(${PODCAST_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(27,42,74,0.7) 0%, rgba(27,42,74,0.9) 100%)" }}
        />
        <div className="container relative z-10 pt-20">
          <p className="section-label mb-3" style={{ color: "oklch(0.72 0.12 75)" }}>
            Podcasts
          </p>
          <h1
            className="font-display text-5xl md:text-6xl font-semibold"
            style={{ color: "white" }}
          >
            Podcasts & Áudio
          </h1>
          <div className="w-12 h-0.5 mt-5" style={{ background: "oklch(0.72 0.12 75)" }} />
        </div>
      </section>

      {/* IA Podcast */}
      <section ref={iaRef} className="py-20 md:py-28" style={{ background: "white" }}>
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="reveal flex items-center gap-4 mb-8">
              <div
                className="w-12 h-12 flex items-center justify-center flex-shrink-0"
                style={{ background: "oklch(0.72 0.12 75)", color: "white" }}
              >
                <Mic size={24} />
              </div>
              <div>
                <p className="section-label mb-1" style={{ color: "oklch(0.72 0.12 75)" }}>
                  Podcast Original
                </p>
                <h2
                  className="font-display text-3xl md:text-4xl font-semibold"
                  style={{ color: "oklch(0.22 0.06 250)" }}
                >
                  IA – Imobiliário Alavancado
                </h2>
              </div>
            </div>

            <p
              className="reveal font-body text-base leading-relaxed mb-12"
              style={{ color: "oklch(0.38 0.02 250)" }}
            >
              Um podcast totalmente gerado por recurso a inteligência artificial e dedicado aos mais diversos temas das
              Finanças e Investimentos Imobiliários. Explore análises de mercado, estratégias de investimento e
              tendências do setor.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {iaEpisodes.map((ep, i) => (
                <a
                  key={i}
                  href={ep.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reveal group p-6 border rounded-lg transition-all hover:shadow-lg hover:border-opacity-100"
                  style={{
                    borderColor: "oklch(0.88 0.005 250)",
                    transitionDelay: `${i * 80}ms`,
                  }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <span
                      className="font-body text-xs font-bold tracking-widest uppercase"
                      style={{ color: "oklch(0.72 0.12 75)" }}
                    >
                      {ep.ep}
                    </span>
                    <Play
                      size={16}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ color: "oklch(0.72 0.12 75)" }}
                    />
                  </div>
                  <h3
                    className="font-display text-lg font-semibold mb-2 group-hover:underline"
                    style={{ color: "oklch(0.22 0.06 250)" }}
                  >
                    {ep.title}
                  </h3>
                  <p
                    className="font-body text-sm leading-relaxed mb-4"
                    style={{ color: "oklch(0.52 0.02 250)" }}
                  >
                    {ep.description}
                  </p>
                  <p
                    className="font-body text-xs"
                    style={{ color: "oklch(0.62 0.02 250)" }}
                  >
                    {ep.date}
                  </p>
                </a>
              ))}
            </div>

            <div className="reveal mt-8 text-center">
              <a
                href="https://open.spotify.com/show/7uzLc21cZ2SN4DBx3k0NjR"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg transition-all"
                style={{
                  background: "oklch(0.72 0.12 75)",
                  color: "white",
                }}
              >
                Ouvir no Spotify
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Mais Valia Podcast */}
      <section
        ref={maisValiaRef}
        className="py-20 md:py-28"
        style={{ background: "oklch(0.97 0.003 250)" }}
      >
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="reveal flex items-center gap-4 mb-8">
              <div
                className="w-12 h-12 flex items-center justify-center flex-shrink-0"
                style={{ background: "oklch(0.22 0.06 250)", color: "white" }}
              >
                <Music size={24} />
              </div>
              <div>
                <p className="section-label mb-1" style={{ color: "oklch(0.72 0.12 75)" }}>
                  Podcast Anterior
                </p>
                <h2
                  className="font-display text-3xl md:text-4xl font-semibold"
                  style={{ color: "oklch(0.22 0.06 250)" }}
                >
                  Mais Valia
                </h2>
              </div>
            </div>

            <p
              className="reveal font-body text-base leading-relaxed mb-12"
              style={{ color: "oklch(0.38 0.02 250)" }}
            >
              Podcast produzido pelo Doutor Finanças com entrevistas a profissionais, promotores e especialistas do
              mercado imobiliário português. Uma série de conversas sobre tendências, desafios e oportunidades no
              setor.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {maisValiaEpisodes.map((ep, i) => (
                <a
                  key={i}
                  href={ep.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reveal group p-6 border rounded-lg transition-all hover:shadow-lg hover:border-opacity-100"
                  style={{
                    borderColor: "oklch(0.88 0.005 250)",
                    transitionDelay: `${i * 80}ms`,
                  }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <span
                      className="font-body text-xs font-bold tracking-widest uppercase"
                      style={{ color: "oklch(0.72 0.12 75)" }}
                    >
                      {ep.ep}
                    </span>
                    <Play
                      size={16}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ color: "oklch(0.72 0.12 75)" }}
                    />
                  </div>
                  <h3
                    className="font-display text-lg font-semibold mb-1 group-hover:underline"
                    style={{ color: "oklch(0.22 0.06 250)" }}
                  >
                    {ep.title}
                  </h3>
                  {ep.guest && (
                    <p
                      className="font-body text-sm font-semibold mb-2"
                      style={{ color: "oklch(0.72 0.12 75)" }}
                    >
                      com {ep.guest}
                    </p>
                  )}
                  <p
                    className="font-body text-sm leading-relaxed mb-4"
                    style={{ color: "oklch(0.52 0.02 250)" }}
                  >
                    {ep.description}
                  </p>
                  <p
                    className="font-body text-xs"
                    style={{ color: "oklch(0.62 0.02 250)" }}
                  >
                    {ep.date}
                  </p>
                </a>
              ))}
            </div>

            <div className="reveal mt-8 text-center">
              <a
                href="https://open.spotify.com/show/7uzLc21cZ2SN4DBx3k0NjR"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg transition-all"
                style={{
                  background: "oklch(0.22 0.06 250)",
                  color: "white",
                }}
              >
                Ouvir no Spotify
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* YouTube */}
      <section ref={youtubeRef} className="py-20 md:py-28" style={{ background: "white" }}>
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <p className="reveal section-label mb-4" style={{ color: "oklch(0.72 0.12 75)" }}>
              Vídeos
            </p>
            <h2
              className="reveal font-display text-3xl md:text-4xl font-semibold mb-6"
              style={{ color: "oklch(0.22 0.06 250)" }}
            >
              YouTube
            </h2>
            <p
              className="reveal font-body text-base leading-relaxed mb-8"
              style={{ color: "oklch(0.38 0.02 250)" }}
            >
              Acompanhe análises, comentários e entrevistas sobre o mercado imobiliário português no canal YouTube.
            </p>
            <div className="reveal">
              <a
                href="https://www.youtube.com/c/GoncaloNascimentoRodrigues"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg transition-all"
                style={{
                  background: "oklch(0.72 0.12 75)",
                  color: "white",
                }}
              >
                Ver no YouTube
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
