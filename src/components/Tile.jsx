import React, { memo, useCallback } from 'react';

const Tile = memo(function Tile({
    value,      // tile number (0 = blank)
    index,      // current position
    gridSize,
    tileSize,
    imageUrl,
    isValid,
    mode,       // 'photo' | 'number'
    onMove,
}) {
    const isBlank = value === 0;

    // Background Position logic (Photo Mode)
    const correctIndex = value - 1;
    const correctCol = correctIndex % gridSize;
    const correctRow = Math.floor(correctIndex / gridSize);
    const bgX = -(correctCol * tileSize);
    const bgY = -(correctRow * tileSize);
    const bgSize = tileSize * gridSize;

    const handleClick = useCallback(() => {
        if (!isBlank && isValid) onMove(index);
    }, [isBlank, isValid, onMove, index]);

    if (isBlank) {
        return (
            <div
                className="puzzle-tile blank-tile"
                style={{ width: tileSize, height: tileSize }}
                aria-hidden="true"
            />
        );
    }

    // Dynamic styles based on mode
    const isPhoto = mode === 'photo';

    // We use inline style for dynamic image clipping ONLY. 
    // Other styles are handled by CSS classes.
    const photoStyle = isPhoto ? {
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: `${bgSize}px ${bgSize}px`,
        backgroundPosition: `${bgX}px ${bgY}px`,
        backgroundRepeat: 'no-repeat',
    } : {};

    const labelStyle = mode === 'number' ? {
        position: 'static',
        fontSize: '1.8rem',
        fontWeight: '700',
        color: 'var(--tile-text-num)', // Theme aware
        fontFamily: 'var(--font-heading)'
    } : {
        position: 'absolute',
        bottom: '4px',
        right: '4px',
        fontSize: '0.7rem',
        color: 'rgba(255,255,255,0.9)',
        textShadow: '0 1px 2px rgba(0,0,0,0.8)',
        fontWeight: '600',
        backgroundColor: 'rgba(0,0,0,0.3)', // improved readability
        backdropFilter: 'blur(2px)',
        padding: '1px 6px',
        borderRadius: '4px',
    };

    return (
        <div
            className={`puzzle-tile ${isPhoto ? 'photo-mode' : 'number-mode'} ${isValid ? 'valid' : ''} flex items-center justify-center`}
            style={{
                width: tileSize,
                height: tileSize,
                ...photoStyle
            }}
            onClick={handleClick}
            role="button"
            tabIndex={isValid ? 0 : -1}
            onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && isValid) {
                    e.preventDefault();
                    onMove(index);
                }
            }}
        >
            <span
                className="tile-label pointer-events-none transition-opacity duration-300"
                style={labelStyle}
            >
                {value}
            </span>
        </div>
    );
});

export default Tile;
