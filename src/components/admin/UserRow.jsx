import React from 'react';
import { UserX, UserCheck, Trash2, Shield } from 'lucide-react';

export default function UserRow({ user, onStatusChange, onDelete }) {
    const isSuspended = user.accountStatus === 'suspended' || user.status === 'suspended' || user.status === 'inactive' || user.isActive === false;

    return (
        <tr className="border-b border-slate-900/60 hover:bg-slate-900/30 transition-colors">
            {/* User Details */}
            <td className="py-4 px-6">
                <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-slate-300 text-sm font-mono">
                        {(user.name || user.email || 'U').charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-200">{user.name || 'Unnamed User'}</p>
                        <p className="text-[11px] font-mono text-slate-500">{user.email}</p>
                    </div>
                </div>
            </td>

            {/* Role */}
            <td className="py-4 px-6">
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold ${user.role === 'admin'
                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    : 'bg-slate-800/80 text-slate-400 border border-slate-700/50'
                    }`}>
                    {user.role === 'admin' && <Shield size={10} />}
                    {user.role || 'user'}
                </span>
            </td>

            {/* Joined Date */}
            <td className="py-4 px-6 text-xs font-mono text-slate-400">
                {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
            </td>

            {/* Status */}
            <td className="py-4 px-6">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold ${isSuspended
                    ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    : 'bg-teal-500/10 text-teal-400 border border-teal-500/20'
                    }`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${isSuspended ? 'bg-rose-400 animate-pulse' : 'bg-teal-400'}`}></span>
                    {isSuspended ? 'Suspended' : 'Active'}
                </span>
            </td>

            {/* Actions Column with Suspend & Delete Buttons */}
            <td className="py-4 px-6 text-right">
                <div className="flex items-center justify-end gap-2">
                    {/* Suspend / Activate Toggle */}
                    {isSuspended ? (
                        <button
                            onClick={() => onStatusChange(user._id, 'active')}
                            title="Activate Account"
                            className="p-2 rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/20 hover:bg-teal-500/20 transition-all cursor-pointer flex items-center gap-1 text-xs font-mono font-semibold"
                        >
                            <UserCheck size={14} />
                            <span>Activate</span>
                        </button>
                    ) : (
                        <button
                            onClick={() => onStatusChange(user._id, 'suspended')}
                            title="Suspend Account"
                            className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-all cursor-pointer flex items-center gap-1 text-xs font-mono font-semibold"
                        >
                            <UserX size={14} />
                            <span>Suspend</span>
                        </button>
                    )}

                    {/* 🌟 DELETE USER BUTTON */}
                    <button
                        onClick={() => onDelete(user._id, user.name || user.email)}
                        title="Delete Account Permanently"
                        className="p-2 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/30 transition-all cursor-pointer flex items-center gap-1 text-xs font-mono font-semibold"
                    >
                        <Trash2 size={14} />
                        <span>Delete</span>
                    </button>
                </div>
            </td>
        </tr>
    );
}