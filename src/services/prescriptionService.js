
import api from './api';

const BASE_URL = '/prescriptions';

const prescriptionService = {
  getAllPrescriptions: async () => {
    const response = await api.get(BASE_URL);
    return response.data;
  },

  getPrescriptionById: async (id) => {
    const response = await api.get(`${BASE_URL}/${id}`);
    return response.data;
  },

  getByPatient: async (patientId) => {
    const response = await api.get(`${BASE_URL}/patient/${patientId}`);
    return response.data;
  },

  getByDoctor: async (doctorId) => {
    const response = await api.get(`${BASE_URL}/doctor/${doctorId}`);
    return response.data;
  },

  createPrescription: async (data) => {
    const response = await api.post(BASE_URL, data);
    return response.data;
  },

  updatePrescription: async (id, data) => {
    const response = await api.put(`${BASE_URL}/${id}`, data);
    return response.data;
  }
};

export default prescriptionService;
