import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/authContext';
import { Compass, LayoutDashboard, Wallet, MessageSquare, ShieldCheck, LogOut, Bookmark } from 'lucide-react'; // 🛠️ FIX: Added Bookmark Icon import
import { motion } from 'framer-motion';

export default function Sidebar() {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const menuItems = [
        { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
        { path: '/planner', label: 'AI Trip Planner', icon: <Compass size={18} /> },
        // 🛠️ FIX: Appended your new Saved Trips landing matrix target link
        { path: '/saved-trips', label: 'Saved Trips', icon: <Bookmark size={18} className="text-teal-400" /> },
        { path: '/chat', label: 'AI Assistant', icon: <MessageSquare size={18} /> },
    ];

    return (
        <aside className="w-64 border-r border-slate-900 bg-slate-950/60 backdrop-blur-xl flex flex-col justify-between p-5 fixed h-screen top-0 left-0 z-30">
            <div>
                {/* Branding Container Anchor */}
                <div className="flex items-center gap-3 px-2 py-4 mb-8">
                    <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center font-black text-slate-950 shadow-md shadow-teal-500/20">
                        ✈️
                    </div>
                    <span className="font-black text-lg tracking-wider bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                        AI Travel Planner
                    </span>
                </div>

                {/* Dynamic Nav link mapping configuration based on account matrix user rules */}
                <nav className="space-y-1">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium text-sm transition-all group ${isActive
                                    ? 'bg-gradient-to-r from-teal-500/15 to-teal-500/5 text-teal-400 border border-teal-500/20 font-semibold shadow-inner shadow-teal-500/5'
                                    : 'text-slate-400 hover:bg-slate-900/60 hover:text-slate-200'
                                }`
                            }
                        >
                            <span className="transition-colors group-hover:text-teal-400">{item.icon}</span>
                            {item.label}
                        </NavLink>
                    ))}

                    {/* Conditional Back-office deployment check targeting only admin roles */}
                    {user?.role === 'admin' && (
                        <NavLink
                            to="/admin"
                            className={({ isActive }) =>
                                `flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium text-sm border transition-all ${isActive
                                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/30 font-semibold shadow-md'
                                    : 'text-amber-400/70 border-amber-500/10 hover:bg-amber-500/5 hover:text-amber-400'
                                }`
                            }
                        >
                            <ShieldCheck size={18} />
                            Admin Panel
                        </NavLink>
                    )}
                </nav>
            </div>

            {/* Disconnect and user summary drawer anchor block */}
            <div className="pt-4 border-t border-slate-900/80 space-y-3">
                <div className="flex items-center gap-3 px-2 py-1">
                    <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs text-teal-400 border border-slate-700 uppercase">
                        {user?.name?.slice(0, 2)}
                    </div>
                    <div className="truncate">
                        <h4 className="text-xs font-bold text-slate-300 truncate">{user?.name}</h4>
                        <p className="text-[10px] font-mono text-slate-500 capitalize">{user?.role} Account</p>
                    </div>
                </div>

                <button
                    onClick={() => { logout(); navigate('/login'); }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-slate-500 hover:text-red-400 hover:bg-red-500/5 rounded-xl transition-all"
                >
                    <LogOut size={14} />
                    Logout
                </button>
            </div>
        </aside>
    );
}