// src/services/eleveparent-service.js
import axiosInstance from "./axios-instance";
import { API_URL } from "../config/root/modules";

const BASE = `${API_URL}/api/eleve-parents`;

const EleveParentService = {
  // -------- LIAISONS --------

  // Créer une liaison Élève↔Parent
  // payload attendu: { eleve_id, parent_id, responsable_financier? }
  link(payload) {
    return axiosInstance.post(BASE, payload).then(r => r.data);
  },

  // Idempotent (si tu crées une route PUT /api/eleve-parents/link côté back)
  // -> crée ou met à jour la liaison (évite les doublons)
  upsertLink(payload) {
    return axiosInstance.put(`${BASE}/link`, payload).then(r => r.data);
  },

  // Supprimer une liaison par ID (EleveParent.id)
  unlink(linkId) {
    return axiosInstance.delete(`${BASE}/${linkId}`).then(r => r.data);
  },

  // Basculer/mettre à jour le responsable financier
  // (prévois route PATCH /api/eleve-parents/:id/responsable-financier)
  setResponsableFinancier(linkId, value) {
    return axiosInstance
      .patch(`${BASE}/${linkId}/responsable-financier`, { responsable_financier: !!value })
      .then(r => r.data);
  },

  // -------- LISTES / RECHERCHES --------

  // Tous les liens (avec pagination éventuelle: { page, limit })
  getAll(params) {
    return axiosInstance.get(BASE, { params }).then(r => r.data);
  },

  // Obtenir un lien par son ID
  getById(id) {
    return axiosInstance.get(`${BASE}/${id}`).then(r => r.data);
  },

  // Liste des parents d’un élève (prévois GET /api/eleve-parents/eleve/:eleveId)
  getParentsByEleve(eleveId) {
    return axiosInstance.get(`${BASE}/eleve/${eleveId}`).then(r => r.data);
  },

  // Liste des élèves d’un parent (prévois GET /api/eleve-parents/parent/:parentId)
  getElevesByParent(parentId) {
    return axiosInstance.get(`${BASE}/parent/${parentId}`).then(r => r.data);
  },

  // -------- MISE À JOUR GÉNÉRIQUE --------

  // Mettre à jour un lien (ex: changer responsable_financier)
  update(linkId, payload) {
    return axiosInstance.put(`${BASE}/${linkId}`, payload).then(r => r.data);
  },
};

export default EleveParentService;
