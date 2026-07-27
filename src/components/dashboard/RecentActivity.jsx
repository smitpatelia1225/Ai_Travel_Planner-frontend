import React from 'react';
import { Calendar, RefreshCw, Layers } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export default function RecentActivity({ trips = [] }) {
    const chronosFeed = [...trips]
        .sort((a, b) => new Date(b.createdAt || b.startDate) - new Date(a.createdAt || a.startDate))
        .slice(0, 5);

    return (
        <GlassCard hoverEffect={false} className="h-full">
            <div className="flex items-center gap-2.5 mb-6 border-b border-slate-900 pb-4">
                <Layers size={16} className="text-teal-400" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Recent Activity</h3>
            </div>

            {chronosFeed.length === 0 ? (
                <div className="h-48 flex items-center justify-center text-xs font-mono text-slate-600">
                    No recent activity found.
                </div>
            ) : (
                <div className="space-y-4">
                    {chronosFeed.map((trip, idx) => (
                        <div key={trip._id || idx} className="flex gap-4 relative group">
                            {idx !== chronosFeed.length - 1 && (
                                <div className="absolute left-[15px] top-8 bottom-0 w-[1px] bg-slate-900" />
                            )}

                            <div className="h-8 w-8 rounded-lg bg-slate-950 border border-slate-900 flex items-center justify-center text-slate-500 group-hover:border-teal-500/30 group-hover:text-teal-400 transition-colors shrink-0">
                                <RefreshCw size={12} className="animate-spin-slow" />
                            </div>

                            <div className="flex-1 pb-4">
                                <div className="flex justify-between items-start gap-2">
                                    <h4 className="text-xs font-bold text-slate-200 group-hover:text-teal-300 transition-colors">
                                        Destination: {trip.destination}
                                    </h4>
                                    <span className="text-[10px] font-mono text-slate-500 shrink-0">
                                        {new Date(trip.createdAt || trip.startDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                    </span>
                                </div>
                                {/* 🛠️ FIXED: Swapped '$' with '₹' and parsed number metrics using 'en-IN' locale thresholds */}
                                <p className="text-[11px] text-slate-400 mt-1">
                                    Budget: ₹{Number(trip.budget).toLocaleString('en-IN')}.
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </GlassCard>
    );
}