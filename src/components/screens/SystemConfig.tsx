'use client';

import React, { useState } from 'react';
import { Persona, DEFAULT_PERSONAS, SystemConfig } from '@/types/magi';

interface SystemConfigScreenProps {
    config: SystemConfig;
    onSave: (config: SystemConfig) => void;
    onProceed: () => void;
}

export function SystemConfigScreen({ config, onSave, onProceed }: SystemConfigScreenProps) {
    const [personas, setPersonas] = useState<[Persona, Persona, Persona]>(config.personas);
    const [apiKey, setApiKey] = useState(config.apiKey);
    const [showApiKey, setShowApiKey] = useState(false);

    const handlePersonaChange = (index: number, field: keyof Persona, value: string) => {
        const newPersonas = [...personas] as [Persona, Persona, Persona];
        if (field === 'codeName' || field === 'roleDefinition') {
            newPersonas[index] = { ...newPersonas[index], [field]: value };
        }
        setPersonas(newPersonas);
    };

    const handleReset = () => {
        setPersonas(DEFAULT_PERSONAS);
    };

    const handleSave = () => {
        onSave({ personas, apiKey });
    };

    const handleProceed = () => {
        handleSave();
        onProceed();
    };

    return (
        <div className="min-h-screen bg-black p-6 flex flex-col">
            {/* Header */}
            <div className="text-center mb-6">
                <h1 className="text-3xl text-amber-500 glow-amber font-bold tracking-widest">
                    SYSTEM CONFIGURATION
                </h1>
                <p className="text-green-500 text-sm mt-2 font-mono">
                    DEFINE YOUR MAGI PERSONAS
                </p>
            </div>

            {/* API Key Section */}
            <div className="mb-6 max-w-4xl mx-auto w-full">
                <div className="border border-amber-500/50 p-4">
                    <label className="block text-amber-500 text-sm font-mono mb-2">
                        OPENAI API KEY
                    </label>
                    <div className="flex gap-2">
                        <input
                            type={showApiKey ? 'text' : 'password'}
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            placeholder="sk-..."
                            className="flex-1 bg-black border border-amber-500/30 text-amber-500 px-3 py-2 font-mono text-sm focus:border-amber-500 focus:outline-none"
                        />
                        <button
                            onClick={() => setShowApiKey(!showApiKey)}
                            className="px-4 border border-amber-500/30 text-amber-500 hover:bg-amber-500/10 font-mono text-sm"
                        >
                            {showApiKey ? 'HIDE' : 'SHOW'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Personas Grid */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto w-full">
                {personas.map((persona, index) => (
                    <div
                        key={persona.id}
                        className="border border-amber-500/50 p-4 flex flex-col"
                    >
                        <div className="text-center mb-4">
                            <span className="text-green-500 text-xs font-mono">
                                MAGI-0{index + 1}
                            </span>
                        </div>

                        <div className="mb-4">
                            <label className="block text-amber-500 text-xs font-mono mb-1">
                                CODE NAME
                            </label>
                            <input
                                type="text"
                                value={persona.codeName}
                                onChange={(e) => handlePersonaChange(index, 'codeName', e.target.value)}
                                className="w-full bg-black border border-amber-500/30 text-amber-500 px-3 py-2 font-mono text-sm focus:border-amber-500 focus:outline-none"
                            />
                        </div>

                        <div className="flex-1">
                            <label className="block text-amber-500 text-xs font-mono mb-1">
                                ROLE DEFINITION
                            </label>
                            <textarea
                                value={persona.roleDefinition}
                                onChange={(e) => handlePersonaChange(index, 'roleDefinition', e.target.value)}
                                rows={6}
                                className="w-full h-32 bg-black border border-amber-500/30 text-green-500 px-3 py-2 font-mono text-xs focus:border-amber-500 focus:outline-none resize-none"
                            />
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer Actions */}
            <div className="mt-6 flex justify-center gap-4">
                <button
                    onClick={handleReset}
                    className="px-6 py-2 border border-red-500/50 text-red-500 hover:bg-red-500/10 font-mono text-sm transition-colors"
                >
                    RESET TO DEFAULT
                </button>
                <button
                    onClick={handleSave}
                    className="px-6 py-2 border border-green-500/50 text-green-500 hover:bg-green-500/10 font-mono text-sm transition-colors"
                >
                    SAVE CONFIG
                </button>
                <button
                    onClick={handleProceed}
                    className="px-8 py-2 border border-amber-500 text-amber-500 hover:bg-amber-500/10 font-mono text-sm transition-colors glow-amber"
                >
                    PROCEED TO BRIDGE →
                </button>
            </div>
        </div>
    );
}
