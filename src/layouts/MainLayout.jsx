import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
// 🚨 CRITICAL: Import your regular user workspace sidebar component here
import Sidebar from '../components/common/Sidebar';

export default function MainLayout() {
    const { user, loading } = useAuth();

    // Prevent screen flickering while parsing security token matrices
    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400 font-mono text-xs">
                Loading your dashboard...
            </div>
        );
    }

    // Fallback: Ensure an admin user doesn't accidentally load standard layout
    if (user && user.role === 'admin') {
        return <Navigate to="/admin/dashboard" replace />;
    }

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 flex">
            {/* 🛠️ STEP 1: Render the User Sidebar Viewport Anchor */}
            <Sidebar />

            {/* 🛠️ STEP 2: Shift the core application viewport by pl-64 (256px) 
              to match the sidebar's absolute fixed structural width.
            */}
            <div className="flex-1 pl-64 flex flex-col min-w-0">
                {/* Standard Navigation Headers Go Here */}
                <header className="p-4 bg-slate-950/40 border-b border-slate-800 shrink-0">
                    <span className="text-xs font-mono text-teal-400"> Hello, {user?.name}</span>
                </header>

                {/* Core Application Workspace Viewport Frame Container */}
                <main className="flex-1 p-6 max-w-7xl w-full mx-auto">
                    <Outlet /> {/* Child viewports render cleanly here */}
                </main>
            </div>
        </div>
    );
}