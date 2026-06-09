/*
 * DESIGN: "Consultoria Premium"
 * Página de Contacto com formulário e informações de contacto
 */

import { useState, useEffect, useRef } from "react";
import { Linkedin, Youtube, Mail, MapPin, Send, CheckCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

const SERVICES_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663743757445/JUfqqZk7FjJcmvmEM29gGD/services-bg-JH9ukKKKMYdmTUM5vidAzb.webp";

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

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function Contacto() {
  const formRef = useReveal();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const contactMutation = trpc.contact.submit.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await contactMutation.mutateAsync({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });

      if (result.success) {
        setSubmitted(true);
        toast.success(result.message);
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        toast.error(result.message);
      }
    } catch (error: any) {
      console.error("Contact error:", error);
      // Extrair mensagem de erro do TRPC
      if (error?.message) {
        try {
          const parsed = JSON.parse(error.message);
          if (Array.isArray(parsed) && parsed[0]?.message) {
            toast.error(parsed[0].message);
          } else {
            toast.error("Erro ao enviar mensagem. Por favor, tente novamente.");
          }
        } catch {
          toast.error(error.message || "Erro ao enviar mensagem. Por favor, tente novamente.");
        }
      } else {
        toast.error("Erro ao enviar mensagem. Por favor, tente novamente.");
      }
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "0.875rem 1rem",
    fontFamily: "var(--font-body)",
    fontSize: "0.875rem",
    color: "oklch(0.22 0.06 250)",
    background: "white",
    border: "1px solid oklch(0.88 0.005 250)",
    outline: "none",
    transition: "border-color 0.2s",
  };

  const labelStyle = {
    display: "block",
    fontFamily: "var(--font-body)",
    fontSize: "0.7rem",
    fontWeight: 700,
    letterSpacing: "0.12em",
    textTransform: "uppercase" as const,
    color: "oklch(0.42 0.02 250)",
    marginBottom: "0.5rem",
  };

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section
        className="relative py-28 md:py-36"
        style={{
          backgroundImage: `url(${SERVICES_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "rgba(27,42,74,0.92)" }}
        />
        <div className="container relative z-10 pt-20">
          <p className="section-label mb-3" style={{ color: "oklch(0.72 0.12 75)" }}>
            Contacto
          </p>
          <h1
            className="font-display text-5xl md:text-6xl font-semibold"
            style={{ color: "white" }}
          >
            Fale Comigo
          </h1>
          <div className="w-12 h-0.5 mt-5" style={{ background: "oklch(0.72 0.12 75)" }} />
          <p
            className="font-body text-base md:text-lg mt-6 max-w-xl leading-relaxed"
            style={{ color: "rgba(255,255,255,0.8)" }}
          >
            Para consultas, conferências, entrevistas, parcerias académicas ou qualquer
            outra questão, entre em contacto.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section
        ref={formRef}
        className="py-20 md:py-28"
        style={{ background: "white" }}
      >
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <p className="reveal section-label mb-4">Informações</p>
              <h2
                className="reveal font-display text-3xl md:text-4xl font-semibold mb-3"
                style={{ color: "oklch(0.22 0.06 250)" }}
              >
                Vamos conversar
              </h2>
              <div
                className="reveal w-10 h-0.5 mb-8"
                style={{ background: "oklch(0.72 0.12 75)" }}
              />

              <div className="reveal space-y-6 mb-10">
                <div className="flex gap-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    style={{ background: "oklch(0.96 0.003 250)", color: "oklch(0.72 0.12 75)" }}
                  >
                    <MapPin size={16} />
                  </div>
                  <div>
                    <p
                      className="font-body text-xs font-bold tracking-widest uppercase mb-1"
                      style={{ color: "oklch(0.42 0.02 250)" }}
                    >
                      Localização
                    </p>
                    <p className="font-body text-sm" style={{ color: "oklch(0.22 0.06 250)" }}>
                      Lisboa, Portugal
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    style={{ background: "oklch(0.96 0.003 250)", color: "oklch(0.72 0.12 75)" }}
                  >
                    <Mail size={16} />
                  </div>
                  <div>
                    <p
                      className="font-body text-xs font-bold tracking-widest uppercase mb-1"
                      style={{ color: "oklch(0.42 0.02 250)" }}
                    >
                      Email
                    </p>
                    <p className="font-body text-sm" style={{ color: "oklch(0.22 0.06 250)" }}>
                      Utilize o formulário de contacto
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="reveal">
                <p
                  className="font-body text-xs font-bold tracking-widest uppercase mb-4"
                  style={{ color: "oklch(0.42 0.02 250)" }}
                >
                  Redes Sociais
                </p>
                <div className="flex flex-col gap-3">
                  {[
                    {
                      icon: <Linkedin size={16} />,
                      label: "LinkedIn",
                      url: "https://pt.linkedin.com/in/goncalonascimentorodrigues",
                    },
                    {
                      icon: <Youtube size={16} />,
                      label: "YouTube",
                      url: "https://www.youtube.com/c/GoncaloNascimentoRodrigues",
                    },
                    {
                      icon: (
                        <span className="font-body text-xs font-bold">OTB</span>
                      ),
                      label: "Out of the Box",
                      url: "https://outofthebox.pt/author/goncalo-nascimento-rodrigues/",
                    },
                    {
                      icon: (
                        <span className="font-body text-xs font-bold">DF</span>
                      ),
                      label: "Doutor Finanças",
                      url: "https://www.doutorfinancas.pt/autor/goncalo-nascimento-rodrigues/",
                    },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 group"
                      style={{ textDecoration: "none" }}
                    >
                      <div
                        className="w-9 h-9 flex items-center justify-center flex-shrink-0 transition-colors duration-200"
                        style={{
                          border: "1px solid oklch(0.88 0.005 250)",
                          color: "oklch(0.42 0.02 250)",
                        }}
                      >
                        {social.icon}
                      </div>
                      <span
                        className="font-body text-sm transition-colors duration-200"
                        style={{ color: "oklch(0.42 0.02 250)" }}
                        onMouseEnter={(e) =>
                          ((e.currentTarget as HTMLSpanElement).style.color =
                            "oklch(0.72 0.12 75)")
                        }
                        onMouseLeave={(e) =>
                          ((e.currentTarget as HTMLSpanElement).style.color =
                            "oklch(0.42 0.02 250)")
                        }
                      >
                        {social.label}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div
                  className="reveal flex flex-col items-center justify-center text-center py-16 px-8"
                  style={{ border: "1px solid oklch(0.9 0.005 250)" }}
                >
                  <CheckCircle
                    size={48}
                    className="mb-5"
                    style={{ color: "oklch(0.72 0.12 75)" }}
                  />
                  <h3
                    className="font-display text-3xl font-semibold mb-3"
                    style={{ color: "oklch(0.22 0.06 250)" }}
                  >
                    Mensagem enviada!
                  </h3>
                  <p
                    className="font-body text-base leading-relaxed"
                    style={{ color: "oklch(0.52 0.02 250)" }}
                  >
                    Obrigado pelo contacto. Responderei assim que possível.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="reveal space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label style={labelStyle}>Nome *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="O seu nome"
                        style={inputStyle}
                        onFocus={(e) => {
                          (e.target as HTMLInputElement).style.borderColor =
                            "oklch(0.72 0.12 75)";
                        }}
                        onBlur={(e) => {
                          (e.target as HTMLInputElement).style.borderColor =
                            "oklch(0.88 0.005 250)";
                        }}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Email *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="o.seu@email.com"
                        style={inputStyle}
                        onFocus={(e) => {
                          (e.target as HTMLInputElement).style.borderColor =
                            "oklch(0.72 0.12 75)";
                        }}
                        onBlur={(e) => {
                          (e.target as HTMLInputElement).style.borderColor =
                            "oklch(0.88 0.005 250)";
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle}>Assunto *</label>
                    <select
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      style={{ ...inputStyle, appearance: "none" as const }}
                      onFocus={(e) => {
                        (e.target as HTMLSelectElement).style.borderColor =
                          "oklch(0.72 0.12 75)";
                      }}
                      onBlur={(e) => {
                        (e.target as HTMLSelectElement).style.borderColor =
                          "oklch(0.88 0.005 250)";
                      }}
                    >
                      <option value="">Selecione um assunto</option>
                      <option value="consultoria">Consultoria em Investimento Imobiliário</option>
                      <option value="avaliacao">Avaliação Imobiliária</option>
                      <option value="formacao">Formação & Docência</option>
                      <option value="conferencia">Conferência & Palestra</option>
                      <option value="entrevista">Entrevista & Media</option>
                      <option value="parceria">Parceria Académica</option>
                      <option value="outro">Outro</option>
                    </select>
                  </div>

                  <div>
                    <label style={labelStyle}>Mensagem *</label>
                    <textarea
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Descreva o seu pedido ou questão..."
                      rows={6}
                      style={{ ...inputStyle, resize: "vertical" as const }}
                      onFocus={(e) => {
                        (e.target as HTMLTextAreaElement).style.borderColor =
                          "oklch(0.72 0.12 75)";
                      }}
                      onBlur={(e) => {
                        (e.target as HTMLTextAreaElement).style.borderColor =
                          "oklch(0.88 0.005 250)";
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center gap-2 px-8 py-4 font-body text-sm font-bold tracking-widest uppercase transition-all duration-200 disabled:opacity-60"
                    style={{
                      background: "oklch(0.22 0.06 250)",
                      color: "white",
                      border: "none",
                    }}
                    onMouseEnter={(e) => {
                      if (!loading)
                        (e.currentTarget as HTMLButtonElement).style.background =
                          "oklch(0.72 0.12 75)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "oklch(0.22 0.06 250)";
                    }}
                  >
                    {loading ? (
                      <>
                        <div
                          className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
                        />
                        A enviar...
                      </>
                    ) : (
                      <>
                        <Send size={14} /> Enviar Mensagem
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
