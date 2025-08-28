import GenericCrud from "../../components/genericCrud";
import ParentService from "../../services/parent-service";

export default function ParentPage(){
  return (
    <GenericCrud
      title="Parents"
      service={ParentService}
      columns={[
        {key:"id",label:"#"},
        {key:"nom",label:"Nom"},
        {key:"prenom",label:"Prénom"},
        {key:"telephone",label:"Téléphone"},
      ]}
      formFields={[
        { name:"nom", label:"Nom", required:true },
        { name:"prenom", label:"Prénom", required:true },
        { name:"telephone", label:"Téléphone" },
      ]}
    />
  );
}
