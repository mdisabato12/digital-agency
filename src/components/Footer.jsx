import { Link } from "react-router-dom";
import {
  FooterExternalLink,
  FooterSocialLink,
  BackToTop,
} from "./FooterButtons.jsx";
import AiAssistant from "./AiAssistant.jsx";
import {
  IconaFacebook,
  IconaInstagram,
  IconaYoutube,
  IconaGithub,
} from "./Icons.jsx";

// Dati del footer: una sola fonte per tutte le pagine.
const ESPLORA = [
  { label: "Home", to: "/" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Team", to: "/team" },
  { label: "Servizi", to: "/servizi" },
  { label: "Contatti", to: "/contatti" },
];

const LINK_ESTERNI = [
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "X / Twitter", href: "https://x.com" },
  { label: "Documentazione Web", href: "https://developer.mozilla.org" },
];

const SOCIAL = [
  { label: "Facebook", href: "https://www.facebook.com", icona: <IconaFacebook /> },
  { label: "Instagram", href: "https://www.instagram.com", icona: <IconaInstagram /> },
  { label: "YouTube", href: "https://www.youtube.com", icona: <IconaYoutube /> },
  { label: "GitHub", href: "https://github.com", icona: <IconaGithub /> },
];

// Footer identico su tutte le pagine, con pulsanti estratti
// (FooterExternalLink, FooterSocialLink, BackToTop) e assistente AI.
export default function Footer() {
  return (
    <footer id="footer-footer" className="site-footer">
      <div className="footer-contenitore">
        <div className="footer-brand">
          <Link to="/" className="footer-logo-link">
            <img
              src="/img/logo-base.webp"
              alt="Logo TechNova"
              className="footer-logo"
            />
          </Link>
          <p className="footer-descrizione">
            Soluzioni digitali su misura, interfacce curate e software pensato
            per far crescere il tuo progetto.
          </p>
        </div>

        <nav className="footer-colonna" aria-label="Navigazione principale">
          <h3 className="footer-titolo">Esplora</h3>
          <ul className="footer-lista">
            {ESPLORA.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="footer-link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-colonna">
          <h3 className="footer-titolo">Link esterni</h3>
          <ul className="footer-lista">
            {LINK_ESTERNI.map((link) => (
              <li key={link.label}>
                <FooterExternalLink href={link.href}>{link.label}</FooterExternalLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-colonna">
          <h3 className="footer-titolo">Social</h3>
          <div id="footer-footer-social" className="footer-social">
            {SOCIAL.map((social) => (
              <FooterSocialLink
                key={social.label}
                href={social.href}
                label={social.label}
              >
                {social.icona}
              </FooterSocialLink>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-base">
        <div id="footer-footer-copyright" className="footer-copyright">
          <p>&copy; 2026 TechNova Digital Agency. Tutti i diritti riservati.</p>
        </div>
      </div>

      <BackToTop />

      <AiAssistant />
    </footer>
  );
}
