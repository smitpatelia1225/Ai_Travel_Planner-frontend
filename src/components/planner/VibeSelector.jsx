import React from 'react';
import { Sparkles, Palmtree, Landmark, Flame, Compass, Coffee } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export default function VibeSelector({ selectedVibes = [], onToggleVibe }) {
    // Array matrix of available travel profiles
    const vibeOptions = [
        { id: 'relaxing', label: 'Relaxing / Leisure', desc: 'Relax on beaches, enjoy spas, scenic walks, and peaceful surroundings.', icon: <Palmtree size={18} />, color: 'text-cyan-400' },
        { id: 'cultural', label: 'Cultural / Historical', desc: 'Visit museums, historical landmarks, cultural attractions, and heritage sites.', icon: <Landmark size={18} />, color: 'text-amber-400' },
        { id: 'adventure', label: 'Adventure / Active', desc: 'Hiking, outdoor adventures, exciting activities, and nature experiences.', icon: <Flame size={18} />, color: 'text-orange-400' },
        { id: 'culinary', label: 'Food & Culinary', desc: 'Discover local cuisine, street food, cafés, and fine dining.', icon: <Coffee size={18} />, color: 'text-emerald-400' },
        { id: 'exploration', label: 'Urban Exploration', desc: 'Explore city attractions, shopping, nightlife, and local cafés.', icon: <Compass size={18} />, color: 'text-purple-400' }
    ];

    return (
        <div className="space-y-4">
            <div className="text-center sm:text-left">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2 justify-center sm:justify-start">
                    <Sparkles size={14} className="text-teal-400" /> Choose Your Travel Style
                </h3>
                <p className="text-[11px] font-mono text-slate-500 mt-1">Select the experiences you'd like to include in your trip.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {vibeOptions.map((vibe) => {
                    const isSelected = selectedVibes.includes(vibe.id);
                    return (
                        <GlassCard
                            key={vibe.id}
                            hoverEffect={true}
                            onClick={() => onToggleVibe(vibe.id)}
                            className={`p-4 text-left cursor-pointer transition-all border ${isSelected
                                ? 'bg-gradient-to-r from-teal-500/10 to-transparent border-teal-500/40 shadow-lg shadow-teal-500/5'
                                : 'bg-slate-950/40 border-slate-900/80 hover:border-slate-800'
                                }`}
                        >
                            <div className="flex gap-4 items-start">
                                <div className={`p-2.5 rounded-xl bg-slate-900 border ${isSelected ? 'border-teal-500/30' : 'border-slate-800'} ${vibe.color}`}>
                                    {vibe.icon}
                                </div>
                                <div className="space-y-1">
                                    <h4 className={`text-xs font-bold transition-colors ${isSelected ? 'text-teal-400' : 'text-slate-200'}`}>
                                        {vibe.label}
                                    </h4>
                                    <p className="text-[10px] font-medium leading-normal text-slate-500">
                                        {vibe.desc}
                                    </p>
                                </div>
                            </div>
                        </GlassCard>
                    );
                })}
            </div>
        </div>
    );
}