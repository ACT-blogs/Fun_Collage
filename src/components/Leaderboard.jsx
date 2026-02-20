import React, { useState } from 'react';
import { formatTime } from '../hooks/useTimer';

export default function Leaderboard({ entries, onClear }) {
    const [filter, setFilter] = useState('all');

    const filtered = filter === 'all'
        ? entries
        : entries.filter((e) => String(e.gridSize) === filter);

    return (
        <div className="flex flex-col h-full max-h-[300px]">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-bold tracking-widest uppercase text-cyan-500 font-orbitron">
                    Top Scores
                </h3>

                <div className="flex gap-1">
                    {/* Size Filter */}
                    {['all', '5'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-2 py-1 rounded text-[0.65rem] font-bold uppercase transition-colors ${filter === f
                                    ? 'bg-cyan-500/20 text-cyan-500'
                                    : 'text-gray-400 hover:text-gray-200'
                                }`}
                        >
                            {f === 'all' ? 'All' : `${f}×${f}`}
                        </button>
                    ))}

                    {entries.length > 0 && (
                        <button
                            onClick={onClear}
                            className="ml-2 px-2 py-1 rounded text-[0.65rem] font-bold uppercase text-red-400 hover:bg-red-500/10 transition-colors"
                        >
                            Clear
                        </button>
                    )}
                </div>
            </div>

            {/* List */}
            <div className="overflow-y-auto pr-2 custom-scrollbar flex-1">
                {filtered.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center opacity-40 text-xs text-center py-8">
                        <span className="text-2xl mb-2">⏱️</span>
                        <p>No records yet.</p>
                    </div>
                ) : (
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-[0.6rem] uppercase tracking-wider opacity-40 border-b border-white/5">
                                <th className="pb-2 pl-2">Rank</th>
                                <th className="pb-2">Player</th>
                                <th className="pb-2 text-right">Moves</th>
                                <th className="pb-2 text-right">Time</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {filtered.map((entry, i) => (
                                <tr
                                    key={i}
                                    className="group border-b border-white/5 hover:bg-white/5 transition-colors"
                                >
                                    <td className="py-2 pl-2 font-mono text-xs opacity-50">
                                        {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                                    </td>
                                    <td className="py-2 font-medium truncate max-w-[100px]" style={{ color: 'var(--text-primary)' }}>
                                        {entry.name}
                                    </td>
                                    <td className="py-2 text-right font-mono opacity-80" style={{ color: 'var(--neon-purple)' }}>
                                        {entry.moves}
                                    </td>
                                    <td className="py-2 text-right font-mono opacity-80" style={{ color: 'var(--neon-cyan)' }}>
                                        {formatTime(entry.time)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
