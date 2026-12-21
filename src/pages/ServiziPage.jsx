import { useEffect } from "react";
import PageLayout from "../layouts/PageLayout.jsx";
import Sottosezione from "../components/Sottosezione.jsx";
import "../styles/servizi.css";

// I 4 blocchi servizi: stessa struttura, dati diversi.
const BLOCCHI = [
  {
    id: "servizi-blocco-sviluppo",
    immagine: "/img/servizi/servizi-sviluppo-web.webp",
    alt: "Sviluppo Web TechNova",
    titolo: "Sviluppo Web",
    tagline: "Siti, e-commerce e piattaforme web su misura, veloci e affidabili.",
    dettagli:
      "Progettiamo e sviluppiamo siti vetrina, portali aziendali, store online e web app personalizzate. Curiamo prestazioni, sicurezza, accessibilità e ottimizzazione per dispositivi mobili.",
    feature: [
      ["</>", "Siti su misura e web app"],
      ["01", "Prestazioni e sicurezza"],
    ],
    invertita: false,
  },
  {
    id: "servizi-blocco-grafica",
    immagine: "/img/servizi/servizio-brand.webp",
    alt: "Grafica e Brand Identity TechNova",
    titolo: "Grafica e Brand Identity",
    tagline:
      "Un'immagine coerente e riconoscibile, dal logo all'interfaccia del sito.",
    dettagli:
      "Creiamo loghi, palette, tipografie, design system, interfacce UI/UX e materiali grafici per il web e la stampa, dando al tuo brand uno stile credibile e contemporaneo.",
    feature: [
      ["02", "Logo e brand identity"],
      ["UI", "Design system e interfacce"],
    ],
    invertita: true,
  },
  {
    id: "servizi-blocco-marketing",
    immagine: "/img/servizi/servizio-marketing.webp",
    alt: "Digital Marketing TechNova",
    titolo: "Digital Marketing",
    tagline: "Più visibilità, traffico qualificato e contatti concreti.",
    dettagli:
      "Definiamo piani editoriali, ottimizzazione SEO, campagne pubblicitarie su motori di ricerca e social, landing page ad alta conversione e analisi dei risultati.",
    feature: [
      ["03", "SEO e piani editoriali"],
      ["%", "Campagne e conversioni"],
    ],
    invertita: false,
  },
  {
    id: "servizi-blocco-consulenza",
    immagine: "/img/servizi/servizio-consulenza.webp",
    alt: "Consulenza Tecnologica TechNova",
    titolo: "Consulenza Tecnologica",
    tagline: "Le scelte giuste prima ancora di scrivere una riga di codice.",
    dettagli:
      "Ti aiutiamo a valutare strumenti, piattaforme, architetture cloud e flussi digitali, individuando le soluzioni più adatte al tuo budget e pronte a crescere con te.",
    feature: [
      ["04", "Architetture e piattaforme"],
      ["+", "Scalabilità e strategia"],
    ],
    invertita: true,
  },
];

const CATEGORIE = [
  { anchor: "#servizi-blocco-sviluppo", label: "Sviluppo Web" },
  { anchor: "#servizi-blocco-grafica", label: "Grafica e Brand Identity" },
  { anchor: "#servizi-blocco-marketing", label: "Digital Marketing" },
  { anchor: "#servizi-blocco-consulenza", label: "Consulenza Tecnologica" },
];

// Singola voce "icona + testo" dei blocchi servizio.
function FeatureItem({ icona, testo }) {
  return (
    <div className="servizi-blocco-item">
      <span className="servizi-blocco-icona">{icona}</span>
      <span className="servizi-blocco-testo">{testo}</span>
    </div>
  );
}

export default function ServiziPage() {
  useEffect(() => {
    document.title = "Servizi - TechNova Digital Agency";
  }, []);

  return (
    <PageLayout
      id="servizi-hero"
      etichetta="Servizi"
      titolo="Tutto ciò che serve per costruire e far crescere la tua presenza digitale."
      testo="Puoi affidarci un progetto completo oppure partire da un singolo ambito: adattiamo il lavoro ai tuoi obiettivi e alle tue risorse."
      outro={{
        id: "servizi-outro",
        titolo: "Vuoi iniziare un progetto?",
        dettagli:
          "Raccontaci la tua idea o il servizio che ti interessa: ti aiutiamo a definire il percorso più adatto.",
        label: "Contattaci",
        to: "/contatti",
      }}
      heroChildren={
        <nav
          id="servizi-hero-categorie"
          className="servizi-intro-bottoni"
          aria-label="Categorie di servizi"
        >
          {CATEGORIE.map((categoria) => (
            <a key={categoria.anchor} href={categoria.anchor} className="servizi-btn">
              {categoria.label}
            </a>
          ))}
        </nav>
      }
    >
      {BLOCCHI.map((blocco) => (
        <Sottosezione
          key={blocco.id}
          id={blocco.id}
          invertita={blocco.invertita}
          immagine={blocco.immagine}
          altImmagine={blocco.alt}
          titolo={blocco.titolo}
          tagline={blocco.tagline}
          dettagli={blocco.dettagli}
        >
          <div className="servizi-blocco-feature">
            {blocco.feature.map(([icona, testo]) => (
              <FeatureItem key={testo} icona={icona} testo={testo} />
            ))}
          </div>
        </Sottosezione>
      ))}
    </PageLayout>
  );
}
