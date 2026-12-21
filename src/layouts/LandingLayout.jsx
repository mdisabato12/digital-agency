import { Fragment } from "react";
import { useNavigate } from "react-router-dom";

// LAYOUT 2 di 3 — layout "landing" della Home: hero a tutta sezione con
// immagine di sfondo, pill con logo, titolo e due azioni (Contattaci e
// Scopri). Le sottosezioni passate come `children` restano FRATELLE della
// sezione hero (main > section), come nella versione vanilla.
export default function LandingLayout({
  immagineHero,
  altImmagineHero = "",
  logoHero,
  altLogoHero = "",
  titolo,
  sottotitolo,
  children,
}) {
  const navigate = useNavigate();

  return (
    <Fragment>
      <section id="home-hero" className="sezione sezione-hero">
        <img
          id="home-hero-img"
          src={immagineHero}
          alt={altImmagineHero}
          className="hero-img"
        />

        <div id="home-hero-pill" className="hero-pill">
          <img
            id="home-hero-logo"
            src={logoHero}
            alt={altLogoHero}
            className="hero-logo"
          />
          <div id="home-hero-testo" className="hero-testo">
            <h1 id="home-hero-h1">{titolo}</h1>
            <h3 id="home-hero-h3">{sottotitolo}</h3>
            <div id="home-hero-azioni" className="hero-azioni">
              <button
                id="home-hero-btn1"
                className="hero-btn"
                type="button"
                onClick={() => navigate("/contatti")}
              >
                Contattaci
              </button>
              <a href="#home-portfolio" id="home-hero-btn2" className="hero-btn">
                Scopri
              </a>
            </div>
          </div>
        </div>
      </section>

      {children}
    </Fragment>
  );
}
