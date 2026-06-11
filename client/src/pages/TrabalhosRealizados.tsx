/*
 * DESIGN: "Consultoria Premium"
 * Página Trabalhos Realizados com separadores por tipo de serviço
 */

import { useEffect, useRef, useState } from "react";
import { Building2, Award, BarChart3, GraduationCap, Zap, Megaphone } from "lucide-react";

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
    color: "oklch(0.45 0.08 250)",
  },
  {
    id: "avaliacao",
    label: "Avaliação Imobiliária",
    icon: <Award size={20} />,
    color: "oklch(0.45 0.08 250)",
  },
  {
    id: "analise",
    label: "Análise & Estudos de Mercado",
    icon: <BarChart3 size={20} />,
    color: "oklch(0.45 0.08 250)",
  },
  {
    id: "formacao",
    label: "Formação & Docência",
    icon: <GraduationCap size={20} />,
    color: "oklch(0.45 0.08 250)",
  },
  {
    id: "promocao",
    label: "Promoção Imobiliária",
    icon: <Zap size={20} />,
    color: "oklch(0.45 0.08 250)",
  },
  {
    id: "conferencias",
    label: "Conferências & Media",
    icon: <Megaphone size={20} />,
    color: "oklch(0.45 0.08 250)",
  },
];

const works: Work[] = [
  // Consultoria em Investimento Imobiliário
  {
    title: "Consultoria em processo de M&A para Colégio Internacional",
    description: "Assessoria estratégica em processo de fusão e aquisição.",
    category: "consultoria",
  },
  {
    title: "Montagem de Dossier de Financiamento para projeto de Alojamento Local em Lisboa",
    description: "Estruturação de documentação financeira para angariação de financiamento.",
    category: "consultoria",
  },
  {
    title: "Análise de mercado na região de Lisboa para investimentos em buy-to-let",
    description: "Análise de oportunidades de investimento para investidor particular.",
    category: "consultoria",
  },
  {
    title: "Procurement de edifício de escritórios para Family Office português",
    description: "Identificação e aquisição de espaço de escritórios adequado.",
    category: "consultoria",
  },
  {
    title: "Procurement de imóveis de buy-to-let para investidor particular",
    description: "Seleção e aquisição de imóveis para investimento em arrendamento.",
    category: "consultoria",
  },

  // Avaliação Imobiliária
  {
    title: "Avaliação de Hotel de 4 estrelas em Lisboa para empresa portuguesa",
    description: "Avaliação para fins contabilísticos de empreendimento hoteleiro.",
    category: "avaliacao",
  },
  {
    title: "Avaliação de Unidade Residencial Sénior e Clínica",
    description: "Avaliação de empreendimento multifuncional para cliente nacional.",
    category: "avaliacao",
  },
  {
    title: "Avaliação de imóvel residencial de investimento para fundo de investimento nacional",
    description: "Avaliação de ativo residencial para carteira de fundo.",
    category: "avaliacao",
  },
  {
    title: "Avaliação de imóveis residenciais e comercial para fundos de investimento imobiliário",
    description: "Avaliação de múltiplos ativos para fundos de investimento.",
    category: "avaliacao",
  },
  {
    title: "Avaliação de empresa de mediação imobiliária para aumento de capital",
    description: "Avaliação de empresa para fins de aumento de capital.",
    category: "avaliacao",
  },

  // Análise & Estudos de Mercado
  {
    title: "Plano estratégico de desenvolvimento imobiliário para portfolio de imóveis em Lisboa",
    description: "Análise estratégica e plano de ação para proprietário nacional.",
    category: "analise",
  },
  {
    title: "Dossier de Investimento para empreendimento de Alojamento Local na Costa Alentejana",
    description: "Análise de viabilidade e oportunidade de investimento.",
    category: "analise",
  },
  {
    title: "Dossier de Investimento para projeto de desenvolvimento turístico na Zona Oeste",
    description: "Estudo de mercado e análise de rentabilidade para projeto turístico.",
    category: "analise",
  },
  {
    title: "Análise de métricas de mercado para Private Equity internacional",
    description: "Análise de carteiras de NPL no âmbito de processo de análise de investimentos.",
    category: "analise",
  },
  {
    title: "Estudo de Mercado e definição de produto para desenvolvimento de projeto residencial em Ponta Delgada",
    description: "Análise de mercado e posicionamento de produto para Promotor Imobiliário nacional.",
    category: "analise",
  },
  {
    title: "Estudo de Mercado e definição de produto para imóveis de investimento",
    description: "Análise de oportunidades para carteira de imóveis de Banco português.",
    category: "analise",
  },

  // Formação & Docência
  {
    title: "Docente da cadeira de Análise de Investimentos Imobiliários no ISCTE Executive Education",
    description: "Coordenação e docência de módulo de análise de investimentos em pós-graduação.",
    category: "formacao",
  },
  {
    title: "Formação em Finanças e Investimentos Imobiliários para Banco português",
    description: "Programa de formação especializada para equipa de Banco.",
    category: "formacao",
  },
  {
    title: "Formação em Finanças e Investimentos Imobiliários para diversas Sociedades Gestoras de Fundos de Investimento",
    description: "Formação profissional para múltiplas sociedades gestoras.",
    category: "formacao",
  },
  {
    title: "Desenvolvimento de diversos planos de formação em Finanças e Investimentos Imobiliários",
    description: "Programas de formação customizados para empresas de mediação imobiliária.",
    category: "formacao",
  },

  // Promoção Imobiliária
  {
    title: "Estudo de Mercado e definição de produto para desenvolvimento de projeto residencial em Ponta Delgada",
    description: "Análise de mercado e estratégia de produto para Promotor Imobiliário nacional.",
    category: "promocao",
  },
  {
    title: "Estudo de Mercado e definição de produto para imóveis de investimento propriedade de Banco português",
    description: "Análise de oportunidades e estratégia de desenvolvimento.",
    category: "promocao",
  },

  // Conferências & Media
  {
    title: "Encerramento da conferência anual da APFIPP de 2025",
    description: "Orador no encerramento dedicado ao tema 'Uma solução para a poupança e para a habitação'.",
    category: "conferencias",
  },
  {
    title: "Palestrante na convenção anual da Zome em 2025 e 2026",
    description: "Participação como orador em convenções anuais da Zome.",
    category: "conferencias",
  },
  {
    title: "Palestrante na convenção anual da KW em 2022",
    description: "Apresentação em convenção anual da Keller Williams.",
    category: "conferencias",
  },
  {
    title: "Palestrante na convenção anual da Remax em 2022",
    description: "Participação como orador em convenção anual da Remax.",
    category: "conferencias",
  },
  {
    title: "Palestrante na convenção anual da Rede Comprar Casa em 2017 e 2026",
    description: "Apresentações em convenções anuais da Rede Comprar Casa.",
    category: "conferencias",
  },
];

export default function TrabalhosRealizados() {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>("consultoria");
  const listRef = useReveal();

  // Handle hash-based navigation to set the correct category on load
  useEffect(() => {
    const hash = window.location.hash.slice(1); // Remove the '#' prefix
    if (hash && serviceCategories.some((c) => c.id === hash)) {
      setSelectedCategory(hash as ServiceCategory);
    }
  }, []);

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
                Em breve: trabalhos realizados nesta categoria.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
