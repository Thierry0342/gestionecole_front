import axios from "axios";
import { API_URL } from "../config/root/modules";
import axiosInstance from "./axios-instance.js";

const BASE = `${API_URL}/api/enseignements`;

const EnseignementService = {
  getAll() { return axios.get(BASE); },
  post(data) { return axiosInstance.post(BASE, data); },
  delete(id) { return axiosInstance.delete(`${BASE}/${id}`); },
};

export default EnseignementService;
