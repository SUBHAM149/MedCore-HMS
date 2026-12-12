
import api from './api';

const BASE_URL = '/reports';

const reportService = {
  // Appointment report
  getAppointmentReport: async () =>
    (await api.get(`${BASE_URL}/appointments`)).data,

  // Billing report
  getBillingReport: async () =>
    (await api.get(`${BASE_URL}/billing`)).data,

  // Dashboard report (only if supported by backend)
  getDashboardReport: async () =>
    (await api.get(`${BASE_URL}/dashboard`)).data
};

export default reportService;
