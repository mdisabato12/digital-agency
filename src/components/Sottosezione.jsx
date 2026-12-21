import { Link } from "react-router-dom";

// Blocco "sottosezione" riutilizzato da Home e Servizi: immagine a un lato
// e contenuto all'altro, con bottone freccia verso una pagina interna.
// `invertita` aggiunge la classe sottosezione-invertita, `contatti` la
// variante sottosezione-contatti (senza immagine). `children` sono contenuti
// extra dentro .sottosezione-contenuto (es. le feature di Servizi).
// `varianteBottone` aggiunge una classe extra al bottone (es.
// "sottosezione-bottone1" per le sottosezioni della Home).
export default function Sottosezione({
  id,
  invertita = false,
  contatti = false,
  immagine,
  altImmagine = "",
  etichetta,
  titolo,
  tagline,
  dettagli,
  bottone,
  varianteBottone = "",
  children,
}) {
  const classes = ["sottosezione"];
  if (invertita) classes.push("sottosezione-invertita");
  if (contatti) classes.push("sottosezione-contatti");

  return (
    <section id={id} className={classes.join(" ")}>
      {immagine && (
        <div className="sottosezione-media">
          <img
            src={immagine}
            alt={altImmagine}
            className="sottosezione-foto"
          />
        </div>
      )}

      <div className="sottosezione-contenuto">
        {etichetta && (
          <span className="sottosezione-etichetta">{etichetta}</span>
        )}
        <h2 className="sottosezione-titolo">{titolo}</h2>
        {tagline && <p className="sottosezione-tagline">{tagline}</p>}
        {dettagli && <p className="sottosezione-dettagli">{dettagli}</p>}

        {bottone && (
          <div className="sottosezione-azioni">
            <Link
              to={bottone.to}
              className={`sottosezione-bottone${varianteBottone ? ` ${varianteBottone}` : ""}`}
            >
              <span>{bottone.label}</span>
              <span className="sottosezione-freccia" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        )}

        {children}
      </div>
    </section>
  );
}
