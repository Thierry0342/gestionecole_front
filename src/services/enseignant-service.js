import axios from "axios";
import { API_URL } from "../config/root/modules";
import axiosInstance from "./axios-instance.js";

const BASE = `${API_URL}/api/enseignants`;

const EnseignantService = {
  getAll() { return axios.get(BASE); },
  getById(id) { return axios.get(`${BASE}/${id}`); },
  post(data) { return axiosInstance.post(BASE, data); },
  update(id, data) { return axiosInstance.put(`${BASE}/${id}`, data); },
  delete(id) { return axiosInstance.delete(`${BASE}/${id}`); },
};

export default EnseignantService;
