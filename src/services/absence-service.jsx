import axios from "axios";
import { API_URL } from "../config/root/modules";
import axiosInstance from "./axios-instance.js";

const BASE = `${API_URL}/api/absences`;

const AbsenceService = {
  getAll() { return axios.get(BASE); },
  getByInscription(id) { return axios.get(`${BASE}/inscription/${id}`); },
  post(data) { return axiosInstance.post(BASE, data); },
  delete(id) { return axiosInstance.delete(`${BASE}/${id}`); },
};

export default AbsenceService;
