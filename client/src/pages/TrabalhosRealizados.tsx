/*
 * DESIGN: "Consultoria Premium"
 * Página Trabalhos Realizados com separadores por tipo de serviço
 */

import { useEffect, useRef, useState } from "react";
import { Building2, Award, BookOpen, GraduationCap, TrendingUp, Users } from "lucide-react";

const HERO_BG =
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

type ServiceCategory = 
  | "consultoria"
  | "avaliacao"
  | "analise"
  | "formacao"
  | "promocao"
  | "conferencias";

interface Work {
  title: string;
  description: string;
  category: ServiceCategory;
  year?: string;
  client?: string;
}

const serviceCategories = [
  {
    id: "consultoria",
    label: "Consultoria em Investimento Imobiliário",
    icon: <Building2 size={20} />,
    color: "oklch(0.55 0.18 30)",
  },
  {
    id: "avaliacao",
    label: "Avaliação Imobiliária",
    icon: <Award size={20} />,
    color: "oklch(0.45 0.15 250)",
  },
  {
    id: "analise",
    label: "Análise & Estudos de Mercado",
    icon: <BookOpen size={20} />,
    color: "oklch(0.48 0.12 60)",
  },
  {
    id: "formacao",
    label: "Formação & Docência",
    icon: <GraduationCap size={20} />,
    color: "oklch(0.42 0.15 175)",
  },
  {
    id: "promocao",
    label: "Promoção Imobiliária",
    icon: <TrendingUp size={20} />,
    color: "oklch(0.52 0.15 120)",
  },
  {
    id: "conferencias",
    label: "Conferências & Media",
    icon: <Users size={20} />,
    color: "oklch(0.45 0.12 200)",
  },
];

const works: Work[] = [
  // Consultoria em Investimento Imobiliário
  {
    title: "Análise de Viabilidade - Projeto Residencial Premium",
    description: "Análise de viabilidade económica e financeira para projeto residencial de luxo em Lisboa.",
    category: "consultoria",
    year: "2024",
    client: "Promotor Privado",
  },
  {
    title: "Due Diligence Imobiliária - Fundo de Investimento",
    description: "Due diligence técnica e financeira para aquisição de carteira de imóveis comerciais.",
    category: "consultoria",
    year: "2023",
    client: "Fundo de Investimento Europeu",
  },
  {
    title: "Estruturação de Operação M&A",
    description: "Assessoria na estruturação financeira de operação de fusão e aquisição no setor imobiliário.",
    category: "consultoria",
    year: "2023",
  },

  // Avaliação Imobiliária
  {
    title: "Avaliação para Fundo de Investimento Imobiliário",
    description: "Avaliação de carteira de ativos imobiliários para fundo de investimento credenciado.",
    category: "avaliacao",
    year: "2024",
  },
  {
    title: "Avaliação para Processo de M&A",
    description: "Estudo de valor para operação de compra e venda de ativo imobiliário comercial.",
    category: "avaliacao",
    year: "2023",
  },
  {
    title: "Avaliação para Entidade Bancária",
    description: "Avaliação de imóvel para fins de financiamento e garantia hipotecária.",
    category: "avaliacao",
    year: "2022",
  },

  // Análise & Estudos de Mercado
  {
    title: "Estudo de Mercado Residencial - Porto",
    description: "Análise detalhada do mercado residencial na área metropolitana do Porto com projeções de tendências.",
    category: "analise",
    year: "2024",
  },
  {
    title: "Benchmarking Competitivo - Setor Comercial",
    description: "Análise comparativa de preços e características de ativos comerciais em Lisboa.",
    category: "analise",
    year: "2023",
  },
  {
    title: "Relatório de Ciclos de Mercado",
    description: "Análise dos ciclos económicos e seu impacto no mercado imobiliário português.",
    category: "analise",
    year: "2022",
  },

  // Formação & Docência
  {
    title: "Coordenação Pós-Graduação em Investimentos Imobiliários",
    description: "Coordenação e docência do programa de Pós-Graduação no ISCTE Executive Education.",
    category: "formacao",
    year: "2024",
  },
  {
    title: "Masterclass - Finanças Imobiliárias",
    description: "Masterclass para profissionais do setor sobre estruturação financeira de projetos.",
    category: "formacao",
    year: "2023",
  },
  {
    title: "Workshop - Análise de Rentabilidade",
    description: "Workshop prático sobre análise de rentabilidade e risco em investimentos imobiliários.",
    category: "formacao",
    year: "2023",
  },

  // Promoção Imobiliária
  {
    title: "Estruturação Financeira - Projeto de Reabilitação",
    description: "Assessoria na estruturação financeira de projeto de reabilitação urbana.",
    category: "promocao",
    year: "2024",
  },
  {
    title: "Análise de Rentabilidade - Projeto Misto",
    description: "Análise de risco e rentabilidade para projeto de uso misto residencial e comercial.",
    category: "promocao",
    year: "2023",
  },
  {
    title: "Estratégia de Criação de Valor",
    description: "Desenvolvimento de estratégia de criação de valor para projeto de promoção residencial.",
    category: "promocao",
    year: "2022",
  },

  // Conferências & Media
  {
    title: "Orador - Conferência Imobiliária Nacional",
    description: "Participação como orador em conferência nacional sobre tendências do mercado imobiliário.",
    category: "conferencias",
    year: "2024",
  },
  {
    title: "Entrevista - Programa de Televisão SIC",
    description: "Entrevista em programa de análise económica sobre mercado imobiliário.",
    category: "conferencias",
    year: "2024",
  },
  {
    title: "Artigo de Opinião - Out of the Box",
    description: "Publicação de artigo sobre ciclos do mercado imobiliário e oportunidades de investimento.",
    category: "conferencias",
    year: "2024",
  },
];

export default function TrabalhosRealizados() {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>("consultoria");
  const listRef = useReveal();

  const filteredWorks = works.filter((w) => w.category === selectedCategory);
  const categoryInfo = serviceCategories.find((c) => c.id === selectedCategory);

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
            Trabalhos Realizados
          </p>
          <h1
            className="font-display text-5xl md:text-6xl font-semibold"
            style={{ color: "white" }}
          >
            Portfólio de Projetos
          </h1>
          <div className="w-12 h-0.5 mt-5" style={{ background: "oklch(0.72 0.12 75)" }} />
          <p
            className="font-body text-base md:text-lg mt-6 max-w-xl leading-relaxed"
            style={{ color: "rgba(255,255,255,0.8)" }}
          >
            Seleção de projetos e trabalhos realizados nas diferentes áreas de atuação.
          </p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-12 md:py-16" style={{ background: "white" }}>
        <div className="container">
          <div className="flex flex-wrap gap-3 justify-center">
            {serviceCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as ServiceCategory)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg font-body text-sm font-semibold transition-all duration-200"
                style={{
                  background:
                    selectedCategory === cat.id
                      ? cat.color
                      : "oklch(0.9 0.005 250)",
                  color:
                    selectedCategory === cat.id
                      ? "white"
                      : "oklch(0.22 0.06 250)",
                  border: "1px solid " + (selectedCategory === cat.id ? cat.color : "oklch(0.85 0.01 250)"),
                }}
              >
                {cat.icon}
                <span className="hidden sm:inline">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Works List */}
      <section ref={listRef} className="py-20 md:py-28" style={{ background: "oklch(0.98 0.002 250)" }}>
        <div className="container">
          <div className="mb-8">
            <h2
              className="font-display text-3xl font-semibold mb-2"
              style={{ color: "oklch(0.22 0.06 250)" }}
            >
              {categoryInfo?.label}
            </h2>
            <div
              className="w-12 h-0.5"
              style={{ background: categoryInfo?.color }}
            />
          </div>

          <div className="space-y-4">
            {filteredWorks.length > 0 ? (
              filteredWorks.map((work, idx) => (
                <div
                  key={idx}
                  className="reveal p-6 md:p-8 rounded-lg"
                  style={{
                    background: "white",
                    border: `1px solid ${categoryInfo?.color}`,
                    borderLeft: `4px solid ${categoryInfo?.color}`,
                    transitionDelay: `${idx * 60}ms`,
                  }}
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3
                      className="font-display text-lg md:text-xl font-semibold"
                      style={{ color: "oklch(0.22 0.06 250)" }}
                    >
                      {work.title}
                    </h3>
                    {work.year && (
                      <span
                        className="flex-shrink-0 px-3 py-1 rounded text-xs font-semibold"
                        style={{
                          background: categoryInfo?.color,
                          color: "white",
                        }}
                      >
                        {work.year}
                      </span>
                    )}
                  </div>
                  <p
                    className="font-body text-sm leading-relaxed mb-3"
                    style={{ color: "oklch(0.52 0.02 250)" }}
                  >
                    {work.description}
                  </p>
                  {work.client && (
                    <p
                      className="font-body text-xs"
                      style={{ color: "oklch(0.65 0.05 250)" }}
                    >
                      <strong>Cliente:</strong> {work.client}
                    </p>
                  )}
                </div>
              ))
            ) : (
              <p
                className="text-center py-12 font-body"
                style={{ color: "oklch(0.52 0.02 250)" }}
              >
                Nenhum trabalho disponível nesta categoria.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
