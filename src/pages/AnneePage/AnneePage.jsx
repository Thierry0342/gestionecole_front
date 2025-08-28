import GenericCrud from "../../components/genericCrud";
import AnneeService from "../../services/annee-service";

export default function AnneePage() {
  return (
    <GenericCrud
      title="Années scolaires"
      service={AnneeService}
      columns={[
        { key: "id", label: "#" },
        { key: "code", label: "Code" },              // ex: 2024-2025
        { key: "date_debut", label: "Début" },       // YYYY-MM-DD
        { key: "date_fin", label: "Fin" },           // YYYY-MM-DD
        { key: "actif", label: "Actif" },            // true/false
      ]}
      formFields={[
        { name: "code", label: "Code", required: true, placeholder: "ex: 2024-2025" },
        { name: "date_debut", label: "Date de début", type: "date" },
        { name: "date_fin", label: "Date de fin", type: "date" },
        { name: "actif", label: "Actif", type: "checkbox", defaultValue: true },
      ]}
    />
  );
}
