import React, { useState } from 'react';
import { formatTime } from '../hooks/useTimer';

export default function WinModal({ moves, elapsedSeconds, gridSize, onPlayAgain, onSubmitScore }) {
    const [name, setName] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        onSubmitScore({ name: name.trim(), moves, time: elapsedSeconds, gridSize });
        setSubmitted(true);
    };

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            {/* Confetti (CSS-only) */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {Array.from({ length: 25 }).map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-2 h-2 rounded-full opacity-80"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 40}%`,
                            background: i % 3 === 0 ? 'var(--neon-cyan)' : i % 3 === 1 ? 'var(--neon-purple)' : 'var(--neon-pink)',
                            animation: `confetti-fall ${2 + Math.random() * 2}s ease-in ${Math.random()}s infinite`,
                        }}
                    />
                ))}
            </div>

            <div className="glass-card p-8 w-full max-w-sm text-center transform shadow-2xl animate-[win-pop_0.5s_ease-out]">
                {/* Icon */}
                <div className="text-6xl mb-4 animate-bounce">🏆</div>

                <h2 className="text-3xl font-bold mb-2 neon-text font-orbitron">
                    Solved!
                </h2>
                <p className="text-xs uppercase tracking-widest font-bold opacity-60 mb-8 font-orbitron">
                    Grid {gridSize}×{gridSize}
                </p>

                {/* Stats */}
                <div className="flex justify-center gap-8 mb-8">
                    <div className="flex flex-col">
                        <span className="text-3xl font-bold font-orbitron text-primary">{moves}</span>
                        <span className="text-[0.6rem] uppercase tracking-wider opacity-60">Moves</span>
                    </div>
                    <div className="w-px bg-current opacity-20" />
                    <div className="flex flex-col">
                        <span className="text-3xl font-bold font-orbitron text-primary">{formatTime(elapsedSeconds)}</span>
                        <span className="text-[0.6rem] uppercase tracking-wider opacity-60">Time</span>
                    </div>
                </div>

                {/* Form */}
                {!submitted ? (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your name"
                            maxLength={15}
                            className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-center text-sm placeholder-white/40 focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all font-ui"
                            style={{ color: 'var(--text-primary)' }}
                            autoFocus
                        />
                        <button
                            type="submit"
                            className="btn-elegant w-full py-3 text-sm font-bold bg-cyan-500/10 border-cyan-500/30 text-cyan-500 hover:bg-cyan-500/20"
                        >
                            Submit Score
                        </button>
                    </form>
                ) : (
                    <div className="mb-6 p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-500 text-sm font-medium">
                        ✓ Score saved!
                    </div>
                )}

                {!submitted && (
                    <div className="my-3 text-xs opacity-40 uppercase tracking-widest">or</div>
                )}

                <button
                    onClick={onPlayAgain}
                    className="btn-elegant w-full py-3 text-sm"
                >
                    Play Again
                </button>
            </div>
        </div>
    );
}
