import React from 'react';
import { motion } from 'framer-motion';

export default function CustomButton({ children, type = 'button', variant = 'primary', size = 'md', disabled = false, onClick, className = '' }) {
    const baseStyle = "inline-flex items-center justify-center font-bold tracking-wide transition-all rounded-xl border focus:outline-none disabled:opacity-40 disabled:pointer-events-none";

    const variants = {
        primary: "bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 border-transparent hover:brightness-110 shadow-lg shadow-teal-500/10",
        secondary: "bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-800 hover:border-slate-700",
        danger: "bg-red-500/10 hover:bg-red-500/20 text-red-400 border-red-500/20 hover:border-red-500/30"
    };

    const sizes = {
        sm: "px-3.5 py-1.5 text-xs gap-1.5",
        md: "px-5 py-2.5 text-sm gap-2",
        lg: "px-7 py-3.5 text-base gap-2.5"
    };

    return (
        <motion.button
            whileTap={{ scale: disabled ? 1 : 0.98 }}
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
        >
            {children}
        </motion.button>
    );
}