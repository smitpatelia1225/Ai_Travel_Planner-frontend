import React, { useContext } from 'react';
import { AuthContext } from '../../context/authContext';
import { Bell, User, LogOut, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const { user, logout } = useContext(AuthContext);

    return (
        <header className="w-full h-16 border-b border-slate-800/60 bg-slate-950/40 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-10">
            {/* Search Bar or contextual route breadcrumb placeholder */}
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-500">
                <span className="text-teal-500">~</span> / root / app / {window.location.pathname.split('/')[1] || 'dashboard'}
            </div>

            {/* Global Actions Utility Array */}
            <div className="flex items-center gap-4 ml-auto">
                <button className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-900 rounded-xl transition-all border border-transparent hover:border-slate-800">
                    <Bell size={18} />
                </button>

                <div className="h-6 w-[1px] bg-slate-800" />

                {/* Action Anchor Profile Card */}
                <div className="flex items-center gap-3 pl-2">
                    <div className="flex flex-col text-right hidden sm:block">
                        <span className="text-xs font-bold text-slate-200">{user?.name}</span>
                        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{user?.role} tenant</span>
                    </div>

                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="h-9 w-9 rounded-xl bg-gradient-to-tr from-teal-500/20 to-emerald-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400 font-bold text-sm shadow-lg shadow-teal-500/5 cursor-pointer"
                    >
                        {user?.name?.charAt(0).toUpperCase()}
                    </motion.div>
                </div>
            </div>
        </header>
    );
}