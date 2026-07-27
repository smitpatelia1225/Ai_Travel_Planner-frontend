import React, { useState } from 'react';
import { CheckSquare, Square, Briefcase, Plus, Trash2 } from 'lucide-react';

export default function PackingList({ initialItems = [], onListUpdate }) {
    // 🛠️ FIX: Normalize initial items so both raw strings and objects parse cleanly
    const [items, setItems] = useState(() => {
        return initialItems.map((item, idx) => {
            if (typeof item === 'string') {
                return { id: `pack-${idx}-${Date.now()}`, name: item, packed: false };
            }
            return {
                id: item.id || item._id || `pack-${idx}`,
                name: item.name || item.text || '',
                packed: item.packed || false
            };
        });
    });
    const [input, setInput] = useState('');

    const toggleItem = (id) => {
        const adjusted = items.map(item => item.id === id ? { ...item, packed: !item.packed } : item);
        setItems(adjusted);
        if (onListUpdate) onListUpdate(adjusted);
    };

    const addItem = (e) => {
        e.preventDefault();
        if (!input.trim()) return;
        const itemObject = { id: `custom-${Date.now()}`, name: input.trim(), packed: false };
        const updated = [...items, itemObject];
        setItems(updated);
        if (onListUpdate) onListUpdate(updated);
        setInput('');
    };

    const removeItem = (id) => {
        const matrix = items.filter(item => item.id !== id);
        setItems(matrix);
        if (onListUpdate) onListUpdate(matrix);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-900 pb-3 mb-4">
                <Briefcase size={16} className="text-teal-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Dynamic Checklist Manifest</h3>
            </div>

            <form onSubmit={addItem} className="flex gap-2">
                <input
                    type="text"
                    placeholder="Add custom ledger gear item..."
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-teal-500"
                />
                <button type="submit" className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-teal-400 transition-colors">
                    <Plus size={16} />
                </button>
            </form>

            <div className="max-h-60 overflow-y-auto space-y-1.5 pr-1">
                {items.length === 0 ? (
                    <p className="text-[11px] font-mono text-slate-600 py-4 text-center">No structural gear provisions tracked.</p>
                ) : (
                    items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/20 border border-slate-900 hover:border-slate-800/80 transition-colors group">
                            <button onClick={() => toggleItem(item.id)} className="flex items-center gap-3 text-left">
                                {item.packed ? (
                                    <CheckSquare size={16} className="text-teal-400 shrink-0" />
                                ) : (
                                    <Square size={16} className="text-slate-600 shrink-0" />
                                )}
                                <span className={`text-xs ${item.packed ? 'line-through text-slate-500' : 'text-slate-300'}`}>{item.name}</span>
                            </button>

                            <button onClick={() => removeItem(item.id)} className="opacity-0 group-hover:opacity-100 p-1 text-slate-600 hover:text-red-400 transition-all rounded-md hover:bg-red-500/5">
                                <Trash2 size={13} />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}