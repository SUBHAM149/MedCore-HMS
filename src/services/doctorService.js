
import api from './api';

const BASE_URL = '/doctors';

const doctorService = {
  // Get all doctors
  getAllDoctors: async () => {
    const response = await api.get(BASE_URL);
    return response.data;
  },

  // Get doctor by ID
  getDoctorById: async (id) => {
    const response = await api.get(`${BASE_URL}/${id}`);
    return response.data;
  },

  // Register doctor
  createDoctor: async (doctorData) => {
    const response = await api.post(BASE_URL, doctorData);
    return response.data;
  },

  // Update doctor
  updateDoctor: async (id, doctorData) => {
    const response = await api.put(`${BASE_URL}/${id}`, doctorData);
    return response.data;
  },

  // Get doctors by hospital
  getDoctorsByHospital: async (hospitalId) => {
    const response = await api.get(
      `${BASE_URL}/hospital/${hospitalId}`
    );
    return response.data;
  },

  // Get doctors by department
  getDoctorsByDepartment: async (departmentId) => {
    const response = await api.get(
      `${BASE_URL}/department/${departmentId}`
    );
    return response.data;
  },

  // Get doctors by specialization
  getDoctorsBySpecialization: async (specialization) => {
    const response = await api.get(
      `${BASE_URL}/specialization/${specialization}`
    );
    return response.data;
  }
};

export default doctorService;
