import React from 'react';

export default function LoadingSpinner({ size = 'medium', message = 'Processing criteria matrix...' }) {
    const dimensionMap = {
        small: 'h-6 w-6 border-2',
        medium: 'h-10 w-10 border-2',
        large: 'h-16 w-16 border-3'
    };

    return (
        <div className="w-full h-48 flex flex-col items-center justify-center gap-4">
            <div className={`animate-spin rounded-full ${dimensionMap[size]} border-teal-500/20 border-t-teal-400 shadow-md shadow-teal-500/10`} />
            {message && <p className="text-xs font-mono tracking-wider text-slate-500 animate-pulse">{message}</p>}
        </div>
    );
}