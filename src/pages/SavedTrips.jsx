// frontend/src/pages/SavedTrips.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ArrowRight, Bookmark } from 'lucide-react';
import useFetch from '../hooks/useFetch';
import GlassCard from '../components/ui/GlassCard';

export default function SavedTrips() {
    const { data, loading, error } = useFetch('api/trips'); // Ingests account dataset array
    const navigate = useNavigate();

    // Filter array indices down to items verified as saved AI bundles
    const savedTrips = data?.success
        ? data.data.filter(trip => trip.isSavedPackage === true || trip.isSavedPackage === undefined)
        : [];

    if (loading) return <div className="text-center py-20 font-mono text-xs text-slate-500">Loading saved trips...</div>;

    return (
        <div className="space-y-6 max-w-6xl mx-auto">
            <div>
                <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                    <Bookmark size={20} className="text-teal-400" /> Saved Trips
                </h2>
                <p className="text-xs font-mono text-slate-500">View and manage your saved travel plans.</p>
            </div>

            {savedTrips.length === 0 ? (
                <div className="p-12 border border-dashed border-slate-900 rounded-2xl text-center max-w-md mx-auto space-y-4">
                    <p className="text-xs font-mono text-slate-500">You haven't saved any trips yet.</p>
                    <button
                        onClick={() => navigate('/planner')}
                        className="px-4 py-2 bg-teal-500 text-slate-950 font-bold rounded-xl text-xs font-mono tracking-wider hover:bg-teal-400 transition-colors"
                    >
                        Create New Trip
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {savedTrips.map((trip) => {
                        // 🌟 DYNAMIC DAY-WISE COST CALCULATOR
                        const dayGroupedCosts = (trip.itinerary || []).reduce((acc, item) => {
                            const dayKey = item.day || 1;
                            acc[dayKey] = (acc[dayKey] || 0) + (Number(item.estimatedCost) || 0);
                            return acc;
                        }, {});

                        return (
                            <GlassCard key={trip._id} className="border-slate-900 flex flex-col justify-between overflow-hidden relative group">
                                {/* Card Background Destination Graphic Image */}
                                <div className="absolute top-0 left-0 w-full h-32 overflow-hidden border-b border-slate-900">
                                    <img
                                        src={trip.heroImage || "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80"}
                                        alt={trip.destination}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 saturate-[0.8]"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
                                </div>

                                {/* Card Details Content Section */}
                                <div className="pt-36 px-4 pb-4 space-y-4 z-10 flex-1 flex flex-col justify-between">
                                    <div className="space-y-3">
                                        <div className="space-y-1">
                                            <h3 className="text-base font-black text-slate-100 uppercase tracking-tight truncate">{trip.destination}</h3>
                                            <p className="text-[10px] font-mono text-slate-400 flex items-center gap-1.5">
                                                <Calendar size={12} className="text-teal-500" />
                                                {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
                                            </p>
                                        </div>

                                        {/* 🌟 DAY-WISE BREAKDOWN TELEMETRY DISPLAY */}
                                        <div className="bg-slate-950/60 border border-slate-900/80 rounded-xl p-2.5 space-y-1.5 font-mono text-[10px]">
                                            <p className="text-slate-500 uppercase font-bold tracking-wider text-[9px]">Daily Cost Breakdown</p>
                                            {Object.entries(dayGroupedCosts).length > 0 ? (
                                                <div className="space-y-1 max-h-24 overflow-y-auto pr-1 scrollbar-thin">
                                                    {Object.entries(dayGroupedCosts).map(([day, total]) => (
                                                        <div key={day} className="flex justify-between items-center text-slate-300 border-b border-slate-900/40 last:border-0 pb-1 last:pb-0">
                                                            <span className="text-slate-400">Day {day}:</span>
                                                            <span className="text-amber-400 font-bold">₹{total.toLocaleString('en-IN')}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <p className="text-slate-600 italic">No daily cost information available.</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Card Footer Actions */}
                                    <div className="flex items-center justify-between border-t border-slate-900/80 pt-3 mt-1">
                                        <div>
                                            <p className="text-[9px] text-slate-500 uppercase font-mono tracking-wider">Total Budget</p>
                                            <span className="text-xs font-mono font-bold text-emerald-400">
                                                ₹{trip.budget.toLocaleString('en-IN')}
                                            </span>
                                        </div>
                                        <button
                                            onClick={() => navigate(`/trip/${trip._id}`)}
                                            className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider text-teal-400 hover:text-teal-300 transition-colors"
                                        >
                                            View Trip Details <ArrowRight size={12} />
                                        </button>
                                    </div>
                                </div>
                            </GlassCard>
                        );
                    })}
                </div>
            )}
        </div>
    );
}