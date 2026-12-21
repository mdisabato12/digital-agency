import { useEffect, useRef, useState } from "react";
import PageLayout from "../layouts/PageLayout.jsx";
import "../styles/portfolio.css";

// Filtri disponibili: "all" comporta gli altri, come nella logica vanilla.
const FILTRI = [
  { value: "all", label: "Tutti" },
  { value: "web", label: "Web App" },
  { value: "consulenza", label: "Consulenza" },
  { value: "ui-ux", label: "UI/UX" },
];

export default function PortfolioPage() {
  useEffect(() => {
    document.title = "Portfolio - TechNova Digital Agency";
  }, []);

  const [progetti, setProgetti] = useState([]);
  const [filtriAttivi, setFiltriAttivi] = useState(["all"]);
  const [filtriAperti, setFiltriAperti] = useState(false);
  const [caricamento, setCaricamento] = useState(true);
  const [errore, setErrore] = useState(null);
  const filtriRef = useRef(null);

  // Fetch dei progetti con useEffect (al mount della pagina).
  useEffect(() => {
    let attivo = true; // evita setState se il componente è stato smontato

    fetch("/data/progetti.json")
      .then((res) => {
        if (!res.ok) throw new Error("JSON non trovato");
        return res.json();
      })
      .then((data) => {
        if (attivo) setProgetti(data);
      })
      .catch((err) => {
        console.error(err);
        if (attivo) setErrore(err.message);
      })
      .finally(() => {
        if (attivo) setCaricamento(false);
      });

    return () => {
      attivo = false;
    };
  }, []);

  // Stessa logica di filtro del vanilla:
  // - "all" esclude gli altri;
  // - selezionando un filtro si deseleziona "all";
  // - se nessun filtro specifico è attivo torna "all".
  const toggleFiltro = (value) => {
    setFiltriAttivi((prev) => {
      if (value === "all") return ["all"];

      const senzaAll = prev.filter((f) => f !== "all");
      const nuovi = senzaAll.includes(value)
        ? senzaAll.filter((f) => f !== value)
        : [...senzaAll, value];

      return nuovi.length ? nuovi : ["all"];
    });
  };

  // Chiude il pannello filtri cliccando fuori (comportamento del vanilla)
  useEffect(() => {
    if (!filtriAperti) return;

    const chiudiFuori = (event) => {
      if (filtriRef.current && !filtriRef.current.contains(event.target)) {
        setFiltriAperti(false);
      }
    };

    document.addEventListener("click", chiudiFuori);
    return () => document.removeEventListener("click", chiudiFuori);
  }, [filtriAperti]);

  const progettiVisibili = progetti.filter(
    (progetto) =>
      filtriAttivi.includes("all") ||
      progetto.categories.some((categoria) => filtriAttivi.includes(categoria)),
  );

  return (
    <PageLayout
      id="portfolio-head"
      etichetta="Case study & progetti"
      titolo="Il nostro portfolio"
      sottotitolo="Alcuni dei progetti su cui abbiamo lavorato"
      testo="Dallo sviluppo app web alla consulenza: soluzioni digitali progettate su misura per far crescere il tuo business."
      outro={{
        id: "portfolio-outro",
        titolo: "Se sei interessato, contattaci",
        dettagli:
          "Siamo disponibili per qualsiasi tua esigenza, non esitare a contattarci per informazioni.",
        label: "Contattaci",
        to: "/contatti",
      }}
    >
      <section
        id="portfolio-lavori"
        className="portfolio-lavori"
        aria-labelledby="portfolio-lavori-titolo"
      >
        <div
          id="portfolio-filters"
          ref={filtriRef}
          className={`filtri${filtriAperti ? " is-open" : ""}`}
          role="group"
          aria-label="Filtra progetti"
        >
          <div className="portfolio-lavori-header">
            <h2 id="portfolio-lavori-titolo" className="portfolio-lavori-titolo">
              I nostri lavori
            </h2>
            <p className="portfolio-lavori-sottotitolo">
              Filtra i progetti per area di competenza ed esplora le
              realizzazioni.
            </p>
          </div>
          <button
            type="button"
            className={`filtri-burger${filtriAperti ? " is-open" : ""}`}
            id="portfolio-filters-burger"
            aria-label="Mostra filtri"
            aria-expanded={filtriAperti}
            onClick={() => setFiltriAperti((prev) => !prev)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <div id="portfolio-filters-panel" className="filtri-panel">
            {FILTRI.map((filtro) => (
              <label key={filtro.value} className="filtro-item">
                <input
                  type="checkbox"
                  className="filtro-checkbox"
                  value={filtro.value}
                  checked={filtriAttivi.includes(filtro.value)}
                  onChange={() => toggleFiltro(filtro.value)}
                />
                <span>{filtro.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div id="portfolio-body" className="griglia">
          {caricamento && (
            <p className="portfolio-lavori-sottotitolo">Caricamento dei progetti...</p>
          )}
          {errore && !caricamento && (
            <p className="portfolio-lavori-sottotitolo">
              Non è stato possibile caricare i progetti. Riprova più tardi.
            </p>
          )}
          {progettiVisibili.map((progetto) => (
            <div
              key={progetto.id}
              className="portfolio-body-card"
              {...Object.fromEntries(
                progetto.categories.map((categoria) => [`data-${categoria}`, "true"]),
              )}
            >
              {/* L'SVG arriva dal JSON: gli aggiungiamo la classe qui,
                  come faceva il vecchio portfolio.js. Il wrapper ha
                  display:contents per non alterare la griglia della card. */}
              <div
                style={{ display: "contents" }}
                dangerouslySetInnerHTML={{
                  __html: progetto.svg.replace(
                    "<svg ",
                    '<svg class="portfolio-body-imgcard" ',
                  ),
                }}
              />
              <h3 className="portfolio-body-titlecard">{progetto.title}</h3>
              <p className="portfolio-body-textcard">{progetto.description}</p>
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
