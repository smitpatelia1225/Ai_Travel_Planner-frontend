import React from 'react';
import { Map, Info, Compass } from 'lucide-react';

export default function MapViewport({ coordinates = {}, pointsOfInterest = [] }) {
    // Simulating coordinates mapping context parameters fallback structures
    const targetLat = coordinates.lat || '48.8566';
    const targetLng = coordinates.lng || '2.3522';

    return (
        <div className="w-full space-y-4">
            {/* Container holding embedded viewport representation layer */}
            <div className="w-full h-80 rounded-2xl border border-slate-900 bg-slate-950 overflow-hidden relative group">
                {/* Placeholder mesh/grid styling mimicking live tracking vectors */}
                <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40 flex items-center justify-center" />

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-slate-950/40 backdrop-blur-[1px]">
                    <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-teal-400 mb-3 group-hover:scale-105 transition-transform duration-300">
                        <Map size={24} className="animate-pulse" />
                    </div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300">Geographic Routing Overlay</h4>
                    <p className="text-[11px] font-mono text-slate-500 mt-1">Lat: {targetLat} • Long: {targetLng}</p>

                    <span className="mt-4 px-3 py-1 bg-slate-900/80 border border-slate-800 rounded-lg font-mono text-[9px] text-slate-400">
                        API ACCESS TOKEN MAPPED CONTAINER ACTIVE
                    </span>
                </div>
            </div>

            {/* Linked Points of Interest contextual table element */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {pointsOfInterest.slice(0, 4).map((poi, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-slate-900/30 border border-slate-900/80 rounded-xl">
                        <div className="h-6 w-6 rounded-md bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 text-xs font-mono shrink-0">
                            {idx + 1}
                        </div>
                        <div className="truncate">
                            <p className="text-xs font-bold text-slate-200 truncate">{poi.name || poi}</p>
                            <p className="text-[10px] font-mono text-slate-500 truncate">{poi.category || "Waypoint Index Token"}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}