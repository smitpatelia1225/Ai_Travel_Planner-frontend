import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export default function ToastNotification({ type = 'info', message, onClose, duration = 4000 }) {
    useEffect(() => {
        const timer = setTimeout(() => onClose(), duration);
        return () => clearTimeout(timer);
    }, [onClose, duration]);

    const configs = {
        success: { icon: CheckCircle, style: 'border-emerald-500/20 bg-emerald-950/30 text-emerald-400' },
        error: { icon: AlertCircle, style: 'border-rose-500/20 bg-rose-950/30 text-rose-400' },
        info: { icon: Info, style: 'border-teal-500/20 bg-teal-950/30 text-teal-400' }
    };

    const Config = configs[type] || configs.info;
    const Icon = Config.icon;

    return (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-xl shadow-2xl transition-all duration-300 transform translate-y-0 animate-fadeIn ${Config.style}`}>
            <Icon size={18} className="shrink-0" />
            <span className="text-xs font-medium tracking-wide text-slate-200 pr-4">{message}</span>
            <button
                onClick={onClose}
                className="p-0.5 rounded-md hover:bg-white/10 text-slate-400 hover:text-slate-200 transition-colors"
            >
                <X size={14} />
            </button>
        </div>
    );
}