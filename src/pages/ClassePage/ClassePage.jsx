import GenericCrud from "../../components/genericCrud";
import ClasseService from "../../services/classe-service";

export default function ClassePage(){
  return (
    <GenericCrud
      title="Classes"
      service={ClasseService}
      columns={[{key:"id",label:"#"}, {key:"nom",label:"Nom"}, {key:"niveau",label:"Niveau"}]}
      formFields={[
        { name:"nom", label:"Nom", required:true },
        { name:"niveau", label:"Niveau" },
      ]}
    />
  );
}
