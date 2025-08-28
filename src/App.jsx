import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

// Navbar (change le chemin si besoin)
import Navbar from "./components/navbar/index";

// Pages
import DashboardPage from "./pages/Dashboard/DashboardPage";
import ElevePage from "./pages/ElevePage/ElevePage";
import ClassePage from "./pages/ClassePage/ClassePage";
import AnneePage from "./pages/AnneePage/AnneePage";
import InscriptionPage from "./pages/InscriptionPage/InscriptionPage";
import EcolagePage from "./pages/EcolagePage/EcolagePage";
import AbsencePage from "./pages/AbsencePage/AbsencePage";
import NotePage from "./pages/NotePage/NotePage";
import MatierePage from "./pages/MatierePage/MatierePage";
import EnseignantPage from "./pages/EnseignantPage/EnseignantPage";
import ParentPage from "./pages/ParentPage/ParentPage";
import EnseignementPage from "./pages/EnseignementPage/EnseignementPage";
import NotFoundPage from "./pages/NotFoundPage";

import EleveParentPage from "./pages/EleveParentPage/EleveParentPage";
// CSS/Bootstrap globaux (optionnels)
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./index.css";

function AppRoutes() {
  const location = useLocation();
  // si tu veux la navbar partout, mets toujours false
  const hideNavbar = false || location.pathname === "/auth" ? false : false;

  return (
    <>
      {!hideNavbar && <Navbar />}

      <div className="p-3">
        <Routes>
          {/* Dashboard */}
          <Route path="/" element={<DashboardPage />} />

          {/* Entités */}
          <Route path="/eleves" element={<ElevePage />} />
          <Route path="/classes" element={<ClassePage />} />
          <Route path="/annees" element={<AnneePage />} />
          <Route path="/inscriptions" element={<InscriptionPage />} />
          <Route path="/ecolages" element={<EcolagePage />} />
          <Route path="/absences" element={<AbsencePage />} />
          <Route path="/notes" element={<NotePage />} />
          <Route path="/matieres" element={<MatierePage />} />
          <Route path="/enseignants" element={<EnseignantPage />} />
          <Route path="/parents" element={<ParentPage />} />
          <Route path="/enseignements" element={<EnseignementPage />} />

          <Route path="/eleve-parents" element={<EleveParentPage />} />

          {/* Auth & 404 */}
        
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
