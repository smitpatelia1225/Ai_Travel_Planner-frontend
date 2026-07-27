import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';// Used for navigation after logout
import {
  LayoutDashboard, Users, Settings, LogOut
} from 'lucide-react';
import useAuth from '../../hooks/useAuth'; // Authentication hook

export default function AdminSidebar() {
  const { logout } = useAuth(); // Logout function
  const navigate = useNavigate(); // Navigation hook

  // Navigation links
  const navigationLinks = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Users', path: '/admin/users', icon: Users },
  ];

  // Log out the current user and redirect to the login page.
  const handleLogoutClick = () => {
    console.log('--- SESSION DEACTIVATION SEQUENCE INITIATED ---');
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <aside className="w-64 h-screen shrink-0 border-r border-slate-900 bg-slate-950/40 backdrop-blur-xl p-4 flex flex-col justify-between">
      <div className="space-y-6">
        <div className="px-3 py-2 border-b border-slate-900/80">
          <p className="text-3xs font-mono text-slate-500 uppercase tracking-wider">AI Travel Planner</p>
        </div>

        <nav className="space-y-1">
          {navigationLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide border transition-all duration-200 group
                  ${isActive
                    ? 'bg-teal-500/10 text-teal-400 border-teal-500/20 font-bold shadow-lg shadow-teal-500/2'
                    : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-white/2'
                  }
                `}
              >
                <Icon size={16} className="shrink-0 group-hover:scale-105 transition-transform" />
                <span>{link.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-slate-900/80">
        <button
          type="button"
          onClick={handleLogoutClick} // Handle logout
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-500 hover:text-rose-400 hover:bg-rose-500/5 border border-transparent transition-all cursor-pointer"
        >
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}