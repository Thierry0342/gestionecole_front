import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import EleveService from "../../services/eleve-service";
import ParentService from "../../services/parent-service";
import EleveParentService from "../../services/eleveparent-service";

export default function EleveParentPage() {
  // --- états ---
  const [eleves, setEleves] = useState([]);
  const [parents, setParents] = useState([]);
  const [selectedEleveId, setSelectedEleveId] = useState("");
  const [parentsOfEleve, setParentsOfEleve] = useState([]);

  // Form Élève
  const [eleveForm, setEleveForm] = useState({
    nom: "",
    prenom: "",
    date_naissance: "",
    sexe: "M",
  });

  // Form Parent
  const [parentForm, setParentForm] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    email: "",
  });

  // Form Lien
  const [linkForm, setLinkForm] = useState({
    eleve_id: "",
    parent_id: "",
    type_lien: "pere", // pere | mere | tuteur | autre
  });

  // --- chargements initiaux ---
  const loadEleves = async () => {
    const { data } = await EleveService.getAll();
    setEleves(Array.isArray(data) ? data : []);
  };

  const loadParents = async () => {
    const { data } = await ParentService.getAll();
    setParents(Array.isArray(data) ? data : []);
  };

  const loadParentsOfEleve = async (eleveId) => {
    if (!eleveId) {
      setParentsOfEleve([]);
      return;
    }
    try {
      const { data } = await EleveParentService.getParentsByEleve(eleveId);
      // data attendu: liste de liens avec Parent inclus, ex: [{ id, parent_id, type_lien, Parent: {...}}]
      setParentsOfEleve(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
      setParentsOfEleve([]);
    }
  };

  useEffect(() => {
    (async () => {
      await Promise.all([loadEleves(), loadParents()]);
    })();
  }, []);

  useEffect(() => {
    setLinkForm((prev) => ({ ...prev, eleve_id: selectedEleveId || "" }));
    loadParentsOfEleve(selectedEleveId);
  }, [selectedEleveId]);

  // --- handlers Élève ---
  const submitEleve = async (e) => {
    e.preventDefault();
    try {
      await EleveService.post(eleveForm);
      Swal.fire("Succès", "Élève enregistré", "success");
      setEleveForm({ nom: "", prenom: "", date_naissance: "", sexe: "M" });
      await loadEleves();
    } catch (err) {
      console.error(err);
      Swal.fire("Erreur", "Impossible d’ajouter l’élève", "error");
    }
  };

  // --- handlers Parent ---
  const submitParent = async (e) => {
    e.preventDefault();
    try {
      await ParentService.post(parentForm);
      Swal.fire("Succès", "Parent enregistré", "success");
      setParentForm({ nom: "", prenom: "", telephone: "", email: "" });
      await loadParents();
    } catch (err) {
      console.error(err);
      Swal.fire("Erreur", "Impossible d’ajouter le parent", "error");
    }
  };

  // --- handler Link ---
  const submitLink = async (e) => {
    e.preventDefault();
    if (!linkForm.eleve_id || !linkForm.parent_id) {
      Swal.fire("Info", "Choisis un élève et un parent", "info");
      return;
    }
    try {
      await EleveParentService.link(linkForm);
      Swal.fire("Succès", "Lien créé", "success");
      // recharge la liste des parents de l’élève
      await loadParentsOfEleve(linkForm.eleve_id);
      // conserve l’élève sélectionné, réinitialise juste le parent
      setLinkForm((p) => ({ ...p, parent_id: "" }));
    } catch (err) {
      console.error(err);
      Swal.fire("Erreur", "Impossible de créer le lien", "error");
    }
  };

  const unlink = async (linkId) => {
    const r = await Swal.fire({ title: "Supprimer ce lien ?", icon: "warning", showCancelButton: true });
    if (!r.isConfirmed) return;
    try {
      await EleveParentService.unlink(linkId);
      await loadParentsOfEleve(selectedEleveId);
      Swal.fire("Supprimé", "", "success");
    } catch (err) {
      console.error(err);
      Swal.fire("Erreur", "Suppression échouée", "error");
    }
  };

  return (
    <div className="container py-3">
      <h2 className="mb-4">Élève & Parent — Gestion & Association</h2>

      {/* --- FORM CREATION ELEVE + PARENT --- */}
      <div className="row g-4">
        {/* Élève */}
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-header">Créer un élève</div>
            <div className="card-body">
              <form onSubmit={submitEleve} className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Nom</label>
                  <input
                    className="form-control"
                    value={eleveForm.nom}
                    onChange={(e) => setEleveForm({ ...eleveForm, nom: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Prénom</label>
                  <input
                    className="form-control"
                    value={eleveForm.prenom}
                    onChange={(e) => setEleveForm({ ...eleveForm, prenom: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Date de naissance</label>
                  <input
                    type="date"
                    className="form-control"
                    value={eleveForm.date_naissance}
                    onChange={(e) => setEleveForm({ ...eleveForm, date_naissance: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Sexe</label>
                  <select
                    className="form-select"
                    value={eleveForm.sexe}
                    onChange={(e) => setEleveForm({ ...eleveForm, sexe: e.target.value })}
                  >
                    <option value="M">Masculin</option>
                    <option value="F">Féminin</option>
                  </select>
                </div>
                <div className="col-12">
                  <button className="btn btn-primary">Enregistrer l’élève</button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Parent */}
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-header">Créer un parent</div>
            <div className="card-body">
              <form onSubmit={submitParent} className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Nom</label>
                  <input
                    className="form-control"
                    value={parentForm.nom}
                    onChange={(e) => setParentForm({ ...parentForm, nom: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Prénom</label>
                  <input
                    className="form-control"
                    value={parentForm.prenom}
                    onChange={(e) => setParentForm({ ...parentForm, prenom: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Téléphone</label>
                  <input
                    className="form-control"
                    type="tel"
                    value={parentForm.telephone}
                    onChange={(e) => setParentForm({ ...parentForm, telephone: e.target.value })}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Email</label>
                  <input
                    className="form-control"
                    type="email"
                    value={parentForm.email}
                    onChange={(e) => setParentForm({ ...parentForm, email: e.target.value })}
                  />
                </div>
                <div className="col-12">
                  <button className="btn btn-primary">Enregistrer le parent</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* --- ASSOCIER ELEVE ↔ PARENT --- */}
      <div className="card shadow-sm mt-4">
        <div className="card-header">Associer un parent à un élève</div>
        <div className="card-body">
          <form onSubmit={submitLink} className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Élève</label>
              <select
                className="form-select"
                value={selectedEleveId}
                onChange={(e) => setSelectedEleveId(e.target.value)}
                required
              >
                <option value="">— choisir un élève —</option>
                {eleves.map((e) => (
                  <option key={e.id} value={e.id}>
                    #{e.id} — {e.nom} {e.prenom}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Parent</label>
              <select
                className="form-select"
                value={linkForm.parent_id}
                onChange={(e) => setLinkForm({ ...linkForm, parent_id: e.target.value })}
                required
              >
                <option value="">— choisir un parent —</option>
                {parents.map((p) => (
                  <option key={p.id} value={p.id}>
                    #{p.id} — {p.nom} {p.prenom} {p.telephone ? `(${p.telephone})` : ""}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label">Type lien</label>
              <select
                className="form-select"
                value={linkForm.type_lien}
                onChange={(e) => setLinkForm({ ...linkForm, type_lien: e.target.value })}
              >
                <option value="pere">Père</option>
                <option value="mere">Mère</option>
                <option value="tuteur">Tuteur</option>
                <option value="autre">Autre</option>
              </select>
            </div>

            <div className="col-md-1 d-flex align-items-end">
              <button className="btn btn-success w-100" type="submit" disabled={!selectedEleveId}>
                Lier
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* --- LISTE DES PARENTS LIES A L'ELEVE --- */}
      <div className="card shadow-sm mt-3">
        <div className="card-header">
          Parents liés {selectedEleveId ? `— Élève #${selectedEleveId}` : ""}
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-striped table-sm m-0">
              <thead>
                <tr>
                  <th>#Lien</th>
                  <th>Parent</th>
                  <th>Type lien</th>
                  <th style={{ width: 120 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {parentsOfEleve.map((link) => (
                  <tr key={link.id}>
                    <td>{link.id}</td>
                    <td>
                      #{link.parent_id} — {link.Parent?.nom} {link.Parent?.prenom}
                      {link.Parent?.telephone ? ` (${link.Parent.telephone})` : ""}
                    </td>
                    <td>{link.type_lien || "-"}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => unlink(link.id)}
                      >
                        Supprimer le lien
                      </button>
                    </td>
                  </tr>
                ))}
                {parentsOfEleve.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center py-3">
                      {selectedEleveId ? "Aucun parent lié" : "Sélectionne d’abord un élève"}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
