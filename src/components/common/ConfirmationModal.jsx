import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmationModal({ isOpen, onClose, onConfirm, title, message }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
            <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-slate-900/90 p-6 shadow-2xl glass-panel">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3 text-amber-400">
                        <div className="p-2 rounded-lg bg-amber-500/10">
                            <AlertTriangle size={22} />
                        </div>
                        <h3 className="text-lg font-bold text-slate-100">{title || 'Confirm Action'}</h3>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {message || 'Are you absolutely sure you want to proceed with this destructive operation? This cannot be undone.'}
                </p>

                <div className="flex items-center justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-slate-200 rounded-xl hover:bg-white/5 transition-all"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => {
                            onConfirm();
                            onClose();
                        }}
                        className="px-4 py-2 text-sm font-semibold bg-rose-500 hover:bg-rose-600 text-white rounded-xl transition-all shadow-lg shadow-rose-500/10 cursor-pointer"
                    >
                        Confirm Action
                    </button>
                </div>
            </div>
        </div>
    );
}