/*
 * DESIGN: "Consultoria Premium" — Footer azul-marinho com detalhes dourados
 */

import { Link } from "wouter";
import { Linkedin, Youtube, Instagram } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ background: "oklch(0.22 0.06 250)", color: "oklch(0.85 0.01 250)" }}>
      <div className="container py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3
              className="font-display text-2xl font-semibold mb-2"
              style={{ color: "white" }}
            >
              Gonçalo Nascimento Rodrigues
            </h3>
            <p
              className="section-label mb-4"
              style={{ color: "oklch(0.72 0.12 75)" }}
            >
              Consultor · Finanças &amp; Investimentos Imobiliários
            </p>
            <p className="font-body text-sm leading-relaxed" style={{ color: "oklch(0.72 0.01 250)" }}>
              Consultor em Finanças Imobiliárias, Coordenador e Docente de Pós-Graduação
              no ISCTE Executive Education, autor e palestrante.
            </p>
            <div className="flex gap-4 mt-5">
              <a
                href="https://pt.linkedin.com/in/goncalonascimentorodrigues"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200"
                style={{ color: "oklch(0.72 0.01 250)" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "oklch(0.72 0.12 75)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "oklch(0.72 0.01 250)")
                }
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://www.youtube.com/c/GoncaloNascimentoRodrigues"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200"
                style={{ color: "oklch(0.72 0.01 250)" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "oklch(0.72 0.12 75)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "oklch(0.72 0.01 250)")
                }
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
              <a
                href="https://outofthebox.pt/author/goncalo-nascimento-rodrigues/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200 font-body text-xs font-bold tracking-widest uppercase"
                style={{ color: "oklch(0.72 0.01 250)" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "oklch(0.72 0.12 75)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "oklch(0.72 0.01 250)")
                }
              >
                Blog
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4
              className="section-label mb-5"
              style={{ color: "oklch(0.72 0.12 75)" }}
            >
              Navegação
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Início", href: "/" },
                { label: "Sobre", href: "/sobre" },
                { label: "Serviços", href: "/servicos" },
                { label: "Artigos Publicados", href: "/artigos" },
                { label: "Media & Podcasts", href: "/media" },
                { label: "Contacto", href: "/contacto" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <span
                      className="font-body text-sm transition-colors duration-200 cursor-pointer"
                      style={{ color: "oklch(0.72 0.01 250)" }}
                      onMouseEnter={(e) =>
                        ((e.currentTarget as HTMLSpanElement).style.color =
                          "oklch(0.72 0.12 75)")
                      }
                      onMouseLeave={(e) =>
                        ((e.currentTarget as HTMLSpanElement).style.color =
                          "oklch(0.72 0.01 250)")
                      }
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="section-label mb-5"
              style={{ color: "oklch(0.72 0.12 75)" }}
            >
              Contacto
            </h4>
            <div className="space-y-3">
              <p className="font-body text-sm" style={{ color: "oklch(0.72 0.01 250)" }}>
                Para consultas, conferências, entrevistas ou parcerias académicas:
              </p>
              <Link href="/contacto">
                <button
                  className="mt-2 px-5 py-2.5 font-body text-sm font-bold tracking-widest uppercase transition-all duration-200"
                  style={{
                    border: "1px solid oklch(0.72 0.12 75)",
                    color: "oklch(0.72 0.12 75)",
                    background: "transparent",
                  }}
                  onMouseEnter={(e) => {
                    const btn = e.currentTarget as HTMLButtonElement;
                    btn.style.background = "oklch(0.72 0.12 75)";
                    btn.style.color = "white";
                  }}
                  onMouseLeave={(e) => {
                    const btn = e.currentTarget as HTMLButtonElement;
                    btn.style.background = "transparent";
                    btn.style.color = "oklch(0.72 0.12 75)";
                  }}
                >
                  Enviar Mensagem
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid oklch(0.3 0.04 250)" }}
        >
          <p className="font-body text-xs" style={{ color: "oklch(0.52 0.02 250)" }}>
            © {currentYear} Gonçalo Nascimento Rodrigues. Todos os direitos reservados.
          </p>
          <div className="flex gap-5">
            <a
              href="https://outofthebox.pt"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-xs transition-colors duration-200"
              style={{ color: "oklch(0.52 0.02 250)" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color =
                  "oklch(0.72 0.12 75)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color =
                  "oklch(0.52 0.02 250)")
              }
            >
              Out of the Box
            </a>
            <a
              href="https://www.doutorfinancas.pt/autor/goncalo-nascimento-rodrigues/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-xs transition-colors duration-200"
              style={{ color: "oklch(0.52 0.02 250)" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color =
                  "oklch(0.72 0.12 75)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color =
                  "oklch(0.52 0.02 250)")
              }
            >
              Doutor Finanças
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
