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
    title: "Montagem de Dossier de Investimento",
    description: "Resort de 4 estrelas no Algarve, com vista à angariação de parceiros investidores interessados na reabilitação total do empreendimento. Trabalho envolveu análise do mercado hoteleiro e imobiliário local e avaliação da parceria.",
    category: "consultoria",
    client: "Promotor Imobiliário",
  },
  {
    title: "Estudo de Rentabilização de Carteira",
    description: "Património imobiliário residencial arrendado, em Lisboa, para Cliente particular nacional. Objetivo: aumentar rentabilidade da carteira.",
    category: "consultoria",
    client: "Cliente Particular",
  },
  {
    title: "Procurement de Edifício de Escritórios",
    description: "Para cliente institucional. Trabalho envolveu a pesquisa de espaço adequado, após briefing inicial com o cliente, visitas a imóveis, escolha final do imóvel adequado, condução do processo negocial e fecho.",
    category: "consultoria",
    client: "Cliente Institucional",
  },
  {
    title: "Plano Estratégico de Portfolio Imobiliário",
    description: "Em Lisboa para cliente nacional. Trabalho envolveu profundo estudo de mercado, definição de potenciais produtos para cada imóvel, análise da viabilidade dos investimentos e orientações estratégicas.",
    category: "consultoria",
    client: "Cliente Nacional",
  },
  {
    title: "Reposicionamento de Carteira Imobiliária",
    description: "Em Lisboa e reestruturação dos financiamentos, para Promotor imobiliário nacional, no valor de 2,5 Milhões EUR.",
    category: "consultoria",
    client: "Promotor Imobiliário",
  },
  {
    title: "Estratégia de Investimento em Activos Buy-to-Let",
    description: "Para investidor particular de definição de estratégia de investimento em activos buy-to-let na Linha de Sintra.",
    category: "consultoria",
    client: "Investidor Particular",
  },
  // Análise & Estudos de Mercado
  {
    title: "Estudo de Mercado e Definição de Produto",
    description: "Desenvolvimento imobiliário residencial em Ponta Delgada, Açores, para Promotor Imobiliário nacional.",
    category: "analise",
    client: "Promotor Imobiliário",
  },
  {
    title: "Estudo Comercial e de Rentabilização",
    description: "Diversos imóveis em Lisboa, para Cliente nacional. Trabalho envolveu análise de mercado e proposta de produto imobiliário.",
    category: "analise",
    client: "Cliente Nacional",
  },
  {
    title: "Compilação e Análise de Informação de Mercado",
    description: "Do mercado imobiliário nacional para Private Equity internacional.",
    category: "analise",
    client: "Private Equity Internacional",
  },
  {
    title: "Estudos de Rentabilização de Imóveis",
    description: "Provenientes de crédito mal-parado para Instituição Bancária nacional.",
    category: "analise",
    client: "Instituição Bancária",
  },
  {
    title: "Estudo sobre o Mercado de Escritórios de Lisboa",
    description: "Análise detalhada do mercado de escritórios de Lisboa para a empresa B. Prime.",
    category: "analise",
    client: "B. Prime",
  },
  // Avaliação Imobiliária
  {
    title: "Avaliação de Empresa",
    description: "Avaliação de empresa detentora de unidade de saúde e alojamento sénior na Grande Lisboa.",
    category: "avaliacao",
    client: "Cliente Institucional",
  },
  {
    title: "Avaliação de Carteiras de Fundos de Investimento Imobiliário",
    description: "Avaliação e propostas de refinanciamento das carteiras de 4 Fundos de Investimento Imobiliário Fechados, num montante global de 117 Milhões EUR, para uma Sociedade Gestora de Fundos Imobiliários nacional.",
    category: "avaliacao",
    client: "Sociedade Gestora de Fundos Imobiliários",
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
