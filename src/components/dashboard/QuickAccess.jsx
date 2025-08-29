import React from 'react';
import { FaPlus, FaUserSlash, FaMoneyBillWave, FaBullhorn } from 'react-icons/fa';

export default function QuickAccess() {
  return (
    <div className="dashboard-card">
      <h3>Accès Rapide</h3>
      <div className="quick-access-buttons">
        <button><FaPlus /> Ajouter un élève</button>
        <button><FaUserSlash /> Enregistrer une absence</button>
        <button><FaMoneyBillWave /> Voir les paiements</button>
        <button><FaBullhorn /> Publier une annonce</button>
      </div>
    </div>
  );
}