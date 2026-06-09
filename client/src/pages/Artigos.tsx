/*
 * DESIGN: "Consultoria Premium"
 * Página de Artigos com filtro por plataforma e lista completa de publicações
 * Integrada com base de dados via tRPC
 */

import { useState, useEffect, useRef, useMemo } from "react";
import { ExternalLink, Filter, Loader2, AlertCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";

const HERO_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663743757445/JUfqqZk7FjJcmvmEM29gGD/hero-bg-7XiqAvgKdLrMDZtKeF4erg.webp";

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
              setTimeout(() => r.classList.add("visible"), i * 60);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

type Article = {
  id: number;
  title: string;
  excerpt: string | null;
  url: string;
  source: string;
  publishedAt: Date | null;
  syncedAt: Date;
};

const SOURCES = ["Out of the Box", "Doutor Finanças", "Idealista", "Outros"];

export default function Artigos() {
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const [showMore, setShowMore] = useState<{ [key: string]: boolean }>({});

  const articlesRef = useReveal();

  // Estabilizar o input para evitar cache misses
  const queryInput = useMemo(() => {
    if (selectedSource) {
      return { limit: 100, source: selectedSource };
    }
    return { limit: 100 };
  }, [selectedSource]);

  // Fetch articles from database
  const { data: articlesData, isLoading, error, refetch } = trpc.articles.list.useQuery(queryInput);

  // Renderizar diretamente dos dados sem estado intermediário
  const displayedArticles = articlesData?.articles ?? [];

  const handleShowMore = (source: string) => {
    setShowMore((prev) => ({
      ...prev,
      [source]: !prev[source],
    }));
  };

  // Reset showMore quando muda o filtro
  useEffect(() => {
    setShowMore({});
  }, [selectedSource]);

  const groupedArticles = displayedArticles.reduce(
    (acc, article) => {
      if (!acc[article.source]) {
        acc[article.source] = [];
      }
      acc[article.source].push(article);
      return acc;
    },
    {} as { [key: string]: Article[] }
  );

  return (
    <div className="min-h-screen">
      {/* ─── HERO ─── */}
      <section
        className="relative min-h-[50vh] flex items-center"
        style={{
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(27,42,74,0.88) 0%, rgba(27,42,74,0.65) 55%, rgba(27,42,74,0.3) 100%)",
          }}
        />

        <div className="container relative z-10 py-16">
          <p
            className="section-label mb-4"
            style={{ color: "oklch(0.72 0.12 75)" }}
          >
            Publicações
          </p>
          <h1
            className="font-display text-5xl md:text-6xl font-semibold leading-[1.1] mb-4"
            style={{ color: "white" }}
          >
            Artigos de Opinião e Análise
          </h1>
          <div
            className="w-16 h-0.5"
            style={{ background: "oklch(0.72 0.12 75)" }}
          />
        </div>
      </section>

      {/* ─── FILTRO ─── */}
      <section
        className="py-8 sticky top-0 z-40"
        style={{ background: "white", borderBottom: "1px solid oklch(0.9 0.005 250)" }}
      >
        <div className="container">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            <Filter size={18} style={{ color: "oklch(0.22 0.06 250)" }} />
            <button
              onClick={() => setSelectedSource(null)}
              className="px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors"
              style={{
                background: !selectedSource ? "oklch(0.22 0.06 250)" : "transparent",
                color: !selectedSource ? "white" : "oklch(0.22 0.06 250)",
                border: !selectedSource ? "none" : "1px solid oklch(0.9 0.005 250)",
              }}
            >
              Todos
            </button>
            {SOURCES.map((source) => (
              <button
                key={source}
                onClick={() => setSelectedSource(source)}
                className="px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors"
                style={{
                  background: selectedSource === source ? "oklch(0.72 0.12 75)" : "transparent",
                  color: selectedSource === source ? "white" : "oklch(0.22 0.06 250)",
                  border: selectedSource === source ? "none" : "1px solid oklch(0.9 0.005 250)",
                }}
              >
                {source}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ARTIGOS ─── */}
      <section ref={articlesRef} className="py-16 md:py-24">
        <div className="container">
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="animate-spin" size={32} style={{ color: "oklch(0.72 0.12 75)" }} />
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <div className="flex justify-center mb-4">
                <AlertCircle size={48} style={{ color: "oklch(0.62 0.25 29)" }} />
              </div>
              <p style={{ color: "oklch(0.52 0.02 250)", marginBottom: "1rem" }}>
                Erro ao carregar artigos. Por favor, tente novamente.
              </p>
              <button
                onClick={() => refetch()}
                className="px-6 py-2 text-sm font-semibold transition-colors"
                style={{
                  background: "oklch(0.72 0.12 75)",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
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
                Tentar Novamente
              </button>
            </div>
          ) : displayedArticles.length === 0 ? (
            <div className="text-center py-20">
              <p style={{ color: "oklch(0.52 0.02 250)" }}>
                Nenhum artigo encontrado para esta categoria.
              </p>
            </div>
          ) : (
            <div className="space-y-12">
              {selectedSource ? (
                // Single source view
                <div>
                  <h2
                    className="font-display text-2xl font-semibold mb-6"
                    style={{ color: "oklch(0.22 0.06 250)" }}
                  >
                    {selectedSource}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {displayedArticles.map((article, i) => (
                      <a
                        key={article.id}
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="reveal article-card block bg-white p-6 group"
                        style={{
                          border: "1px solid oklch(0.9 0.005 250)",
                          transitionDelay: `${i * 60}ms`,
                          textDecoration: "none",
                        }}
                      >
                        <h3
                          className="font-display text-lg font-semibold mb-3 leading-snug group-hover:text-[oklch(0.72_0.12_75)] transition-colors duration-200"
                          style={{ color: "oklch(0.22 0.06 250)" }}
                        >
                          {article.title}
                        </h3>
                        {article.excerpt && (
                          <p
                            className="font-body text-sm leading-relaxed mb-4"
                            style={{ color: "oklch(0.52 0.02 250)" }}
                          >
                            {article.excerpt}
                          </p>
                        )}
                        <div className="flex items-center justify-between">
                          <span
                            className="font-body text-xs"
                            style={{ color: "oklch(0.72 0.01 250)" }}
                          >
                            {article.publishedAt
                              ? new Date(article.publishedAt).toLocaleDateString("pt-PT", {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                })
                              : "Data desconhecida"}
                          </span>
                          <ExternalLink
                            size={14}
                            style={{ color: "oklch(0.72 0.12 75)" }}
                            className="group-hover:translate-x-1 transition-transform duration-200"
                          />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                // All sources view with grouping
                Object.entries(groupedArticles).map(([source, articles]) => (
                  <div key={source}>
                    <h2
                      className="font-display text-2xl font-semibold mb-6"
                      style={{ color: "oklch(0.22 0.06 250)" }}
                    >
                      {source}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {articles.slice(0, 3).map((article, i) => (
                        <a
                          key={article.id}
                          href={article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="reveal article-card block bg-white p-6 group"
                          style={{
                            border: "1px solid oklch(0.9 0.005 250)",
                            transitionDelay: `${i * 60}ms`,
                            textDecoration: "none",
                          }}
                        >
                          <h3
                            className="font-display text-lg font-semibold mb-3 leading-snug group-hover:text-[oklch(0.72_0.12_75)] transition-colors duration-200"
                            style={{ color: "oklch(0.22 0.06 250)" }}
                          >
                            {article.title}
                          </h3>
                          {article.excerpt && (
                            <p
                              className="font-body text-sm leading-relaxed mb-4"
                              style={{ color: "oklch(0.52 0.02 250)" }}
                            >
                              {article.excerpt}
                            </p>
                          )}
                          <div className="flex items-center justify-between">
                            <span
                              className="font-body text-xs"
                              style={{ color: "oklch(0.72 0.01 250)" }}
                            >
                              {article.publishedAt
                                ? new Date(article.publishedAt).toLocaleDateString("pt-PT", {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                  })
                                : "Data desconhecida"}
                            </span>
                            <ExternalLink
                              size={14}
                              style={{ color: "oklch(0.72 0.12 75)" }}
                              className="group-hover:translate-x-1 transition-transform duration-200"
                            />
                          </div>
                        </a>
                      ))}
                    </div>
                    {articles.length > 3 && (
                      <div className="mt-4">
                        <button
                          onClick={() => handleShowMore(source)}
                          className="font-body text-sm font-semibold transition-colors"
                          style={{
                            color: "oklch(0.22 0.06 250)",
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                          }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLButtonElement).style.color =
                              "oklch(0.72 0.12 75)";
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLButtonElement).style.color =
                              "oklch(0.22 0.06 250)";
                          }}
                        >
                          {showMore[source] ? "Ver Menos" : `Ver Mais (${articles.length - 3})`}
                        </button>
                      </div>
                    )}
                    {showMore[source] && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                        {articles.slice(3).map((article, i) => (
                          <a
                            key={article.id}
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="article-card block bg-white p-6 group"
                            style={{
                              border: "1px solid oklch(0.9 0.005 250)",
                              textDecoration: "none",
                            }}
                          >
                            <h3
                              className="font-display text-lg font-semibold mb-3 leading-snug group-hover:text-[oklch(0.72_0.12_75)] transition-colors duration-200"
                              style={{ color: "oklch(0.22 0.06 250)" }}
                            >
                              {article.title}
                            </h3>
                            {article.excerpt && (
                              <p
                                className="font-body text-sm leading-relaxed mb-4"
                                style={{ color: "oklch(0.52 0.02 250)" }}
                              >
                                {article.excerpt}
                              </p>
                            )}
                            <div className="flex items-center justify-between">
                              <span
                                className="font-body text-xs"
                                style={{ color: "oklch(0.72 0.01 250)" }}
                              >
                                {article.publishedAt
                                  ? new Date(article.publishedAt).toLocaleDateString("pt-PT", {
                                      year: "numeric",
                                      month: "short",
                                      day: "numeric",
                                    })
                                  : "Data desconhecida"}
                              </span>
                              <ExternalLink
                                size={14}
                                style={{ color: "oklch(0.72 0.12 75)" }}
                                className="group-hover:translate-x-1 transition-transform duration-200"
                              />
                            </div>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
