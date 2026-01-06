'use client';

import { useState, useCallback, useSyncExternalStore } from 'react';
import { SystemConfig, DEFAULT_PERSONAS } from '@/types/magi';

const STORAGE_KEY = 'magi-system-config';

// LocalStorage用のsubscribe関数
function subscribe(callback: () => void) {
    window.addEventListener('storage', callback);
    return () => window.removeEventListener('storage', callback);
}

// サーバーサイド用のスナップショット
function getServerSnapshot(): SystemConfig {
    return {
        personas: DEFAULT_PERSONAS,
        apiKey: '',
    };
}

// クライアントサイド用のスナップショット
function getSnapshot(): SystemConfig {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        try {
            return JSON.parse(stored);
        } catch {
            return {
                personas: DEFAULT_PERSONAS,
                apiKey: '',
            };
        }
    }
    return {
        personas: DEFAULT_PERSONAS,
        apiKey: '',
    };
}

export function useLocalStorage() {
    const [isLoaded, setIsLoaded] = useState(false);

    // useSyncExternalStoreを使用してLocalStorageと同期
    const config = useSyncExternalStore(
        subscribe,
        () => {
            if (!isLoaded) {
                // クライアントサイドで初回レンダリング時にロード完了をマーク
                setTimeout(() => setIsLoaded(true), 0);
            }
            return getSnapshot();
        },
        getServerSnapshot
    );

    // 設定を保存
    const saveConfig = useCallback((newConfig: SystemConfig) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newConfig));
        // storage eventを手動でトリガー
        window.dispatchEvent(new Event('storage'));
    }, []);

    // プリセットをリセット
    const resetToDefault = useCallback(() => {
        const defaultConfig: SystemConfig = {
            personas: DEFAULT_PERSONAS,
            apiKey: config?.apiKey || '',
        };
        saveConfig(defaultConfig);
    }, [config?.apiKey, saveConfig]);

    return {
        config,
        isLoaded: typeof window !== 'undefined',
        saveConfig,
        resetToDefault,
    };
}
