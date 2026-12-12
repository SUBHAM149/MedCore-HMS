
import api from './api';

const BASE_URL = '/billings';

const billingService = {
  getAllBillings: async () => {
    const response = await api.get(BASE_URL);
    return response.data;
  },

  getBillingById: async (id) => {
    const response = await api.get(`${BASE_URL}/${id}`);
    return response.data;
  },

  getBillingByInvoiceNumber: async (invoiceNumber) => {
    const response = await api.get(`${BASE_URL}/invoice/${invoiceNumber}`);
    return response.data;
  },

  getBillingsByPatient: async (patientId) => {
    const response = await api.get(`${BASE_URL}/patient/${patientId}`);
    return response.data;
  },

  getBillingsByStatus: async (status) => {
    const response = await api.get(`${BASE_URL}/status/${status}`);
    return response.data;
  },

  createBilling: async (billingData) => {
    const response = await api.post(BASE_URL, billingData);
    return response.data;
  },

  updateBilling: async (id, billingData) => {
    const response = await api.put(`${BASE_URL}/${id}`, billingData);
    return response.data;
  },

  recordPayment: async (id, amount) => {
    const response = await api.patch(
      `${BASE_URL}/${id}/payment`,
      null,
      { params: { amount } }
    );
    return response.data;
  }
};

export default billingService;
