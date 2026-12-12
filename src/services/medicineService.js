
import api from './api';

const BASE_URL = '/pharmacy/medicines';

const medicineService = {

  getAllMedicines: async () => {
    const response = await api.get(BASE_URL);
    return response.data;
  },

  getMedicineById: async (id) => {
    const response = await api.get(`${BASE_URL}/${id}`);
    return response.data;
  },

  searchMedicines: async (name) => {
    const response = await api.get(BASE_URL, {
      params: { name }
    });
    return response.data;
  },

  getMedicinesByCategory: async (category) => {
    const response = await api.get(
      `${BASE_URL}/category/${encodeURIComponent(category)}`
    );
    return response.data;
  },

  getLowStockMedicines: async (quantity = 10) => {
    const response = await api.get(`${BASE_URL}/low-stock`, {
      params: { quantity }
    });
    return response.data;
  },

  createMedicine: async (data) => {
    const response = await api.post(BASE_URL, data);
    return response.data;
  },

  updateMedicine: async (id, data) => {
    const response = await api.put(`${BASE_URL}/${id}`, data);
    return response.data;
  },

  addStock: async (id, quantity) => {
    const response = await api.patch(`${BASE_URL}/${id}/stock/add`, null, {
      params: { quantity }
    });
    return response.data;
  },

  reduceStock: async (id, quantity) => {
    const response = await api.patch(`${BASE_URL}/${id}/stock/reduce`, null, {
      params: { quantity }
    });
    return response.data;
  }
};

export default medicineService;
