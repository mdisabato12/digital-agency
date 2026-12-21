import { Outlet } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";

// LAYOUT 1 di 3 — guscio comune a tutte le pagine:
// header in alto, pagina corrente nel mezzo (Outlet), footer con
// pulsanti estratti e assistente AI. Il tema viene dal ThemeContext.
export default function MainLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
