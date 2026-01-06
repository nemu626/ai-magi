'use client';

import { useState, useCallback } from 'react';
import { MAGIResponse, Persona } from '@/types/magi';

interface UseMAGIOptions {
    apiKey: string;
    personas: [Persona, Persona, Persona];
}

interface UseMAGIReturn {
    isLoading: boolean;
    result: MAGIResponse | null;
    error: string | null;
    deliberate: (query: string) => Promise<{ result?: MAGIResponse; error?: string }>;
    reset: () => void;
}

export function useMAGI({ apiKey, personas }: UseMAGIOptions): UseMAGIReturn {
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<MAGIResponse | null>(null);
    const [error, setError] = useState<string | null>(null);

    const deliberate = useCallback(async (query: string): Promise<{ result?: MAGIResponse; error?: string }> => {
        if (!apiKey) {
            const errorMsg = 'API Key が設定されていません';
            setError(errorMsg);
            return { error: errorMsg };
        }

        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await fetch('/api/magi', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    apiKey,
                    personas,
                    query,
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                const errorMsg = errorData.error || 'API エラーが発生しました';
                setError(errorMsg);
                setIsLoading(false);
                return { error: errorMsg };
            }

            const data: MAGIResponse = await response.json();
            setResult(data);
            setIsLoading(false);
            return { result: data };
        } catch (err) {
            const errorMsg = err instanceof Error ? err.message : '不明なエラーが発生しました';
            setError(errorMsg);
            setIsLoading(false);
            return { error: errorMsg };
        }
    }, [apiKey, personas]);

    const reset = useCallback(() => {
        setResult(null);
        setError(null);
    }, []);

    return {
        isLoading,
        result,
        error,
        deliberate,
        reset,
    };
}
