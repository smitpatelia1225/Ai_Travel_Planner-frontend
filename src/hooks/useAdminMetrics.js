import { useContext, useEffect } from 'react';
import { AdminContext } from '../context/AdminContext';

export default function useAdminMetrics(pollingInterval = 10000) {
    const context = useContext(AdminContext);
    
    if (!context) {
        throw new Error('useAdminMetrics must be wrapped inside an AdminProvider allocation wrapper.');
    }

    useEffect(() => {
        // Run initial pipeline fetch execution
        context.fetchTelemetryMetrics();

        // Establish the automated refresh loop tracking thread
        const trackingTimer = setInterval(() => {
            context.fetchTelemetryMetrics();
        }, pollingInterval);

        return () => clearInterval(trackingTimer);
    }, [context.fetchTelemetryMetrics, pollingInterval]);

    return context; // Returns { metrics, loading, error } directly from global state
}