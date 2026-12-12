
import api from './api';

const BASE_URL = '/inventory';

const inventoryService = {
    createInventoryItem: async (data) => {
        const response = await api.post(BASE_URL, data);
        return response.data;
    },

    getAllInventoryItems: async () => {
        const response = await api.get(BASE_URL);
        return response.data;
    },

    getInventoryItemById: async (id) => {
        const response = await api.get(`${BASE_URL}/${id}`);
        return response.data;
    },

    updateInventoryItem: async (id, data) => {
        const response = await api.put(`${BASE_URL}/${id}`, data);
        return response.data;
    },

    searchInventoryItems: async (itemName) => {
        const response = await api.get(`${BASE_URL}/search`, {
            params: { itemName }
        });
        return response.data;
    },

    getItemsByCategory: async (category) => {
        const response = await api.get(`${BASE_URL}/category`, {
            params: { category }
        });
        return response.data;
    },

    getLowStockItems: async () => {
        const response = await api.get(`${BASE_URL}/low-stock`);
        return response.data;
    }
};

export default inventoryService;
