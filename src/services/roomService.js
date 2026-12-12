
import api from './api';

const BASE_URL = '/rooms';

const roomService = {
    getAllRooms: async () => {
        const response = await api.get(BASE_URL);
        return response.data;
    },

    getAvailableRooms: async () => {
        const response = await api.get(`${BASE_URL}/available`);
        return response.data;
    },

    getRoomById: async (id) => {
        const response = await api.get(`${BASE_URL}/${id}`);
        return response.data;
    },

    getRoomsByType: async (roomType) => {
        const response = await api.get(
            `${BASE_URL}/type/${roomType}`
        );
        return response.data;
    },

    getRoomsByFloor: async (floorNumber) => {
        const response = await api.get(
            `${BASE_URL}/floor/${floorNumber}`
        );
        return response.data;
    },

    createRoom: async (roomData) => {
        const response = await api.post(BASE_URL, roomData);
        return response.data;
    },

    updateRoom: async (id, roomData) => {
        const response = await api.put(
            `${BASE_URL}/${id}`,
            roomData
        );
        return response.data;
    },

    updateOccupiedBeds: async (id, occupiedBeds) => {
        const response = await api.patch(
            `${BASE_URL}/${id}/occupied-beds`,
            null,
            { params: { occupiedBeds } }
        );
        return response.data;
    }
};

export default roomService;
