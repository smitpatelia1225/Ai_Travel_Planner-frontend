import React from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';

export default function AuthLayout() {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4 relative overflow-hidden">
            {/* Background Vector Blur Ambient Decorators */}
            <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

            {/* Structural Central Containment Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-md bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-3xl p-8 shadow-2xl relative z-10"
            >
                {/* 🔒 NON-CLICKABLE BRANDING AREA (Changed from Link to standard div) */}
                <div className="flex flex-col items-center mb-8 select-none pointer-events-none">
                    {/* Icon Asset Container */}
                    <div className="h-11 w-11 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center text-slate-950 shadow-lg shadow-teal-500/20 mb-3">
                        <Compass size={22} className="animate-spin-slow" />
                    </div>

                    {/* Primary Title */}
                    <h2 className="text-xl font-black tracking-widest text-slate-100 uppercase font-mono leading-none">
                        AI TRIP PLANNER
                    </h2>

                    {/* Subtitle */}
                    <p className="text-[10px] font-bold text-teal-400/80 uppercase font-mono tracking-wider mt-2">
                        Smart Holiday Engine
                    </p>
                </div>

                {/* Nested routes load here */}
                <Outlet />
            </motion.div>
        </div>
    );
}