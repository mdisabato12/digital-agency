import { IconaEsterna } from "./Icons.jsx";

// Pulsanti estratti dal footer: nel sito vanilla erano blocchi di markup
// ripetuti a mano, qui diventano componenti riutilizzabili.

// Link esterno con icona (colonna "Link esterni")
export function FooterExternalLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="footer-link footer-link-esterno"
    >
      <span>{children}</span>
      <IconaEsterna />
    </a>
  );
}

// Link social circolare con icona (colonna "Social")
export function FooterSocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="footer-social-link"
      aria-label={label}
    >
      {children}
    </a>
  );
}

// Bottone "torna su" presente nel footer di ogni pagina
export function BackToTop() {
  const tornaSu = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <a
      href="#"
      id="footer-ritorno"
      className="ritorno-bottone"
      aria-label="Torna all'inizio della pagina"
      onClick={tornaSu}
    >
      <span id="footer-ritorno-icona" className="ritorno-icona" aria-hidden="true">
        ↑
      </span>
    </a>
  );
}
