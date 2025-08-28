import { useEffect, useState } from "react";
import GenericCrud from "../../components/genericCrud";
import EnseignementService from "../../services/enseignement-service";
import EnseignantService from "../../services/enseignant-service";
import MatiereService from "../../services/matiere-service";
import ClasseService from "../../services/classe-service";
import AnneeService from "../../services/annee-service";

export default function EnseignementPage(){
  const [ens, setEns] = useState([]);
  const [mats, setMats] = useState([]);
  const [classes, setClasses] = useState([]);
  const [annees, setAnnees] = useState([]);

  useEffect(()=>{ (async ()=>{
    const [{data:e},{data:m},{data:c},{data:a}] = await Promise.all([
      EnseignantService.getAll(), MatiereService.getAll(), ClasseService.getAll(), AnneeService.getAll()
    ]);
    setEns(e); setMats(m); setClasses(c); setAnnees(a);
  })(); }, []);

  return (
    <GenericCrud
      title="Enseignements"
      service={EnseignementService}
      columns={[
        {key:"id",label:"#"},
        {key:"enseignant_id",label:"Enseignant", render:r=>`${r?.Enseignant?.nom||""} ${r?.Enseignant?.prenom||""}`},
        {key:"matiere_id",label:"Matière", render:r=>r?.Matiere?.nom},
        {key:"classe_id",label:"Classe", render:r=>r?.Classe?.nom},
        {key:"annee_scolaire_id",label:"Année", render:r=>r?.AnneeScolaire?.libelle},
      ]}
      formFields={[
        { name:"enseignant_id", label:"Enseignant", type:"select", required:true,
          options: ens.map(x=>({value:x.id, label:`${x.nom} ${x.prenom}`})) },
        { name:"matiere_id", label:"Matière", type:"select", required:true,
          options: mats.map(x=>({value:x.id, label:x.nom})) },
        { name:"classe_id", label:"Classe", type:"select", required:true,
          options: classes.map(x=>({value:x.id, label:x.nom})) },
        { name:"annee_scolaire_id", label:"Année", type:"select", required:true,
          options: annees.map(x=>({value:x.id, label:x.libelle})) },
      ]}
    />
  );
}
