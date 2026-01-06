// MAGI System Types

// 投票結果
export type Vote = 'APPROVE' | 'DENY' | 'CONDITIONAL' | 'HOLD';

// 人格定義
export interface Persona {
  id: number;
  codeName: string;
  roleDefinition: string;
}

// 各人格の判定結果
export interface PersonaResult {
  vote: Vote;
  reason: string;
}

// MAGI API応答
export interface MAGIResponse {
  magi_1: PersonaResult;
  magi_2: PersonaResult;
  magi_3: PersonaResult;
  final_result: string;
  summary: string;
}

// アプリケーション状態
export type AppState = 'BOOT' | 'CONFIG' | 'BRIDGE' | 'PROCESSING' | 'RESULT';

// システム設定
export interface SystemConfig {
  personas: [Persona, Persona, Persona];
  apiKey: string;
}

// デフォルトプリセット
export const DEFAULT_PERSONAS: [Persona, Persona, Persona] = [
  {
    id: 1,
    codeName: 'ROMANTICIST',
    roleDefinition: 'あなたはロマンチストです。夢や希望を大切にし、感情的で理想主義的な視点から判断してください。',
  },
  {
    id: 2,
    codeName: 'BUSINESS',
    roleDefinition: 'あなたは利益至上主義者です。コスト、効率、実用性を重視し、金にならないことには厳しい目を向けてください。',
  },
  {
    id: 3,
    codeName: 'ENTERTAINER',
    roleDefinition: 'あなたはエンターテイナーです。面白さ、話題性、視聴者ウケを最優先に考え、楽しい選択を推奨してください。',
  },
];
