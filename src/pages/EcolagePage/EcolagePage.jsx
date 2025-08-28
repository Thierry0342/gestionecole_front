import { useEffect, useState } from "react";
import GenericCrud from "../../components/genericCrud";
import EcolageService from "../../services/ecolage-service";
import InscriptionService from "../../services/inscription-service";

export default function EcolagePage(){
  const [inscriptions, setInscriptions] = useState([]);
  useEffect(()=>{ (async ()=>{ const {data}=await InscriptionService.getAll(); setInscriptions(data); })(); }, []);

  return (
    <GenericCrud
      title="Écolages"
      service={EcolageService}
      columns={[
        {key:"id",label:"#"},
        {key:"inscription_id",label:"Élève", render:r=>`${r?.Inscription?.Eleve?.nom||""} ${r?.Inscription?.Eleve?.prenom||""}`},
        {key:"mois",label:"Mois"},
        {key:"montant",label:"Montant"},
        {key:"date_paiement",label:"Date"},
      ]}
      formFields={[
        { name:"inscription_id", label:"Inscription", type:"select", required:true,
          options: inscriptions.map(i=>({ value:i.id, label:`#${i.id} ${i?.Eleve?.nom} ${i?.Eleve?.prenom}` })) },
        { name:"mois", label:"Mois (1-12)", type:"number", required:true },
        { name:"montant", label:"Montant", type:"number", required:true },
        { name:"date_paiement", label:"Date paiement", type:"date" },
      ]}
    />
  );
}
