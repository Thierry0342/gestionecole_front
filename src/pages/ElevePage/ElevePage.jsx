import GenericCrud from "../../components/genericCrud";
import EleveService from "../../services/eleve-service.jsx";


export default function ElevePage(){
  return (
    <GenericCrud
      title="Élèves"
      service={EleveService}
      columns={[
        { key:"id", label:"#"},
        { key:"nom", label:"Nom"},
        { key:"prenom", label:"Prénom"},
        { key:"date_naissance", label:"Naissance"},
        { key:"sexe", label:"Sexe"},
      ]}
      formFields={[
        { name:"nom", label:"Nom", required:true },
        { name:"prenom", label:"Prénom", required:true },
        { name:"date_naissance", label:"Date de naissance", type:"date", required:true },
        { name:"sexe", label:"Sexe", type:"select", options:[{value:"M",label:"Masculin"},{value:"F",label:"Féminin"}] },
      ]}
    />
  );
}
