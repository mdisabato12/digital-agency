import { useEffect, useRef, useState } from "react";
import "../styles/contatti.css";

// Dati del form: servizi selezionabili e tipologie di progetto per ciascuno
// (stessi dati del vecchio contatti.js).
const SERVIZI = [
  { id: "contatti-servizio-sviluppo-web", value: "sviluppo-web", label: "Sviluppo Web" },
  { id: "contatti-servizio-grafica", value: "grafica", label: "Grafica" },
  { id: "contatti-servizio-digital-marketing", value: "digital-marketing", label: "Digital Marketing" },
  { id: "contatti-servizio-consulenza-tecnologica", value: "consulenza-tecnologica", label: "Consulenza Tecnologica" },
];

const TIPOLOGIE = {
  "sviluppo-web": [
    "Sito aziendale",
    "E-commerce",
    "Landing Page",
    "Web App",
    "Restyling sito web",
  ],
  grafica: [
    "Logo",
    "Brand Identity",
    "Grafica pubblicitaria",
    "Materiale promozionale",
    "UI/UX Design",
  ],
  "digital-marketing": [
    "Social Media Management",
    "SEO",
    "Google Ads",
    "Campagne pubblicitarie",
    "Content Marketing",
  ],
  "consulenza-tecnologica": [
    "Consulenza IT",
    "Sicurezza informatica",
    "Infrastrutture digitali",
    "Ottimizzazione dei processi",
    "Trasformazione digitale",
  ],
};

const NOMI_SERVIZI = {
  "sviluppo-web": "Sviluppo Web",
  grafica: "Grafica",
  "digital-marketing": "Digital Marketing",
  "consulenza-tecnologica": "Consulenza Tecnologica",
};

const FORM_INIZIALE = {
  nome: "",
  email: "",
  azienda: "",
  servizio: "",
  // Le tipologie selezionate vengono ricordate per ogni servizio,
  // come nel JS vanilla (selezioniPrecedenti[dataset.servizio]).
  tipologie: {},
  budget: "",
  messaggio: "",
  privacy: false,
};

const FEEDBACK_INIZIALE = { testo: "", visibile: false, errore: false };

export default function ContattiPage() {
  useEffect(() => {
    document.title = "Contatti - TechNova Digital Agency";
  }, []);

  // Stato del form: un unico oggetto aggiornato sempre con
  // setForm(prev => ({ ...prev, ... })).
  const [form, setForm] = useState(FORM_INIZIALE);
  // Stato invio: "idle" | "loading" | "success"
  const [statoInvio, setStatoInvio] = useState("idle");
  const [feedback, setFeedback] = useState(FEEDBACK_INIZIALE);
  const primoServizioRef = useRef(null);

  const aggiornaCampo = (campo, valore) => {
    setForm((prev) => ({ ...prev, [campo]: valore }));
    // Ogni modifica svuota il feedback, come il listener "input" vanilla
    setFeedback(FEEDBACK_INIZIALE);
  };

  const aggiornaTipologia = (servizio, valore) => {
    setForm((prev) => ({
      ...prev,
      tipologie: { ...prev.tipologie, [servizio]: valore },
    }));
    setFeedback(FEEDBACK_INIZIALE);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Verifica selezione servizi (mantiene il messaggio custom del vanilla)
    if (!form.servizio) {
      setFeedback({ testo: "Seleziona almeno un servizio.", visibile: false, errore: true });
      primoServizioRef.current?.focus();
      return;
    }

    // Evita invii multipli
    if (statoInvio !== "idle") return;

    // Animazione: caricamento -> completato -> ripristino del modulo
    setStatoInvio("loading");
    setFeedback(FEEDBACK_INIZIALE);

    window.setTimeout(() => {
      setStatoInvio("success");
      setFeedback({
        testo: "Grazie! Il modulo è stato compilato correttamente.",
        visibile: true,
        errore: false,
      });

      window.setTimeout(() => {
        setForm(FORM_INIZIALE);
        setStatoInvio("idle");
        setFeedback(FEEDBACK_INIZIALE);
      }, 2500);
    }, 1200);
  };

  return (
    <>
      {/* CONTATTI: titolo + form in un'unica vista. Lo sfondo di <main> si vede
          attraverso il velo della sezione. Stili in contatti.css. */}
      <section
        id="contatti-body"
        className="sezione sezione-hero sezione-testata contatti-body"
      >
        <div id="contatti-body-head" className="sezione-hero-box">
          <h1 id="contatti-head-h1" className="sezione-hero-titolo">
            Parliamo del tuo progetto
          </h1>
          <p id="contatti-head-p" className="sezione-hero-testo">
            Hai un'idea da realizzare o vuoi far crescere la tua attività?
            Raccontaci il tuo progetto. Il nostro team è pronto ad aiutarti a
            trovare la soluzione digitale più adatta alle tue esigenze.
          </p>
        </div>

        <div id="contatti-body-box" className="contatti-box">
          <form id="contatti-form" action="#" method="post" onSubmit={handleSubmit}>
            {/* INFORMAZIONI PERSONALI */}
            <fieldset id="contatti-form-personali" className="contatti-form-group">
              <legend>Informazioni personali</legend>

              <label htmlFor="contatti-nome">Nome e Cognome *</label>
              <input
                type="text"
                id="contatti-nome"
                name="nome"
                placeholder="Inserisci nome e cognome"
                autoComplete="name"
                required
                value={form.nome}
                onChange={(event) => aggiornaCampo("nome", event.target.value)}
              />

              <label htmlFor="contatti-email">Email *</label>
              <input
                type="email"
                id="contatti-email"
                name="email"
                placeholder="nome@esempio.it"
                autoComplete="email"
                required
                value={form.email}
                onChange={(event) => aggiornaCampo("email", event.target.value)}
              />

              <label htmlFor="contatti-azienda">Azienda / Sito Web</label>
              <input
                type="text"
                id="contatti-azienda"
                name="azienda"
                placeholder="Nome azienda o indirizzo del sito"
                value={form.azienda}
                onChange={(event) => aggiornaCampo("azienda", event.target.value)}
              />
            </fieldset>

            {/* SCELTA SERVIZI */}
            <fieldset id="contatti-form-scelta" className="contatti-form-group">
              <legend>Quali servizi ti interessano?</legend>

              <p className="contatti-form-description">
                Seleziona un servizio per visualizzare le tipologie di progetto
                disponibili.
              </p>

              <div id="contatti-servizi">
                {SERVIZI.map((servizio, index) => (
                  <label key={servizio.id} htmlFor={servizio.id}>
                    <input
                      type="radio"
                      id={servizio.id}
                      name="servizi"
                      value={servizio.value}
                      required={index === 0}
                      checked={form.servizio === servizio.value}
                      onChange={() => aggiornaCampo("servizio", servizio.value)}
                      ref={index === 0 ? primoServizioRef : undefined}
                    />
                    {servizio.label}
                  </label>
                ))}
              </div>

              {/* TIPOLOGIA PROGETTO (contenitore dinamico) */}
              <label>Tipologia di progetto</label>
              <div id="contatti-tipo-progetto" aria-live="polite">
                {form.servizio ? (
                  <div className="contatti-tipo-group">
                    <label>
                      Tipologia di progetto - {NOMI_SERVIZI[form.servizio]}
                    </label>
                    <select
                      name="tipologie[]"
                      data-servizio={form.servizio}
                      required
                      value={form.tipologie[form.servizio] ?? ""}
                      onChange={(event) =>
                        aggiornaTipologia(form.servizio, event.target.value)
                      }
                    >
                      <option value="" disabled>
                        Seleziona una tipologia
                      </option>
                      {TIPOLOGIE[form.servizio].map((tipologia) => (
                        <option key={tipologia} value={tipologia}>
                          {tipologia}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <p>Seleziona prima un servizio.</p>
                )}
              </div>
            </fieldset>

            {/* BUDGET */}
            <fieldset id="contatti-form-fascia" className="contatti-form-group">
              <legend>Budget indicativo</legend>

              <label htmlFor="contatti-budget">Qual è il tuo budget?</label>

              <select
                id="contatti-budget"
                name="budget"
                value={form.budget}
                onChange={(event) => aggiornaCampo("budget", event.target.value)}
              >
                <option value="" disabled>
                  Seleziona una fascia di budget
                </option>
                <option value="meno-5000">Meno di 5.000 €</option>
                <option value="5000-15000">5.000 € - 15.000 €</option>
                <option value="15000-30000">15.000 € - 30.000 €</option>
                <option value="oltre-30000">Oltre 30.000 €</option>
                <option value="da-definire">Non lo so ancora</option>
              </select>
            </fieldset>

            {/* MESSAGGIO */}
            <fieldset id="contatti-form-idea" className="contatti-form-group">
              <legend>Raccontaci la tua idea</legend>

              <label htmlFor="contatti-messaggio">Messaggio *</label>
              <textarea
                id="contatti-messaggio"
                name="messaggio"
                placeholder="Descrivi il tuo progetto, le tue esigenze e i tuoi obiettivi..."
                rows="6"
                required
                value={form.messaggio}
                onChange={(event) => aggiornaCampo("messaggio", event.target.value)}
              ></textarea>
            </fieldset>

            {/* PRIVACY */}
            <div id="contatti-privacy">
              <input
                type="checkbox"
                id="contatti-privacy-check"
                name="privacy"
                required
                checked={form.privacy}
                onChange={(event) => aggiornaCampo("privacy", event.target.checked)}
              />
              <label htmlFor="contatti-privacy-check">
                Dichiaro di aver letto e accettato l'informativa sulla privacy e
                acconsento al trattamento dei miei dati personali. *
              </label>
            </div>

            {/* PULSANTE INVIO */}
            <button
              type="submit"
              id="contatti-submit"
              className={`sottosezione-bottone${statoInvio === "loading" ? " is-loading" : ""}${statoInvio === "success" ? " is-success" : ""}`}
              disabled={statoInvio !== "idle"}
            >
              {statoInvio === "loading"
                ? "Elaborazione..."
                : statoInvio === "success"
                  ? "Completato ✓"
                  : "Invia richiesta"}
            </button>

            {/* FEEDBACK */}
            <p
              id="contatti-feedback"
              role="status"
              aria-live="polite"
              className={`${feedback.errore ? "is-error" : ""}${feedback.visibile ? " is-visible" : ""}`.trim()}
            >
              {feedback.testo}
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
