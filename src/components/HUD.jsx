import React, { memo } from 'react';

const HUD = memo(function HUD({ moves, elapsedSeconds }) {
    const formatTime = (secs) => {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    return (
        <div className="flex items-center gap-12 justify-center w-full mb-4">
            <div className="flex flex-col items-center group">
                <span className="stat-value neon-text text-4xl sm:text-5xl translate-y-1 transition-transform group-hover:scale-110">
                    {moves}
                </span>
                <span
                    className="text-[0.65rem] tracking-[0.25em] uppercase font-bold opacity-50 mt-2 transition-opacity group-hover:opacity-80"
                    style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-secondary)' }}
                >
                    Moves
                </span>
            </div>

            <div className="h-12 w-px bg-gradient-to-b from-transparent via-cyan-500/20 to-transparent" />

            <div className="flex flex-col items-center group">
                <span className="stat-value neon-text text-4xl sm:text-5xl translate-y-1 transition-transform group-hover:scale-110">
                    {formatTime(elapsedSeconds)}
                </span>
                <span
                    className="text-[0.65rem] tracking-[0.25em] uppercase font-bold opacity-50 mt-2 transition-opacity group-hover:opacity-80"
                    style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-secondary)' }}
                >
                    Time
                </span>
            </div>
        </div>
    );
});

export default HUD;
