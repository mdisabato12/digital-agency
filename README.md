# TechNova Digital Agency — versione React

Realizzazione di un sito web React relativo ad una agenzia digitale.

Conversione del sito vanilla JS (`LAST_LAST_REFACTORING`) in un progetto
**Vite + React 19 (JavaScript)** con `react-router-dom`. Classi, CSS e
struttura del DOM restano quelli originali: solo la logica è stata
trasformata in componenti React.

## Avvio

```bash
npm install
npm run dev      # server di sviluppo (http://localhost:5173)
npm run build    # build di produzione in dist/
npm run preview  # anteprima della build
```

## Struttura

```
src/
├── main.jsx              # entry: BrowserRouter + ThemeProvider + App
├── App.jsx               # rotte + ScrollToTop
├── context/
│   └── ThemeContext.jsx  # light/dark con useContext (niente localStorage)
├── layouts/              # i 3 layout
│   ├── MainLayout.jsx    #   1. guscio comune: Header + Outlet + Footer
│   ├── LandingLayout.jsx #   2. landing della Home (hero a immagine)
│   └── PageLayout.jsx    #   3. pagine interne (hero testuale + outro)
├── components/
│   ├── Header.jsx        # burger, menu, CTA "Contattaci", toggle tema
│   ├── Footer.jsx        # footer unico, dati centralizzati
│   ├── FooterButtons.jsx # pulsanti estratti: FooterExternalLink,
│   │                     #   FooterSocialLink, BackToTop
│   ├── AiAssistant.jsx   # assistente AI floating (stato con useState)
│   ├── TextHero.jsx      # hero testuale (servizi/team/portfolio)
│   ├── Sottosezione.jsx  # blocco media+contenuto riusato da Home e Servizi
│   └── Icons.jsx         # SVG (sole/luna, social, chat, link esterno)
├── pages/
│   ├── HomePage.jsx      # /  (LandingLayout)
│   ├── ServiziPage.jsx   # /servizi    (PageLayout)
│   ├── ContattiPage.jsx  # /contatti   (form: useState oggetto + ...prev)
│   ├── TeamPage.jsx      # /team       (fetch team.json in useEffect)
│   └── PortfolioPage.jsx # /portfolio  (fetch progetti.json in useEffect)
└── styles/               # CSS originali, copiati senza modifiche
    ├── style.css         #   (importa light.css e ai.css via @import)
    ├── light.css, ai.css
    └── index|servizi|contatti|team|portfolio.css
```

Dati e immagini sono in `public/` (`public/img`, `public/data`) e vengono
serviti dal root: i vecchi percorsi `./public/img/...` diventano `/img/...`
e i fetch usano `/data/team.json` e `/data/progetti.json`.

## scelte principali

- **Tema chiaro/scuro**: `ThemeContext` + hook `useTheme()`. Il tema di
  default è scuro. L'effetto in `ThemeProvider` replica `applyLightTheme()`
  (classe `light-mode` sul body, sfondi alternati delle sezioni, colore del
  pannello nav mobile) e si riapplica anche al cambio di rotta.
- **Fetch**: `useEffect` con flag `attivo` per evitare `setState` dopo lo
  smontaggio; stati `caricamento`/`errore` per feedback minimi.
- **Form contatti**: un unico `useState` a oggetto aggiornato con
  `setForm(prev => ({ ...prev, ... }))`; le tipologie selezionate sono
  ricordate per servizio (`form.tipologie`), come nel JS vanilla. L'invio
  mantiene le animazioni `is-loading` → `is-success` con `setTimeout`.
- **Routing**: le 5 pagine HTML diventano rotte SPA; i link di header,
  footer e assistente usano `Link`/`useNavigate`. Il titolo di ogni pagina
  è impostato con `document.title` (come i `<title>` originali).
- **SVG dei progetti**: arrivano come stringhe dal JSON; la classe
  `portfolio-body-imgcard` viene aggiunta alla stringa (come faceva
  `portfolio.js`) e il wrapper usa `display: contents` per non alterare la
  griglia della card.

Nota: il CSS è importato tutto a livello globale (`main.jsx` + ogni pagina);
in una SPA i fogli di pagina restano caricati dopo la prima visita, senza
conflitti perché i selettori sono prefissati per pagina come nell'originale.
