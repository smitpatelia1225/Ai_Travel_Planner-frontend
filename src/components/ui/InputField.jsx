import React from 'react';

export default function InputField({ label, type = 'text', placeholder, value, onChange, error, icon, required = false, name, min }) {
    return (
        <div className="w-full space-y-2">
            {label && (
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                    {label} {required && <span className="text-teal-500">*</span>}
                </label>
            )}

            <div className="relative">
                {icon && (
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 transition-colors pointer-events-none group-focus-within:text-teal-500">
                        {icon}
                    </div>
                )}

                <input
                    name={name}
                    type={type}
                    min={min}
                    required={required}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    className={`w-full bg-slate-950/80 border rounded-xl py-3 px-4 text-sm text-slate-100 placeholder-slate-600 transition-all duration-200 focus:outline-none ${icon ? 'pl-11' : 'pl-4'
                        } ${error
                            ? 'border-red-500/40 focus:border-red-500'
                            : 'border-slate-800 focus:border-teal-500/80 focus:shadow-sm focus:shadow-teal-500/5'
                        }`}
                />
            </div>

            {error && (
                <p className="text-[11px] text-red-400 font-medium pl-1 animate-fadeIn">
                    {error}
                </p>
            )}
        </div>
    );
}