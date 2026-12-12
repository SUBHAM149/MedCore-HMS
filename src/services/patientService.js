
import api from './api';

const BASE_URL = '/patients';

const patientService = {

    // Get all patients
    getAllPatients: async () => {
        const response = await api.get(BASE_URL);
        return response.data;
    },

    // Get patient by ID
    getPatientById: async (id) => {
        const response = await api.get(`${BASE_URL}/${id}`);
        return response.data;
    },

    // Get patient by patient code
    getPatientByCode: async (patientCode) => {
        const response = await api.get(
            `${BASE_URL}/code/${encodeURIComponent(patientCode)}`
        );
        return response.data;
    },

    // Get patient by user ID
    getPatientByUserId: async (userId) => {
        const response = await api.get(
            `${BASE_URL}/user/${userId}`
        );
        return response.data;
    },

    // Create patient
    createPatient: async (patientData) => {
        const response = await api.post(BASE_URL, patientData);
        return response.data;
    },

    // Update patient
    updatePatient: async (id, patientData) => {
        const response = await api.put(
            `${BASE_URL}/${id}`,
            patientData
        );
        return response.data;
    }

};

export default patientService;
