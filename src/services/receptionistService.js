
import api from './api';

const BASE_URL = '/receptionists';

const receptionistService = {
  getAllReceptionists: async () => {
    const response = await api.get(BASE_URL);
    return response.data;
  },

  getReceptionistById: async (id) => {
    const response = await api.get(`${BASE_URL}/${id}`);
    return response.data;
  },

  getReceptionistByCode: async (code) => {
    const response = await api.get(`${BASE_URL}/code/${code}`);
    return response.data;
  },

  getReceptionistByUserId: async (userId) => {
    const response = await api.get(`${BASE_URL}/user/${userId}`);
    return response.data;
  },

  createReceptionist: async (data) => {
    const response = await api.post(BASE_URL, data);
    return response.data;
  },

  updateReceptionist: async (id, data) => {
    const response = await api.put(`${BASE_URL}/${id}`, data);
    return response.data;
  }
};

export default receptionistService;
