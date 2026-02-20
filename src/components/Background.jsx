import React, { memo } from 'react';

/**
 * Background Component
 * Renders floating "puzzle tiles" in the background for a thematic effect.
 */
const Background = memo(() => {
    // Generate random "puzzle tiles"
    const tiles = Array.from({ length: 12 }).map((_, i) => {
        const size = 60 + Math.random() * 60; // 60px - 120px
        return {
            id: i,
            left: `${Math.random() * 90}%`,
            top: `${Math.random() * 90}%`,
            size: `${size}px`,
            fontSize: `${size * 0.4}px`,
            animationDuration: `${20 + Math.random() * 25}s`,
            animationDelay: `-${Math.random() * 20}s`,
            opacity: 0.1 + Math.random() * 0.1, // Subtle opacity
            rotation: Math.random() * 360,
            number: Math.floor(Math.random() * 24) + 1, // Random puzzle number
        };
    });

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-cyan-500/5 to-purple-500/5 dark:via-cyan-900/10 dark:to-purple-900/10" />

            {/* Floating Puzzle Tiles */}
            {tiles.map((tile) => (
                <div
                    key={tile.id}
                    className="absolute flex items-center justify-center border border-current rounded-xl"
                    style={{
                        left: tile.left,
                        top: tile.top,
                        width: tile.size,
                        height: tile.size,
                        opacity: tile.opacity,
                        color: 'var(--neon-cyan)',
                        transform: `rotate(${tile.rotation}deg)`,
                        animation: `float-rotate ${tile.animationDuration} linear infinite`,
                        animationDelay: tile.animationDelay,
                        backdropFilter: 'blur(2px)',
                        background: 'rgba(255, 255, 255, 0.03)',
                        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
                    }}
                >
                    <span
                        style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: tile.fontSize,
                            fontWeight: 'bold',
                            opacity: 0.6
                        }}
                    >
                        {tile.number}
                    </span>
                </div>
            ))}
        </div>
    );
});

export default Background;
