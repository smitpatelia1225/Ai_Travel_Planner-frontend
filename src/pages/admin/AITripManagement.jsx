import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Bot } from 'lucide-react';

export default function AITripManagement() {
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadTrips = async () => {
        try {
            setLoading(true);
            // 🌟 Now targets the newly registered express route perfectly
            const { data } = await api.get('admin/trips-audit');
            if (data.success) setTrips(data.data);
        } catch (err) {
            console.error("Failed parsing itinerary datastreams:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadTrips();
    }, []);

    return (
        <div className="space-y-6 animate-fadeIn">
            <div>
                <h2 className="text-xl font-bold text-slate-100 tracking-tight">AI Generated Itineraries</h2>
                <p className="text-xs text-slate-400">Audit system-generated AI itineraries and monitor usage logs.</p>
            </div>

            <div className="bg-slate-900/20 border border-slate-900 rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-900/60 border-b border-slate-800 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                            <th className="py-3 px-6">Creator</th>
                            <th className="py-3 px-6">Destination</th>
                            <th className="py-3 px-6">Duration</th>
                            <th className="py-3 px-6">Generation Engine</th>
                            <th className="py-3 px-6 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="5" className="text-center py-12 text-xs font-mono text-slate-500">
                                    Parsing artificial travel metrics records...
                                </td>
                            </tr>
                        ) : trips.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="text-center py-12 text-xs font-mono text-slate-500">
                                    No itinerary telemetry records returned from database cluster tables.
                                </td>
                            </tr>
                        ) : (
                            trips.map(trip => (
                                <tr key={trip._id} className="border-b border-slate-900/60 hover:bg-slate-900/20 text-xs">
                                    <td className="py-4 px-6 text-slate-300 font-medium">
                                        {trip.travelerName || trip.user?.name || 'Anonymous Tenant'}
                                    </td>
                                    <td className="py-4 px-6 text-slate-200 font-semibold">{trip.destination}</td>
                                    <td className="py-4 px-6 text-slate-400">
                                        {trip.durationDays || trip.seats || 0} Days Plan
                                    </td>
                                    <td className="py-4 px-6 text-teal-400 font-mono">
                                        <div className="flex items-center gap-1.5">
                                            <Bot size={13} />
                                            {trip.modelVersionUsed || 'gemini-1.5-pro'}
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 text-right">
                                        <button className="text-[11px] font-bold text-teal-500 hover:underline cursor-pointer">
                                            Inspect Nodes
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}