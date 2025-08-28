import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">Gestion École</Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#topNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="topNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><NavLink className="nav-link" to="/">Dashboard</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/eleves">Élèves</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/classes">Classes</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/annees">Années</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/inscriptions">Inscriptions</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/ecolages">Écolages</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/absences">Absences</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/notes">Notes</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/matieres">Matières</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/enseignants">Enseignants</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/parents">Parents</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/enseignements">Enseignements</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/eleve-parents">ELEVE PARENT</NavLink></li>
          </ul>

          <div className="d-flex">
            <Link className="btn btn-outline-light btn-sm" to="/auth">Auth</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
