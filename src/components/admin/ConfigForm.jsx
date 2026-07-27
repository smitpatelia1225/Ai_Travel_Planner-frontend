import React, { useState } from 'react';
import { Save, Sliders, Info } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import CustomButton from '../ui/CustomButton';

export default function ConfigForm({ initialConfig = {}, onSave }) {
    const [config, setConfig] = useState({
        modelName: initialConfig.modelName || 'gemini-2.5-flash',
        temperature: initialConfig.temperature || 0.7,
        systemPrompt: initialConfig.systemPrompt || 'You are an elite automated travel mapping agent.'
    });
    const [saving, setSaving] = useState(false);

    // Hardcoded user authentication context verification structure matching platform standard
    const currentUser = { role: 'admin' };
    const isAdmin = currentUser?.role === 'admin';

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isAdmin) {
            return alert('Unauthorized: Modifying core execution architecture variables requires administrative rights.');
        }

        setSaving(true);
        await onSave(config);
        setSaving(false);
    };

    return (
        <GlassCard hoverEffect={false} className="border-slate-900">
            <div className="flex items-center gap-2 mb-6 border-b border-slate-900/80 pb-4">
                <Sliders size={16} className="text-amber-400" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">LLM Generation Architecture</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Model Blueprint</label>
                        <select
                            value={config.modelName}
                            disabled={!isAdmin}
                            onChange={e => setConfig({ ...config, modelName: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs font-mono text-slate-200 focus:outline-none focus:border-amber-500 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            <option value="gemini-2.5-flash">gemini-2.5-flash</option>
                            <option value="gemini-2.5-pro">gemini-2.5-pro</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                            Temperature Variant: <span className="text-amber-400 font-bold">{config.temperature}</span>
                        </label>
                        <input
                            type="range" min="0" max="1" step="0.1"
                            value={config.temperature}
                            disabled={!isAdmin}
                            onChange={e => setConfig({ ...config, temperature: parseFloat(e.target.value) })}
                            className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer border border-slate-800 accent-amber-500 disabled:opacity-40 disabled:cursor-not-allowed"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Core Operational Directive (System Prompt)</label>
                    <textarea
                        rows={4}
                        value={config.systemPrompt}
                        disabled={!isAdmin}
                        onChange={e => setConfig({ ...config, systemPrompt: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs leading-relaxed text-slate-300 focus:outline-none focus:border-amber-500 font-sans disabled:opacity-40 disabled:cursor-not-allowed"
                    />
                </div>

                <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl flex gap-2.5 items-start">
                    <Info size={14} className="text-amber-400 shrink-0 mt-0.5" />
                    <p className="text-[11px] leading-normal text-slate-400">
                        Modifying execution variables forces context resets. Downstream generations directly mirror these runtime constraints.
                    </p>
                </div>

                <div className="flex justify-end pt-2">
                    <CustomButton
                        variant="primary"
                        type="submit"
                        disabled={saving || !isAdmin}
                        className="!from-amber-500 !to-orange-500 text-xs !py-2 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                        <Save size={13} /> {saving ? 'Writing Parameters...' : 'Commit Variable Array'}
                    </CustomButton>
                </div>
            </form>
        </GlassCard>
    );
}