import TextHero from "../components/TextHero.jsx";
import Sottosezione from "../components/Sottosezione.jsx";

// LAYOUT 3 di 3 — layout delle pagine interne con hero testuale:
// usato da Servizi, Team, Portfolio e Contatti. Prende l'hero (etichetta,
// titolo, sottotitolo, testo + eventuale `heroChildren` dentro il box),
// il contenuto della pagina come `children` e, facoltativo, il blocco
// finale di invito ai contatti (`outro`).
export default function PageLayout({
  id,
  className = "",
  etichetta,
  titolo,
  sottotitolo,
  testo,
  heroChildren,
  children,
  outro,
}) {
  return (
    <>
      <TextHero
        id={id}
        className={className}
        etichetta={etichetta}
        titolo={titolo}
        sottotitolo={sottotitolo}
        testo={testo}
      >
        {heroChildren}
      </TextHero>

      {children}

      {outro && (
        <Sottosezione
          id={outro.id}
          contatti
          titolo={outro.titolo}
          dettagli={outro.dettagli}
          bottone={{ label: outro.label ?? "Contattaci", to: outro.to ?? "/contatti" }}
        />
      )}
    </>
  );
}
