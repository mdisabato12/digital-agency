import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { IconaChat } from "./Icons.jsx";

// Riconosce la sezione richiesta dalla frase dell'utente (logica identica
// al vecchio script.js, inclusi i sinonimi riconosciuti).
const trovaSezione = (testo) => {
  const pulito = testo.trim().toLowerCase();

  if (
    pulito.includes("progetti") ||
    pulito.includes("lavori") ||
    pulito.includes("portfolio")
  ) {
    return "portfolio";
  } else if (pulito.includes("servizi") || pulito.includes("quali")) {
    return "servizi";
  } else if (pulito.includes("team") || pulito.includes("chi")) {
    return "team";
  } else if (
    pulito.includes("dove") ||
    pulito.includes("contatti") ||
    pulito.includes("contatt")
  ) {
    return "contatti";
  }
  return "none";
};

const messaggioIniziale = {
  id: 0,
  tipo: "bot",
  benvenuto: true,
};

// Assistente AI floating: era dentro il footer, resta lì.
export default function AiAssistant() {
  const [aperto, setAperto] = useState(false);
  const [messaggi, setMessaggi] = useState([messaggioIniziale]);
  const [input, setInput] = useState("");
  const prossimoId = useRef(1);
  const inputRef = useRef(null);
  const messaggiRef = useRef(null);

  // Mantiene la lista messaggi sempre scrollata all'ultimo elemento
  useEffect(() => {
    if (messaggiRef.current) {
      messaggiRef.current.scrollTop = messaggiRef.current.scrollHeight;
    }
  }, [messaggi]);

  const inviaMessaggio = (event) => {
    event.preventDefault();
    const testo = input.trim();
    if (!testo) return;

    const sezione = trovaSezione(testo);
    const id = prossimoId.current;

    setMessaggi((prev) => [
      ...prev,
      { id, tipo: "user", testo },
      { id: id + 1, tipo: "bot", sezione },
    ]);
    prossimoId.current = id + 2;
    setInput("");
  };

  return (
    <div id="ai-assistant" className="ai-assistant">
      <button
        type="button"
        id="ai-toggle"
        className="ai-toggle"
        aria-label="Apri assistente virtuale"
        aria-expanded={aperto}
        aria-controls="ai-panel"
        onClick={() => {
          setAperto((prev) => {
            if (!prev) inputRef.current?.focus();
            return !prev;
          });
        }}
      >
        <IconaChat />
      </button>

      <div
        id="ai-panel"
        className="ai-panel"
        role="dialog"
        aria-label="Assistente TechNova"
        hidden={!aperto}
      >
        <div className="ai-header">
          <span className="ai-titolo">Assistente TechNova</span>
          <button
            type="button"
            id="ai-close"
            className="ai-close"
            aria-label="Chiudi assistente"
            onClick={() => setAperto(false)}
          >
            ×
          </button>
        </div>

        <div id="ai-messages" className="ai-messages" aria-live="polite" ref={messaggiRef}>
          {messaggi.map((messaggio) => (
            <p key={messaggio.id} className={`ai-msg ai-msg-${messaggio.tipo}`}>
              {messaggio.tipo === "user" ? (
                // Il testo dell'utente è già escaped automaticamente da React
                messaggio.testo
              ) : messaggio.benvenuto ? (
                <>
                  Ciao! Dimmi cosa cerchi (es. <em>progetti</em>, <em>servizi</em>,{" "}
                  <em>team</em> o <em>contatti</em>).
                </>
              ) : messaggio.sezione === "none" ? (
                <>
                  Non ho trovato una sezione esatta. Prova a scrivere{" "}
                  <em>portfolio</em>, <em>servizi</em>, <em>team</em> o{" "}
                  <em>contatti</em>.
                </>
              ) : (
                <>
                  Per trovare ciò che ti serve:{" "}
                  <Link to={`/${messaggio.sezione}`}>
                    Vai a{" "}
                    {messaggio.sezione.charAt(0).toUpperCase() +
                      messaggio.sezione.slice(1)}
                  </Link>
                </>
              )}
            </p>
          ))}
        </div>

        <form id="ai-form" className="ai-form" onSubmit={inviaMessaggio}>
          <input
            type="text"
            id="ai-input"
            className="ai-input"
            placeholder="Scrivi qui la tua richiesta..."
            autoComplete="off"
            required
            value={input}
            onChange={(event) => setInput(event.target.value)}
            ref={inputRef}
          />
          <button type="submit" className="ai-send" aria-label="Invia">
            →
          </button>
        </form>
      </div>
    </div>
  );
}
