import { useEffect, useState } from "react";
import Swal from "sweetalert2";

/**
 * props:
 * - title: string
 * - service: { getAll, post, delete, update?, getById? }
 * - columns: [{ key, label, render? }]
 * - formFields: [{ name, label, type, required, options? }] // type: text, number, date, select
 * - buildPayload?: (form) => any
 */
export default function GenericCrud({ title, service, columns, formFields, buildPayload }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    const init = {};
    formFields.forEach(f => init[f.name] = f.type === "select" ? "" : "");
    setForm(init);
    setEditing(null);
  };

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await service.getAll();
      setItems(Array.isArray(data) ? data : []);
    } catch (e) { console.error(e); Swal.fire("Erreur", "Chargement impossible", "error"); }
    setLoading(false);
  };

  useEffect(() => { resetForm(); load(); /* eslint-disable-next-line */ }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    const payload = buildPayload ? buildPayload(form) : form;
    try {
      if (editing && service.update) {
        await service.update(editing.id, payload);
      } else {
        await service.post(payload);
      }
      resetForm();
      await load();
      Swal.fire("Succès", "Opération réussie", "success");
    } catch (e) { console.error(e); Swal.fire("Erreur", "Opération échouée", "error"); }
  };

  const onDelete = async (id) => {
    const r = await Swal.fire({ title:"Supprimer ?", icon:"warning", showCancelButton:true });
    if (!r.isConfirmed) return;
    try {
      await service.delete(id);
      await load();
      Swal.fire("Supprimé", "", "success");
    } catch (e) { console.error(e); Swal.fire("Erreur", "Suppression échouée", "error"); }
  };

  const onEdit = (row) => {
    if (!service.update) return;
    setEditing(row);
    const next = {};
    formFields.forEach(f => { next[f.name] = row[f.name] ?? ""; });
    setForm(next);
  };

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="m-0">{title}</h2>
        {editing && <button className="btn btn-secondary" onClick={resetForm}>Annuler édition</button>}
      </div>

      <form onSubmit={onSubmit} className="row g-3 mb-4">
        {formFields.map((f) => (
          <div key={f.name} className="col-md-3">
            <label className="form-label">{f.label}</label>
            {f.type === "select" ? (
              <select
                className="form-select"
                value={form[f.name] || ""}
                onChange={(e)=>setForm({...form, [f.name]: e.target.value})}
                required={f.required}
              >
                <option value="">— choisir —</option>
                {(f.options || []).map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            ) : (
              <input
                type={f.type || "text"}
                className="form-control"
                value={form[f.name] || ""}
                onChange={(e)=>setForm({...form, [f.name]: e.target.value})}
                required={f.required}
              />
            )}
          </div>
        ))}
        <div className="col-md-12">
          <button className="btn btn-primary">
            {editing ? "Mettre à jour" : "Enregistrer"}
          </button>
        </div>
      </form>

      {loading ? <p>Chargement…</p> : (
        <div className="table-responsive">
          <table className="table table-striped table-sm align-middle">
            <thead>
              <tr>
                {columns.map(c => <th key={c.key}>{c.label}</th>)}
                <th style={{ width: 140 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map(row => (
                <tr key={row.id}>
                  {columns.map(c => (
                    <td key={c.key}>{c.render ? c.render(row) : row[c.key]}</td>
                  ))}
                  <td>
                    {service.update && (
                      <button className="btn btn-warning btn-sm me-2" onClick={()=>onEdit(row)}>
                        Modifier
                      </button>
                    )}
                    <button className="btn btn-danger btn-sm" onClick={()=>onDelete(row.id)}>
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr><td colSpan={columns.length+1}>Aucune donnée.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
