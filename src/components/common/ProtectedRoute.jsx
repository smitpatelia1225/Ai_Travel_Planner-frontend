import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

export default function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();
    const location = useLocation();

    // 1. Prevent layout flickering during initial hydration check
    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <div className="text-xs font-mono text-slate-400 tracking-wider">
                    SYNCHRONIZING SECURE ACCESS TOKENS...
                </div>
            </div>
        );
    }

    // 2. If no valid session user exists in global context state, redirect out
    if (!user) {
        console.log("Diverting unauthenticated user away from protected zone.");
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // 3. Render matching standard workspace view layout
    return children;
}