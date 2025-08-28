import axios from "axios";
import { API_URL } from "../config/root/modules";
import axiosInstance from "./axios-instance.js";

const BASE = `${API_URL}/api/notes`;

const NoteService = {
  getAll() { return axios.get(BASE); },
  post(data) { return axiosInstance.post(BASE, data); },
  delete(id) { return axiosInstance.delete(`${BASE}/${id}`); },
  getById(id) { return axios.get(`${BASE}/${id}`); },
  update(id, data) { return axiosInstance.put(`${BASE}/${id}`, data); },
  getByInscription(id) { return axios.get(`${BASE}/inscription/${id}`); },
};

export default NoteService;
