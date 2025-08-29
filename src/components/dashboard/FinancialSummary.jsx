import React from 'react';

export default function FinancialSummary() {
  return (
    <div className="dashboard-card">
      <h3>Résumé Financier</h3>
      <div className="main-figure">12 000 000 Ar</div>
      <p className="subtitle">Collectés ce mois</p>

      <div className="stat-item alert">
        <span>Paiements en retard</span>
        <span>5 élèves (3.5M Ar)</span>
      </div>

      {/* Vous pouvez ajouter une barre de progression ici */}

      <a href="/ecolages" className="card-footer-link">Voir les détails →</a>
    </div>
  );
}