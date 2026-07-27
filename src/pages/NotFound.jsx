import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Terminal } from 'lucide-react';
import CustomButton from '../components/ui/CustomButton';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4">
            <div className="max-w-md w-full text-center space-y-6 bg-slate-900/30 border border-slate-900 rounded-3xl p-8 backdrop-blur-xl">
                <div className="mx-auto h-12 w-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
                    <ShieldAlert size={24} />
                </div>

                <div className="space-y-2">
                    <h2 className="text-sm font-mono tracking-widest text-red-400 font-bold">ERR_RESOLVE_ASSET_404</h2>
                    <h3 className="text-xl font-black text-slate-200">TARGET ENDPOINT REJECTED</h3>
                    <p className="text-xs text-slate-500 font-mono leading-relaxed">
                        The spatial address array coordinate configuration you targeted does not compile to a valid client workspace page template.
                    </p>
                </div>

                <div className="p-3 bg-slate-950/80 border border-slate-900 rounded-xl text-left font-mono text-[10px] text-slate-500 space-y-1">
                    <p className="flex items-center gap-1.5"><Terminal size={11} className="text-teal-500" /> scope: client_viewport_routing</p>
                    <p className="flex items-center gap-1.5"><Terminal size={11} className="text-teal-500" /> status: terminated_unresolved</p>
                </div>

                <Link to="/dashboard" className="block pt-2">
                    <CustomButton variant="secondary" size="sm" className="w-full text-xs font-mono">
                        Return to Core Shell System
                    </CustomButton>
                </Link>
            </div>
        </div>
    );
}