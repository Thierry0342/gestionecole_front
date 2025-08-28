import { useEffect, useState } from "react";
import GenericCrud from "../../components/genericCrud";
import AbsenceService from "../../services/absence-service";
import InscriptionService from "../../services/inscription-service";

export default function AbsencePage(){
  const [inscriptions, setInscriptions] = useState([]);
  useEffect(()=>{ (async ()=>{ const {data}=await InscriptionService.getAll(); setInscriptions(data); })(); }, []);

  return (
    <GenericCrud
      title="Absences"
      service={AbsenceService}
      columns={[
        {key:"id",label:"#"},
        {key:"inscription_id",label:"Élève", render:r=>`${r?.Inscription?.Eleve?.nom||""} ${r?.Inscription?.Eleve?.prenom||""}`},
        {key:"date_absence",label:"Date"},
        {key:"motif",label:"Motif"},
      ]}
      formFields={[
        { name:"inscription_id", label:"Inscription", type:"select", required:true,
          options: inscriptions.map(i=>({ value:i.id, label:`#${i.id} ${i?.Eleve?.nom} ${i?.Eleve?.prenom}` })) },
        { name:"date_absence", label:"Date", type:"date", required:true },
        { name:"motif", label:"Motif" },
      ]}
    />
  );
}
