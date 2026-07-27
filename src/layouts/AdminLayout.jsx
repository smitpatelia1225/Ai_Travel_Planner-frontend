import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from '../components/admin/AdminSidebar';
import { ShieldCheck } from 'lucide-react';

export default function AdminLayout() {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 flex flex-col gap-6">
            {/* Admin header */}
            <div className="w-full flex items-center justify-between border-b border-slate-900 pb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-xl">
                        <ShieldCheck size={20} />
                    </div>
                    <div>
                        <h1 className="text-lg font-black tracking-wide text-slate-100">Admin Panel</h1>
                        <p className="text-xs text-slate-500 font-mono">Manage users.</p>
                    </div>
                </div>
                <div className="px-3 py-1 bg-amber-500/5 border border-amber-500/20 rounded-md font-mono text-[10px] font-bold text-amber-400 animate-pulse">
                    ADMIN ACCESS
                </div>
            </div>

            {/* Main layout */}
            <div className="flex-1 flex flex-col md:flex-row gap-6 items-start">
                <AdminSidebar />
                <div className="flex-1 w-full bg-slate-900/10 border border-slate-900/60 rounded-2xl p-4 md:p-6 shadow-inner">
                    {/* Page content */}
                    <Outlet />
                </div>
            </div>
        </div>
    );
}