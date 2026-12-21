import { useEffect } from "react";
import LandingLayout from "../layouts/LandingLayout.jsx";
import Sottosezione from "../components/Sottosezione.jsx";
import "../styles/index.css";

export default function HomePage() {
  useEffect(() => {
    document.title = "Home - TechNova Digital Agency";
  }, []);

  return (
    <LandingLayout
      immagineHero="/img/sfondo-hero.webp"
      altImmagineHero="hero-sfondo"
      logoHero="/img/logo.webp"
      altLogoHero="TechNova Digital Agency"
      titolo="TechNova: Il digitale, progettato per te."
      sottotitolo="Il software giusto. Per far crescere il tuo business."
    >
      {/* SOTTOSEZIONE PORTFOLIO (Immagine a sinistra - Testo a destra) */}
      <Sottosezione
        id="home-portfolio"
        immagine="/img/anteprima-portfolio.webp"
        altImmagine="Anteprima Portfolio"
        titolo="Portfolio"
        tagline="Una selezione dei nostri lavori."
        dettagli="Esplora i progetti realizzati e il modo in cui prendono forma."
        bottone={{ label: "Portfolio", to: "/portfolio" }}
        varianteBottone="sottosezione-bottone1"
      />

      {/* SOTTOSEZIONE TEAM (Testo a sinistra - Immagine a destra) */}
      <Sottosezione
        id="home-team"
        invertita
        immagine="/img/anteprima-team.webp"
        altImmagine="Anteprima Team"
        titolo="Team"
        tagline="Le persone dietro ogni progetto."
        dettagli="Scopri chi lavora con noi e quali competenze mettiamo in campo."
        bottone={{ label: "Team", to: "/team" }}
        varianteBottone="sottosezione-bottone1"
      />

      {/* SOTTOSEZIONE SERVIZI (Immagine a sinistra - Testo a destra) */}
      <Sottosezione
        id="home-servizi"
        immagine="/img/anteprima-servizi.webp"
        altImmagine="Anteprima Servizi"
        titolo="Servizi"
        tagline="Gli ambiti in cui operiamo."
        dettagli="Dall'ideazione alla realizzazione, trova la soluzione adatta al tuo percorso."
        bottone={{ label: "Servizi", to: "/servizi" }}
        varianteBottone="sottosezione-bottone1"
      />

      {/* MINI SEZIONE CONTATTACI */}
      <Sottosezione
        id="home-contatti"
        contatti
        etichetta="CONTATTI"
        titolo="Hai un'idea o un progetto?"
        dettagli="Raccontaci cosa vuoi realizzare: ti aiutiamo a definire i prossimi passi."
        bottone={{ label: "Contattaci", to: "/contatti" }}
      />
    </LandingLayout>
  );
}
