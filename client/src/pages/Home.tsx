/*
 * DESIGN: "Consultoria Premium"
 * Hero com fotografia profissional + texto sobreposto
 * Secções: Sobre (resumo), Serviços, Artigos em Destaque, Media
 */

import { Link } from "wouter";
import { ArrowRight, BookOpen, Mic, Award, GraduationCap, Building2 } from "lucide-react";
import { useEffect, useRef } from "react";

const HERO_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663743757445/JUfqqZk7FjJcmvmEM29gGD/hero-bg-7XiqAvgKdLrMDZtKeF4erg.webp";
const ABOUT_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663743757445/JUfqqZk7FjJcmvmEM29gGD/about-bg-ULsFBGBh7VBmXedZ25QEBD.webp";
const SERVICES_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663743757445/JUfqqZk7FjJcmvmEM29gGD/services-bg-JH9ukKKKMYdmTUM5vidAzb.webp";
const PODCAST_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663743757445/JUfqqZk7FjJcmvmEM29gGD/podcast-bg-UG7SeC6t644RNw2v4jjJ2w.webp";

const PROFILE_IMG =
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80&fit=crop";

const featuredArticles = [
  {
    title: "Quem te avisa teu amigo é",
    excerpt:
      "Ao longo de mais de 4 anos, procurei neste espaço passar conhecimento e entregar ferramentas para que cada um navegue melhor no mercado imobiliário.",
    date: "14 Março, 2025",
    source: "Doutor Finanças",
    url: "https://www.doutorfinancas.pt/imobiliario/quem-te-avisa-teu-amigo-e/",
    tag: "Imobiliário",
  },
  {
    title: "Imobiliário: O que esperar de 2025?",
    excerpt:
      "Num mercado em constantes máximos, ao nível de preços e vendas, o que podemos esperar para 2025?",
    date: "3 Janeiro, 2025",
    source: "Doutor Finanças",
    url: "https://www.doutorfinancas.pt/imobiliario/imobiliario-o-que-esperar-de-2025/",
    tag: "Análise de Mercado",
  },
  {
    title: "Estratégia de investimento imobiliário oportunística",
    excerpt:
      "Todos querem investir no imobiliário, encontrando uma oportunidade única. Parece fácil, mas só alguns é que conseguem.",
    date: "12 Dezembro, 2024",
    source: "Doutor Finanças",
    url: "https://www.doutorfinancas.pt/imobiliario/estrategia-de-investimento-imobiliario-oportunistica/",
    tag: "Investimento",
  },
];

const services = [
  {
    icon: <Building2 size={28} />,
    title: "Consultoria em Investimento Imobiliário",
    description:
      "Assessoria estratégica a investidores institucionais e privados na análise, estruturação e gestão de ativos imobiliários.",
  },
  {
    icon: <Award size={28} />,
    title: "Avaliação Imobiliária",
    description:
      "Perito Avaliador de Fundos de Investimento Imobiliário credenciado pela CMVM (AVFII/09/046) e membro da ANAI.",
  },
  {
    icon: <GraduationCap size={28} />,
    title: "Formação & Docência",
    description:
      "Coordenador e docente da Pós-Graduação em Investimentos Imobiliários no ISCTE Executive Education. Formador e palestrante em eventos do setor.",
  },
  {
    icon: <BookOpen size={28} />,
    title: "Análise & Estudos de Mercado",
    description:
      "Elaboração de estudos de mercado, due diligence financeira e análise de viabilidade para projetos de promoção e investimento imobiliário.",
  },
];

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
            if ((entry.target as HTMLElement).classList.contains("reveal")) {
              (entry.target as HTMLElement).classList.add("visible");
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    const reveals = el.querySelectorAll(".reveal");
    reveals.forEach((r) => observer.observe(r));
    return () => observer.disconnect();
  }, []);
  return ref;
}

export default function Home() {
  const aboutRef = useReveal();
  const servicesRef = useReveal();
  const articlesRef = useReveal();
  const mediaRef = useReveal();

  return (
    <div className="min-h-screen">
      {/* ─── HERO ─── */}
      <section
        className="relative min-h-screen flex items-center"
        style={{
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(27,42,74,0.88) 0%, rgba(27,42,74,0.65) 55%, rgba(27,42,74,0.3) 100%)",
          }}
        />

        <div className="container relative z-10 pt-24 pb-16">
          <div className="max-w-2xl">
            <p
              className="section-label mb-5"
              style={{ color: "oklch(0.72 0.12 75)" }}
            >
              Consultor · Finanças &amp; Investimentos Imobiliários
            </p>
            <h1
              className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] mb-6"
              style={{ color: "white" }}
            >
              Gonçalo
              <br />
              <span style={{ color: "oklch(0.72 0.12 75)" }}>Nascimento</span>
              <br />
              Rodrigues
            </h1>
            <div
              className="w-16 h-0.5 mb-6"
              style={{ background: "oklch(0.72 0.12 75)" }}
            />
            <p
              className="font-body text-base md:text-lg leading-relaxed mb-8 max-w-lg"
              style={{ color: "rgba(255,255,255,0.85)" }}
            >
              Consultor em Finanças Imobiliárias com mais de 25 anos de experiência.
              Coordenador de Pós-Graduação no ISCTE Executive Education, autor, palestrante
              e fundador do blogue{" "}
              <a
                href="https://outofthebox.pt"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "oklch(0.72 0.12 75)" }}
              >
                Out of the Box
              </a>
              .
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/servicos">
                <button
                  className="flex items-center gap-2 px-7 py-3.5 font-body text-sm font-bold tracking-widest uppercase transition-all duration-200"
                  style={{ background: "oklch(0.72 0.12 75)", color: "white" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "oklch(0.65 0.12 75)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "oklch(0.72 0.12 75)";
                  }}
                >
                  Serviços <ArrowRight size={14} />
                </button>
              </Link>
              <Link href="/contacto">
                <button
                  className="flex items-center gap-2 px-7 py-3.5 font-body text-sm font-bold tracking-widest uppercase transition-all duration-200"
                  style={{
                    border: "1px solid rgba(255,255,255,0.5)",
                    color: "white",
                    background: "transparent",
                  }}
                  onMouseEnter={(e) => {
                    const btn = e.currentTarget as HTMLButtonElement;
                    btn.style.borderColor = "oklch(0.72 0.12 75)";
                    btn.style.color = "oklch(0.72 0.12 75)";
                  }}
                  onMouseLeave={(e) => {
                    const btn = e.currentTarget as HTMLButtonElement;
                    btn.style.borderColor = "rgba(255,255,255,0.5)";
                    btn.style.color = "white";
                  }}
                >
                  Contacto
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <div
            className="w-px h-12 animate-pulse"
            style={{ background: "oklch(0.72 0.12 75)" }}
          />
        </div>
      </section>

      {/* ─── SOBRE (resumo) ─── */}
      <section
        ref={aboutRef}
        className="py-20 md:py-28 relative overflow-hidden"
        style={{ background: "white" }}
      >
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div className="reveal relative">
              <div
                className="absolute -top-4 -left-4 w-full h-full"
                style={{ border: "2px solid oklch(0.72 0.12 75)", zIndex: 0 }}
              />
              <img
                src={ABOUT_BG}
                alt="Gonçalo Nascimento Rodrigues"
                className="relative z-10 w-full object-cover"
                style={{ maxHeight: "480px" }}
              />
            </div>

            {/* Text */}
            <div>
              <p className="reveal section-label mb-4">Sobre</p>
              <h2
                className="reveal font-display text-4xl md:text-5xl font-semibold mb-6"
                style={{ color: "oklch(0.22 0.06 250)" }}
              >
                Uma perspetiva fora da caixa sobre o mercado imobiliário
              </h2>
              <div
                className="reveal w-12 h-0.5 mb-6"
                style={{ background: "oklch(0.72 0.12 75)" }}
              />
              <p className="reveal font-body text-base leading-relaxed mb-4" style={{ color: "oklch(0.38 0.02 250)" }}>
                Gonçalo Nascimento Rodrigues é Consultor em Finanças Imobiliárias, tendo
                trabalhado em empresas como <strong>Ernst &amp; Young</strong>,{" "}
                <strong>Colliers International</strong> e <strong>Essentia</strong>. É
                Coordenador e Docente numa Pós-Graduação em Investimentos Imobiliários no{" "}
                <strong>ISCTE Executive Education</strong>.
              </p>
              <p className="reveal font-body text-base leading-relaxed mb-4" style={{ color: "oklch(0.38 0.02 250)" }}>
                Detém um master em Gestão e Finanças Imobiliárias e um master em Finanças,
                ambos pelo ISCTE Business School, além de uma licenciatura em Gestão de
                Empresas pela Universidade Católica Portuguesa.
              </p>
              <p className="reveal font-body text-base leading-relaxed mb-8" style={{ color: "oklch(0.38 0.02 250)" }}>
                Perito Avaliador de imóveis desde 2009, com inscrição na CMVM (AVFII/09/046)
                e membro da ANAI. Fundador do blogue <em>Out of the Box</em>, onde partilha
                análises e reflexões sobre o mercado imobiliário português.
              </p>
              <Link href="/sobre">
                <button
                  className="reveal flex items-center gap-2 font-body text-sm font-bold tracking-widest uppercase transition-colors duration-200"
                  style={{ color: "oklch(0.22 0.06 250)", background: "none", border: "none" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color =
                      "oklch(0.72 0.12 75)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color =
                      "oklch(0.22 0.06 250)";
                  }}
                >
                  Saber Mais <ArrowRight size={14} />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVIÇOS ─── */}
      <section
        ref={servicesRef}
        className="py-20 md:py-28 relative"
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
        <div className="container relative z-10">
          <div className="max-w-xl mb-14">
            <p className="reveal section-label mb-4" style={{ color: "oklch(0.72 0.12 75)" }}>
              Serviços
            </p>
            <h2
              className="reveal font-display text-4xl md:text-5xl font-semibold"
              style={{ color: "white" }}
            >
              Áreas de Actuação
            </h2>
            <div
              className="reveal w-12 h-0.5 mt-5"
              style={{ background: "oklch(0.72 0.12 75)" }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((s, i) => (
              <div
                key={i}
                className="reveal article-card p-8"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  backdropFilter: "blur(8px)",
                  transitionDelay: `${i * 80}ms`,
                }}
              >
                <div
                  className="mb-4"
                  style={{ color: "oklch(0.72 0.12 75)" }}
                >
                  {s.icon}
                </div>
                <h3
                  className="font-display text-xl font-semibold mb-3"
                  style={{ color: "white" }}
                >
                  {s.title}
                </h3>
                <p
                  className="font-body text-sm leading-relaxed"
                  style={{ color: "rgba(255,255,255,0.7)" }}
                >
                  {s.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 reveal">
            <Link href="/servicos">
              <button
                className="flex items-center gap-2 px-7 py-3.5 font-body text-sm font-bold tracking-widest uppercase transition-all duration-200"
                style={{ border: "1px solid oklch(0.72 0.12 75)", color: "oklch(0.72 0.12 75)", background: "transparent" }}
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
                Ver Todos os Serviços <ArrowRight size={14} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── ARTIGOS EM DESTAQUE ─── */}
      <section
        ref={articlesRef}
        className="py-20 md:py-28"
        style={{ background: "oklch(0.97 0.003 250)" }}
      >
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="reveal section-label mb-4">Publicações</p>
              <h2
                className="reveal font-display text-4xl md:text-5xl font-semibold"
                style={{ color: "oklch(0.22 0.06 250)" }}
              >
                Artigos em Destaque
              </h2>
              <div
                className="reveal w-12 h-0.5 mt-5"
                style={{ background: "oklch(0.72 0.12 75)" }}
              />
            </div>
            <Link href="/artigos">
              <button
                className="reveal flex items-center gap-2 font-body text-sm font-bold tracking-widest uppercase transition-colors duration-200"
                style={{ color: "oklch(0.22 0.06 250)", background: "none", border: "none" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "oklch(0.72 0.12 75)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "oklch(0.22 0.06 250)";
                }}
              >
                Ver Todos <ArrowRight size={14} />
              </button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.map((article, i) => (
              <a
                key={i}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="reveal article-card block bg-white p-7 group"
                style={{
                  border: "1px solid oklch(0.9 0.005 250)",
                  transitionDelay: `${i * 80}ms`,
                  textDecoration: "none",
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="font-body text-xs font-bold tracking-widest uppercase px-2.5 py-1"
                    style={{
                      background: "oklch(0.96 0.003 250)",
                      color: "oklch(0.72 0.12 75)",
                    }}
                  >
                    {article.tag}
                  </span>
                  <span
                    className="font-body text-xs"
                    style={{ color: "oklch(0.62 0.02 250)" }}
                  >
                    {article.source}
                  </span>
                </div>
                <h3
                  className="font-display text-xl font-semibold mb-3 leading-snug group-hover:text-[oklch(0.72_0.12_75)] transition-colors duration-200"
                  style={{ color: "oklch(0.22 0.06 250)" }}
                >
                  {article.title}
                </h3>
                <p
                  className="font-body text-sm leading-relaxed mb-5"
                  style={{ color: "oklch(0.52 0.02 250)" }}
                >
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span
                    className="font-body text-xs"
                    style={{ color: "oklch(0.72 0.01 250)" }}
                  >
                    {article.date}
                  </span>
                  <ArrowRight
                    size={14}
                    style={{ color: "oklch(0.72 0.12 75)" }}
                    className="group-hover:translate-x-1 transition-transform duration-200"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MEDIA / PODCAST ─── */}
      <section
        ref={mediaRef}
        className="py-20 md:py-28 relative"
        style={{
          backgroundImage: `url(${PODCAST_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(27,42,74,0.95) 0%, rgba(27,42,74,0.75) 60%, rgba(27,42,74,0.4) 100%)",
          }}
        />
        <div className="container relative z-10">
          <div className="max-w-xl">
            <p
              className="reveal section-label mb-4"
              style={{ color: "oklch(0.72 0.12 75)" }}
            >
              Media &amp; Podcasts
            </p>
            <h2
              className="reveal font-display text-4xl md:text-5xl font-semibold mb-5"
              style={{ color: "white" }}
            >
              Podcast Mais Valia &amp; Entrevistas
            </h2>
            <div
              className="reveal w-12 h-0.5 mb-6"
              style={{ background: "oklch(0.72 0.12 75)" }}
            />
            <p
              className="reveal font-body text-base leading-relaxed mb-4"
              style={{ color: "rgba(255,255,255,0.8)" }}
            >
              Anfitrião do podcast <strong style={{ color: "white" }}>Mais Valia</strong>,
              produzido pelo Doutor Finanças, dedicado ao setor imobiliário. Entrevistas
              com profissionais, promotores e especialistas do mercado.
            </p>
            <p
              className="reveal font-body text-base leading-relaxed mb-8"
              style={{ color: "rgba(255,255,255,0.8)" }}
            >
              Também disponível no podcast <strong style={{ color: "white" }}>IA</strong>{" "}
              do Out of the Box, onde explora o impacto da inteligência artificial no
              imobiliário, e em entrevistas em programas como{" "}
              <em>O Fundador Podcast</em>.
            </p>
            <Link href="/media">
              <button
                className="reveal flex items-center gap-2 px-7 py-3.5 font-body text-sm font-bold tracking-widest uppercase transition-all duration-200"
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
                <Mic size={14} /> Ver Todos os Episódios
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
