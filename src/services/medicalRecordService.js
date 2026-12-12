
import api from './api';

const BASE_URL = '/medical-records';

const medicalRecordService = {
  getAllMedicalRecords: async () => {
    const response = await api.get(BASE_URL);
    return response.data;
  },

  getMedicalRecordById: async (id) => {
    const response = await api.get(`${BASE_URL}/${id}`);
    return response.data;
  },

  createMedicalRecord: async (recordData) => {
    const response = await api.post(BASE_URL, recordData);
    return response.data;
  },

  updateMedicalRecord: async (id, recordData) => {
    const response = await api.put(`${BASE_URL}/${id}`, recordData);
    return response.data;
  }
};

export default medicalRecordService;
