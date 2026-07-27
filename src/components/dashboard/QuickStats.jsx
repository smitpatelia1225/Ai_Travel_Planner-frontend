import React from 'react';
import { Compass, Wallet, TrendingUp, Sparkles } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export default function QuickStats({ trips = [], analytics = {} }) {
    // Derive visual reporting data from properties
    const activeCount = trips.filter(t => new Date(t.endDate) >= new Date()).length;
    const grandTotalBudget = trips.reduce((acc, curr) => acc + (Number(curr.budget) || 0), 0);

    const matrices = [
        { label: 'Strategic Routes', value: trips.length, subtitle: `${activeCount} active deployments`, icon: <Compass size={20} />, color: 'text-teal-400' },
        {
            label: 'Capital Allocated',
            // 🛠️ FIXED: Changed '$' to '₹' and set localization parsing parameters to 'en-IN'
            value: `₹${grandTotalBudget.toLocaleString('en-IN')}`,
            subtitle: 'Aggregated total',
            icon: <Wallet size={20} />,
            color: 'text-emerald-400'
        },
        { label: 'AI Synthesis Count', value: trips.filter(t => t.isAiGenerated !== false).length, subtitle: 'Orchestrated schedules', icon: <Sparkles size={20} />, color: 'text-purple-400' },
        { label: 'Efficiency Index', value: '94.2%', subtitle: 'Budget accuracy margin', icon: <TrendingUp size={20} />, color: 'text-blue-400' }
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {matrices.map((stat, idx) => (
                <GlassCard key={idx} delay={idx * 0.05} className="relative overflow-hidden group">
                    <div className="flex justify-between items-start">
                        <div className="space-y-2">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{stat.label}</p>
                            <h3 className="text-2xl font-black text-slate-100 tracking-tight group-hover:text-teal-400 transition-colors">{stat.value}</h3>
                            <p className="text-[11px] font-mono text-slate-500">{stat.subtitle}</p>
                        </div>
                        <div className={`p-3 bg-slate-950/60 rounded-xl border border-slate-900 ${stat.color}`}>
                            {stat.icon}
                        </div>
                    </div>
                </GlassCard>
            ))}
        </div>
    );
}