/*
 * DESIGN: "Consultoria Premium"
 * Página Media com podcasts Mais Valia e IA, entrevistas e vídeos
 */

import React, { useState, useEffect, useRef } from "react";
import { ExternalLink, Mic, Video, Play } from "lucide-react";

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

const maisValiaEpisodes = [
  {
    ep: "Ep. 3",
    title: "Gonçalo Abreu — A tecnologia não vai substituir o humano",
    guest: "Gonçalo Abreu, co-Founder da Alfredo AI",
    description: "Uma conversa que aborda o papel da tecnologia no imobiliário e como a IA pode complementar o trabalho dos profissionais do setor.",
    date: "Set 2025",
    url: "https://www.doutorfinancas.pt/imobiliario/podcast-mais-valia-com-goncalo-abreu-a-tecnologia-nao-vai-substituir-o-humano/",
  },
  {
    ep: "Ep. 2",
    title: "Sérgio Ângelo — O mercado de mediação imobiliária",
    guest: "Sérgio Ângelo, broker da Remax Expogroup",
    description: "Conversa sobre o mercado de mediação imobiliária, os desafios do setor e as oportunidades para profissionais e investidores.",
    date: "2025",
    url: "https://www.facebook.com/drfinancas/videos/1241801127507565/",
  },
  {
    ep: "Ep. 1",
    title: "Estreia do Podcast Mais Valia",
    guest: "",
    description: "Primeiro episódio do podcast Mais Valia, dedicado ao setor imobiliário e conduzido por Gonçalo Nascimento Rodrigues.",
    date: "2025",
    url: "https://www.doutorfinancas.pt/autor/goncalo-nascimento-rodrigues/",
  },
];

const iaEpisodes = [
  {
    ep: "Ep. 3",
    title: "Gonçalo Abreu — IA e o Imobiliário",
    guest: "Gonçalo Abreu, co-Founder da Alfredo AI",
    description: "Conversa sobre o papel da inteligência artificial no mercado imobiliário e como as ferramentas de IA estão a transformar o setor.",
    date: "2025",
    url: "https://outofthebox.pt/podcasts/",
  },
  {
    ep: "Ep. 2",
    title: "Episódio 2 — Podcast IA",
    guest: "",
    description: "Segundo episódio do podcast IA do Out of the Box, explorando a intersecção entre tecnologia e imobiliário.",
    date: "2025",
    url: "https://outofthebox.pt/podcasts/",
  },
  {
    ep: "Ep. 1",
    title: "Estreia do Podcast IA",
    guest: "",
    description: "Primeiro episódio do podcast IA, produzido pelo Out of the Box, dedicado ao impacto da inteligência artificial no setor imobiliário.",
    date: "2025",
    url: "https://outofthebox.pt/podcasts/",
  },
];

const interviews = [
  {
    title: "Ciclos do Mercado Imobiliário",
    program: "O Fundador Podcast",
    host: "Rui Martins",
    description: "Entrevista aprofundada sobre os ciclos do mercado imobiliário, as suas dinâmicas e o que os investidores devem saber para tomar melhores decisões.",
    date: "2025",
    url: "https://www.youtube.com/watch?v=PwAaQMR95yY",
    type: "video",
  },
  {
    title: "De Pessoas para Pessoas — Visão no Imobiliário",
    program: "Podcast De Pessoas para Pessoas",
    host: "",
    description: "Conversa sobre o que é ter visão no imobiliário e como crescer no setor com o apoio das pessoas certas.",
    date: "2025",
    url: "https://www.instagram.com/reel/DRHTJGYjd2g/",
    type: "podcast",
  },
  {
    title: "Lógica, desafios e paixão pelo mercado imobiliário",
    program: "Casafari Insights",
    host: "Casafari",
    description: "Entrevista sobre a visão do mercado imobiliário, os seus desafios e a paixão que move Gonçalo Nascimento Rodrigues.",
    date: "2022",
    url: "https://pt.casafari.com/insights-pt/casafari-x-goncalo-n-rodrigues-logica-desafios-e-paixao-pelo-mercado-imobiliario/",
    type: "article",
  },
  {
    title: "Impacto da COVID-19 no Mercado Imobiliário",
    program: "AproximoCast",
    host: "Imovirtual",
    description: "Primeiro episódio do AproximoCast, onde analisa o impacto da pandemia no mercado imobiliário português e as perspetivas de recuperação.",
    date: "2020",
    url: "https://www.imovirtual.com/noticias/relatorio-de-precos/aproximocast-1-goncalo-nascimento-rodrigues-impacto-da-covid-19-no-mercado-imobiliario-id223/",
    type: "podcast",
  },
  {
    title: "APROXIMO 2023 — O Digital e o Futuro do Ramo Imobiliário",
    program: "Evento APROXIMO",
    host: "Imovirtual",
    description: "Participação no evento APROXIMO 2023, onde especialistas do mercado imobiliário e tecnologia partilharam conhecimento.",
    date: "Mar 2023",
    url: "https://www.imovirtual.com/noticias/novidades/aproximo-2023/",
    type: "event",
  },
];

const typeIcon: Record<string, React.ReactElement> = {
  video: <Video size={14} />,
  podcast: <Mic size={14} />,
  article: <ExternalLink size={14} />,
  event: <Play size={14} />,
};

const typeLabel: Record<string, string> = {
  video: "Vídeo",
  podcast: "Podcast",
  article: "Entrevista",
  event: "Evento",
};

export default function Media() {
  const podcastRef = useReveal();
  const iaRef = useReveal();
  const interviewRef = useReveal();
  const youtubeRef = useReveal();

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section
        className="relative py-28 md:py-36"
        style={{
          backgroundImage: `url(${PODCAST_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(90deg, rgba(27,42,74,0.95) 0%, rgba(27,42,74,0.7) 100%)" }}
        />
        <div className="container relative z-10 pt-20">
          <p className="section-label mb-3" style={{ color: "oklch(0.72 0.12 75)" }}>
            Media
          </p>
          <h1
            className="font-display text-5xl md:text-6xl font-semibold"
            style={{ color: "white" }}
          >
            Podcasts &amp; Entrevistas
          </h1>
          <div className="w-12 h-0.5 mt-5" style={{ background: "oklch(0.72 0.12 75)" }} />
          <p
            className="font-body text-base md:text-lg mt-6 max-w-xl leading-relaxed"
            style={{ color: "rgba(255,255,255,0.8)" }}
          >
            Anfitrião dos podcasts Mais Valia e IA, e convidado em entrevistas,
            conferências e programas sobre o mercado imobiliário português.
          </p>
        </div>
      </section>

      {/* Podcast Mais Valia */}
      <section
        ref={podcastRef}
        className="py-20 md:py-28"
        style={{ background: "white" }}
      >
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-start gap-8 mb-12">
            <div className="flex-1">
              <p className="reveal section-label mb-3" style={{ color: "oklch(0.72 0.12 75)" }}>
                Podcast
              </p>
              <h2
                className="reveal font-display text-4xl md:text-5xl font-semibold mb-3"
                style={{ color: "oklch(0.22 0.06 250)" }}
              >
                Mais Valia
              </h2>
              <div className="reveal w-10 h-0.5 mb-5" style={{ background: "oklch(0.72 0.12 75)" }} />
              <p className="reveal font-body text-base leading-relaxed max-w-xl" style={{ color: "oklch(0.42 0.02 250)" }}>
                Podcast do Doutor Finanças orientado para o setor imobiliário, conduzido
                por Gonçalo Nascimento Rodrigues. Entrevistas com profissionais, promotores
                e especialistas do mercado imobiliário português.
              </p>
            </div>
            <div className="reveal flex-shrink-0">
              <a
                href="https://www.doutorfinancas.pt/autor/goncalo-nascimento-rodrigues/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 font-body text-xs font-bold tracking-widest uppercase transition-all duration-200"
                style={{
                  border: "1px solid oklch(0.22 0.06 250)",
                  color: "oklch(0.22 0.06 250)",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.background = "oklch(0.22 0.06 250)";
                  el.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.background = "transparent";
                  el.style.color = "oklch(0.22 0.06 250)";
                }}
              >
                <ExternalLink size={12} /> Ver no Doutor Finanças
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {maisValiaEpisodes.map((ep, i) => (
              <a
                key={i}
                href={ep.url}
                target="_blank"
                rel="noopener noreferrer"
                className="reveal article-card block p-7 group"
                style={{
                  border: "1px solid oklch(0.9 0.005 250)",
                  textDecoration: "none",
                  transitionDelay: `${i * 80}ms`,
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="font-body text-xs font-bold tracking-widest uppercase px-2.5 py-1"
                    style={{ background: "oklch(0.22 0.06 250)", color: "oklch(0.72 0.12 75)" }}
                  >
                    {ep.ep}
                  </span>
                  <Mic size={14} style={{ color: "oklch(0.72 0.12 75)" }} />
                </div>
                <h3
                  className="font-display text-lg font-semibold mb-2 leading-snug group-hover:text-[oklch(0.72_0.12_75)] transition-colors duration-200"
                  style={{ color: "oklch(0.22 0.06 250)" }}
                >
                  {ep.title}
                </h3>
                {ep.guest && (
                  <p
                    className="font-body text-xs font-bold mb-3"
                    style={{ color: "oklch(0.72 0.12 75)" }}
                  >
                    {ep.guest}
                  </p>
                )}
                <p
                  className="font-body text-sm leading-relaxed mb-4"
                  style={{ color: "oklch(0.52 0.02 250)" }}
                >
                  {ep.description}
                </p>
                <p className="font-body text-xs" style={{ color: "oklch(0.72 0.01 250)" }}>
                  {ep.date}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Podcast IA */}
      <section
        ref={iaRef}
        className="py-20 md:py-28"
        style={{ background: "oklch(0.97 0.003 250)" }}
      >
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-start gap-8 mb-12">
            <div className="flex-1">
              <p className="reveal section-label mb-3" style={{ color: "oklch(0.72 0.12 75)" }}>
                Podcast
              </p>
              <h2
                className="reveal font-display text-4xl md:text-5xl font-semibold mb-3"
                style={{ color: "oklch(0.22 0.06 250)" }}
              >
                IA — Out of the Box
              </h2>
              <div className="reveal w-10 h-0.5 mb-5" style={{ background: "oklch(0.72 0.12 75)" }} />
              <p className="reveal font-body text-base leading-relaxed max-w-xl" style={{ color: "oklch(0.42 0.02 250)" }}>
                Podcast do Out of the Box dedicado ao impacto da inteligência artificial no
                setor imobiliário. Conversas com especialistas em tecnologia e imobiliário
                sobre o futuro do setor.
              </p>
            </div>
            <div className="reveal flex-shrink-0">
              <a
                href="https://outofthebox.pt/podcasts/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 font-body text-xs font-bold tracking-widest uppercase transition-all duration-200"
                style={{
                  border: "1px solid oklch(0.22 0.06 250)",
                  color: "oklch(0.22 0.06 250)",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.background = "oklch(0.22 0.06 250)";
                  el.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.background = "transparent";
                  el.style.color = "oklch(0.22 0.06 250)";
                }}
              >
                <ExternalLink size={12} /> Ver no Out of the Box
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {iaEpisodes.map((ep, i) => (
              <a
                key={i}
                href={ep.url}
                target="_blank"
                rel="noopener noreferrer"
                className="reveal article-card block bg-white p-7 group"
                style={{
                  border: "1px solid oklch(0.9 0.005 250)",
                  textDecoration: "none",
                  transitionDelay: `${i * 80}ms`,
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="font-body text-xs font-bold tracking-widest uppercase px-2.5 py-1"
                    style={{ background: "oklch(0.42 0.12 145)", color: "white" }}
                  >
                    {ep.ep}
                  </span>
                  <Mic size={14} style={{ color: "oklch(0.42 0.12 145)" }} />
                </div>
                <h3
                  className="font-display text-lg font-semibold mb-2 leading-snug group-hover:text-[oklch(0.72_0.12_75)] transition-colors duration-200"
                  style={{ color: "oklch(0.22 0.06 250)" }}
                >
                  {ep.title}
                </h3>
                {ep.guest && (
                  <p
                    className="font-body text-xs font-bold mb-3"
                    style={{ color: "oklch(0.42 0.12 145)" }}
                  >
                    {ep.guest}
                  </p>
                )}
                <p
                  className="font-body text-sm leading-relaxed mb-4"
                  style={{ color: "oklch(0.52 0.02 250)" }}
                >
                  {ep.description}
                </p>
                <p className="font-body text-xs" style={{ color: "oklch(0.72 0.01 250)" }}>
                  {ep.date}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Entrevistas & Aparições */}
      <section
        ref={interviewRef}
        className="py-20 md:py-28"
        style={{ background: "white" }}
      >
        <div className="container">
          <p className="reveal section-label mb-4">Entrevistas</p>
          <h2
            className="reveal font-display text-4xl md:text-5xl font-semibold mb-3"
            style={{ color: "oklch(0.22 0.06 250)" }}
          >
            Aparições em Media
          </h2>
          <div className="reveal w-12 h-0.5 mb-12" style={{ background: "oklch(0.72 0.12 75)" }} />

          <div className="space-y-4">
            {interviews.map((item, i) => (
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
                      background: "oklch(0.22 0.06 250)",
                      color: "oklch(0.72 0.12 75)",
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
                    {item.program}{item.host ? ` · ${item.host}` : ""}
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
        </div>
      </section>

      {/* YouTube Channel */}
      <section
        ref={youtubeRef}
        className="py-20 md:py-28"
        style={{ background: "oklch(0.22 0.06 250)" }}
      >
        <div className="container">
          <div className="max-w-2xl">
            <p className="reveal section-label mb-4" style={{ color: "oklch(0.72 0.12 75)" }}>
              YouTube
            </p>
            <h2
              className="reveal font-display text-4xl md:text-5xl font-semibold mb-5"
              style={{ color: "white" }}
            >
              Canal YouTube
            </h2>
            <div className="reveal w-12 h-0.5 mb-6" style={{ background: "oklch(0.72 0.12 75)" }} />
            <p
              className="reveal font-body text-base leading-relaxed mb-8"
              style={{ color: "rgba(255,255,255,0.75)" }}
            >
              Canal com mais de 45 vídeos sobre o mercado imobiliário português —
              análises de mercado, tendências, taxas de juro, crowdfunding imobiliário,
              e muito mais.
            </p>
            <a
              href="https://www.youtube.com/c/GoncaloNascimentoRodrigues"
              target="_blank"
              rel="noopener noreferrer"
              className="reveal flex items-center gap-2 px-7 py-3.5 font-body text-sm font-bold tracking-widest uppercase transition-all duration-200"
              style={{
                background: "oklch(0.72 0.12 75)",
                color: "white",
                textDecoration: "none",
                display: "inline-flex",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "oklch(0.65 0.12 75)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "oklch(0.72 0.12 75)";
              }}
            >
              <Video size={14} /> Ver Canal
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
