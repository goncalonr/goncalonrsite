/*
 * DESIGN: "Consultoria Premium"
 * Página de Serviços com descrição detalhada de cada área de actuação
 */

import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { Building2, Award, GraduationCap, BookOpen, TrendingUp, Users, ArrowRight } from "lucide-react";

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

const services = [
  {
    id: "consultoria",
    icon: <Building2 size={32} />,
    title: "Consultoria em Investimento Imobiliário",
    description:
      "Assessoria estratégica a investidores institucionais e privados na análise, estruturação e gestão de ativos imobiliários. Inclui análise de viabilidade, due diligence financeira, estruturação de operações e acompanhamento de processos de compra e venda.",
    details: [
      "Análise de viabilidade económica e financeira",
      "Due diligence imobiliária e financeira",
      "Estruturação de operações de investimento",
      "Assessoria em processos de compra e venda",
      "Gestão e monitorização de carteiras imobiliárias",
    ],
  },
  {
    id: "avaliacao",
    icon: <Award size={32} />,
    title: "Avaliação Imobiliária",
    description:
      "Perito Avaliador de Fundos de Investimento Imobiliário credenciado pela CMVM (AVFII/09/046) e membro da ANAI. Realização de avaliações para fundos de investimento, entidades bancárias, investidores privados e processos de contencioso.",
    details: [
      "Avaliação para fundos de investimento imobiliário",
      "Avaliação para entidades bancárias e financeiras",
      "Avaliação para investidores privados e institucionais",
      "Estudos de valor para operações de M&A",
    ],
  },
  {
    id: "analise",
    icon: <BookOpen size={32} />,
    title: "Análise & Estudos de Mercado",
    description:
      "Elaboração de estudos de mercado detalhados para apoio à tomada de decisão em projetos de promoção e investimento imobiliário. Análise de tendências, métricas de mercado e benchmarking competitivo.",
    details: [
      "Estudos de mercado residencial, comercial e turístico",
      "Análise de tendências e ciclos de mercado",
      "Benchmarking e análise competitiva",
      "Relatórios de posicionamento de produto",
      "Análise de métricas quantitativas e qualitativas",
    ],
  },
  {
    id: "formacao",
    icon: <GraduationCap size={32} />,
    title: "Formação & Docência",
    description:
      "Coordenador e docente da Pós-Graduação em Investimentos Imobiliários no ISCTE Executive Education. Formador em programas de formação profissional e palestrante em conferências e eventos do setor imobiliário.",
    details: [
      "Coordenação e docência de Pós-Graduação (ISCTE)",
      "Formação profissional em finanças imobiliárias",
      "Palestras e keynotes em conferências do setor",
      "Workshops e masterclasses para profissionais",
      "Mentoria a profissionais do setor imobiliário",
    ],
  },
  {
    id: "promocao",
    icon: <TrendingUp size={32} />,
    title: "Promoção Imobiliária",
    description:
      "Assessoria a promotores imobiliários na estruturação financeira de projetos, análise de risco e rentabilidade, e estratégias de criação de valor. Experiência em projetos residenciais, comerciais e de uso misto.",
    details: [
      "Estruturação financeira de projetos de promoção",
      "Análise de risco e rentabilidade",
      "Estratégias de criação de valor",
      "Assessoria em financiamento de projetos",
      "Análise de house flip e reabilitação urbana",
    ],
  },
  {
    id: "conferencias",
    icon: <Users size={32} />,
    title: "Conferências & Media",
    description:
      "Participação como orador convidado em conferências, feiras e eventos do setor imobiliário. Entrevistas em media especializados, podcasts e programas de televisão sobre o mercado imobiliário português.",
    details: [
      "Orador em conferências e feiras imobiliárias",
      "Entrevistas em media especializados",
      "Participação em podcasts sobre imobiliário",
      "Comentário e análise em programas de televisão",
      "Artigos de opinião em publicações do setor",
    ],
  },
];

export default function Servicos() {
  const headerRef = useRef<HTMLDivElement>(null);
  const servicesRef = useReveal();
  const ctaRef = useReveal();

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
          style={{ background: "rgba(27,42,74,0.9)" }}
        />
        <div className="container relative z-10 pt-20">
          <p className="section-label mb-3" style={{ color: "oklch(0.72 0.12 75)" }}>
            Serviços
          </p>
          <h1
            className="font-display text-5xl md:text-6xl font-semibold"
            style={{ color: "white" }}
          >
            Áreas de Actuação
          </h1>
          <div className="w-12 h-0.5 mt-5" style={{ background: "oklch(0.72 0.12 75)" }} />
          <p
            className="font-body text-base md:text-lg mt-6 max-w-xl leading-relaxed"
            style={{ color: "rgba(255,255,255,0.8)" }}
          >
            Consultoria especializada em finanças imobiliárias, avaliação, formação e
            análise de mercado, com mais de 25 anos de experiência no setor.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section
        ref={servicesRef}
        className="py-20 md:py-28"
        style={{ background: "white" }}
      >
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((s, i) => (
              <div
                key={i}
                className="reveal article-card p-8 md:p-10"
                style={{
                  border: "1px solid oklch(0.9 0.005 250)",
                  transitionDelay: `${i * 80}ms`,
                }}
              >
                <div
                  className="mb-5"
                  style={{ color: "oklch(0.72 0.12 75)" }}
                >
                  {s.icon}
                </div>
                <h2
                  className="font-display text-2xl font-semibold mb-3"
                  style={{ color: "oklch(0.22 0.06 250)" }}
                >
                  {s.title}
                </h2>
                <div
                  className="w-8 h-0.5 mb-5"
                  style={{ background: "oklch(0.72 0.12 75)" }}
                />
                <p
                  className="font-body text-sm leading-relaxed mb-6"
                  style={{ color: "oklch(0.42 0.02 250)" }}
                >
                  {s.description}
                </p>
                <ul className="space-y-2">
                  {s.details.map((d, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2 font-body text-sm"
                      style={{ color: "oklch(0.52 0.02 250)" }}
                    >
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: "oklch(0.72 0.12 75)" }}
                      />
                      {d}
                    </li>
                  ))}
                </ul>
                <Link href={`/trabalhos-realizados#${s.id}`}>
                  <button
                    className="mt-6 flex items-center gap-2 px-4 py-2 rounded-lg font-body text-sm font-semibold transition-all duration-200"
                    style={{
                      background: "oklch(0.72 0.12 75)",
                      color: "white",
                      border: "none",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "oklch(0.65 0.12 75)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "oklch(0.72 0.12 75)";
                    }}
                  >
                    Trabalhos Realizados <ArrowRight size={14} />
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        ref={ctaRef}
        className="py-20 md:py-28"
        style={{ background: "oklch(0.22 0.06 250)" }}
      >
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="reveal section-label mb-4" style={{ color: "oklch(0.72 0.12 75)" }}>
              Contacto
            </p>
            <h2
              className="reveal font-display text-4xl md:text-5xl font-semibold mb-5"
              style={{ color: "white" }}
            >
              Tem um projeto em mente?
            </h2>
            <p
              className="reveal font-body text-base leading-relaxed mb-8"
              style={{ color: "rgba(255,255,255,0.75)" }}
            >
              Entre em contacto para discutir como posso ajudar no seu projeto de
              investimento imobiliário, avaliação, formação ou análise de mercado.
            </p>
            <Link href="/contacto">
              <button
                className="reveal flex items-center gap-2 mx-auto px-8 py-4 font-body text-sm font-bold tracking-widest uppercase transition-all duration-200"
                style={{ background: "oklch(0.72 0.12 75)", color: "white", border: "none" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "oklch(0.65 0.12 75)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "oklch(0.72 0.12 75)";
                }}
              >
                Fale Comigo <ArrowRight size={14} />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
