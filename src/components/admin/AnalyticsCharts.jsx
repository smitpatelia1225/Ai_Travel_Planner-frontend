import React from 'react';

export default function AnalyticsCharts() {
    // Production ready inline mock telemetry paths map tracking registration metrics over a 6-month scale
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/40 glass-panel">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">User Acquisition Curves</h3>
                <div className="h-48 flex items-end gap-3 px-2 pt-4 relative">
                    <svg className="absolute inset-0 w-full h-full p-2" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path d="M0,90 Q20,70 40,50 T80,20 T100,5" fill="none" stroke="rgba(20, 184, 166, 0.6)" strokeWidth="2" />
                    </svg>
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, idx) => (
                        <div key={month} className="flex-1 flex flex-col items-center gap-2 z-10">
                            <span className="text-3xs font-mono text-slate-600 font-bold">{month}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/40 glass-panel">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Gross Transaction Volumes</h3>
                <div className="h-48 flex items-end gap-4 px-4">
                    {[40, 65, 50, 85, 70, 95].map((height, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                            <div
                                className="w-full bg-gradient-to-t from-teal-500/20 to-teal-400/80 rounded-t-lg transition-all duration-1000"
                                style={{ height: `${height}%` }}
                            />
                            <span className="text-3xs font-mono text-slate-500 font-medium">M{i + 1}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}