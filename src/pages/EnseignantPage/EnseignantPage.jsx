import GenericCrud from "../../components/genericCrud";
import EnseignantService from "../../services/enseignant-service";

export default function EnseignantPage(){
  return (
    <GenericCrud
      title="Enseignants"
      service={EnseignantService}
      columns={[{key:"id",label:"#"}, {key:"nom",label:"Nom"}, {key:"prenom",label:"Prénom"}]}
      formFields={[
        { name:"nom", label:"Nom", required:true },
        { name:"prenom", label:"Prénom", required:true },
      ]}
    />
  );
}
