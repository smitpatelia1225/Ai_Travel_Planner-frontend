import React from 'react';
import { Users, Server, CircleDollarSign, ShieldCheck } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export default function MetricsGrid({ telemetry = {} }) {
    const gridItems = [
        { label: 'Total Users', value: telemetry.totalUsers || '0', detail: 'Registered users', icon: <Users size={18} />, color: 'text-teal-400' },
        { label: 'Total Trips', value: telemetry.totalTrips || '0', detail: 'Trips created', icon: <Server size={18} />, color: 'text-indigo-400' },
        { label: 'API Usage Cost', value: telemetry.apiSpend ? `$${telemetry.apiSpend}` : '$0.00', detail: 'Estimated API cost', icon: <CircleDollarSign size={18} />, color: 'text-emerald-400' },
        { label: 'System Status', value: 'Online', detail: 'Role-based access enabled', icon: <ShieldCheck size={18} />, color: 'text-blue-400' }
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {gridItems.map((item, idx) => (
                <GlassCard key={idx} hoverEffect={false} className="border-slate-900">
                    <div className="flex justify-between items-center">
                        <div className="space-y-1">
                            <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500">{item.label}</p>
                            <h3 className="text-xl font-black text-slate-100 font-mono">{item.value}</h3>
                            <p className="text-[11px] text-slate-500">{item.detail}</p>
                        </div>
                        <div className={`p-2.5 bg-slate-950 border border-slate-900 rounded-lg ${item.color}`}>
                            {item.icon}
                        </div>
                    </div>
                </GlassCard>
            ))}
        </div>
    );
}