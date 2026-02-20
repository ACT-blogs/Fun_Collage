import React from 'react';

export default function Header() {
    return (
        <header className="w-full text-center py-8 px-4 relative flex flex-col items-center justify-center">
            {/* Elegant Top Line */}
            <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent mb-6 opacity-60" />

            <div className="relative z-10 flex flex-col items-center">
                {/* Event Badge */}
                <span
                    className="text-[0.65rem] tracking-[0.4em] uppercase mb-3 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 backdrop-blur-sm"
                    style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-secondary)' }}
                >
                    FuturiX 2K26
                </span>

                {/* Main Title - FUN COLLAGE */}
                <h1
                    className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tighter leading-none mb-2 neon-text"
                    style={{ fontFamily: 'var(--font-heading)' }}
                >
                    FUN COLLAGE
                </h1>

                {/* Subtitle / Description */}
                <p
                    className="text-sm sm:text-base mt-2 font-light tracking-wide opacity-80"
                    style={{ fontFamily: 'var(--font-body)', color: 'var(--text-secondary)' }}
                >
                    Aesthetic Sliding Challenge
                </p>
            </div>

            {/* Elegant Bottom Line */}
            <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent mt-6 opacity-60" />
        </header>
    );
}
