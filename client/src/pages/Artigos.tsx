/*
 * DESIGN: "Consultoria Premium"
 * Página de Artigos com integração de múltiplas fontes
 */

import { useState, useMemo } from "react";
import { trpc } from "@/lib/trpc";
import { Calendar, ExternalLink, Loader2 } from "lucide-react";

const SERVICES_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663743757445/JUfqqZk7FjJcmvmEM29gGD/services-bg-JH9ukKKKMYdmTUM5vidAzb.webp";

const SOURCES = [
  { id: "all", label: "Todos" },
  { id: "Out of the Box", label: "Out of the Box" },
  { id: "Doutor Finanças", label: "Doutor Finanças" },
  { id: "Outros", label: "Outros" },
];

export default function Artigos() {
  const [selectedSource, setSelectedSource] = useState<string>("all");
  const [page, setPage] = useState(0);

  // Estabilizar o input para evitar cache misses
  const queryInput = useMemo(() => {
    return {
      source: selectedSource === "all" ? undefined : selectedSource,
      limit: 12,
      offset: page * 12,
    };
  }, [selectedSource, page]);

  // Fetch articles based on selected source
  const { data: articlesData, isLoading, error } = trpc.articles.list.useQuery(queryInput);

  const handleSourceChange = (source: string) => {
    setSelectedSource(source);
    setPage(0); // Reset to first page
  };

  const formatDate = (date: Date | null | undefined) => {
    if (!date) return "";
    return new Intl.DateTimeFormat("pt-PT", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(date));
  };

  const getSourceColor = (source: string) => {
    switch (source) {
      case "Out of the Box":
        return "oklch(0.72 0.12 75)"; // Gold
      case "Doutor Finanças":
        return "oklch(0.22 0.06 250)"; // Navy
      default:
        return "oklch(0.52 0.02 250)"; // Gray
    }
  };

  const displayedArticles = (articlesData?.articles || []);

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
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative container max-w-6xl mx-auto px-4">
          <h1
            className="font-display text-5xl md:text-6xl font-bold mb-4"
            style={{ color: "white" }}
          >
            Artigos
          </h1>
          <p
            className="font-body text-lg md:text-xl max-w-2xl"
            style={{ color: "oklch(0.9 0.005 250)" }}
          >
            Análise e reflexão sobre mercado imobiliário, investimento e finanças
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-12 border-b" style={{ borderColor: "oklch(0.9 0.005 250)" }}>
        <div className="container max-w-6xl mx-auto px-4">
          <p
            className="font-body text-xs font-bold tracking-widest uppercase mb-6"
            style={{ color: "oklch(0.42 0.02 250)" }}
          >
            Filtrar por Fonte
          </p>
          <div className="flex flex-wrap gap-3">
            {SOURCES.map((source) => (
              <button
                key={source.id}
                onClick={() => handleSourceChange(source.id)}
                className="px-4 py-2 rounded font-body text-sm font-semibold transition-all duration-200"
                style={{
                  background:
                    selectedSource === source.id
                      ? "oklch(0.22 0.06 250)"
                      : "oklch(0.96 0.003 250)",
                  color:
                    selectedSource === source.id
                      ? "white"
                      : "oklch(0.22 0.06 250)",
                  border:
                    selectedSource === source.id
                      ? "2px solid oklch(0.72 0.12 75)"
                      : "1px solid oklch(0.88 0.005 250)",
                }}
              >
                {source.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16">
        <div className="container max-w-6xl mx-auto px-4">
          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-8 h-8 animate-spin" style={{ color: "oklch(0.72 0.12 75)" }} />
            </div>
          ) : error ? (
            <div
              className="p-8 rounded border text-center"
              style={{
                background: "oklch(0.96 0.003 250)",
                borderColor: "oklch(0.88 0.005 250)",
                color: "oklch(0.22 0.06 250)",
              }}
            >
              <p className="font-body text-sm">
                Erro ao carregar artigos. Por favor, tente novamente mais tarde.
              </p>
            </div>
          ) : !displayedArticles || displayedArticles.length === 0 ? (
            <div
              className="p-8 rounded border text-center"
              style={{
                background: "oklch(0.96 0.003 250)",
                borderColor: "oklch(0.88 0.005 250)",
                color: "oklch(0.52 0.02 250)",
              }}
            >
              <p className="font-body text-sm">Nenhum artigo encontrado nesta categoria.</p>
            </div>
          ) : displayedArticles && displayedArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedArticles.map((article: any) => (
                <a
                  key={article.id}
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded overflow-hidden transition-all duration-300 hover:shadow-lg"
                  style={{
                    background: "white",
                    border: "1px solid oklch(0.9 0.005 250)",
                  }}
                >
                  <div className="p-6 h-full flex flex-col">
                    {/* Source Badge */}
                    <div className="mb-4">
                      <span
                        className="inline-block px-3 py-1 rounded text-xs font-bold tracking-widest uppercase"
                        style={{
                          background: getSourceColor(article.source) + "20",
                          color: getSourceColor(article.source),
                        }}
                      >
                        {article.source}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      className="font-display text-lg font-semibold mb-3 line-clamp-3 group-hover:text-opacity-80 transition-colors"
                      style={{ color: "oklch(0.22 0.06 250)" }}
                    >
                      {article.title}
                    </h3>

                    {/* Excerpt */}
                    {article.excerpt && (
                      <p
                        className="font-body text-sm mb-4 line-clamp-2 flex-grow"
                        style={{ color: "oklch(0.52 0.02 250)" }}
                      >
                        {article.excerpt}
                      </p>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: "oklch(0.9 0.005 250)" }}>
                      <div className="flex items-center gap-2">
                        <Calendar size={14} style={{ color: "oklch(0.72 0.12 75)" }} />
                        <span
                          className="font-body text-xs"
                          style={{ color: "oklch(0.52 0.02 250)" }}
                        >
                          {formatDate(article.publishedAt)}
                        </span>
                      </div>
                      <ExternalLink size={16} style={{ color: "oklch(0.72 0.12 75)" }} />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          ) : null}

          {/* Pagination */}
          {displayedArticles && displayedArticles.length > 0 && (
            <div className="flex justify-center gap-4 mt-12">
              <button
                onClick={() => setPage(Math.max(0, page - 1))}
                disabled={page === 0}
                className="px-6 py-2 rounded font-body text-sm font-semibold transition-all duration-200 disabled:opacity-50"
                style={{
                  background: "oklch(0.22 0.06 250)",
                  color: "white",
                }}
              >
                Anterior
              </button>
              <span
                className="px-4 py-2 font-body text-sm"
                style={{ color: "oklch(0.52 0.02 250)" }}
              >
                Página {page + 1}
              </span>
              <button
                onClick={() => setPage(page + 1)}
                disabled={!displayedArticles || displayedArticles.length < 12}
                className="px-6 py-2 rounded font-body text-sm font-semibold transition-all duration-200 disabled:opacity-50"
                style={{
                  background: "oklch(0.22 0.06 250)",
                  color: "white",
                }}
              >
                Próxima
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
