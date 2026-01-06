'use client';

import React, { useState, useEffect } from 'react';
import { Hexagon } from '@/components/ui/Hexagon';
import { TypeWriter } from '@/components/ui/TypeWriter';
import { MAGIResponse, Persona, Vote } from '@/types/magi';

interface FinalDecisionProps {
    result: MAGIResponse;
    personas: [Persona, Persona, Persona];
    query: string;
    onReset: () => void;
}

const voteColors: Record<Vote, { text: string; glow: 'amber' | 'green' | 'red' }> = {
    APPROVE: { text: 'text-green-500', glow: 'green' },
    DENY: { text: 'text-red-500', glow: 'red' },
    CONDITIONAL: { text: 'text-amber-500', glow: 'amber' },
    HOLD: { text: 'text-amber-500', glow: 'amber' },
};

const voteLabels: Record<Vote, string> = {
    APPROVE: '承認',
    DENY: '否決',
    CONDITIONAL: '条件付',
    HOLD: '保留',
};

export function FinalDecision({ result, personas, query, onReset }: FinalDecisionProps) {
    const [revealStage, setRevealStage] = useState(0);
    const [showFinal, setShowFinal] = useState(false);

    const magiResults = [result.magi_1, result.magi_2, result.magi_3];

    // 投票結果の集計
    const approveCount = magiResults.filter(m => m.vote === 'APPROVE').length;
    const denyCount = magiResults.filter(m => m.vote === 'DENY').length;

    useEffect(() => {
        const timers: NodeJS.Timeout[] = [];

        // 順番に結果を表示
        for (let i = 0; i <= 3; i++) {
            timers.push(setTimeout(() => setRevealStage(i + 1), (i + 1) * 1000));
        }

        // 最終結果を表示
        timers.push(setTimeout(() => setShowFinal(true), 4500));

        return () => timers.forEach(clearTimeout);
    }, []);

    const getVoteDisplay = (vote: Vote) => {
        const color = voteColors[vote];
        return (
            <span className={`${color.text} glow-${color.glow} font-bold`}>
                {vote} ({voteLabels[vote]})
            </span>
        );
    };

    return (
        <div className="min-h-screen bg-black p-6 flex flex-col">
            {/* Header */}
            <div className="text-center mb-6">
                <h1 className="text-3xl text-amber-500 glow-amber font-bold tracking-widest">
                    FINAL DECISION
                </h1>
                <p className="text-green-500/50 text-xs font-mono mt-2">
                    QUERY: {query.slice(0, 50)}{query.length > 50 ? '...' : ''}
                </p>
            </div>

            {/* Voting Summary */}
            {revealStage >= 3 && (
                <div className="text-center mb-6">
                    <div className="inline-block border border-amber-500 px-6 py-2">
                        <span className="font-mono text-lg">
                            <span className="text-green-500">{approveCount}</span>
                            <span className="text-amber-500/50 mx-3">:</span>
                            <span className="text-red-500">{denyCount}</span>
                        </span>
                    </div>
                    <p className="text-amber-500/50 text-xs font-mono mt-2">
                        {approveCount > denyCount ? '多数決可決' : approveCount < denyCount ? '多数決否決' : '賛否同数'}
                    </p>
                </div>
            )}

            {/* MAGI Results Grid */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto w-full">
                {magiResults.map((magiResult, index) => {
                    const persona = personas[index];
                    const isRevealed = revealStage > index;
                    const voteStyle = voteColors[magiResult.vote];

                    return (
                        <div
                            key={index}
                            className={`flex flex-col items-center transition-all duration-500 ${isRevealed ? 'opacity-100' : 'opacity-30'
                                }`}
                        >
                            {/* Hexagon */}
                            <Hexagon
                                size={150}
                                strokeColor={isRevealed ? (voteStyle.glow === 'green' ? '#00FF00' : voteStyle.glow === 'red' ? '#FF0000' : '#FF9900') : '#333333'}
                                glowColor={isRevealed ? voteStyle.glow : undefined}
                                animated={isRevealed}
                            >
                                <div className="text-center">
                                    <span className={`font-mono text-xs ${isRevealed ? voteStyle.text : 'text-gray-500'}`}>
                                        MAGI-0{index + 1}
                                    </span>
                                    {isRevealed && (
                                        <div className={`text-lg font-bold ${voteStyle.text}`}>
                                            {magiResult.vote}
                                        </div>
                                    )}
                                </div>
                            </Hexagon>

                            {/* Persona Info */}
                            <div className="mt-4 text-center w-full">
                                <h3 className="text-amber-500 font-mono text-sm font-bold">
                                    {persona.codeName}
                                </h3>

                                {isRevealed && (
                                    <div className="mt-2">
                                        <div className="mb-2">
                                            {getVoteDisplay(magiResult.vote)}
                                        </div>
                                        <div className="border border-amber-500/30 p-3 mt-2">
                                            <p className="text-green-500/80 font-mono text-xs leading-relaxed">
                                                <TypeWriter text={magiResult.reason} speed={10} cursor={false} />
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Final Result */}
            {showFinal && (
                <div className="mt-8 text-center">
                    <div className="border-2 border-amber-500 p-6 max-w-2xl mx-auto">
                        <h2 className="text-2xl text-amber-500 glow-amber font-bold mb-4">
                            {result.final_result}
                        </h2>
                        <p className="text-green-500 font-mono text-sm leading-relaxed">
                            {result.summary}
                        </p>
                    </div>

                    <button
                        onClick={onReset}
                        className="mt-6 px-8 py-3 border border-amber-500 text-amber-500 hover:bg-amber-500/10 font-mono text-sm transition-colors glow-amber"
                    >
                        NEW DELIBERATION
                    </button>
                </div>
            )}
        </div>
    );
}
