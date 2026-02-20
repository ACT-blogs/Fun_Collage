import React, { useCallback, useEffect, useRef, useState, useLayoutEffect } from 'react';
import Tile from './Tile';

const PADDING_PX = 8;
const GAP_PX = 4;
const BORDER_PX = 1;
const DEFAULT_MAX_WIDTH = 480;

export default function PuzzleBoard({
    tiles,
    gridSize,
    blankIndex,
    validMoves,
    imageUrl,
    mode,
    onMoveTile,
}) {
    // Responsive Tile Size Calculation
    const [boardMetrics, setBoardMetrics] = useState({
        tileSize: 0,
        boardInnerWidth: 0,
        containerWidth: 0
    });

    const calculateMetrics = useCallback(() => {
        // Calculate available width based on window size
        // Mobile buffer: 32px (1rem padding on each side of main container)
        const maxWidth = Math.min(window.innerWidth - 32, DEFAULT_MAX_WIDTH);

        // Available width for TILES only
        // TotalWidth = (Tile * Grid) + (Gap * (Grid - 1)) + (Padding * 2) + (Border * 2)
        // So AvailableForTilesAndGaps = TotalWidth - Padding*2 - Border*2
        const chromeWidth = (PADDING_PX * 2) + (BORDER_PX * 2);
        const availableContentWidth = maxWidth - chromeWidth;

        // Formula: contentWidth = (tileSize * gridSize) + (gap * (gridSize - 1))
        // contentWidth - (gap * (gridSize - 1)) = tileSize * gridSize
        // tileSize = (contentWidth - totalGap) / gridSize
        const totalGap = (gridSize - 1) * GAP_PX;
        const rawTileSize = (availableContentWidth - totalGap) / gridSize;
        const tileSize = Math.floor(rawTileSize);

        // Re-calculate precise board dimensions based on floored integer tile size
        const boardInnerWidth = (tileSize * gridSize) + totalGap;
        const containerWidth = boardInnerWidth + chromeWidth;

        return { tileSize, boardInnerWidth, containerWidth };
    }, [gridSize]);

    // Initial calculation + resize listener
    useLayoutEffect(() => {
        const update = () => setBoardMetrics(calculateMetrics());
        update(); // Run immediately

        const handleResize = () => requestAnimationFrame(update);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [calculateMetrics]);

    // Keyboard navigation
    useEffect(() => {
        const handleKey = (e) => {
            const keyMap = {
                ArrowUp: blankIndex + gridSize,
                ArrowDown: blankIndex - gridSize,
                ArrowLeft: blankIndex + 1,
                ArrowRight: blankIndex - 1,
            };
            const target = keyMap[e.key];
            if (target !== undefined && target >= 0 && target < tiles.length && validMoves.includes(target)) {
                e.preventDefault();
                onMoveTile(target);
            }
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [blankIndex, gridSize, tiles.length, validMoves, onMoveTile]);

    if (!boardMetrics.tileSize) return null; // Avoid flicker

    return (
        <div className="flex justify-center w-full">
            <div
                className="puzzle-grid"
                style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${gridSize}, ${boardMetrics.tileSize}px)`,
                    gap: `${GAP_PX}px`,
                    padding: `${PADDING_PX}px`,
                    width: `${boardMetrics.containerWidth}px`,
                    // Height matches width for square aspect ratio
                    height: `${boardMetrics.containerWidth}px`,
                }}
                role="grid"
            >
                {tiles.map((value, index) => (
                    <Tile
                        key={index}
                        value={value}
                        index={index}
                        gridSize={gridSize}
                        tileSize={boardMetrics.tileSize}
                        imageUrl={imageUrl}
                        mode={mode}
                        isValid={validMoves.includes(index)}
                        onMove={onMoveTile}
                    />
                ))}
            </div>
        </div>
    );
}
