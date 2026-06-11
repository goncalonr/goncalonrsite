/*
 * DESIGN: "Consultoria Premium"
 * Página Sobre com biografia detalhada, formação, percurso e credenciais
 */

import { useEffect, useRef } from "react";
import { GraduationCap, Briefcase, Award, BookOpen, ExternalLink } from "lucide-react";

const ABOUT_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663743757445/JUfqqZk7FjJcmvmEM29gGD/about-bg-ULsFBGBh7VBmXedZ25QEBD.webp";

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

const timeline = [
  {
    period: "Presente",
    role: "Consultor em Finanças Imobiliárias",
    org: "OTBX — Consultoria em Finanças Imobiliárias",
    description:
      "Assessoria a investidores institucionais e privados em análise, estruturação e gestão de ativos imobiliários.",
  },
  {
    period: "Presente",
    role: "Coordenador e Docente",
    org: "ISCTE Executive Education",
    description:
      "Coordenador e docente da Pós-Graduação em Investimentos Imobiliários no ISCTE Executive Education.",
  },
  {
    period: "Presente",
    role: "Mentor e Produtor",
    org: "Podcast IA — Imobiliário Alavancado",
    description:
      "Mentor e produtor do podcast IA – Imobiliário Alavancado.",
  },
  {
    period: "Presente",
    role: "Advisor",
    org: "Point Conception Capital",
    description:
      "Advisor em Point Conception Capital, consultoria especializada em finanças e investimentos imobiliários.",
  },
  {
    period: "Anterior",
    role: "Consultor Sénior",
    org: "Colliers International",
    description:
      "Consultoria em investimento imobiliário, avaliação e estudos de mercado para clientes nacionais e internacionais.",
  },
  {
    period: "Anterior",
    role: "Consultor",
    org: "Ernst & Young",
    description:
      "Serviços de consultoria financeira e imobiliária, incluindo due diligence e análise de investimentos.",
  },
  {
    period: "Anterior",
    role: "Consultor",
    org: "Essentia",
    description:
      "Consultoria especializada em finanças imobiliárias e gestão de ativos.",
  },
];

const education = [
  {
    degree: "Curso de Real Estate Economics and Finance",
    institution: "London School of Economics and Political Science (LSE)",
  },
  {
    degree: "Master em Gestão e Finanças Imobiliárias",
    institution: "ISCTE Business School",
  },
  {
    degree: "Master em Finanças",
    institution: "ISCTE Business School",
  },
  {
    degree: "Licenciatura em Gestão de Empresas",
    institution: "Universidade Católica Portuguesa",
  },
];

const credentials = [
  {
    title: "Perito Avaliador de Fundos de Investimento Imobiliário",
    org: "CMVM",
    ref: "AVFII/09/046",
  },
  {
    title: "Membro",
    org: "ANAI — Associação Nacional de Avaliadores Imobiliários",
    ref: "",
  },
];

export default function Sobre() {
  const heroRef = useRef<HTMLDivElement>(null);
  const bioRef = useReveal();
  const timelineRef = useReveal();
  const eduRef = useReveal();

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section
        className="relative py-28 md:py-36 flex items-end"
        style={{
          backgroundImage: `url(${ABOUT_BG})`,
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
            Sobre
          </p>
          <h1
            className="font-display text-5xl md:text-6xl font-semibold"
            style={{ color: "white" }}
          >
            Gonçalo Nascimento Rodrigues
          </h1>
          <div className="w-12 h-0.5 mt-5" style={{ background: "oklch(0.72 0.12 75)" }} />
        </div>
      </section>

      {/* Bio */}
      <section ref={bioRef} className="py-20 md:py-28" style={{ background: "white" }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
            {/* Photo */}
            <div className="reveal md:col-span-1 flex justify-center">
              <img
                src="/manus-storage/IMG_9680_4c91bebd.webp"
                alt="Gonçalo Nascimento Rodrigues"
                className="w-full max-w-xs rounded-lg shadow-lg"
              />
            </div>
            {/* Content */}
            <div className="md:col-span-2">
              <p className="reveal section-label mb-4">Biografia</p>
              <h2
                className="reveal font-display text-3xl md:text-4xl font-semibold mb-8"
                style={{ color: "oklch(0.22 0.06 250)" }}
              >
                Uma carreira construída na interseção das Finanças e do Imobiliário
              </h2>
              <div className="reveal space-y-5 font-body text-base leading-relaxed" style={{ color: "oklch(0.38 0.02 250)" }}>
              <p>
                Gonçalo Nascimento Rodrigues é Consultor em Finanças Imobiliárias, com uma
                carreira construída ao longo de quase três décadas na intersecção das
                finanças e do mercado imobiliário. Trabalhou em empresas de referência como
                a <strong>Ernst &amp; Young</strong>, a{" "}
                <strong>Colliers International</strong> e a <strong>Essentia</strong>,
                acumulando uma experiência vasta em consultoria, avaliação e investimento
                imobiliário.
              </p>
              <p>
                É Coordenador e Docente da Pós-Graduação em Investimentos Imobiliários no{" "}
                <strong>ISCTE Executive Education</strong>, onde forma profissionais do
                setor, e exerce atividade como perito avaliador de imóveis desde 2009, com
                inscrição na CMVM (AVFII/09/046) e membro da ANAI. É também{" "}
                <strong>Advisor</strong> na <strong>Point Conception Capital</strong>.
              </p>
              <p>
                Detém um Curso de Real Estate Economics and Finance pela{" "}
                <strong>London School of Economics and Political Science (LSE)</strong>, um
                master em Gestão e Finanças Imobiliárias e um master em Finanças, ambos pelo
                ISCTE Business School, além de uma licenciatura em Gestão de Empresas pela
                Universidade Católica Portuguesa.
              </p>
              <p>
                É fundador e autor do blogue{" "}
                <a
                  href="https://outofthebox.pt"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "oklch(0.72 0.12 75)", textDecoration: "underline" }}
                >
                  Out of the Box
                </a>
                , onde partilha análises e reflexões sobre o mercado imobiliário português,
                e colaborou com publicações como o{" "}
                <a
                  href="https://www.doutorfinancas.pt/autor/goncalo-nascimento-rodrigues/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "oklch(0.72 0.12 75)", textDecoration: "underline" }}
                >
                  Doutor Finanças
                </a>
                , o Idealista e outras plataformas do setor.
              </p>
              <p>
                Foi anfitrião do podcast <strong>Mais Valia</strong> (Doutor Finanças) e é
                atualmente mentor e produtor do podcast{" "}
                <strong>IA – Imobiliário Alavancado</strong>, um podcast totalmente gerado por
                recurso a inteligência artificial e dedicado aos mais diversos temas das
                Finanças e Investimentos Imobiliários. Participa regularmente como convidado em
                entrevistas, comentários e conferências sobre o mercado imobiliário português.
              </p>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Percurso Profissional */}
      <section
        ref={timelineRef}
        className="py-20 md:py-28"
        style={{ background: "oklch(0.97 0.003 250)" }}
      >
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <p className="reveal section-label mb-4">Percurso</p>
            <h2
              className="reveal font-display text-3xl md:text-4xl font-semibold mb-3"
              style={{ color: "oklch(0.22 0.06 250)" }}
            >
              Experiência Profissional
            </h2>
            <div
              className="reveal w-12 h-0.5 mb-12"
              style={{ background: "oklch(0.72 0.12 75)" }}
            />

            <div className="space-y-8">
              {timeline.map((item, i) => (
                <div
                  key={i}
                  className="reveal flex gap-6"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="flex flex-col items-center">
                    <div
                      className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                      style={{
                        background: "oklch(0.22 0.06 250)",
                        color: "oklch(0.72 0.12 75)",
                      }}
                    >
                      <Briefcase size={16} />
                    </div>
                    {i < timeline.length - 1 && (
                      <div
                        className="w-px flex-1 mt-2"
                        style={{ background: "oklch(0.88 0.005 250)" }}
                      />
                    )}
                  </div>
                  <div className="pb-8">
                    <span
                      className="font-body text-xs font-bold tracking-widest uppercase"
                      style={{ color: "oklch(0.72 0.12 75)" }}
                    >
                      {item.period}
                    </span>
                    <h3
                      className="font-display text-xl font-semibold mt-1 mb-0.5"
                      style={{ color: "oklch(0.22 0.06 250)" }}
                    >
                      {item.role}
                    </h3>
                    <p
                      className="font-body text-sm font-bold mb-2"
                      style={{ color: "oklch(0.42 0.02 250)" }}
                    >
                      {item.org}
                    </p>
                    <p
                      className="font-body text-sm leading-relaxed"
                      style={{ color: "oklch(0.52 0.02 250)" }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Formação & Credenciais */}
      <section ref={eduRef} className="py-20 md:py-28" style={{ background: "white" }}>
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Formação */}
              <div>
                <p className="reveal section-label mb-4">Formação</p>
                <h2
                  className="reveal font-display text-3xl font-semibold mb-3"
                  style={{ color: "oklch(0.22 0.06 250)" }}
                >
                  Académica
                </h2>
                <div
                  className="reveal w-10 h-0.5 mb-8"
                  style={{ background: "oklch(0.72 0.12 75)" }}
                />
                <div className="space-y-5">
                  {education.map((e, i) => (
                    <div
                      key={i}
                      className="reveal flex gap-4"
                      style={{ transitionDelay: `${i * 80}ms` }}
                    >
                      <div
                        className="w-8 h-8 flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ color: "oklch(0.72 0.12 75)" }}
                      >
                        <GraduationCap size={18} />
                      </div>
                      <div>
                        <p
                          className="font-body text-sm font-bold"
                          style={{ color: "oklch(0.22 0.06 250)" }}
                        >
                          {e.degree}
                        </p>
                        <p
                          className="font-body text-sm"
                          style={{ color: "oklch(0.52 0.02 250)" }}
                        >
                          {e.institution}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Credenciais */}
              <div>
                <p className="reveal section-label mb-4">Credenciais</p>
                <h2
                  className="reveal font-display text-3xl font-semibold mb-3"
                  style={{ color: "oklch(0.22 0.06 250)" }}
                >
                  Certificações
                </h2>
                <div
                  className="reveal w-10 h-0.5 mb-8"
                  style={{ background: "oklch(0.72 0.12 75)" }}
                />
                <div className="space-y-5">
                  {credentials.map((c, i) => (
                    <div
                      key={i}
                      className="reveal flex gap-4"
                      style={{ transitionDelay: `${i * 80}ms` }}
                    >
                      <div
                        className="w-8 h-8 flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ color: "oklch(0.72 0.12 75)" }}
                      >
                        <Award size={18} />
                      </div>
                      <div>
                        <p
                          className="font-body text-sm font-bold"
                          style={{ color: "oklch(0.22 0.06 250)" }}
                        >
                          {c.title}
                        </p>
                        <p
                          className="font-body text-sm"
                          style={{ color: "oklch(0.52 0.02 250)" }}
                        >
                          {c.org}
                        </p>
                        {c.ref && (
                          <p
                            className="font-body text-xs mt-0.5"
                            style={{ color: "oklch(0.72 0.12 75)" }}
                          >
                            Nº {c.ref}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* LinkedIn */}
                <div className="reveal mt-8">
                  <a
                    href="https://pt.linkedin.com/in/goncalonascimentorodrigues"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-body text-sm font-bold tracking-widest uppercase transition-colors duration-200"
                    style={{ color: "oklch(0.22 0.06 250)" }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.color =
                        "oklch(0.72 0.12 75)")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.color =
                        "oklch(0.22 0.06 250)")
                    }
                  >
                    <ExternalLink size={14} /> Ver Perfil LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
