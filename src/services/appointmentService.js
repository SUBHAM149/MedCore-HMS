
import api from './api';

const BASE_URL = '/appointments';

const appointmentService = {
    // Get all appointments
    getAllAppointments: async () => {
        const response = await api.get(BASE_URL);
        return response.data;
    },

    // Get appointment by ID
    getAppointmentById: async (id) => {
        const response = await api.get(`${BASE_URL}/${id}`);
        return response.data;
    },

    // Create appointment
    createAppointment: async (appointmentData) => {
        const response = await api.post(BASE_URL, appointmentData);
        return response.data;
    },

    // Update appointment
    updateAppointment: async (id, appointmentData) => {
        const response = await api.put(`${BASE_URL}/${id}`, appointmentData);
        return response.data;
    },

    // Get appointments by patient
    getAppointmentsByPatient: async (patientId) => {
        const response = await api.get(`${BASE_URL}/patient/${patientId}`);
        return response.data;
    },

    // Get appointments by doctor
    getAppointmentsByDoctor: async (doctorId) => {
        const response = await api.get(`${BASE_URL}/doctor/${doctorId}`);
        return response.data;
    },

    // Get appointments by date
    getAppointmentsByDate: async (date) => {
        const response = await api.get(`${BASE_URL}/date/${date}`);
        return response.data;
    },

    // Get appointments by status
    getAppointmentsByStatus: async (status) => {
        const response = await api.get(`${BASE_URL}/status/${status}`);
        return response.data;
    },

    // Update appointment status
    updateAppointmentStatus: async (id, status) => {
        const response = await api.patch(
            `${BASE_URL}/${id}/status`,
            null,
            { params: { status } }
        );
        return response.data;
    }
};

export default appointmentService;
