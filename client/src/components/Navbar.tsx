/*
 * DESIGN: "Consultoria Premium" — Navbar fixa com fundo branco, sombra sutil
 * Azul-marinho + dourado. Cormorant Garamond para o nome, Lato para os links.
 */

import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/sobre" },
  { label: "Serviços", href: "/servicos" },
  { label: "Trabalhos Realizados", href: "/trabalhos-realizados" },
  { label: "Artigos", href: "/artigos" },
  { label: "Podcasts", href: "/podcasts" },
  { label: "Media", href: "/media" },
  { label: "Formação", href: "/formacao" },
  { label: "Contacto", href: "/contacto" },
];

export default function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-[0_1px_20px_rgba(27,42,74,0.08)]"
          : "bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo / Name */}
          <Link href="/">
            <div className="flex flex-col leading-none cursor-pointer group">
              <span
                className="font-display text-xl md:text-2xl font-semibold tracking-tight"
                style={{ color: "oklch(0.22 0.06 250)" }}
              >
                Gonçalo Nascimento Rodrigues
              </span>
              <span
                className="font-body text-[0.65rem] tracking-[0.12em] uppercase mt-0.5"
                style={{ color: "oklch(0.72 0.12 75)" }}
              >
                Consultor · Finanças &amp; Investimentos Imobiliários
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <span
                  className={`nav-link font-body text-sm font-400 tracking-wide transition-colors duration-200 ${
                    location === item.href
                      ? "active"
                      : ""
                  }`}
                  style={{
                    color:
                      location === item.href
                        ? "oklch(0.22 0.06 250)"
                        : "oklch(0.42 0.02 250)",
                    fontWeight: location === item.href ? 700 : 400,
                  }}
                >
                  {item.label}
                </span>
              </Link>
            ))}
            <Link href="/contacto">
              <button
                className="ml-2 px-5 py-2 text-sm font-body font-700 tracking-wide transition-all duration-200"
                style={{
                  background: "oklch(0.22 0.06 250)",
                  color: "white",
                  border: "none",
                  letterSpacing: "0.06em",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "oklch(0.72 0.12 75)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "oklch(0.22 0.06 250)";
                }}
              >
                Fale Comigo
              </button>
            </Link>
          </nav>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            style={{ color: "oklch(0.22 0.06 250)" }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ background: "white", borderTop: "1px solid oklch(0.9 0.005 250)" }}
      >
        <nav className="container py-4 flex flex-col gap-1">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <span
                className="block py-3 font-body text-sm tracking-wide border-b border-gray-100"
                style={{
                  color:
                    location === item.href
                      ? "oklch(0.72 0.12 75)"
                      : "oklch(0.22 0.06 250)",
                  fontWeight: location === item.href ? 700 : 400,
                }}
              >
                {item.label}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
