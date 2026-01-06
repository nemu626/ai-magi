'use client';

import React, { useState, useEffect } from 'react';
import { TypeWriter } from '@/components/ui/TypeWriter';

interface BootSequenceProps {
    onComplete: () => void;
}

const BOOT_MESSAGES = [
    'INITIALIZING SYSTEM...',
    'LOADING MAGI CORE v3.0...',
    'CONNECTING TO NEURAL NETWORK...',
    'PERSONA MODULES: ONLINE',
    'SYSTEM CHECK: COMPLETE',
    '',
    'WELCOME TO M.A.G.I.',
    'MULTI-AGENT GENERAL INTELLIGENCE',
    '',
    'READY FOR DELIBERATION',
];

export function BootSequence({ onComplete }: BootSequenceProps) {
    const [currentLine, setCurrentLine] = useState(0);
    const [displayedLines, setDisplayedLines] = useState<string[]>([]);
    const [showCursor, setShowCursor] = useState(true);

    useEffect(() => {
        if (currentLine < BOOT_MESSAGES.length) {
            const timer = setTimeout(() => {
                setDisplayedLines(prev => [...prev, BOOT_MESSAGES[currentLine]]);
                setCurrentLine(prev => prev + 1);
            }, 200 + Math.random() * 300);
            return () => clearTimeout(timer);
        } else {
            const timer = setTimeout(() => {
                onComplete();
            }, 1500);
            return () => clearTimeout(timer);
        }
    }, [currentLine, onComplete]);

    useEffect(() => {
        const cursorTimer = setInterval(() => {
            setShowCursor(prev => !prev);
        }, 500);
        return () => clearInterval(cursorTimer);
    }, []);

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-8">
            <div className="max-w-2xl w-full">
                <div className="font-mono text-sm space-y-1">
                    {displayedLines.map((line, index) => (
                        <div key={index} className="flex">
                            <span className="text-amber-500 mr-2">&gt;</span>
                            {index === displayedLines.length - 1 && currentLine <= BOOT_MESSAGES.length ? (
                                <TypeWriter
                                    text={line}
                                    speed={30}
                                    className="text-green-500"
                                    cursor={false}
                                />
                            ) : (
                                <span className={line.startsWith('WELCOME') || line.startsWith('MULTI-AGENT') ? 'text-amber-500 glow-amber' : 'text-green-500'}>
                                    {line}
                                </span>
                            )}
                        </div>
                    ))}
                    {currentLine < BOOT_MESSAGES.length && (
                        <div className="flex">
                            <span className="text-amber-500 mr-2">&gt;</span>
                            <span className={`text-green-500 ${showCursor ? '' : 'invisible'}`}>_</span>
                        </div>
                    )}
                </div>

                {currentLine >= BOOT_MESSAGES.length && (
                    <div className="mt-8 text-center">
                        <span className="text-amber-500 animate-pulse-slow text-lg">
                            PRESS ANY KEY TO CONTINUE...
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}
