/*
 * DESIGN: "Consultoria Premium"
 * Página Formação - Programas de Formação Online
 */

import { BookOpen, Mail, CheckCircle, Loader2, ArrowRight, AlertCircle } from "lucide-react";
import { useState, useCallback } from "react";

const HERO_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663743757445/JUfqqZk7FjJcmvmEM29gGD/services-bg-JH9ukKKKMYdmTUM5vidAzb.webp";

// Validação de email
const isValidEmail = (email: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export default function Formacao() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Estados de validação
  const [touched, setTouched] = useState({
    firstName: false,
    lastName: false,
    email: false,
  });

  // Validações individuais
  const errors = {
    firstName: touched.firstName && firstName.trim() === "" ? "O primeiro nome é obrigatório" : "",
    lastName: touched.lastName && lastName.trim() === "" ? "O último nome é obrigatório" : "",
    email: touched.email && email.trim() === "" ? "O email é obrigatório" : 
           touched.email && email.trim() !== "" && !isValidEmail(email) ? "Email inválido" : "",
  };

  // Verificar se o formulário é válido
  const isFormValid = 
    firstName.trim() !== "" &&
    lastName.trim() !== "" &&
    email.trim() !== "" &&
    isValidEmail(email) &&
    consent;

  const handleBlur = useCallback((field: keyof typeof touched) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Marcar todos os campos como tocados
    setTouched({ firstName: true, lastName: true, email: true });

    // Validar todos os campos
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !isValidEmail(email)) {
      setError("Por favor, preencha todos os campos corretamente.");
      return;
    }

    if (!consent) {
      setError("Por favor, aceite os termos de privacidade para continuar.");
      return;
    }

    setLoading(true);

    try {
      // Simular envio de email - em produção, isso seria uma chamada a um endpoint
      await new Promise((resolve) => setTimeout(resolve, 500));
      setSubmitted(true);
      setFirstName("");
      setLastName("");
      setEmail("");
      setConsent(false);
      setTouched({ firstName: false, lastName: false, email: false });
      // Resetar mensagem de sucesso após 8 segundos
      setTimeout(() => setSubmitted(false), 8000);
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
        <style>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-spin {
            animation: spin 1s linear infinite;
          }
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-slide-in {
            animation: slideIn 0.5s ease-out;
          }
          @keyframes fadeOut {
            from {
              opacity: 1;
              transform: translateY(0);
            }
            to {
              opacity: 0;
              transform: translateY(-10px);
            }
          }
          .animate-fade-out {
            animation: fadeOut 0.5s ease-out 7.5s forwards;
          }
        `}</style>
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
              Deixe os seus dados para ser notificado quando os programas de formação forem lançados.
            </p>

            {submitted ? (
              <div
                className="animate-slide-in animate-fade-out p-8 rounded-lg text-center"
                style={{
                  background: "linear-gradient(135deg, oklch(0.85 0.1 140) 0%, oklch(0.9 0.08 150) 100%)",
                  border: "1px solid oklch(0.7 0.12 140)",
                }}
              >
                <div className="flex justify-center mb-4">
                  <div
                    className="p-3 rounded-full"
                    style={{ background: "oklch(0.45 0.15 140)" }}
                  >
                    <CheckCircle size={40} style={{ color: "white" }} />
                  </div>
                </div>
                <h4
                  className="font-display text-2xl font-semibold mb-2"
                  style={{ color: "oklch(0.45 0.15 140)" }}
                >
                  Obrigado, {firstName}!
                </h4>
                <p
                  className="font-body text-base mb-4"
                  style={{ color: "oklch(0.4 0.12 140)" }}
                >
                  Confirmámos o seu interesse nos nossos programas de formação. Receberá uma notificação em breve quando os cursos forem lançados.
                </p>
                <p
                  className="font-body text-sm"
                  style={{ color: "oklch(0.35 0.1 140)" }}
                >
                  Enquanto isso, pode explorar os nossos serviços de consultoria e análise de mercado.
                </p>
                <div className="flex justify-center gap-3 mt-6">
                  <a
                    href="/servicos"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-body font-semibold transition-all duration-200"
                    style={{
                      background: "oklch(0.45 0.15 140)",
                      color: "white",
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.opacity = "0.9";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.opacity = "1";
                    }}
                  >
                    Ver Serviços
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* Nome e Apelido */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <input
                      type="text"
                      placeholder="Primeiro Nome"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      onBlur={() => handleBlur("firstName")}
                      required
                      disabled={loading}
                      className="w-full px-4 py-3 rounded-lg font-body text-sm border"
                      style={{
                        borderColor: errors.firstName ? "oklch(0.6 0.15 30)" : "oklch(0.85 0.01 250)",
                        background: "white",
                        color: "oklch(0.22 0.06 250)",
                        opacity: loading ? 0.6 : 1,
                      }}
                    />
                    {errors.firstName && (
                      <div className="flex items-center gap-1 mt-1">
                        <AlertCircle size={14} style={{ color: "oklch(0.6 0.15 30)" }} />
                        <p className="font-body text-xs" style={{ color: "oklch(0.6 0.15 30)" }}>
                          {errors.firstName}
                        </p>
                      </div>
                    )}
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Último Nome"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      onBlur={() => handleBlur("lastName")}
                      required
                      disabled={loading}
                      className="w-full px-4 py-3 rounded-lg font-body text-sm border"
                      style={{
                        borderColor: errors.lastName ? "oklch(0.6 0.15 30)" : "oklch(0.85 0.01 250)",
                        background: "white",
                        color: "oklch(0.22 0.06 250)",
                        opacity: loading ? 0.6 : 1,
                      }}
                    />
                    {errors.lastName && (
                      <div className="flex items-center gap-1 mt-1">
                        <AlertCircle size={14} style={{ color: "oklch(0.6 0.15 30)" }} />
                        <p className="font-body text-xs" style={{ color: "oklch(0.6 0.15 30)" }}>
                          {errors.lastName}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <input
                    type="email"
                    placeholder="O seu email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => handleBlur("email")}
                    required
                    disabled={loading}
                    className="w-full px-4 py-3 rounded-lg font-body text-sm border"
                    style={{
                      borderColor: errors.email ? "oklch(0.6 0.15 30)" : "oklch(0.85 0.01 250)",
                      background: "white",
                      color: "oklch(0.22 0.06 250)",
                      opacity: loading ? 0.6 : 1,
                    }}
                  />
                  {errors.email && (
                    <div className="flex items-center gap-1 mt-1">
                      <AlertCircle size={14} style={{ color: "oklch(0.6 0.15 30)" }} />
                      <p className="font-body text-xs" style={{ color: "oklch(0.6 0.15 30)" }}>
                        {errors.email}
                      </p>
                    </div>
                  )}
                </div>

                {/* Checkbox de Consentimento RGPD */}
                <div className="flex items-start gap-3 p-4 rounded-lg" style={{ background: "white", opacity: loading ? 0.6 : 1 }}>
                  <input
                    type="checkbox"
                    id="consent"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    disabled={loading}
                    className="mt-1 cursor-pointer"
                    style={{
                      accentColor: "oklch(0.72 0.12 75)",
                      cursor: loading ? "not-allowed" : "pointer",
                    }}
                  />
                  <label
                    htmlFor="consent"
                    className="font-body text-sm cursor-pointer"
                    style={{
                      color: "oklch(0.52 0.02 250)",
                      cursor: loading ? "not-allowed" : "pointer",
                    }}
                  >
                    Concordo em receber notificações sobre os programas de formação e aceito a{" "}
                    <a
                      href="/contacto"
                      className="font-semibold"
                      style={{ color: "oklch(0.72 0.12 75)" }}
                    >
                      política de privacidade
                    </a>
                    . Os seus dados serão tratados de acordo com o RGPD.
                  </label>
                </div>

                {/* Botão de Envio */}
                <button
                  type="submit"
                  disabled={loading || !isFormValid}
                  className="w-full px-6 py-3 rounded-lg font-body font-semibold transition-all duration-200 flex items-center justify-center gap-2"
                  style={{
                    background: "oklch(0.72 0.12 75)",
                    color: "white",
                    opacity: loading || !isFormValid ? 0.6 : 1,
                    cursor: loading || !isFormValid ? "not-allowed" : "pointer",
                  }}
                  onMouseEnter={(e) => {
                    if (!loading && isFormValid) {
                      (e.currentTarget as HTMLButtonElement).style.opacity = "0.9";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!loading && isFormValid) {
                      (e.currentTarget as HTMLButtonElement).style.opacity = "1";
                    }
                  }}
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>A enviar...</span>
                    </>
                  ) : (
                    "Notificar-me"
                  )}
                </button>
              </form>
            )}

            {error && (
              <div className="flex items-center gap-2 p-3 rounded-lg mt-4" style={{ background: "oklch(0.9 0.1 30)" }}>
                <AlertCircle size={18} style={{ color: "oklch(0.6 0.15 30)" }} />
                <p
                  className="font-body text-sm"
                  style={{ color: "oklch(0.6 0.15 30)" }}
                >
                  {error}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
