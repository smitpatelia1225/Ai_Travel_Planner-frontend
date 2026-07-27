import React, { createContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Initial session token verification mounting loop
    useEffect(() => {
        const initializeAuth = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    // 🛠️ FIX: Store the response object inside 'data' so the conditional checks below resolve correctly
                    const data = await authService.getMe();

                    // Verifies backend properties map accurately to your context storage hook
                    if (data && data.success) {
                        setUser(data.user || data.data);
                    } else if (data && !data.success) {
                        // If backend responded but told us token is invalid, clear it
                        localStorage.removeItem('token');
                    }
                } catch (err) {
                    console.error("Stale application session key auto-purged:", err.message);
                    localStorage.removeItem('token');
                }
            }
            setLoading(false);
        };
        initializeAuth();
    }, []);

    /**
     * Authorize a tenant profile via user credentials.
     * Returns the raw user document payload directly to prevent asynchronous state racing.
     */
    const login = useCallback(async (email, password) => {
        const data = await authService.login(email, password);
        if (data.success && data.user) {
            setUser(data.user); // Syncs global context state reactively
        }
        return data.user; // <-- CRITICAL: Return the user object directly for instant form navigation!
    }, []);

    /**
     * Register a new user profile in the database ledger system.
     */
    const register = useCallback(async (name, email, password) => {
        const data = await authService.register(name, email, password);
        if (data.success && data.user) {
            setUser(data.user);
        }
        return data.user; // <-- CRITICAL: Return the user object directly
    }, []);

    /**
     * Clear local application storage matrices and purge profile states.
     */
    const logout = useCallback(() => {
        authService.logout();
        setUser(null);
    }, []);

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, loading, login, register, logout }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};