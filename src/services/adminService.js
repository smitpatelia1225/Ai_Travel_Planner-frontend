import api from './api';

const adminService = {
    /**
     * Pull back-office analytics metrics arrays regarding runtime activity states.
     */
    getSystemMetrics: async () => {
        const { data } = await api.get('/api/admin/metrics');
        return data;
    },

    /**
     * Fetch all registered identities bound to the multi-tenant cluster interface.
     */
    getRegisteredUsers: async () => {
        const { data } = await api.get('/api/admin/users');
        return data;
    },

    /**
     * Re-classify or elevate identity access clearance metrics.
     */
    updateUserRole: async (userId, targetRole) => {
        const { data } = await api.put(`/api/admin/users/${userId}/role`, { role: targetRole });
        return data;
    },

    /**
     * Revoke or terminate tenant identities via destructive administrative actions.
     */
    purgeUserRecord: async (userId) => {
        const { data } = await api.delete(`/api/admin/users/${userId}`);
        return data;
    },

    /**
     * Adjust operational prompt criteria parameters across foundational core models.
     */
    updateLlmConfigurations: async (configPayload) => {
        const { data } = await api.post('/api/admin/config/llm', configPayload);
        return data;
    }
};

export default adminService;