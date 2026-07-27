import React from 'react';
import { motion } from 'framer-motion';

// 🛠️ FIX: Added "...props" to collect onClick, id, or any other standard HTML attributes
export default function GlassCard({ children, className = '', hoverEffect = true, delay = 0, ...props }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay }}
            whileHover={hoverEffect ? { y: -4, borderColor: 'rgba(255, 255, 255, 0.12)', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.5)' } : {}}

            // 🛠️ FIX: Spreading "...props" onto the div attaches your onClick handler securely
            {...props}

            className={`bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-2xl p-6 shadow-xl relative transition-colors duration-300 ${className}`}
        >
            {children}
        </motion.div>
    );
}