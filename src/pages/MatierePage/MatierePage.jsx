import GenericCrud from "../../components/genericCrud";
import MatiereService from "../../services/matiere-service";

export default function MatierePage() {
  return (
    <GenericCrud
      title="Matières"
      service={MatiereService}
      columns={[
        { key: "id", label: "#" },
        { key: "nom", label: "Nom" },
        { key: "coefficient", label: "Coefficient" },
      ]}
      formFields={[
        { name: "nom", label: "Nom", required: true, placeholder: "ex: Maths" },
        { 
          name: "coefficient", 
          label: "Coefficient", 
          type: "number", 
          step: "0.1", 
          min: "0", 
          required: true, 
          defaultValue: 1 
        },
      ]}
    />
  );
}
