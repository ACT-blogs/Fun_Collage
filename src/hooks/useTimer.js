/**
 * useTimer.js
 * ──────────────────────────────────────────────────────────────────────────────
 * Timer hook driven by setInterval.
 * - Starts automatically when the puzzle is not won.
 * - Pauses when isWon is true.
 * - Timer state is stored in the puzzle reducer (elapsedSeconds) so that
 *   the timer persists across page refreshes via the puzzle's localStorage save.
 * ──────────────────────────────────────────────────────────────────────────────
 */
import { useEffect, useRef } from 'react';

/**
 * @param {boolean} isWon - stops the timer when true
 * @param {Function} tick - callback dispatched every second
 */
export function useTimer(isWon, tick) {
    const intervalRef = useRef(null);

    useEffect(() => {
        if (isWon) {
            // Puzzle solved – stop ticking
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
            return;
        }

        // Start a 1-second interval
        intervalRef.current = setInterval(() => {
            tick();
        }, 1000);

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
        };
    }, [isWon, tick]);
}

/**
 * Formats elapsed seconds into MM:SS display string.
 * @param {number} seconds
 * @returns {string} e.g. "02:34"
 */
export function formatTime(seconds) {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}
