import React from 'react';
import { Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ItineraryTimeline({ itinerary = [] }) {
    if (!itinerary || itinerary.length === 0) {
        return (
            <div className="h-48 flex items-center justify-center border border-dashed border-slate-800 rounded-2xl text-xs font-mono text-slate-600">
                No itinerary has been generated for this trip.
            </div>
        );
    }

    // Check if incoming structure is pre-grouped or flat data. Group flat records seamlessly if needed.
    const uniqueDaysMap = {};

    itinerary.forEach((item) => {
        if (item.activities) {
            // Already structured as Day objects
            const dayNum = item.day;
            if (!uniqueDaysMap[dayNum]) uniqueDaysMap[dayNum] = { day: dayNum, title: item.title, activities: [] };
            uniqueDaysMap[dayNum].activities.push(...item.activities);
        } else {
            // Flat activity layout scheme directly matching your database schema model
            const dayNum = item.day || 1;
            if (!uniqueDaysMap[dayNum]) {
                uniqueDaysMap[dayNum] = { day: dayNum, title: `Day ${dayNum}`, activities: [] };
            }
            uniqueDaysMap[dayNum].activities.push({
                id: item._id || item.id,
                time: item.time,
                location: item.location || item.activity || "Activity",
                description: item.description || `Explore ${item.location || 'the destination.'}`,
                cost: item.estimatedCost !== undefined ? item.estimatedCost : "Free"
            });
        }
    });

    const chronospatialDays = Object.values(uniqueDaysMap).sort((a, b) => a.day - b.day);

    return (
        <div className="space-y-8 relative before:absolute before:inset-0 before:right-auto before:left-[11px] before:w-[2px] before:bg-gradient-to-b before:from-teal-500/30 before:via-slate-800 before:to-transparent pl-2">
            {chronospatialDays.map((day, dIdx) => {
                // 🌟 DYNAMICALLY CALCULATE TOTAL FOR THE CURRENT DAY BLOCK
                const totalDayCost = day.activities.reduce((sum, act) => {
                    const parsedCost = Number(act.cost);
                    return sum + (isNaN(parsedCost) ? 0 : parsedCost);
                }, 0);

                return (
                    <div key={`day-container-${day.day}-${dIdx}`} className="space-y-4 relative">
                        {/* Day Anchor Node */}
                        <div className="flex items-center gap-3">
                            <div className="h-6 w-6 rounded-md bg-teal-500 text-slate-950 flex items-center justify-center font-mono font-black text-xs shadow-md shadow-teal-500/20 z-10">
                                {day.day}
                            </div>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-teal-400">
                                {day.title}
                            </h3>
                        </div>

                        {/* Activities Map Nested Loop */}
                        <div className="pl-9 space-y-4">
                            {day.activities?.map((activity, aIdx) => {
                                const eventKey = activity.id || `act-node-${day.day}-${aIdx}-${activity.time || ''}`;
                                const displaysFree = activity.cost === 0 || activity.cost === "Free" || !activity.cost;

                                return (
                                    <motion.div
                                        key={eventKey}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: aIdx * 0.05 }}
                                        className="bg-slate-900/30 border border-slate-900 rounded-xl p-4 hover:border-slate-800 transition-colors group"
                                    >
                                        <div className="flex justify-between items-start gap-4 mb-2">
                                            <div className="space-y-1">
                                                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-slate-500 group-hover:text-slate-400 transition-colors">
                                                    <Clock size={12} className="text-teal-500/70" /> {activity.time || "Time not specified"}
                                                </span>
                                                <h4 className="text-sm font-bold text-slate-200 group-hover:text-teal-300 transition-colors">
                                                    {activity.location}
                                                </h4>
                                            </div>
                                            {displaysFree ? (
                                                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                                                    FREE
                                                </span>
                                            ) : (
                                                <span className="text-xs font-mono font-bold text-slate-300 flex items-center bg-slate-950/60 border border-slate-800/60 px-2 py-0.5 rounded-lg">
                                                    <span className="text-teal-400 mr-0.5 font-sans">₹</span>{Number(activity.cost).toLocaleString('en-IN')}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-xs text-slate-400 leading-relaxed">{activity.description}</p>
                                    </motion.div>
                                );
                            })}

                            {/* 🌟 INLINE SCHEDULE DAY-WISE TOTAL INJECTOR */}
                            <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-3 flex justify-between items-center font-mono text-[11px] tracking-tight">
                                <span className="text-slate-500 font-bold uppercase">Day {day.day} Total Cost</span>
                                <span className="text-amber-400 font-black text-xs bg-slate-950 px-2.5 py-1 rounded-md border border-slate-900">
                                    ₹{totalDayCost.toLocaleString('en-IN')}
                                </span>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}