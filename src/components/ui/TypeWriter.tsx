'use client';

import React, { useState, useEffect } from 'react';

interface TypeWriterProps {
    text: string;
    speed?: number;
    className?: string;
    onComplete?: () => void;
    cursor?: boolean;
}

export function TypeWriter({
    text,
    speed = 50,
    className = '',
    onComplete,
    cursor = true,
}: TypeWriterProps) {
    const [displayText, setDisplayText] = useState('');
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        setDisplayText('');
        setIsComplete(false);

        let index = 0;
        const timer = setInterval(() => {
            if (index < text.length) {
                setDisplayText(text.slice(0, index + 1));
                index++;
            } else {
                clearInterval(timer);
                setIsComplete(true);
                onComplete?.();
            }
        }, speed);

        return () => clearInterval(timer);
    }, [text, speed, onComplete]);

    return (
        <span className={className}>
            {displayText}
            {cursor && !isComplete && <span className="animate-blink">_</span>}
        </span>
    );
}
