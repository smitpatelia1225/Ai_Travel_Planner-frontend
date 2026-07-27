import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Compass, Plus, ArrowUpRight } from 'lucide-react';
import useFetch from '../hooks/useFetch';
import QuickStats from '../components/dashboard/QuickStats';
import RecentActivity from '../components/dashboard/RecentActivity';
import GlassCard from '../components/ui/GlassCard';
import CustomButton from '../components/ui/CustomButton';

export default function Dashboard() {
    const { data, loading, error } = useFetch('/trips');
    const trips = data?.success ? data.data : [];

    return (
        <div className="space-y-8">
            {/* Top Welcome Title Grid Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-black tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                        Dashboard
                    </h1>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">Manage your trips and view recent activity</p>
                </div>
                <Link to="/planner">
                    <CustomButton variant="primary" size="sm">
                        <Plus size={14} /> Create Trip
                    </CustomButton>
                </Link>
            </div>

            {loading ? (
                <div className="h-64 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-2 border-teal-500/20 border-t-teal-400" />
                </div>
            ) : (
                <>
                    {/* Dashboard statistics */}
                    <QuickStats trips={trips} />

                    {/* Main dashboard content */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                        <div className="lg:col-span-2 space-y-4">
                            <div className="px-1 text-xs font-bold uppercase tracking-wider text-slate-400">
                                Recent Trips
                            </div>

                            {trips.length === 0 ? (
                                <GlassCard hoverEffect={false} className="text-center py-12">
                                    <p className="text-xs font-mono text-slate-600 mb-4">No trips found. Create your first trip to get started.</p>
                                </GlassCard>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {trips.slice(0, 4).map((trip, idx) => (
                                        <GlassCard key={trip._id} delay={idx * 0.05} className="group relative">
                                            <div className="flex justify-between items-start mb-3">
                                                <div className="p-2 bg-slate-950 border border-slate-900 text-teal-400 rounded-lg">
                                                    <Compass size={18} />
                                                </div>
                                                <Link to={`/trip/${trip._id}`} className="text-slate-600 hover:text-teal-400 p-1 rounded-md transition-colors">
                                                    <ArrowUpRight size={14} />
                                                </Link>
                                            </div>
                                            <h4 className="text-sm font-bold text-slate-200 group-hover:text-teal-400 transition-colors truncate">
                                                {trip.destination}
                                            </h4>
                                            {/* Display budget in Indian Rupees*/}
                                            <p className="text-[10px] font-mono text-slate-500 mt-2">
                                                Budget: <span className="text-slate-400 font-bold">₹{Number(trip.budget).toLocaleString('en-IN')}</span>
                                            </p>
                                        </GlassCard>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Recent activity */}
                        <div className="space-y-4">
                            <div className="px-1 text-xs font-bold uppercase tracking-wider text-slate-400">
                                Recent Activity
                            </div>
                            <RecentActivity trips={trips} />
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}