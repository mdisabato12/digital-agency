import { useEffect, useState } from "react";
import PageLayout from "../layouts/PageLayout.jsx";
import "../styles/team.css";

// Singolo badge delle competenze.
function Badge({ children }) {
  return <span className="team-body-badge">{children}</span>;
}

// Lista di badge, riusata sia nelle card sia nel dettaglio.
function BadgeList({ items, className }) {
  return (
    <div className={className}>
      {items.map((label) => (
        <Badge key={label}>{label}</Badge>
      ))}
    </div>
  );
}

export default function TeamPage() {
  useEffect(() => {
    document.title = "Team - TechNova Digital Agency";
  }, []);

  const [membri, setMembri] = useState([]);
  const [selezionato, setSelezionato] = useState(0);
  const [caricamento, setCaricamento] = useState(true);
  const [errore, setErrore] = useState(null);

  // Fetch dei dati del team con useEffect (al mount della pagina).
  useEffect(() => {
    let attivo = true; // evita setState se il componente è stato smontato

    fetch("/data/team.json")
      .then((res) => {
        if (!res.ok) throw new Error("JSON non trovato");
        return res.json();
      })
      .then((data) => {
        if (attivo) setMembri(data);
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

  // `selezionato` parte da 0: quando arrivano i membri la prima card è
  // già selezionata, come nel vanilla (selectMember(0)).

  const membroAttivo = membri[selezionato];

  return (
    <PageLayout
      id="team-head"
      etichetta="Persone & competenze"
      titolo="Il nostro team"
      sottotitolo="Chi lavora ai progetti TechNova"
      testo="Sviluppo, design, strategia e consulenza uniti per trasformare le idee in prodotti digitali concreti."
      outro={{
        id: "team-outro",
        titolo: "Se sei interessato contattaci",
        dettagli:
          "Siamo disponibili per qualsiasi tua esigenza, non esitare a contattarci per informazioni.",
        label: "Contattaci",
        to: "/contatti",
      }}
    >
      <section id="team-body" aria-label="Membri del team e dettagli">
        <div id="team-body-list" className="team-body-list">
          {caricamento && <p className="team-body-textcard">Caricamento del team...</p>}
          {errore && !caricamento && (
            <p className="team-body-textcard">
              Non è stato possibile caricare i dati del team. Riprova più tardi.
            </p>
          )}
          {membri.map((membro, index) => (
            <div
              key={membro.id}
              className={`team-body-card${index === selezionato ? " is-selected" : ""}`}
              onClick={() => setSelezionato(index)}
            >
              <div className="team-body-card-main">
                <div className="team-body-avatar">{membro.initials}</div>
                <div>
                  <span className="team-body-role">{membro.role}</span>
                  <h3 className="team-body-titlecard">{membro.name}</h3>
                  <p className="team-body-textcard">{membro.shortBio}</p>
                </div>
              </div>
              <BadgeList items={membro.badges} className="team-body-badges" />
            </div>
          ))}
        </div>

        <aside id="team-body-detail" className="team-body-detail" aria-live="polite">
          {membroAttivo && (
            <>
              <div className="team-body-detail-header">
                <div className="team-body-detail-avatar">{membroAttivo.initials}</div>
                <div>
                  <span className="team-body-role">{membroAttivo.role}</span>
                  <h3 className="team-body-detail-title">{membroAttivo.name}</h3>
                </div>
              </div>

              <p className="team-body-detail-bio">
                {membroAttivo.bio || membroAttivo.shortBio}
              </p>

              <div className="team-body-detail-meta">
                <p>Email: {membroAttivo.email}</p>
                <p>Sede: {membroAttivo.location}</p>
              </div>

              <BadgeList
                items={membroAttivo.badges}
                className="team-body-detail-badges"
              />
            </>
          )}
        </aside>
      </section>
    </PageLayout>
  );
}
