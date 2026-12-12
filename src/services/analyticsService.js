
import api from './api';

const analyticsService = {
  getDashboard: async () => {
    const response = await api.get('/analytics/dashboard');
    return response.data;
  },

  getAppointmentReport: async () => {
    const response = await api.get('/reports/appointments');
    return response.data;
  },

  getBillingReport: async () => {
    const response = await api.get('/reports/billing');
    return response.data;
  }
};

export default analyticsService;
