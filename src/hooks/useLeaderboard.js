/**
 * useLeaderboard.js
 * ──────────────────────────────────────────────────────────────────────────────
 * Leaderboard state hook backed by localStorage.
 * Stores up to 50 entries sorted by (moves ASC, time ASC).
 * ──────────────────────────────────────────────────────────────────────────────
 */
import { useState, useCallback } from 'react';
import { saveLeaderboard, loadLeaderboard, clearLeaderboard } from '../utils/storage';

const MAX_ENTRIES = 50;

/**
 * @typedef {{ name: string, moves: number, time: number, gridSize: number, date: string }} LeaderboardEntry
 */

export function useLeaderboard() {
    const [entries, setEntries] = useState(() => loadLeaderboard());

    /**
     * Adds a new entry and re-sorts the leaderboard.
     * @param {LeaderboardEntry} entry
     */
    const addEntry = useCallback((entry) => {
        setEntries((prev) => {
            const next = [
                ...prev,
                { ...entry, date: new Date().toLocaleDateString() },
            ]
                .sort((a, b) => {
                    // Primary sort: fewest moves
                    if (a.moves !== b.moves) return a.moves - b.moves;
                    // Secondary sort: fastest time
                    return a.time - b.time;
                })
                .slice(0, MAX_ENTRIES);

            saveLeaderboard(next);
            return next;
        });
    }, []);

    /**
     * Clears all leaderboard entries.
     */
    const clearAll = useCallback(() => {
        clearLeaderboard();
        setEntries([]);
    }, []);

    return { entries, addEntry, clearAll };
}
