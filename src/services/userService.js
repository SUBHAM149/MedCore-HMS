import api from './api';

const userService = {
    getAllUsers: async () => {
        const response = await api.get('/v1/users');
        return response.data.data ?? response.data;
    },

    getUserById: async (id) => {
        const response = await api.get(`/v1/users/${id}`);
        return response.data.data ?? response.data;
    },

    createUser: async (userData) => {
        const response = await api.post('/v1/users', userData);
        return response.data.data ?? response.data;
    }
};

export default userService;