/*
 * DESIGN: "Consultoria Premium"
 * Página Formação - Programas de Formação Online
 */

import { BookOpen, Mail, CheckCircle } from "lucide-react";
import { useState } from "react";

const HERO_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663743757445/JUfqqZk7FjJcmvmEM29gGD/services-bg-JH9ukKKKMYdmTUM5vidAzb.webp";

export default function Formacao() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Simular envio de email - em produção, isso seria uma chamada a um endpoint
      await new Promise((resolve) => setTimeout(resolve, 500));
      setSubmitted(true);
      setEmail("");
      // Resetar mensagem de sucesso após 5 segundos
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setError("Ocorreu um erro. Por favor, tente novamente.");
    } finally {
      setLoading(false);
    }
  };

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
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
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

      {/* Newsletter Signup */}
      <section
        className="py-20 md:py-28"
        style={{ background: "oklch(0.9 0.005 250)" }}
      >
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Mail size={32} style={{ color: "oklch(0.45 0.08 250)" }} />
            </div>
            <h3
              className="font-display text-2xl md:text-3xl font-semibold text-center mb-3"
              style={{ color: "oklch(0.22 0.06 250)" }}
            >
              Seja Notificado do Lançamento
            </h3>
            <p
              className="font-body text-base text-center mb-8"
              style={{ color: "oklch(0.52 0.02 250)" }}
            >
              Deixe o seu email para ser notificado quando os programas de formação forem lançados.
            </p>

            {submitted ? (
              <div
                className="flex items-center justify-center gap-3 p-4 rounded-lg"
                style={{ background: "oklch(0.85 0.1 140)" }}
              >
                <CheckCircle size={24} style={{ color: "oklch(0.45 0.15 140)" }} />
                <p
                  className="font-body font-semibold"
                  style={{ color: "oklch(0.45 0.15 140)" }}
                >
                  Obrigado! Receberá uma notificação em breve.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="O seu email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                  className="flex-1 px-4 py-3 rounded-lg font-body text-sm border"
                  style={{
                    borderColor: error ? "oklch(0.6 0.15 30)" : "oklch(0.85 0.01 250)",
                    background: "white",
                    color: "oklch(0.22 0.06 250)",
                  }}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3 rounded-lg font-body font-semibold transition-all duration-200 whitespace-nowrap"
                  style={{
                    background: "oklch(0.72 0.12 75)",
                    color: "white",
                    opacity: loading ? 0.7 : 1,
                    cursor: loading ? "not-allowed" : "pointer",
                  }}
                  onMouseEnter={(e) => {
                    if (!loading) {
                      (e.currentTarget as HTMLButtonElement).style.opacity = "0.9";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!loading) {
                      (e.currentTarget as HTMLButtonElement).style.opacity = "1";
                    }
                  }}
                >
                  {loading ? "A enviar..." : "Notificar-me"}
                </button>
              </form>
            )}

            {error && (
              <p
                className="font-body text-sm text-center mt-3"
                style={{ color: "oklch(0.6 0.15 30)" }}
              >
                {error}
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
