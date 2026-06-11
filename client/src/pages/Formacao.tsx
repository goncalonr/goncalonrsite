/*
 * DESIGN: "Consultoria Premium"
 * Página Formação - Programas de Formação Online
 */

import { BookOpen } from "lucide-react";

const HERO_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663743757445/JUfqqZk7FjJcmvmEM29gGD/services-bg-JH9ukKKKMYdmTUM5vidAzb.webp";

export default function Formacao() {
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
          style={{ background: "rgba(27,42,74,0.9)" }}
        />
        <div className="container relative z-10 pt-20">
          <p className="section-label mb-3" style={{ color: "oklch(0.72 0.12 75)" }}>
            Desenvolvimento Profissional
          </p>
          <h1
            className="font-display text-5xl md:text-6xl font-semibold"
            style={{ color: "white" }}
          >
            Programas de Formação Online
          </h1>
          <div className="w-12 h-0.5 mt-5" style={{ background: "oklch(0.72 0.12 75)" }} />
          <p
            className="font-body text-base md:text-lg mt-6 max-w-xl leading-relaxed"
            style={{ color: "rgba(255,255,255,0.8)" }}
          >
            Cursos especializados em Finanças e Investimentos Imobiliários, desenvolvidos com base em experiência prática e conhecimento académico.
          </p>
        </div>
      </section>

      {/* Em Construção */}
      <section className="py-28 md:py-36" style={{ background: "white" }}>
        <div className="container">
          <div className="flex flex-col items-center justify-center text-center">
            <div
              className="p-6 rounded-full mb-6"
              style={{ background: "oklch(0.9 0.005 250)" }}
            >
              <BookOpen size={48} style={{ color: "oklch(0.45 0.08 250)" }} />
            </div>
            <h2
              className="font-display text-3xl md:text-4xl font-semibold mb-4"
              style={{ color: "oklch(0.22 0.06 250)" }}
            >
              Página em Construção
            </h2>
            <p
              className="font-body text-base md:text-lg max-w-2xl mb-8"
              style={{ color: "oklch(0.52 0.02 250)" }}
            >
              Estamos a preparar uma seleção de programas de formação online especializados em Finanças e Investimentos Imobiliários. Em breve, terá acesso a cursos com vídeos de apresentação, descrições detalhadas, pricing e formulário de aquisição.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="/contacto"
                className="px-6 py-3 rounded-lg font-body font-semibold transition-all duration-200"
                style={{
                  background: "oklch(0.72 0.12 75)",
                  color: "white",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.opacity = "0.9";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.opacity = "1";
                }}
              >
                Contacte-nos para Mais Informações
              </a>
              <a
                href="/"
                className="px-6 py-3 rounded-lg font-body font-semibold transition-all duration-200"
                style={{
                  background: "oklch(0.9 0.005 250)",
                  color: "oklch(0.45 0.08 250)",
                  border: "1px solid oklch(0.85 0.01 250)",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.background = "oklch(0.85 0.01 250)";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.background = "oklch(0.9 0.005 250)";
                }}
              >
                Voltar ao Início
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
