// Hero testuale condiviso dalle pagine interne (Servizi, Team, Portfolio,
// Contatti): etichetta, titolo, sottotitolo e testo dentro .sezione-hero-box.
// `children` finisce dentro il box (es. i bottoni categoria di Servizi).
export default function TextHero({
  id,
  className = "",
  etichetta,
  titolo,
  sottotitolo,
  testo,
  children,
}) {
  const classes = ["sezione-hero", ...className.split(" ")].filter(Boolean);

  return (
    <section
      id={id}
      className={classes.join(" ")}
      aria-labelledby={titolo && id ? `${id}-titolo` : undefined}
    >
      <div className="sezione-hero-box">
        {etichetta && <p className="sezione-hero-etichetta">{etichetta}</p>}
        {titolo && (
          <h1 id={id ? `${id}-titolo` : undefined} className="sezione-hero-titolo">
            {titolo}
          </h1>
        )}
        {sottotitolo && (
          <h2 className="sezione-hero-sottotitolo">{sottotitolo}</h2>
        )}
        {testo && <p className="sezione-hero-testo">{testo}</p>}
        {children}
      </div>
    </section>
  );
}
