import GenericCrud from "../../components/genericCrud";
import NoteService from "../../services/note-service";

export default function NotePage() {
  return (
    <GenericCrud
      title="Notes"
      service={NoteService}
      columns={[
        { key: "id", label: "#" },
        { key: "inscription_id", label: "Inscription" },
        { key: "matiere_id", label: "Matière" },
        { key: "note", label: "Note" },
        { key: "bareme", label: "Barème" },
        { key: "coefficient", label: "Coef" },
        { key: "date_eval", label: "Date évaluation" },
      ]}
      formFields={[
        { name: "inscription_id", label: "Inscription", required: true },
        { name: "matiere_id", label: "Matière", required: true },
        { name: "note", label: "Note", type: "number", step: "0.1", required: true },
        { name: "bareme", label: "Barème", type: "number", step: "1" },
        { name: "coefficient", label: "Coef", type: "number", defaultValue: 1 },
        { name: "date_eval", label: "Date évaluation", type: "date" },
      ]}
    />
  );
}
