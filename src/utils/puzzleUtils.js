/**
 * puzzleUtils.js
 * ──────────────────────────────────────────────────────────────────────────────
 * Core puzzle logic: grid generation, solvability checks, move validation.
 *
 * SOLVABILITY ALGORITHM:
 *   An n×n sliding puzzle is solvable if:
 *   - Grid width is ODD → total inversions must be EVEN
 *   - Grid width is EVEN → (inversions + blank's row from bottom) must be ODD
 *
 *   An "inversion" is a pair (a, b) where a appears before b in the flat array,
 *   but a > b (ignoring the blank tile value 0).
 *
 *   Reference: https://www.geeksforgeeks.org/check-instance-15-puzzle-solvable/
 * ──────────────────────────────────────────────────────────────────────────────
 */

/** Representation: tiles is a flat array of length size*size.
 *  Value 0 represents the blank tile.
 *  Values 1..(size*size-1) represent numbered tiles.
 */

/**
 * Generates the solved state for a grid of given size.
 * [1, 2, 3, ..., size*size-1, 0]
 * @param {number} size
 * @returns {number[]}
 */
export function generateSolvedState(size) {
    const total = size * size;
    const tiles = [];
    for (let i = 1; i < total; i++) tiles.push(i);
    tiles.push(0); // blank goes last
    return tiles;
}

/**
 * Counts the number of inversions in the tiles array.
 * Blank tile (value 0) is excluded from comparison.
 * @param {number[]} tiles
 * @returns {number} inversion count
 */
export function countInversions(tiles) {
    let inversions = 0;
    const filtered = tiles.filter((t) => t !== 0);
    for (let i = 0; i < filtered.length; i++) {
        for (let j = i + 1; j < filtered.length; j++) {
            if (filtered[i] > filtered[j]) inversions++;
        }
    }
    return inversions;
}

/**
 * Determines if a given tile configuration is solvable.
 * @param {number[]} tiles - flat tile array
 * @param {number} size - grid dimension
 * @returns {boolean}
 */
export function isSolvable(tiles, size) {
    const inversions = countInversions(tiles);

    if (size % 2 === 1) {
        // Odd-width grid: solvable iff inversion count is even
        return inversions % 2 === 0;
    } else {
        // Even-width grid: solvable iff (inversions + blank's row from bottom) is odd
        const blankIndex = tiles.indexOf(0);
        const blankRow = Math.floor(blankIndex / size); // 0-indexed from top
        const blankRowFromBottom = size - blankRow;     // 1-indexed from bottom
        return (inversions + blankRowFromBottom) % 2 === 1;
    }
}

/**
 * Fisher-Yates shuffle that guarantees a solvable puzzle.
 * If the shuffle is not solvable, swap two non-blank tiles to flip parity.
 * @param {number} size
 * @returns {number[]} solvable shuffled tiles
 */
export function shufflePuzzle(size) {
    const tiles = generateSolvedState(size);

    // Fisher-Yates in-place shuffle
    for (let i = tiles.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
    }

    // Ensure the result is not already solved (trivial case on rare occasion)
    if (JSON.stringify(tiles) === JSON.stringify(generateSolvedState(size))) {
        // Move the first two tiles to force a new state
        [tiles[0], tiles[1]] = [tiles[1], tiles[0]];
    }

    // Guarantee solvability: if not solvable, swap first two non-blank tiles
    if (!isSolvable(tiles, size)) {
        // Find first two non-blank positions and swap them
        const nonBlanks = tiles
            .map((v, i) => ({ v, i }))
            .filter(({ v }) => v !== 0);
        const a = nonBlanks[0].i;
        const b = nonBlanks[1].i;
        [tiles[a], tiles[b]] = [tiles[b], tiles[a]];
    }

    return tiles;
}

/**
 * Returns the index of the blank tile (value 0).
 * @param {number[]} tiles
 * @returns {number}
 */
export function findBlankIndex(tiles) {
    return tiles.indexOf(0);
}

/**
 * Returns an array of tile indices that are adjacent to the blank tile
 * and therefore valid candidates for swapping (moving).
 * @param {number} blankIndex
 * @param {number} size
 * @returns {number[]}
 */
export function getValidMoves(blankIndex, size) {
    const moves = [];
    const row = Math.floor(blankIndex / size);
    const col = blankIndex % size;

    if (row > 0) moves.push(blankIndex - size); // tile above
    if (row < size - 1) moves.push(blankIndex + size); // tile below
    if (col > 0) moves.push(blankIndex - 1);    // tile left
    if (col < size - 1) moves.push(blankIndex + 1);    // tile right

    return moves;
}

/**
 * Returns a new tiles array with the tile at tileIndex swapped with the blank.
 * Does NOT mutate the original array.
 * @param {number[]} tiles
 * @param {number} tileIndex - index of tile to move
 * @param {number} blankIndex - index of blank tile
 * @returns {number[]}
 */
export function applyMove(tiles, tileIndex, blankIndex) {
    const next = [...tiles];
    [next[tileIndex], next[blankIndex]] = [next[blankIndex], next[tileIndex]];
    return next;
}

/**
 * Checks if the current tiles array represents the solved state.
 * @param {number[]} tiles
 * @param {number} size
 * @returns {boolean}
 */
export function checkWin(tiles, size) {
    const solved = generateSolvedState(size);
    return tiles.every((v, i) => v === solved[i]);
}
