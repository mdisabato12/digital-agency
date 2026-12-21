import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
import HomePage from "./pages/HomePage.jsx";
import ServiziPage from "./pages/ServiziPage.jsx";
import ContattiPage from "./pages/ContattiPage.jsx";
import TeamPage from "./pages/TeamPage.jsx";
import PortfolioPage from "./pages/PortfolioPage.jsx";

// Porta la pagina in cima a ogni cambio di rotta: nel sito vanilla ogni
// pagina era un file HTML separato che partiva sempre dall'inizio.
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/servizi" element={<ServiziPage />} />
          <Route path="/contatti" element={<ContattiPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          {/* Rotte non riconosciute: torna alla home */}
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </>
  );
}
