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
    icon: <Building2 size={24} />,
    color: "oklch(0.62 0.22 30)", // Laranja vibrante
    lightBg: "oklch(0.95 0.08 30)",
    accentColor: "oklch(0.72 0.25 35)",
  },
  {
    id: "avaliacao",
    label: "Avaliação Imobiliária",
    icon: <Award size={24} />,
    color: "oklch(0.55 0.20 280)", // Azul profundo
    lightBg: "oklch(0.93 0.08 280)",
    accentColor: "oklch(0.68 0.22 280)",
  },
  {
    id: "analise",
    label: "Análise & Estudos de Mercado",
    icon: <BarChart3 size={24} />,
    color: "oklch(0.58 0.20 90)", // Verde esmeralda
    lightBg: "oklch(0.94 0.08 90)",
    accentColor: "oklch(0.70 0.22 90)",
  },
  {
    id: "formacao",
    label: "Formação & Docência",
    icon: <GraduationCap size={24} />,
    color: "oklch(0.60 0.20 200)", // Azul ciano
    lightBg: "oklch(0.94 0.08 200)",
    accentColor: "oklch(0.72 0.22 200)",
  },
  {
    id: "promocao",
    label: "Promoção Imobiliária",
    icon: <Zap size={24} />,
    color: "oklch(0.65 0.22 60)", // Amarelo-ouro
    lightBg: "oklch(0.96 0.08 60)",
    accentColor: "oklch(0.75 0.25 60)",
  },
  {
    id: "conferencias",
    label: "Conferências & Media",
    icon: <Megaphone size={24} />,
    color: "oklch(0.58 0.20 320)", // Magenta
    lightBg: "oklch(0.94 0.08 320)",
    accentColor: "oklch(0.70 0.22 320)",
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
      <section className="py-16 md:py-20" style={{ background: "oklch(0.98 0.002 250)" }}>
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {serviceCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as ServiceCategory)}
                className="flex flex-col items-center gap-3 p-4 rounded-xl font-body font-semibold transition-all duration-300 hover:shadow-md"
                style={{
                  background:
                    selectedCategory === cat.id
                      ? cat.color
                      : cat.lightBg,
                  color:
                    selectedCategory === cat.id
                      ? "white"
                      : cat.color,
                  border: selectedCategory === cat.id ? `2px solid ${cat.color}` : `2px solid ${cat.lightBg}`,
                  transform: selectedCategory === cat.id ? "scale(1.05)" : "scale(1)",
                }}
              >
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "40px",
                  height: "40px",
                  borderRadius: "8px",
                  background: selectedCategory === cat.id ? "rgba(255,255,255,0.2)" : cat.color,
                  color: selectedCategory === cat.id ? "white" : "white",
                }}>
                  {cat.icon}
                </div>
                <span className="text-xs text-center leading-tight">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Works List */}
      <section ref={listRef} className="py-20 md:py-28" style={{ background: "oklch(0.98 0.002 250)" }}>
        <div className="container">
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-4">
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: categoryInfo?.color,
                color: "white",
              }}>
                {categoryInfo?.icon}
              </div>
              <h2
                className="font-display text-3xl md:text-4xl font-semibold"
                style={{ color: "oklch(0.22 0.06 250)" }}
              >
                {categoryInfo?.label}
              </h2>
            </div>
            <div
              className="w-16 h-1 rounded-full"
              style={{ background: categoryInfo?.color }}
            />
          </div>

          <div className="space-y-4">
            {filteredWorks.length > 0 ? (
              filteredWorks.map((work, idx) => (
                <div
                  key={idx}
                  className="reveal p-6 md:p-8 rounded-xl transition-all duration-300 hover:shadow-lg"
                  style={{
                    background: "white",
                    border: `2px solid ${categoryInfo?.color}`,
                    borderLeft: `6px solid ${categoryInfo?.color}`,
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
