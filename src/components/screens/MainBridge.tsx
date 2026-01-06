'use client';

import React, { useState } from 'react';
import { Hexagon } from '@/components/ui/Hexagon';

interface MainBridgeProps {
    onSubmit: (query: string) => void;
    onConfig: () => void;
}

export function MainBridge({ onSubmit, onConfig }: MainBridgeProps) {
    const [query, setQuery] = useState('');
    const [isEmergency, setIsEmergency] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onSubmit(query.trim());
        }
    };

    return (
        <div className={`min-h-screen flex flex-col ${isEmergency ? 'emergency-mode' : 'bg-black'}`}>
            {/* Header */}
            <div className="p-6">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-4xl text-amber-500 glow-amber font-bold tracking-widest font-mincho-condensed">
                            M.A.G.I.
                        </h1>
                        <p className="text-green-500 text-xs font-mono mt-1">
                            MULTI-AGENT GENERAL INTELLIGENCE SYSTEM
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={onConfig}
                            className="px-4 py-2 border border-amber-500/30 text-amber-500 hover:bg-amber-500/10 font-mono text-xs"
                        >
                            CONFIG
                        </button>
                        <button
                            onClick={() => setIsEmergency(!isEmergency)}
                            className={`px-4 py-2 border font-mono text-xs ${isEmergency
                                    ? 'border-red-500 text-red-500 bg-red-500/20 glow-red'
                                    : 'border-red-500/30 text-red-500/50 hover:border-red-500 hover:text-red-500'
                                }`}
                        >
                            EMERGENCY
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex items-center justify-center px-6">
                <div className="w-full max-w-3xl">
                    {/* Hexagon Display */}
                    <div className="flex justify-center mb-8">
                        <div className="flex gap-4">
                            <Hexagon size={80} strokeColor="#FF9900" glowColor="amber" animated>
                                <span className="text-amber-500 text-xs font-mono">01</span>
                            </Hexagon>
                            <Hexagon size={80} strokeColor="#FF9900" glowColor="amber" animated>
                                <span className="text-amber-500 text-xs font-mono">02</span>
                            </Hexagon>
                            <Hexagon size={80} strokeColor="#FF9900" glowColor="amber" animated>
                                <span className="text-amber-500 text-xs font-mono">03</span>
                            </Hexagon>
                        </div>
                    </div>

                    {/* Input Section */}
                    <div className="border border-amber-500/50 p-6">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-green-500 font-mono text-sm">STATUS:</span>
                            <span className="text-green-500 font-mono text-sm animate-pulse-slow">STANDBY</span>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="block text-amber-500 font-mono text-xs mb-2">
                                    INPUT QUERY FOR DELIBERATION
                                </label>
                                <textarea
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Enter your question or dilemma..."
                                    rows={4}
                                    className="w-full bg-black border border-amber-500/30 text-amber-500 px-4 py-3 font-mono text-sm focus:border-amber-500 focus:outline-none resize-none console-input"
                                />
                            </div>

                            <div className="flex justify-between items-center">
                                <span className="text-green-500/50 text-xs font-mono">
                                    {query.length} CHARACTERS
                                </span>
                                <button
                                    type="submit"
                                    disabled={!query.trim()}
                                    className={`px-8 py-3 font-mono text-sm transition-all ${query.trim()
                                            ? 'border border-amber-500 text-amber-500 hover:bg-amber-500/10 glow-amber'
                                            : 'border border-amber-500/30 text-amber-500/30 cursor-not-allowed'
                                        }`}
                                >
                                    INITIATE DELIBERATION
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Warning */}
                    {isEmergency && (
                        <div className="mt-4 border border-red-500 p-4 text-center">
                            <span className="text-red-500 font-mono text-sm glow-red animate-blink">
                                ⚠ EMERGENCY MODE ACTIVE ⚠
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {/* Footer */}
            <div className="p-4 text-center">
                <span className="text-amber-500/30 text-xs font-mono">
                    MAGI SYSTEM v3.0 | CASPER | BALTHASAR | MELCHIOR
                </span>
            </div>
        </div>
    );
}
