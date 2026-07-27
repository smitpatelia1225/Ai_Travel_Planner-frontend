import api from './api';

const tripService = {
    /**
     * Retrieve all itinerary nodes bound to authenticated tenant.
     */
    getAllTrips: async () => {
        const { data } = await api.get('/api/trips');
        return data;
    },

    /**
     * Isolate a single spatial itinerary vector profile structure by unique ID.
     */
    getTripById: async (id) => {
        const { data } = await api.get(`/api/trips/${id}`);
        return data;
    },

    /**
     * Dispatch prompt variables to trigger AI itinerary synthesis loops.
     */
    createTrip: async (tripPayload) => {
        const { data } = await api.post('/api/trips', tripPayload);
        return data;
    },

    /**
     * Append or manipulate structural check items in the packing list array array.
     */
    updatePackingList: async (id, packingItems) => {
        const { data } = await api.put(`/api/trips/${id}/packing`, { packingList: packingItems });
        return data;
    },

    /**
     * Permanently delete a route object from historical server storage registries.
     */
    deleteTrip: async (id) => {
        const { data } = await api.delete(`/api/trips/${id}`);
        return data;
    }
};

export default tripService; 