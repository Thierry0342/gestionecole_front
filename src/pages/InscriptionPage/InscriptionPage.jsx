import { useEffect, useState } from "react";
import GenericCrud from "../../components/genericCrud";
import InscriptionService from "../../services/inscription-service";
import EleveService from "../../services/eleve-service";
import ClasseService from "../../services/classe-service";
import AnneeService from "../../services/annee-service";

export default function InscriptionPage(){
  const [eleves, setEleves] = useState([]);
  const [classes, setClasses] = useState([]);
  const [annees, setAnnees] = useState([]);

  useEffect(() => {
    (async () => {
      const [{data:els},{data:cls},{data:ans}] = await Promise.all([
        EleveService.getAll(), ClasseService.getAll(), AnneeService.getAll()
      ]);
      setEleves(els); setClasses(cls); setAnnees(ans);
    })();
  }, []);

  const formFields = [
    { name:"eleve_id", label:"Élève", type:"select", required:true,
      options: eleves.map(e => ({ value:e.id, label:`${e.nom} ${e.prenom}` })) },
    { name:"classe_id", label:"Classe", type:"select", required:true,
      options: classes.map(c => ({ value:c.id, label:c.nom })) },
    { name:"annee_scolaire_id", label:"Année", type:"select", required:true,
      options: annees.map(a => ({ value:a.id, label:a.libelle })) },
    { name:"date_inscription", label:"Date", type:"date" },
  ];

  return (
    <GenericCrud
      title="Inscriptions"
      service={InscriptionService}
      columns={[
        {key:"id",label:"#"},
        {key:"eleve_id",label:"Élève", render:r=>`${r?.Eleve?.nom||""} ${r?.Eleve?.prenom||""}`},
        {key:"classe_id",label:"Classe", render:r=>r?.Classe?.nom},
        {key:"annee_scolaire_id",label:"Année", render:r=>r?.AnneeScolaire?.libelle},
        {key:"date_inscription",label:"Date"},
      ]}
      formFields={formFields}
    />
  );
}
