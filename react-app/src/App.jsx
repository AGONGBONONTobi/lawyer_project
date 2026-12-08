import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { LanguageProvider } from "./lib/i18n";
import { ContenuProvider } from "./lib/ContenuContext";
import CookieBanner from "./components/CookieBanner";
import IconSprite from "./components/IconSprite";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Nationalite from "./pages/Nationalite";
import Diagnostic from "./pages/Diagnostic";
import MentionsLegales from "./pages/MentionsLegales";
import Confidentialite from "./pages/Confidentialite";
import Agenda from "./pages/admin/Agenda";
import Connexion from "./pages/admin/Connexion";
import Diagnostics from "./pages/admin/Diagnostics";
import Domaines from "./pages/admin/Domaines";
import PagesLegales from "./pages/admin/PagesLegales";
import Contenu from "./pages/admin/Contenu";
import TableauDeBord from "./pages/admin/TableauDeBord";
import PageIntrouvable from "./pages/PageIntrouvable";
import FiletErreur from "./components/FiletErreur";
import { RequireAuth } from "./pages/admin/AdminLayout";

function App() {
  const { pathname } = useLocation();
  const admin = pathname.startsWith("/admin");
  return (
    <LanguageProvider>
      <ContenuProvider>
      <MotionConfig reducedMotion="user">
        <IconSprite />
        <ScrollToTop />
        {/* La clé réinitialise le filet à chaque changement de page. */}
        <FiletErreur key={pathname} retour={admin ? "/admin/tableau-de-bord" : undefined}>
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nationalite" element={<Nationalite />} />
        <Route path="/diagnostic" element={<Diagnostic />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="/confidentialite" element={<Confidentialite />} />

        {/* Back office — non référencé depuis le site public. */}
        <Route path="/admin/tableau-de-bord" element={<RequireAuth><TableauDeBord /></RequireAuth>} />
        <Route path="/admin/contenu" element={<RequireAuth><Contenu /></RequireAuth>} />
        <Route path="/admin/agenda" element={<RequireAuth><Agenda /></RequireAuth>} />
        <Route path="/admin/diagnostics" element={<RequireAuth><Diagnostics /></RequireAuth>} />
        <Route path="/admin/connexion" element={<Connexion />} />
        <Route
          path="/admin/domaines"
          element={
            <RequireAuth>
              <Domaines />
            </RequireAuth>
          }
        />
        <Route
          path="/admin/pages-legales"
          element={
            <RequireAuth>
              <PagesLegales />
            </RequireAuth>
          }
        />
        <Route path="/admin" element={<Navigate to="/admin/tableau-de-bord" replace />} />
        <Route path="*" element={<PageIntrouvable />} />
      </Routes>
        </FiletErreur>
      <CookieBanner />
    </MotionConfig>
      </ContenuProvider>
    </LanguageProvider>
  );
}

export default App;
