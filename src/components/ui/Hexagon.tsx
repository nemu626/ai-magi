'use client';

import React from 'react';

interface HexagonProps {
    size?: number;
    strokeColor?: string;
    fillColor?: string;
    className?: string;
    children?: React.ReactNode;
    animated?: boolean;
    glowColor?: 'amber' | 'green' | 'red';
}

export function Hexagon({
    size = 200,
    strokeColor = '#FF9900',
    fillColor = 'transparent',
    className = '',
    children,
    animated = false,
    glowColor,
}: HexagonProps) {
    const glowClass = glowColor ? `hexagon-glow-${glowColor}` : '';
    const animateClass = animated ? 'animate-pulse-slow' : '';

    // 六角形のポイントを計算
    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size / 2 - 2;

    const points = [];
    for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 2;
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        points.push(`${x},${y}`);
    }

    return (
        <div className={`relative ${className} ${glowClass} ${animateClass}`} style={{ width: size, height: size }}>
            <svg
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                className="absolute inset-0"
            >
                <polygon
                    points={points.join(' ')}
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth="1"
                />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                {children}
            </div>
        </div>
    );
}
