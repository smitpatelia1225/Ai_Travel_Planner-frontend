import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, AlertCircle } from 'lucide-react';
import api from '../services/api'; // <-- Centralized API service instance Node

export default function ChatBot() {
    const [messages, setMessages] = useState([
        { id: 'init-1', role: 'assistant', content: 'System initialized. I am your AI Travel Specialist. Where are we exploring next?' }
    ]);
    const [input, setInput] = useState('');
    const [generating, setGenerating] = useState(false);
    const [runtimeError, setRuntimeError] = useState('');
    const chatEndRef = useRef(null);

    // Keep the terminal viewport pinned to the latest entries automatically
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, generating]);

    const handleTransmission = async (e) => {
        e.preventDefault();
        if (!input.trim() || generating) return;

        const userText = input.trim();
        setInput('');
        setRuntimeError('');
        setGenerating(true);

        // Instantly push user request frame into active viewport state array
        const userMessageId = `user-${Date.now()}`;
        setMessages(prev => [...prev, { id: userMessageId, role: 'user', content: userText }]);

        try {

            const response = await api.post('chat', { message: userText });

            if (response.data?.success) {
                setMessages(prev => [
                    ...prev,
                    {
                        id: `ai-${Date.now()}`,
                        role: 'assistant',
                        content: response.data.reply || response.data.data || "I've prepared a response for your trip."
                    }
                ]);
            } else {
                throw new Error("Unexpected response from the AI service.");
            }

        } catch (err) {
            console.error('--- AI COMMUNICATION ROUTE EXCEPTION ---', err);

            // Graceful error text isolation framework
            const displayError = err.response?.data?.message || err.message || 'Unable to contact the travel assistant. Please try again.';
            setRuntimeError(displayError);
        } finally {
            setGenerating(false);
        }
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col bg-slate-950/20 border border-slate-900 rounded-2xl overflow-hidden backdrop-blur-xl">
            {/* Header Telemetry Panel */}
            <div className="px-6 py-4 border-b border-slate-900 bg-slate-950/40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400 border border-teal-500/20">
                        <Sparkles size={16} />
                    </div>
                    <div>
                        <h3 className="text-xs font-bold text-slate-200 tracking-wide">AI Travel Agent</h3>
                        <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Plan trips with AI</p>
                    </div>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-1 bg-emerald-500/5 border border-emerald-500/10 rounded-full">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider">AI Ready</span>
                </div>
            </div>

            {/* Error Notification Framework Row */}
            {runtimeError && (
                <div className="px-6 py-3 bg-red-500/10 border-b border-red-500/20 flex items-center gap-2.5 text-xs text-red-400 font-medium select-all">
                    <AlertCircle size={14} className="shrink-0 text-red-500" />
                    <span>Something went wrong: {runtimeError}</span>
                </div>
            )}

            {/* Main Terminal Chat Loop Canvas */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
                {messages.map((msg) => {
                    const isAI = msg.role === 'assistant';
                    return (
                        <div key={msg.id} className={`flex gap-4 max-w-3xl ${isAI ? '' : 'ml-auto flex-row-reverse'}`}>
                            <div className={`h-8 w-8 rounded-xl shrink-0 border flex items-center justify-center shadow-md
                                ${isAI
                                    ? 'bg-teal-500/10 border-teal-500/20 text-teal-400'
                                    : 'bg-slate-800 border-slate-700 text-slate-300'
                                }`}
                            >
                                {isAI ? <Bot size={15} /> : <User size={15} />}
                            </div>
                            <div className={`px-4 py-3 rounded-2xl text-xs font-medium leading-relaxed shadow-inner
                                ${isAI
                                    ? 'bg-slate-900/60 border border-slate-900/80 text-slate-300 rounded-tl-none'
                                    : 'bg-gradient-to-r from-teal-500/15 to-teal-500/5 text-teal-300 border border-teal-500/20 rounded-tr-none'
                                }`}
                            >
                                {msg.content}
                            </div>
                        </div>
                    );
                })}

                {/* Processing/Generating Waiting Signal Animation */}
                {generating && (
                    <div className="flex gap-4 max-w-3xl">
                        <div className="h-8 w-8 rounded-xl shrink-0 bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center animate-pulse">
                            <Bot size={15} />
                        </div>
                        <div className="bg-slate-900/40 border border-slate-900/80 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 bg-teal-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                            <span className="h-1.5 w-1.5 bg-teal-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                            <span className="h-1.5 w-1.5 bg-teal-400 rounded-full animate-bounce" />
                        </div>
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>

            {/* Input Data Ingest Pipeline Bar */}
            <form onSubmit={handleTransmission} className="p-4 bg-slate-950/40 border-t border-slate-900 flex gap-3">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={generating ? "Planning your trip..." : "Ask anything about travel... (e.g. 'Plan a weekend trip to Tokyo')..."}
                    disabled={generating}
                    className="flex-1 bg-slate-900/60 border border-slate-900 rounded-xl px-4 py-3 text-xs font-medium text-slate-200 placeholder-slate-500 focus:outline-none focus:border-teal-500/30 focus:bg-slate-900 transition-all disabled:opacity-50"
                />
                <button
                    type="submit"
                    disabled={generating || !input.trim()}
                    className="px-4 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-bold rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/10 hover:shadow-teal-500/20 active:scale-95 transition-all cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
                >
                    <Send size={14} />
                </button>
            </form>
        </div>
    );
}