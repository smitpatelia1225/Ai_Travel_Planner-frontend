import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Sparkles, Wallet, Terminal, ArrowRight, ArrowUpRight } from 'lucide-react';
import CustomButton from '../components/ui/CustomButton';
import GlassCard from '../components/ui/GlassCard';

export default function Home() {
    // Feature array mapping matrix for the upgraded showcase section
    const features = [
        {
            icon: <Sparkles size={18} className="text-teal-400" />,
            title: "AI Trip Planner",
            desc: "Create personalized day-by-day travel itineraries based on your destination, budget, and travel preferences."
        },
        {
            icon: <Wallet size={18} className="text-emerald-400" />,
            title: "Smart Budget Tracking",
            desc: "Track your travel expenses, stay within budget, and monitor spending throughout your trip."
        },
        {
            icon: <Terminal size={18} className="text-purple-400" />,
            title: "AI Travel Assistant",
            desc: "Ask travel questions, discover local attractions, find restaurants, and update your itinerary anytime with AI assistance."
        }
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-start px-4 py-16 sm:py-24 relative overflow-hidden">

            {/* Structural Ambient Mesh Background Layers */}
            <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:32px_32px] opacity-25" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-r from-teal-500/10 via-slate-950 to-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />

            {/* Core Branding Container */}
            <div className="max-w-5xl text-center space-y-16 relative z-10 my-auto">

                {/* Hero Headers and Meta Copy Block */}
                <div className="max-w-3xl mx-auto space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: -15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-[11px] font-mono tracking-wider text-teal-400 uppercase shadow-inner"
                    >
                        <Compass size={12} className="animate-spin-slow" /> Smart Travel Planning
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1] bg-gradient-to-b from-white via-slate-200 to-slate-400 bg-clip-text text-transparent uppercase"
                    >
                        Plan Your Perfect <br />
                        <span className="bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                            Vacation
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-medium"
                    >
                        Plan your next trip in minutes. Tell our AI your destination, budget, travel dates, and preferences, and receive a personalized itinerary tailored just for you.
                    </motion.p>

                    {/* Interactive Navigation Call-To-Actions */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
                    >
                        <Link to="/login" className="w-full sm:w-auto">
                            <CustomButton variant="primary" size="lg" className="w-full sm:w-auto group min-w-[140px] bg-gradient-to-r from-teal-500 to-emerald-500 border-none hover:shadow-lg hover:shadow-teal-500/10">
                                Start Planning <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                            </CustomButton>
                        </Link>
                        <Link to="/register" className="w-full sm:w-auto">
                            <CustomButton variant="secondary" size="lg" className="w-full sm:w-auto min-w-[140px] border-slate-800 hover:bg-slate-900/60 text-slate-300">
                                Create Account
                            </CustomButton>
                        </Link>
                    </motion.div>
                </div>

                {/* Upgraded Showcase Features Preview Grid Layout */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto pt-8 border-t border-slate-900"
                >
                    {features.map((item, idx) => (
                        <GlassCard
                            key={idx}
                            hoverEffect={true}
                            className="p-5 text-left bg-slate-950/40 border border-slate-900/80 group flex flex-col justify-between"
                        >
                            <div className="space-y-3">
                                <div className="h-9 w-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shadow-md">
                                    {item.icon}
                                </div>
                                <h3 className="text-sm font-bold text-slate-200 group-hover:text-teal-400 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-[11px] font-medium leading-relaxed text-slate-500 group-hover:text-slate-400 transition-colors">
                                    {item.desc}
                                </p>
                            </div>
                            <div className="flex justify-end pt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <ArrowUpRight size={14} className="text-slate-600" />
                            </div>
                        </GlassCard>
                    ))}
                </motion.div>

            </div>
        </div>
    );
}