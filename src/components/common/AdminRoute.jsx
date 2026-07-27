/* import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

export default function AdminRoute({ children }) {
    const { user, loading } = useAuth();

    if (loading) return null;

    // Strict role validation block
    if (!user || user.role !== 'admin') {
        console.warn("Unauthorized administrative entry attempt blocked.");
        return <Navigate to="/login" replace />;
    }

    return children;
} */

    import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

export default function AdminRoute({ children }) {
    const { user, loading } = useAuth();
    const location = useLocation();

    // 1. Prevent premature redirects while the token initialization check runs
    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <div className="text-xs font-mono text-teal-400 tracking-widest animate-pulse">
                    VALIDATING ADMINISTRATIVE PRIVILEGE MATRIX...
                </div>
            </div>
        );
    }

    // 2. Strict Role Guard Validation: Evict if not explicitly an admin
    if (!user || user.role !== 'admin') {
        console.warn("[SECURITY ALERT] Unauthorized access attempt blocked at admin perimeter.");
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // 3. Render the back-office views cleanly
    return children;
}