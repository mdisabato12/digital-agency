import { createContext, useContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

// Tema chiaro/scuro gestito con un Context: niente localStorage.
// Ogni componente può leggere il tema con useTheme().
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // Tema di default: scuro (come nella versione vanilla)
  const [isLight, setIsLight] = useState(false);
  const location = useLocation();

  const toggleTheme = () => setIsLight((prev) => !prev);

  // Applica il tema al DOM: classe su <body>, sfondi alternati delle sezioni
  // e colore del pannello di navigazione mobile. Ripete l'applicazione anche
  // al cambio di pagina, perché le sezioni <main> cambiano (equivalente del
  // vecchio setMode() eseguito al DOMContentLoaded di ogni pagina).
  useEffect(() => {
    document.body.classList.toggle("light-mode", isLight);

    const blocks = document.querySelectorAll(
      "main > section, .sezione, .sottosezione, .portfolio-intro, .portfolio-lavori, .servizi-intro, .team-intro",
    );

    blocks.forEach((el, index) => {
      if (isLight) {
        el.style.backgroundColor =
          index % 2 === 0 ? "var(--colore-aff)" : "var(--colore-base)";
      } else {
        el.style.removeProperty("background-color");
      }
    });

    const navPanel = document.getElementById("header-header-navigazione");
    if (navPanel) {
      navPanel.style.backgroundColor = isLight
        ? "color-mix(in srgb, var(--colore-aff) 94%, transparent)"
        : "color-mix(in srgb, var(--colore-base) 92%, transparent)";
    }
  }, [isLight, location.pathname]);

  return (
    <ThemeContext.Provider value={{ isLight, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme deve essere usato dentro <ThemeProvider>");
  }
  return context;
}
