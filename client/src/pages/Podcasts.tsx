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
    ep: "Ep. 3",
    title: "Gonçalo Abreu — IA e o Imobiliário",
    guest: "Gonçalo Abreu, co-Founder da Alfredo AI",
    description: "Conversa sobre o papel da inteligência artificial no mercado imobiliário e como as ferramentas de IA estão a transformar o setor.",
    date: "2025",
    url: "https://open.spotify.com/show/7uzLc21cZ2SN4DBx3k0NjR",
  },
  {
    ep: "Ep. 2",
    title: "Episódio 2 — Podcast IA",
    guest: "",
    description: "Segundo episódio do podcast IA, explorando a intersecção entre tecnologia e imobiliário.",
    date: "2025",
    url: "https://open.spotify.com/show/7uzLc21cZ2SN4DBx3k0NjR",
  },
  {
    ep: "Ep. 1",
    title: "Estreia do Podcast IA",
    guest: "",
    description: "Primeiro episódio do podcast IA – Imobiliário Alavancado, dedicado ao impacto da inteligência artificial no setor imobiliário.",
    date: "2025",
    url: "https://open.spotify.com/show/7uzLc21cZ2SN4DBx3k0NjR",
  },
];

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

const typeIcon: Record<string, React.ReactElement> = {
  podcast: <Mic size={14} />,
  spotify: <Music size={14} />,
};

export default function Podcasts() {
  const iaRef = useReveal();
  const maisValiaRef = useReveal();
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
            Podcasts
          </p>
          <h1
            className="font-display text-5xl md:text-6xl font-semibold"
            style={{ color: "white" }}
          >
            Podcasts &amp; Áudio
          </h1>
          <div className="w-12 h-0.5 mt-5" style={{ background: "oklch(0.72 0.12 75)" }} />
          <p
            className="font-body text-base md:text-lg mt-6 max-w-xl leading-relaxed"
            style={{ color: "rgba(255,255,255,0.8)" }}
          >
            Mentor e produtor do podcast IA – Imobiliário Alavancado, e anteriormente
            anfitrião do podcast Mais Valia no Doutor Finanças.
          </p>
        </div>
      </section>

      {/* Podcast IA */}
      <section
        ref={iaRef}
        className="py-20 md:py-28"
        style={{ background: "white" }}
      >
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-start gap-8 mb-12">
            <div className="flex-1">
              <p className="reveal section-label mb-3" style={{ color: "oklch(0.72 0.12 75)" }}>
                Podcast Atual
              </p>
              <h2
                className="reveal font-display text-4xl md:text-5xl font-semibold mb-3"
                style={{ color: "oklch(0.22 0.06 250)" }}
              >
                IA – Imobiliário Alavancado
              </h2>
              <div className="reveal w-10 h-0.5 mb-5" style={{ background: "oklch(0.72 0.12 75)" }} />
              <p className="reveal font-body text-base leading-relaxed max-w-xl" style={{ color: "oklch(0.42 0.02 250)" }}>
                Podcast dedicado ao impacto da inteligência artificial no setor imobiliário.
                Conversas com especialistas em tecnologia e imobiliário sobre o futuro do
                setor, as oportunidades e os desafios da transformação digital.
              </p>
            </div>
            <div className="reveal flex-shrink-0">
              <a
                href="https://open.spotify.com/show/7uzLc21cZ2SN4DBx3k0NjR"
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
                <Music size={12} /> Ouvir no Spotify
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
                  <Music size={14} style={{ color: "oklch(0.72 0.12 75)" }} />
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

      {/* Podcast Mais Valia */}
      <section
        ref={maisValiaRef}
        className="py-20 md:py-28"
        style={{ background: "oklch(0.97 0.003 250)" }}
      >
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-start gap-8 mb-12">
            <div className="flex-1">
              <p className="reveal section-label mb-3" style={{ color: "oklch(0.72 0.12 75)" }}>
                Podcast Anterior
              </p>
              <h2
                className="reveal font-display text-4xl md:text-5xl font-semibold mb-3"
                style={{ color: "oklch(0.22 0.06 250)" }}
              >
                Mais Valia
              </h2>
              <div className="reveal w-10 h-0.5 mb-5" style={{ background: "oklch(0.72 0.12 75)" }} />
              <p className="reveal font-body text-base leading-relaxed max-w-xl" style={{ color: "oklch(0.42 0.02 250)" }}>
                Podcast do Doutor Finanças orientado para o setor imobiliário, que foi
                conduzido por Gonçalo Nascimento Rodrigues. Entrevistas com profissionais,
                promotores e especialistas do mercado imobiliário português.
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
                <ExternalLink size={12} /> Ver Episódios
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
                    style={{ background: "oklch(0.45 0.15 250)", color: "white" }}
                  >
                    {ep.ep}
                  </span>
                  <Mic size={14} style={{ color: "oklch(0.45 0.15 250)" }} />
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
                    style={{ color: "oklch(0.45 0.15 250)" }}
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
              <Play size={14} /> Ver Canal
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
