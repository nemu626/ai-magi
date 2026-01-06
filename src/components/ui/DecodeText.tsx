'use client';

import React, { useState, useEffect, useCallback } from 'react';

interface DecodeTextProps {
    text: string;
    duration?: number;
    className?: string;
    onComplete?: () => void;
}

const CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*';

export function DecodeText({
    text,
    duration = 2000,
    className = '',
    onComplete,
}: DecodeTextProps) {
    const [displayText, setDisplayText] = useState('');

    const getRandomChar = useCallback(() => {
        return CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
    }, []);

    useEffect(() => {
        const startTime = Date.now();
        const textLength = text.length;

        const timer = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // 進行度に応じて確定する文字数を計算
            const resolvedCount = Math.floor(progress * textLength);

            // 表示テキストを生成
            let newText = '';
            for (let i = 0; i < textLength; i++) {
                if (i < resolvedCount) {
                    // 確定した文字
                    newText += text[i];
                } else {
                    // ランダム文字
                    newText += getRandomChar();
                }
            }
            setDisplayText(newText);

            if (progress >= 1) {
                clearInterval(timer);
                setDisplayText(text);
                onComplete?.();
            }
        }, 50);

        return () => clearInterval(timer);
    }, [text, duration, getRandomChar, onComplete]);

    return <span className={className}>{displayText}</span>;
}
