import { useEffect, useState } from "react";
import KpiCard from "../../components/KpiCard.jsx";
import EleveService from "../../services/eleve-service";
import ClasseService from "../../services/classe-service";
import AnneeService from "../../services/annee-service";
import NoteService from "../../services/note-service";
import AbsenceService from "../../services/absence-service";

export default function DashboardPage() {
  const [kpi, setKpi] = useState({ eleves:0, classes:0, annees:0, notes:0, absences:0 });
  const [lastNotes, setLastNotes] = useState([]);
  const [lastAbsences, setLastAbsences] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const [
          { data: eleves },
          { data: classes },
          { data: annees },
          { data: notes },
          { data: absences }
        ] = await Promise.all([
          EleveService.getAll(),
          ClasseService.getAll(),
          AnneeService.getAll(),
          NoteService.getAll(),
          AbsenceService.getAll(),
        ]);
        setKpi({
          eleves: eleves.length,
          classes: classes.length,
          annees: annees.length,
          notes: notes.length,
          absences: absences.length,
        });
        setLastNotes((notes || []).slice(0, 5));
        setLastAbsences((absences || []).slice(0, 5));
      } catch (e) { console.error(e); }
    })();
  }, []);

  return (
    <div className="container">
      <h2 className="mb-4">Tableau de bord</h2>
      <div className="row g-3 mb-4">
        <div className="col-md-2"><KpiCard title="Élèves" value={kpi.eleves} /></div>
        <div className="col-md-2"><KpiCard title="Classes" value={kpi.classes} /></div>
        <div className="col-md-2"><KpiCard title="Années" value={kpi.annees} /></div>
        <div className="col-md-3"><KpiCard title="Notes" value={kpi.notes} subtitle="Total en base" /></div>
        <div className="col-md-3"><KpiCard title="Absences" value={kpi.absences} subtitle="Total en base" /></div>
      </div>

      <div className="row g-3">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-header">Dernières notes</div>
            <div className="card-body p-0">
              <table className="table table-hover table-sm m-0">
                <thead><tr><th>#</th><th>Élève</th><th>Matière</th><th>Note</th><th>Date</th></tr></thead>
                <tbody>
                  {lastNotes.map(n => (
                    <tr key={n.id}>
                      <td>{n.id}</td>
                      <td>{n?.Inscription?.Eleve?.nom} {n?.Inscription?.Eleve?.prenom}</td>
                      <td>{n?.Matiere?.nom}</td>
                      <td>{n.note}/{n.bareme}</td>
                      <td>{n.date_eval || "-"}</td>
                    </tr>
                  ))}
                  {lastNotes.length===0 && <tr><td colSpan="5">Aucune note.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-header">Dernières absences</div>
            <div className="card-body p-0">
              <table className="table table-hover table-sm m-0">
                <thead><tr><th>#</th><th>Élève</th><th>Date</th><th>Motif</th></tr></thead>
                <tbody>
                  {lastAbsences.map(a => (
                    <tr key={a.id}>
                      <td>{a.id}</td>
                      <td>{a?.Inscription?.Eleve?.nom} {a?.Inscription?.Eleve?.prenom}</td>
                      <td>{a.date_absence || "-"}</td>
                      <td>{a.motif || "-"}</td>
                    </tr>
                  ))}
                  {lastAbsences.length===0 && <tr><td colSpan="4">Aucune absence.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
