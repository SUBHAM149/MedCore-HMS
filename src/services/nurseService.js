
import api from './api';

const BASE_URL = '/nurses';

const nurseService = {

    // Get all nurses
    getAllNurses: async () => {
        const response = await api.get(BASE_URL);
        return response.data;
    },

    // Get nurse by ID
    getNurseById: async (id) => {
        const response = await api.get(`${BASE_URL}/${id}`);
        return response.data;
    },

    // Get nurse by nurse code
    getNurseByCode: async (nurseCode) => {
        const response = await api.get(
            `${BASE_URL}/code/${encodeURIComponent(nurseCode)}`
        );
        return response.data;
    },

    // Get nurse by user ID
    getNurseByUserId: async (userId) => {
        const response = await api.get(
            `${BASE_URL}/user/${userId}`
        );
        return response.data;
    },

    // Create nurse
    createNurse: async (nurseData) => {
        const response = await api.post(BASE_URL, nurseData);
        return response.data;
    },

    // Update nurse
    updateNurse: async (id, nurseData) => {
        const response = await api.put(
            `${BASE_URL}/${id}`,
            nurseData
        );
        return response.data;
    }

};

export default nurseService;
