import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HUD from './components/HUD';
import Controls from './components/Controls';
import PuzzleBoard from './components/PuzzleBoard';
import WinModal from './components/WinModal';
import Leaderboard from './components/Leaderboard';
import Background from './components/Background';
import { usePuzzle } from './hooks/usePuzzle';
import { useTimer } from './hooks/useTimer';
import { useLeaderboard } from './hooks/useLeaderboard';
import { playMoveSound, playWinSound } from './utils/soundUtils';

// ── Sample Photo for Photo Mode (Cyberpunk / Futuristic City) ─────────────────
const PHOTO_URL = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80";

export default function App() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  // Theme State (Persisted)
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('puzzle-theme') || 'dark'; // Default to dark per futuristic theme
    }
    return 'dark';
  });

  const prevWon = useRef(false);

  // Hook handles 5x5 Grid Size + Mode ('photo'/'number')
  const {
    tiles, blankIndex, moves, gridSize, isWon, elapsedSeconds, mode,
    moveTile, resetPuzzle, toggleMode, tick, validMoves, // gridSize is now 5
  } = usePuzzle();

  const { entries, addEntry, clearAll } = useLeaderboard();

  // Drive timer
  useTimer(isWon, tick);

  // ── Theme Effect ─────────────────────────────────────────────────────────────
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('puzzle-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // ── Sound Effect for Win ─────────────────────────────────────────────────────
  useEffect(() => {
    if (isWon && !prevWon.current) {
      if (soundEnabled) playWinSound();
      prevWon.current = true;
    }
    if (!isWon) prevWon.current = false;
  }, [isWon, soundEnabled]);

  const handleMoveTile = (index) => {
    moveTile(index);
    if (soundEnabled) playMoveSound();
  };

  const handleReset = () => {
    resetPuzzle();
    prevWon.current = false;
  };

  const handlePlayAgain = () => {
    resetPuzzle();
    prevWon.current = false;
  };

  return (
    <div className="flex flex-col min-h-screen transition-colors duration-500 overflow-x-hidden relative">
      {/* Dynamic Animated Background */}
      <Background />

      {/* Decorative animated scan line (only visible in dark mode via CSS opacity if desired, or keep globally) */}
      <div className="scan-overlay opacity-30 pointer-events-none" aria-hidden="true" />

      <Header />

      <main className="flex-1 flex flex-col items-center gap-6 px-4 pb-12 w-full max-w-4xl mx-auto z-10">
        <HUD moves={moves} elapsedSeconds={elapsedSeconds} gridSize={gridSize} />

        <PuzzleBoard
          tiles={tiles}
          gridSize={gridSize}
          blankIndex={blankIndex}
          validMoves={validMoves}
          imageUrl={PHOTO_URL}
          mode={mode}
          onMoveTile={handleMoveTile}
        />

        <Controls
          soundEnabled={soundEnabled}
          mode={mode}
          theme={theme}
          onToggleTheme={toggleTheme}
          onToggleMode={toggleMode}
          onReset={handleReset}
          onToggleSound={() => setSoundEnabled((s) => !s)}
        />

        {/* Leaderboard Toggle (Subtle) */}
        <button
          onClick={() => setShowLeaderboard((v) => !v)}
          className="text-xs uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity mt-4 font-semibold"
          style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-secondary)' }}
        >
          {showLeaderboard ? 'Hide Leaderboard' : 'View Leaderboard'}
        </button>

        {showLeaderboard && (
          <div className="w-full max-w-lg mt-2 glass-card p-4">
            <Leaderboard entries={entries} onClear={clearAll} />
          </div>
        )}
      </main>

      <Footer />

      {/* Win modal overlay */}
      {isWon && (
        <WinModal
          moves={moves}
          elapsedSeconds={elapsedSeconds}
          gridSize={gridSize}
          onPlayAgain={handlePlayAgain}
          onSubmitScore={addEntry}
        />
      )}
    </div>
  );
}
