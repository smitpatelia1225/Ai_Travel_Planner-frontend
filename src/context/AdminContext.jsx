import React, { createContext, useState, useCallback } from 'react';
import axios from 'axios';

// Initialize the context layer
export const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
    const [metrics, setMetrics] = useState({
        totalUsers: 0,
        totalTrips: 0,
        apiSpend: 0.00
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    /**
     * Telemetry Fetch Engine: Pulls live configuration metrics from the backend.
     */
    const fetchTelemetryMetrics = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:5000/api/admin/metrics', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success) {
                setMetrics(response.data.metrics);
            } else {
                setError(response.data.message || 'Failed to ingest telemetry map framework.');
            }
        } catch (err) {
            console.error('Telemetry stream ingest exception:', err);
            setError(err.response?.data?.message || err.message || 'Core communication breakdown.');
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Optional State Purge: Resets tracking arrays upon admin session termination
     */
    const clearAdminState = useCallback(() => {
        setMetrics({ totalUsers: 0, totalTrips: 0, apiSpend: 0.00 });
        setError(null);
    }, []);

    return (
        <AdminContext.Provider
            value={{
                metrics,
                loading,
                error,
                fetchTelemetryMetrics,
                clearAdminState
            }}
        >
            {children}
        </AdminContext.Provider>
    );
};