import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, GitFork, ShieldAlert, UserCheck, UserX } from 'lucide-react';
import { motion } from 'framer-motion';
import GlassCard from '../../components/ui/GlassCard';

export default function AdminDashboard() {
    const [metrics, setMetrics] = useState({
        totalUsers: 0,
        activeUsers: 0,
        inactiveUsers: 0,
        totalTripsSearched: 0
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchTelemetryMetrics();
    }, []);

    const fetchTelemetryMetrics = async () => {
        try {
            setLoading(true);
            setError('');

            const token = localStorage.getItem('token');
            const headers = { Authorization: `Bearer ${token}` };

            // 1. Fetch metrics from the dedicated admin metrics endpoint
            let tripsCount = 0;
            try {
                const metricsRes = await axios.get('http://localhost:5000/api/admin/metrics', { headers });
                const metricsData = metricsRes.data?.metrics || metricsRes.data?.data || {};
                tripsCount = metricsData.totalTripsSearched ?? metricsData.tripsCount ?? 0;
            } catch (err) {
                // Fallback to directly counting trips if /api/admin/metrics endpoint fails
                const tripsRes = await axios.get('http://localhost:5000/api/trips', { headers });
                const tripsData = tripsRes.data?.data || tripsRes.data || [];
                tripsCount = Array.isArray(tripsData) ? tripsData.length : 0;
            }

            // 2. Fetch users and calculate active/suspended counts
            const usersResponse = await axios.get('http://localhost:5000/api/admin/users', { headers });
            const usersData = usersResponse.data?.data || usersResponse.data || [];

            const active = usersData.filter(u => {
                const currentStatus = u.accountStatus || u.status || 'active';
                return currentStatus === 'active' && u.isActive !== false;
            }).length;

            const inactive = usersData.length - active;

            setMetrics({
                totalUsers: usersData.length,
                activeUsers: active,
                inactiveUsers: inactive,
                totalTripsSearched: tripsCount
            });

        } catch (err) {
            setError(err.response?.data?.message || 'Failed to sync live data from server.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6 max-w-6xl"
        >
            <div>
                <h1 className="text-xl font-black tracking-tight uppercase bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                    Admin Dashboard
                </h1>
                <p className="text-xs text-slate-500 font-mono mt-1">
                    Monitor users, trip searches, and overall platform activity.
                </p>
            </div>

            {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs font-semibold flex items-center gap-2">
                    <ShieldAlert size={14} /> {error}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Users Block */}
                <GlassCard hoverEffect={false} className="p-6 border-slate-900 bg-slate-950/20 flex items-center justify-between col-span-1 md:col-span-2">
                    <div className="space-y-4 w-full">
                        <div>
                            <p className="text-[10px] font-mono font-black text-slate-500 uppercase tracking-widest">
                                Total Users
                            </p>
                            <h3 className="text-3xl font-black text-slate-100 tracking-tight font-mono mt-1">
                                {loading ? (
                                    <span className="text-xs font-normal text-slate-600 animate-pulse">Syncing...</span>
                                ) : (
                                    metrics.totalUsers
                                )}
                            </h3>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-900/60">
                            <div className="flex items-center gap-2">
                                <UserCheck size={14} className="text-teal-400" />
                                <div>
                                    <p className="text-[9px] font-mono text-slate-500 uppercase">Active Users</p>
                                    <p className="text-sm font-bold text-slate-200 font-mono">{loading ? '...' : metrics.activeUsers}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <UserX size={14} className="text-rose-400" />
                                <div>
                                    <p className="text-[9px] font-mono text-slate-500 uppercase">Inactive / Suspended</p>
                                    <p className="text-sm font-bold text-slate-200 font-mono">{loading ? '...' : metrics.inactiveUsers}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="h-12 w-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-teal-400 shadow-inner shadow-teal-500/5 self-start">
                        <Users size={20} />
                    </div>
                </GlassCard>

                {/* Total Trips Block */}
                <GlassCard hoverEffect={false} className="p-6 border-slate-900 bg-slate-950/20 flex items-center justify-between">
                    <div className="space-y-2">
                        <p className="text-[10px] font-mono font-black text-slate-500 uppercase tracking-widest">
                            Total Trip Searches
                        </p>
                        <h3 className="text-3xl font-black text-slate-100 tracking-tight font-mono">
                            {loading ? (
                                <span className="text-xs font-normal text-slate-600 animate-pulse">Loading...</span>
                            ) : (
                                metrics.totalTripsSearched
                            )}
                        </h3>
                        <p className="text-[11px] text-slate-500 font-sans">
                            Total itineraries created and searched across the system.
                        </p>
                    </div>
                    <div className="h-12 w-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-amber-400 shadow-inner shadow-amber-500/5">
                        <GitFork size={20} />
                    </div>
                </GlassCard>
            </div>
        </motion.div>
    );
}