import React from 'react';
import { Sparkles } from 'lucide-react';

export default function ChatSuggestions({ onSuggestionSelect }) {
    const hooks = [
        "Draft a 3-day dynamic walking route variant",
        "Identify optimization holes inside my current ledger ceiling",
        "What unexpected packing exceptions apply to this destination?",
        "Generate localized cultural custom directives"
    ];

    return (
        <div className="w-full p-4 border-b border-slate-900 bg-slate-900/10 space-y-2.5">
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-teal-400/80">
                <Sparkles size={11} /> Contextual Query Injections
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {hooks.map((phrase, idx) => (
                    <button
                        key={idx} onClick={() => onSuggestionSelect(phrase)}
                        className="text-left text-xs text-slate-400 bg-slate-950 border border-slate-900 hover:border-teal-500/30 hover:text-teal-300 px-3 py-2 rounded-xl transition-all truncate"
                    >
                        {phrase}
                    </button>
                ))}
            </div>
        </div>
    );
}