/**
 * storage.js
 * ──────────────────────────────────────────────────────────────────────────────
 * Browser-side state persistence using localStorage.
 *
 * WHY localStorage?
 *   ┌─────────────────┬────────────────────────┬───────────────────────────────┐
 *   │ Option          │ Pros                   │ Cons                          │
 *   ├─────────────────┼────────────────────────┼───────────────────────────────┤
 *   │ localStorage    │ Persistent, simple API │ ~5MB limit, sync              │
 *   │ sessionStorage  │ Scoped to tab session  │ LOST on tab close/refresh     │
 *   │ IndexedDB       │ Large capacity, async  │ Complex API, overkill here    │
 *   └─────────────────┴────────────────────────┴───────────────────────────────┘
 *
 *   Our game state is <5KB (small tile array + moves + timer), persists across
 *   refreshes and browser closes, and needs synchronous in-render access.
 *   → localStorage is the correct choice here.
 * ──────────────────────────────────────────────────────────────────────────────
 */

const PUZZLE_KEY = 'futurix_puzzle_state';
const LEADERBOARD_KEY = 'futurix_leaderboard';

/**
 * Saves the full game state to localStorage.
 * Called automatically after every move.
 * @param {{ tiles: number[], blankIndex: number, moves: number, gridSize: number, elapsedSeconds: number }} state
 */
export function saveState(state) {
    try {
        localStorage.setItem(PUZZLE_KEY, JSON.stringify(state));
    } catch (e) {
        // Fail silently if storage is full or unavailable (e.g., private mode)
        console.warn('Failed to save puzzle state:', e);
    }
}

/**
 * Loads the saved game state from localStorage.
 * Returns null if no state exists or state is corrupted.
 * @returns {{ tiles: number[], blankIndex: number, moves: number, gridSize: number, elapsedSeconds: number } | null}
 */
export function loadState() {
    try {
        const raw = localStorage.getItem(PUZZLE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        // Basic validation: ensure required fields exist
        if (
            Array.isArray(parsed.tiles) &&
            typeof parsed.moves === 'number' &&
            typeof parsed.gridSize === 'number' &&
            typeof parsed.elapsedSeconds === 'number'
        ) {
            return parsed;
        }
        return null;
    } catch (e) {
        console.warn('Failed to load puzzle state:', e);
        return null;
    }
}

/**
 * Removes the saved game state from localStorage.
 * Called on reset or difficulty change.
 */
export function clearState() {
    try {
        localStorage.removeItem(PUZZLE_KEY);
    } catch (e) {
        console.warn('Failed to clear puzzle state:', e);
    }
}

// ── Leaderboard ──────────────────────────────────────────────────────────────

/**
 * Saves leaderboard entries to localStorage.
 * @param {Array<{ name: string, moves: number, time: number, gridSize: number, date: string }>} entries
 */
export function saveLeaderboard(entries) {
    try {
        localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(entries));
    } catch (e) {
        console.warn('Failed to save leaderboard:', e);
    }
}

/**
 * Loads leaderboard entries from localStorage.
 * @returns {Array<{ name: string, moves: number, time: number, gridSize: number, date: string }>}
 */
export function loadLeaderboard() {
    try {
        const raw = localStorage.getItem(LEADERBOARD_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        console.warn('Failed to load leaderboard:', e);
        return [];
    }
}

/**
 * Clears all leaderboard entries.
 */
export function clearLeaderboard() {
    try {
        localStorage.removeItem(LEADERBOARD_KEY);
    } catch (e) {
        console.warn('Failed to clear leaderboard:', e);
    }
}
