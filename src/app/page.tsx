'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { CRTEffect } from '@/components/ui/CRTEffect';
import { BootSequence } from '@/components/screens/BootSequence';
import { SystemConfigScreen } from '@/components/screens/SystemConfig';
import { MainBridge } from '@/components/screens/MainBridge';
import { ProcessingScreen } from '@/components/screens/Processing';
import { FinalDecision } from '@/components/screens/FinalDecision';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useMAGI } from '@/hooks/useMAGI';
import { AppState, SystemConfig, DEFAULT_PERSONAS, MAGIResponse } from '@/types/magi';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('BOOT');
  const [query, setQuery] = useState('');
  const [currentResult, setCurrentResult] = useState<MAGIResponse | null>(null);
  const { config, isLoaded, saveConfig } = useLocalStorage();

  const { deliberate, reset: resetMAGI } = useMAGI({
    apiKey: config?.apiKey || '',
    personas: config?.personas || DEFAULT_PERSONAS,
  });

  // ブートシーケンス完了後
  const handleBootComplete = useCallback(() => {
    // 初回起動時またはAPIキーが未設定の場合は設定画面へ
    if (!config?.apiKey) {
      setAppState('CONFIG');
    } else {
      setAppState('BRIDGE');
    }
  }, [config?.apiKey]);

  // キー入力でブートシーケンスをスキップ
  useEffect(() => {
    const handleKeyPress = () => {
      if (appState === 'BOOT') {
        handleBootComplete();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [appState, handleBootComplete]);

  // 設定を保存
  const handleSaveConfig = (newConfig: SystemConfig) => {
    saveConfig(newConfig);
  };

  // 議題を送信
  const handleSubmit = async (inputQuery: string) => {
    setQuery(inputQuery);
    setAppState('PROCESSING');
    setCurrentResult(null);

    const response = await deliberate(inputQuery);

    if (response.result) {
      setCurrentResult(response.result);
      setAppState('RESULT');
    } else if (response.error) {
      alert(response.error);
      setAppState('BRIDGE');
    }
  };

  // リセット
  const handleReset = () => {
    resetMAGI();
    setQuery('');
    setCurrentResult(null);
    setAppState('BRIDGE');
  };

  // ローディング中
  if (!isLoaded) {
    return (
      <CRTEffect>
        <div className="min-h-screen bg-black flex items-center justify-center">
          <span className="text-amber-500 font-mono animate-pulse-slow">LOADING...</span>
        </div>
      </CRTEffect>
    );
  }

  return (
    <CRTEffect>
      {appState === 'BOOT' && (
        <BootSequence onComplete={handleBootComplete} />
      )}

      {appState === 'CONFIG' && config && (
        <SystemConfigScreen
          config={config}
          onSave={handleSaveConfig}
          onProceed={() => setAppState('BRIDGE')}
        />
      )}

      {appState === 'BRIDGE' && (
        <MainBridge
          onSubmit={handleSubmit}
          onConfig={() => setAppState('CONFIG')}
        />
      )}

      {appState === 'PROCESSING' && (
        <ProcessingScreen query={query} />
      )}

      {appState === 'RESULT' && currentResult && config && (
        <FinalDecision
          result={currentResult}
          personas={config.personas}
          query={query}
          onReset={handleReset}
        />
      )}
    </CRTEffect>
  );
}
