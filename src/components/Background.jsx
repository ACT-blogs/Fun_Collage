import React, { memo, useEffect, useState } from 'react';

/**
 * Background Component
 * Renders a sophisticated "Self-Assembling Grid" animation.
 * Tiles float in from the depths, snap into a rigid grid structure, glow, and then dissolve.
 * Creates a "Future Construction" aesthetic consistent with the Sliding Puzzle theme.
 */
const Background = memo(() => {
    // Grid configuration
    const cols = 8;
    const rows = 6;
    const totalSlots = cols * rows;

    // Generate stable random delays for the assembly effect
    const [tiles] = useState(() =>
        Array.from({ length: totalSlots }).map((_, i) => ({
            id: i,
            row: Math.floor(i / cols),
            col: i % cols,
            // Randomize timing
            delay: Math.random() * 20, // 0-20s start delay
            duration: 8 + Math.random() * 6, // 8-14s cycle
        }))
    );

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10 bg-black">
            {/* Deep Space Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900 to-black opacity-90" />

            {/* Ambient Glows */}
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-cyan-500/10 blur-[120px] rounded-full animate-pulse-slow" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 blur-[120px] rounded-full animate-pulse-slow" style={{ animationDelay: '2s' }} />

            {/* Perspective Container */}
            <div
                className="absolute inset-0 flex items-center justify-center transform-gpu"
                style={{
                    perspective: '1000px',
                    transformStyle: 'preserve-3d',
                }}
            >
                {/* The Grid Plane */}
                <div
                    className="relative w-[120vw] h-[120vh] grid gap-4"
                    style={{
                        gridTemplateColumns: `repeat(${cols}, 1fr)`,
                        gridTemplateRows: `repeat(${rows}, 1fr)`,
                        transform: 'rotateX(15deg) rotateY(0deg) scale(1.1) translateZ(-50px)',
                        opacity: 0.6,
                    }}
                >
                    {tiles.map((tile) => (
                        <div
                            key={tile.id}
                            className="relative flex items-center justify-center group"
                        >
                            {/* The Tile - Animating In and Out */}
                            <div
                                className="absolute inset-0 border border-white/5 bg-white/5 backdrop-blur-[1px] rounded-lg shadow-lg"
                                style={{
                                    animation: `assemble-grid ${tile.duration}s ease-in-out infinite`,
                                    animationDelay: `-${tile.delay}s`,
                                }}
                            >
                                {/* Inner Detail (Tech marker) */}
                                <div className="absolute top-1 left-1 w-1 h-1 bg-cyan-400/30 rounded-full" />
                                <div className="absolute bottom-1 right-1 w-1 h-1 bg-purple-400/30 rounded-full" />

                                {/* "Set" Flash Effect */}
                                <div
                                    className="absolute inset-0 bg-cyan-400/20 opacity-0"
                                    style={{
                                        animation: `flash-set ${tile.duration}s ease-in-out infinite`,
                                        animationDelay: `-${tile.delay}s`,
                                    }}
                                />
                            </div>

                            {/* Static Grid Marker (faint) */}
                            <div className="absolute inset-2 border border-dashed border-white/5 rounded-md opacity-20" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
});

export default Background;
