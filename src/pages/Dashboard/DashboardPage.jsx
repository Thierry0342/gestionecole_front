// src/pages/Dashboard/DashboardPage.jsx

import Header from "../../components/layout/Header";
import KpiCard from "../../components/KpiCard";
import FinancialSummary from "../../components/dashboard/FinancialSummary";
import AcademicOverview from "../../components/dashboard/AcademicOverview";
import QuickAccess from "../../components/dashboard/QuickAccess";
import Notifications from "../../components/dashboard/Notifications";
import UpcomingEvents from "../../components/dashboard/UpcomingEvents";
import StatsChart from "../../components/dashboard/StatsChart";

import { FaUsers, FaUserCheck, FaUserClock, FaRunning } from 'react-icons/fa';

export default function DashboardPage() {
  // Ici, vous ferez vos appels API pour récupérer toutes les données nécessaires
  const dashboardData = {
    totalEleves: 540,
    presents: 512,
    absents: 28,
    retards: 7,
    // ... autres données pour les autres composants
  };

  return (
    <div className="dashboard-container">
      <Header />

      {/* Rangée 1: Indicateurs Clés */}
      <div className="kpi-cards-grid">
        <KpiCard title="Total Élèves" value={dashboardData.totalEleves} icon={<FaUsers />} color="purple" />
        <KpiCard title="Présents Aujourd'hui" value={dashboardData.presents} icon={<FaUserCheck />} color="green" />
        <KpiCard title="Absents Aujourd'hui" value={dashboardData.absents} icon={<FaUserClock />} color="pink" />
        <KpiCard title="Retards Signalés" value={dashboardData.retards} icon={<FaRunning />} color="orange" />
      </div>

      {/* Rangée 2: Résumés Principaux */}
      <div className="dashboard-grid-row">
        <div className="grid-col-6">
          <FinancialSummary />
        </div>
        <div className="grid-col-6">
          <AcademicOverview />
        </div>
      </div>

      {/* Rangée 3: Actions et Informations */}
      <div className="dashboard-grid-row">
        <div className="grid-col-4">
          <QuickAccess />
        </div>
        <div className="grid-col-4">
          <Notifications />
        </div>
        <div className="grid-col-4">
          <UpcomingEvents />
        </div>
      </div>

      {/* Rangée 4 (Optionnel): Graphiques */}
       <div className="charts-grid" style={{ marginTop: '30px' }}>
          <StatsChart title="Statistique de Retard pour les élèves" type="retard" />
          <StatsChart title="Statistique d'Absence" type="absence" />
      </div>

    </div>
  );
}