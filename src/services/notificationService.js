
import api from './api';

const BASE_URL = '/notifications';

const notificationService = {
  // Get all notifications
  getAllNotifications: async () =>
    (await api.get(BASE_URL)).data,

  // Get notification by ID
  getNotificationById: async (id) =>
    (await api.get(`${BASE_URL}/${id}`)).data,

  // Get notifications by user
  getNotificationsByUser: async (userId) =>
    (await api.get(`${BASE_URL}/user/${userId}`)).data,

  // Get unread notifications
  getUnreadNotifications: async (userId) =>
    (await api.get(`${BASE_URL}/user/${userId}/unread`)).data,

  // Get unread notification count
  getUnreadCount: async (userId) =>
    (await api.get(`${BASE_URL}/user/${userId}/unread/count`)).data,

  // Create notification
  createNotification: async (notificationData) =>
    (await api.post(BASE_URL, notificationData)).data,

  // Mark notification as read
  markAsRead: async (id) =>
    (await api.patch(`${BASE_URL}/${id}/read`)).data,

  // Archive notification
  archiveNotification: async (id) =>
    (await api.patch(`${BASE_URL}/${id}/archive`)).data
};

export default notificationService;
