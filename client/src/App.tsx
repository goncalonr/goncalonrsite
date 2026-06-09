/*
 * DESIGN: "Consultoria Premium"
 * App principal com roteamento e layout global
 */

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Servicos from "./pages/Servicos";
import Artigos from "./pages/Artigos";
import Podcasts from "./pages/Podcasts";
import Comentarios from "./pages/Comentarios";
import Contacto from "./pages/Contacto";
import { useEffect } from "react";

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);
  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main style={{ paddingTop: 0 }}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/sobre" component={Sobre} />
          <Route path="/servicos" component={Servicos} />
          <Route path="/artigos" component={Artigos} />
          <Route path="/podcasts" component={Podcasts} />
          <Route path="/comentarios" component={Comentarios} />
          <Route path="/contacto" component={Contacto} />
          <Route path="/404" component={NotFound} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
