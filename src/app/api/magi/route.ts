import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { Persona, MAGIResponse } from '@/types/magi';

interface RequestBody {
    apiKey: string;
    personas: [Persona, Persona, Persona];
    query: string;
}

export async function POST(request: NextRequest) {
    try {
        const body: RequestBody = await request.json();
        const { apiKey, personas, query } = body;

        if (!apiKey) {
            return NextResponse.json({ error: 'API Key is required' }, { status: 400 });
        }

        if (!query) {
            return NextResponse.json({ error: 'Query is required' }, { status: 400 });
        }

        const openai = new OpenAI({ apiKey });

        const systemPrompt = `あなたは合議制意思決定システム「MAGI」です。
以下の3つのPersonaになりきって議論を行い、それぞれの立場から判定と理由を述べてください。

## Persona 1: ${personas[0].codeName}
${personas[0].roleDefinition}

## Persona 2: ${personas[1].codeName}
${personas[1].roleDefinition}

## Persona 3: ${personas[2].codeName}
${personas[2].roleDefinition}

それぞれのPersonaは以下の4つの判定から1つを選択してください：
- APPROVE（承認）: この提案に賛成
- DENY（否決）: この提案に反対
- CONDITIONAL（条件付き）: 条件付きで賛成
- HOLD（保留）: 判断を保留

最終結果は3者の判定を総合して決定してください。

出力は必ず以下のJSON形式で行ってください：`;

        const response = await openai.chat.completions.create({
            model: 'gpt-4o',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: `議題: ${query}` },
            ],
            response_format: {
                type: 'json_schema',
                json_schema: {
                    name: 'magi_response',
                    strict: true,
                    schema: {
                        type: 'object',
                        properties: {
                            magi_1: {
                                type: 'object',
                                properties: {
                                    vote: { type: 'string', enum: ['APPROVE', 'DENY', 'CONDITIONAL', 'HOLD'] },
                                    reason: { type: 'string' },
                                },
                                required: ['vote', 'reason'],
                                additionalProperties: false,
                            },
                            magi_2: {
                                type: 'object',
                                properties: {
                                    vote: { type: 'string', enum: ['APPROVE', 'DENY', 'CONDITIONAL', 'HOLD'] },
                                    reason: { type: 'string' },
                                },
                                required: ['vote', 'reason'],
                                additionalProperties: false,
                            },
                            magi_3: {
                                type: 'object',
                                properties: {
                                    vote: { type: 'string', enum: ['APPROVE', 'DENY', 'CONDITIONAL', 'HOLD'] },
                                    reason: { type: 'string' },
                                },
                                required: ['vote', 'reason'],
                                additionalProperties: false,
                            },
                            final_result: { type: 'string' },
                            summary: { type: 'string' },
                        },
                        required: ['magi_1', 'magi_2', 'magi_3', 'final_result', 'summary'],
                        additionalProperties: false,
                    },
                },
            },
            temperature: 0.8,
        });

        const content = response.choices[0]?.message?.content;
        if (!content) {
            return NextResponse.json({ error: 'No response from AI' }, { status: 500 });
        }

        const result: MAGIResponse = JSON.parse(content);
        return NextResponse.json(result);
    } catch (error) {
        console.error('MAGI API Error:', error);
        if (error instanceof OpenAI.APIError) {
            return NextResponse.json(
                { error: `OpenAI API Error: ${error.message}` },
                { status: error.status || 500 }
            );
        }
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
