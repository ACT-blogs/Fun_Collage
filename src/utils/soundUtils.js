/**
 * soundUtils.js
 * ──────────────────────────────────────────────────────────────────────────────
 * Web Audio API sound effects – zero external dependencies.
 * Creates oscillator tones for tile moves and win celebrations.
 * ──────────────────────────────────────────────────────────────────────────────
 */

let audioCtx = null;

function getCtx() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    // Resume suspended context (browsers require user gesture first)
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

/**
 * Plays a short "tick" sound for tile moves.
 */
export function playMoveSound() {
    try {
        const ctx = getCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(480, ctx.currentTime + 0.06);

        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.09);
    } catch (e) {
        // Silently fail if Web Audio unavailable
    }
}

/**
 * Plays a celebratory arpeggio when the puzzle is solved.
 */
export function playWinSound() {
    try {
        const ctx = getCtx();
        const notes = [523.25, 659.25, 783.99, 1046.5]; // C5-E5-G5-C6
        notes.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.type = 'triangle';
            const t = ctx.currentTime + i * 0.12;
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(0, t);
            gain.gain.linearRampToValueAtTime(0.18, t + 0.04);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);

            osc.start(t);
            osc.stop(t + 0.36);
        });
    } catch (e) {
        // Silently fail
    }
}
