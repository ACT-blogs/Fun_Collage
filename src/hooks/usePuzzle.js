import { useReducer, useEffect, useCallback, useRef } from 'react';
import {
    shufflePuzzle,
    findBlankIndex,
    getValidMoves,
    applyMove,
    checkWin,
} from '../utils/puzzleUtils';
import { saveState, loadState, clearState } from '../utils/storage';

// ── State shape ───────────────────────────────────────────────────────────────
const FIXED_GRID_SIZE = 5;

const createInitialState = () => {
    const saved = loadState();

    // Check if saved state exists and matches our fixed grid size requirements
    if (saved && saved.gridSize === FIXED_GRID_SIZE && saved.mode) {
        return {
            gridSize: FIXED_GRID_SIZE,
            tiles: saved.tiles,
            blankIndex: saved.blankIndex,
            moves: saved.moves,
            isWon: false,
            elapsedSeconds: saved.elapsedSeconds,
            mode: saved.mode, // 'photo' or 'number'
        };
    }

    // Fresh puzzle default
    const tiles = shufflePuzzle(FIXED_GRID_SIZE);
    return {
        gridSize: FIXED_GRID_SIZE,
        tiles,
        blankIndex: findBlankIndex(tiles),
        moves: 0,
        isWon: false,
        elapsedSeconds: 0,
        mode: 'photo', // Default mode
    };
};

function puzzleReducer(state, action) {
    switch (action.type) {
        case 'MOVE_TILE': {
            const { tileIndex } = action;
            const validMoves = getValidMoves(state.blankIndex, state.gridSize);
            if (!validMoves.includes(tileIndex)) return state;

            const newTiles = applyMove(state.tiles, tileIndex, state.blankIndex);
            const won = checkWin(newTiles, state.gridSize);

            return {
                ...state,
                tiles: newTiles,
                blankIndex: tileIndex,
                moves: state.moves + 1,
                isWon: won,
            };
        }
        case 'RESET': {
            const tiles = shufflePuzzle(state.gridSize);
            return {
                ...state,
                tiles,
                blankIndex: findBlankIndex(tiles),
                moves: 0,
                isWon: false,
                elapsedSeconds: 0,
            };
        }
        case 'TOGGLE_MODE': {
            return {
                ...state,
                mode: state.mode === 'photo' ? 'number' : 'photo',
            };
        }
        case 'TICK': {
            if (state.isWon) return state;
            return { ...state, elapsedSeconds: state.elapsedSeconds + 1 };
        }
        default:
            return state;
    }
}

export function usePuzzle() {
    const [state, dispatch] = useReducer(puzzleReducer, null, createInitialState);

    useEffect(() => {
        if (!state.isWon) {
            saveState({
                tiles: state.tiles,
                blankIndex: state.blankIndex,
                moves: state.moves,
                gridSize: state.gridSize,
                elapsedSeconds: state.elapsedSeconds,
                mode: state.mode,
            });
        }
    }, [state]);

    const moveTile = useCallback((tileIndex) => {
        dispatch({ type: 'MOVE_TILE', tileIndex });
    }, []);

    const resetPuzzle = useCallback(() => {
        dispatch({ type: 'RESET' });
    }, []);

    const toggleMode = useCallback(() => {
        dispatch({ type: 'TOGGLE_MODE' });
    }, []);

    const tick = useCallback(() => {
        dispatch({ type: 'TICK' });
    }, []);

    return {
        ...state,
        moveTile,
        resetPuzzle,
        toggleMode,
        tick,
        validMoves: getValidMoves(state.blankIndex, state.gridSize),
    };
}
