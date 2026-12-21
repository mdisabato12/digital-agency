import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.jsx";
import { Sole, Luna } from "./Icons.jsx";

const NAV_LINKS = [
  { label: "Portfolio", to: "/portfolio" },
  { label: "Team", to: "/team" },
  { label: "Servizi", to: "/servizi" },
];

// Header condiviso da tutte le pagine: logo, burger, menu, CTA e toggle tema.
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { isLight, toggleTheme } = useTheme();

  const chiudiMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <Link to="/" className="header-logo-link" onClick={chiudiMenu}>
        <img
          src="/img/logo-base.webp"
          alt="Logo TechNova"
          className="header-header-logo"
        />
      </Link>

      <button
        id="header-burger"
        className={`header-burger${menuOpen ? " is-open" : ""}`}
        type="button"
        aria-label="Apri o chiudi il menu"
        aria-controls="header-header-navigazione"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div
        id="header-header-navigazione"
        className={`header-header-navigazione${menuOpen ? " is-open" : ""}`}
      >
        <nav id="header-header-nav" className="header-header-menu">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="header-header-link" onClick={chiudiMenu}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                id="header-header-cta"
                className="header-header-cta"
                type="button"
                onClick={() => {
                  chiudiMenu();
                  navigate("/contatti");
                }}
              >
                Contattaci
              </button>
            </li>
          </ul>
        </nav>
      </div>

      <button
        id="header-header-darkbutton"
        className="header-header-theme-btn"
        type="button"
        aria-label="Cambia tema chiaro o scuro"
        title="Cambia tema"
        onClick={toggleTheme}
      >
        {isLight ? <Luna /> : <Sole />}
      </button>
    </header>
  );
}
