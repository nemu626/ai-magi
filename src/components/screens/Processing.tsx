'use client';

import React, { useState, useEffect } from 'react';
import { Hexagon } from '@/components/ui/Hexagon';
import { DecodeText } from '@/components/ui/DecodeText';

interface ProcessingScreenProps {
    query: string;
}

const PROCESSING_MESSAGES = [
    'ANALYZING INPUT PATTERN...',
    'CONSULTING PERSONA MODULES...',
    'PATTERN BLUE DETECTED',
    'CROSS-REFERENCING DECISION MATRICES...',
    'SYNTHESIZING RESPONSES...',
    'CALCULATING CONSENSUS...',
];

export function ProcessingScreen({ query }: ProcessingScreenProps) {
    const [currentMessage, setCurrentMessage] = useState(0);
    const [noiseText, setNoiseText] = useState('');

    useEffect(() => {
        const messageTimer = setInterval(() => {
            setCurrentMessage(prev => (prev + 1) % PROCESSING_MESSAGES.length);
        }, 1500);

        return () => clearInterval(messageTimer);
    }, []);

    useEffect(() => {
        const generateNoise = () => {
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*<>[]{}';
            let noise = '';
            for (let i = 0; i < 50; i++) {
                noise += chars[Math.floor(Math.random() * chars.length)];
            }
            return noise;
        };

        const noiseTimer = setInterval(() => {
            setNoiseText(generateNoise());
        }, 50);

        return () => clearInterval(noiseTimer);
    }, []);

    return (
        <div className="min-h-screen bg-black flex flex-col items-center justify-center p-8">
            {/* Pattern Alert */}
            <div className="mb-8 text-center">
                <div className="inline-block border border-red-500 px-6 py-2">
                    <span className="text-red-500 font-mono text-lg glow-red animate-blink">
                        PATTERN BLUE
                    </span>
                </div>
            </div>

            {/* Rotating Hexagons */}
            <div className="relative mb-8">
                <div className="flex justify-center gap-8">
                    <div className="animate-rotate" style={{ animationDuration: '8s' }}>
                        <Hexagon size={120} strokeColor="#FF9900" glowColor="amber" animated>
                            <span className="text-amber-500 text-sm font-mono">01</span>
                        </Hexagon>
                    </div>
                    <div className="animate-rotate" style={{ animationDuration: '6s', animationDirection: 'reverse' }}>
                        <Hexagon size={120} strokeColor="#00FF00" glowColor="green" animated>
                            <span className="text-green-500 text-sm font-mono">02</span>
                        </Hexagon>
                    </div>
                    <div className="animate-rotate" style={{ animationDuration: '10s' }}>
                        <Hexagon size={120} strokeColor="#FF9900" glowColor="amber" animated>
                            <span className="text-amber-500 text-sm font-mono">03</span>
                        </Hexagon>
                    </div>
                </div>
            </div>

            {/* Processing Status */}
            <div className="text-center mb-8">
                <DecodeText
                    key={currentMessage}
                    text={PROCESSING_MESSAGES[currentMessage]}
                    duration={1000}
                    className="text-green-500 font-mono text-lg glow-green"
                />
            </div>

            {/* Query Display */}
            <div className="max-w-2xl w-full border border-amber-500/30 p-4 mb-8">
                <span className="text-amber-500/50 font-mono text-xs block mb-2">QUERY:</span>
                <span className="text-amber-500 font-mono text-sm">{query}</span>
            </div>

            {/* Noise Text */}
            <div className="text-green-500/30 font-mono text-xs overflow-hidden max-w-xl text-center">
                {noiseText}
            </div>

            {/* Progress Indicator */}
            <div className="mt-8 flex gap-2">
                {[0, 1, 2, 3, 4].map((i) => (
                    <div
                        key={i}
                        className={`w-2 h-2 rounded-full ${i <= currentMessage % 5 ? 'bg-green-500' : 'bg-green-500/30'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
}
