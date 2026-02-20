import React, { memo } from 'react';

const Controls = memo(function Controls({
    soundEnabled,
    mode, // 'photo' | 'number'
    theme, // 'light' | 'dark'
    onToggleMode,
    onReset,
    onToggleSound,
    onToggleTheme,
}) {
    return (
        <div className="flex flex-col items-center gap-5 w-full max-w-md mx-auto">
            {/* Top Row: Theme & Sound (Subtle Controls) */}
            <div className="flex items-center justify-between w-full px-8 opacity-80 hover:opacity-100 transition-opacity">
                {/* ID: Using theme toggle */}
                <button
                    onClick={onToggleTheme}
                    title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
                    className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                    {theme === 'light' ? '🌙' : '☀️'}
                </button>

                <div className="h-4 w-px bg-current opacity-20 mx-4" />

                <button
                    onClick={onToggleSound}
                    title={soundEnabled ? 'Mute' : 'Unmute'}
                    className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                    {soundEnabled ? '🔊' : '🔇'}
                </button>
            </div>

            {/* Main Action Row */}
            <div className="flex items-center gap-4 w-full justify-center">
                {/* Mode Toggle */}
                <button
                    onClick={onToggleMode}
                    className="btn-elegant px-6 py-3 flex items-center gap-3 text-sm flex-1 justify-center transition-all hover:scale-105 active:scale-95"
                    style={{ minWidth: '160px' }}
                >
                    {mode === 'photo' ? (
                        <>
                            <span className="text-lg">🖼️</span>
                            <span className="font-medium">Photo View</span>
                        </>
                    ) : (
                        <>
                            <span className="text-lg">🔢</span>
                            <span className="font-medium">Number View</span>
                        </>
                    )}
                </button>

                {/* Shuffle Button */}
                <button
                    onClick={onReset}
                    className="btn-elegant px-6 py-3 flex items-center gap-2 text-sm flex-1 justify-center hover:border-pink-500/50 hover:shadow-pink-500/20 transition-all hover:scale-105 active:scale-95"
                >
                    <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    <span>Shuffle</span>
                </button>
            </div>
        </div>
    );
});

export default Controls;
