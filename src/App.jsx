import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/layout/Layout";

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
import EleveParentPage from "./pages/EleveParentPage/EleveParentPage";
import NotFoundPage from "./pages/NotFoundPage";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/*
          Toutes les routes à l'intérieur de ce Layout
          partageront les mêmes composants d'interface (ex: Navbar).
        */}
        <Route element={<Layout />}>
          <Route path="/" element={<DashboardPage />} />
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
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}