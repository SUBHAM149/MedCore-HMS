
import api from './api';

const authService = {
  login: async (loginData) => {
    const response = await api.post('/v1/auth/login', loginData);
    const data = response.data;

    if (!data.accessToken) {
      throw new Error('Access token was not received from the server.');
    }

    localStorage.setItem('medcore_token', data.accessToken);

    localStorage.setItem('medcore_user', JSON.stringify({
      userId: data.userId,
      email: data.email,
      firstName: data.firstName || '',
      lastName: data.lastName || ''
    }));

    return data;
  },

  getCurrentUser: async () => {
    const storedUser = JSON.parse(
      localStorage.getItem('medcore_user') || '{}'
    );

    if (!storedUser.userId) {
      throw new Error('Logged-in user information not found.');
    }

    const response = await api.get(`/v1/users/${storedUser.userId}`);

    const user = response.data?.data ?? response.data;

    localStorage.setItem('medcore_user', JSON.stringify(user));

    return user;
  },

  logout: () => {
    localStorage.removeItem('medcore_token');
    localStorage.removeItem('medcore_user');
  }
};

export default authService;
