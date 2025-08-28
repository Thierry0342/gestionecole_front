import axios from "axios";
import { API_URL } from "../config/root/modules";
import axiosInstance from "./axios-instance.js";

const BASE = `${API_URL}/api/inscriptions`;

const InscriptionService = {
  getAll() { return axios.get(BASE); },
  post(data) { return axiosInstance.post(BASE, data); },
  bulk(rows) { return axiosInstance.post(`${BASE}/bulk`, rows); },
  delete(id) { return axiosInstance.delete(`${BASE}/${id}`); },
};

export default InscriptionService;
