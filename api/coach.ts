import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  DEFAULT_GEMINI_MODEL,
  extractGeminiJson,
  extractGeminiText,
  MAX_AUDIO_BASE64_BYTES,
  requirePost,
  resolveApiAuth,
  sanitizeModelId,
  sendJson,
  validateBase64Size,
} from './_auth.js';

interface CoachBody {
  model?: string;
  mode?: 'pronunciation' | 'roleplay' | 'generate-lesson';
  // pronunciation
  targetEn?: string;
  targetZh?: string;
  audioBase64?: string;
  mimeType?: string;
  // roleplay
  lessonTitle?: string;
  scenario?: {
    partnerRole: string;
    context: string;
    openingEn: string;
    openingZh: string;
    goalZh: string;
  };
  history?: Array<{ role: 'user' | 'npc'; text: string }>;
  userAudioBase64?: string;
  userMimeType?: string;
  userText?: string;
  turnNumber?: number;
  // generate-lesson
  destination?: string;
  topic?: string;
  level?: string;
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (!requirePost(req, res)) return;

  const auth = resolveApiAuth(req.headers);
  if (!auth.ok) {
    sendJson(res, auth.status, { error: auth.code, message: auth.message });
    return;
  }

  const body = (req.body ?? {}) as CoachBody;

  const model = sanitizeModelId(body.model, DEFAULT_GEMINI_MODEL);

  if (body.mode === 'pronunciation') {
    if (!body.targetEn || !body.audioBase64 || !validateBase64Size(body.audioBase64, MAX_AUDIO_BASE64_BYTES)) {
      sendJson(res, 400, { error: 'BAD_REQUEST', message: '缺少目標句子或錄音資料。' });
      return;
    }

    const prompt = `You are a friendly, encouraging English pronunciation coach for a Taiwanese traveler.
Target sentence: "${body.targetEn}" (${body.targetZh ?? ''})
Listen to the learner's recording carefully. Evaluate intelligibility, stress, rhythm, and linking for real-life travel communication (be encouraging, not overly pedantic).
Respond in Traditional Chinese (Taiwan usage) using strict JSON:
{
  "score": 4,
  "transcript": "what you actually heard in English",
  "intelligibilityZh": "一句話總結外國人聽不聽得懂",
  "strengthsZh": "講得好的地方",
  "tipsZh": "1-2 個最實用的發音／重音／連音調整建議",
  "encouragementZh": "簡短鼓勵語"
}`;

    return callGeminiJson(res, auth.apiKey, model, [
      {
        inlineData: {
          mimeType: (body.mimeType || 'audio/webm').split(';')[0].trim(),
          data: body.audioBase64,
        },
      },
      { text: prompt },
    ]);
  }

  if (body.mode === 'roleplay') {
    if (!body.scenario) {
      sendJson(res, 400, { error: 'BAD_REQUEST', message: '缺少角色扮演劇本。' });
      return;
    }
    const turnNumber = Number(body.turnNumber ?? 1);
    const hasAudio = Boolean(body.userAudioBase64);
    if (!hasAudio && !body.userText?.trim()) {
      sendJson(res, 400, { error: 'BAD_REQUEST', message: '請說出或輸入你的回覆。' });
      return;
    }

    const historyText = (body.history ?? [])
      .map((h) => `${h.role === 'npc' ? body.scenario!.partnerRole : 'Traveler'}: ${h.text}`)
      .join('\n');

    const prompt = `You are playing "${body.scenario.partnerRole}" in a travel English roleplay.
Context: ${body.scenario.context}
Traveler's goal: ${body.scenario.goalZh}
Current turn: ${turnNumber} (normally wrap up warmly around turn 3).
Conversation so far:
${historyText}

Analyze the traveler's latest reply (${hasAudio ? 'from audio' : `"${body.userText?.trim()}"`}).
1. Transcribe what the traveler said into "userTranscript".
2. Reply naturally in character (1-2 short realistic English sentences) in "npcReplyEn" with Traditional Chinese translation in "npcReplyZh".
3. Give one gentle, more natural alternative expression in "betterExpressionEn" and explain briefly in "betterExpressionNoteZh" (Traditional Chinese).
4. Set "completed": true if turnNumber >= 3 or the goal is fully achieved, and include a brief encouraging "summaryZh".

Return strict JSON:
{
  "userTranscript": "English transcript",
  "npcReplyEn": "In-character English reply",
  "npcReplyZh": "繁體中文翻譯",
  "betterExpressionEn": "Optional more natural phrasing",
  "betterExpressionNoteZh": "簡短說明（繁體中文）",
  "completed": false,
  "summaryZh": ""
}`;

    const parts: Array<Record<string, unknown>> = [];
    if (hasAudio) {
      parts.push({
        inlineData: {
          mimeType: (body.userMimeType || 'audio/webm').split(';')[0].trim(),
          data: body.userAudioBase64!,
        },
      });
    }
    parts.push({ text: prompt });
    return callGeminiJson(res, auth.apiKey, model, parts, 0.5);
  }

  if (body.mode === 'generate-lesson') {
    const destination = (body.destination || '歐美自由行').trim();
    const topic = (body.topic || '').trim();
    if (!topic) {
      sendJson(res, 400, { error: 'BAD_REQUEST', message: '請輸入想加強的旅遊情境或主題。' });
      return;
    }

    const prompt = `Create a practical travel English listening & speaking lesson tailored for a Taiwanese traveler going to "${destination}", focused on "${topic}".
Return strict JSON matching this exact structure (all explanations in Traditional Chinese, Taiwan usage):
{
  "title": "簡短中文課名（10字內）",
  "subtitle": "一句話說明本課場景",
  "category": "custom",
  "accent": "US",
  "phrases": [
    {
      "id": "p1",
      "en": "Authentic spoken English sentence",
      "zh": "自然繁體中文",
      "linkingNote": "具體連音/弱音聽力拆解，例如 Want to → Wanna",
      "variants": ["替換詞/說法 1", "替換詞/說法 2"]
    }
  ],
  "dialogue": [
    { "speaker": "local", "roleLabel": "對方稱呼", "en": "English line", "zh": "繁體中文" },
    { "speaker": "me", "roleLabel": "我", "en": "English line", "zh": "繁體中文" },
    { "speaker": "local", "roleLabel": "對方稱呼", "en": "English line", "zh": "繁體中文" },
    { "speaker": "me", "roleLabel": "我", "en": "English line", "zh": "繁體中文" }
  ],
  "roleplay": {
    "partnerRole": "對方角色",
    "context": "情境背景說明（繁體中文）",
    "openingEn": "Short natural English opening line",
    "openingZh": "繁體中文",
    "goalZh": "本次 3 回合練習任務目標（繁體中文）"
  }
}
Ensure exactly 3 distinct phrases and exactly 4 dialogue turns. Choose accent "UK" for UK/Ireland, "AU" for Australia/NZ, otherwise "US".`;

    return callGeminiJson(res, auth.apiKey, model, [{ text: prompt }], 0.6);
  }

  sendJson(res, 400, { error: 'INVALID_MODE', message: '不支援的 coach 模式。' });
}

async function callGeminiJson(
  res: VercelResponse,
  apiKey: string,
  model: string,
  parts: Array<Record<string, unknown>>,
  temperature = 0.3,
): Promise<void> {
  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const response = await fetch(`${endpoint}?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts }],
        generationConfig: {
          temperature,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      sendJson(res, response.status === 429 ? 429 : 502, {
        error: 'GEMINI_ERROR',
        message: response.status === 429 ? 'AI 呼叫頻率過高，請稍候幾秒再試。' : `AI 教練服務回應異常 (${response.status})`,
        detail: errText.slice(0, 240),
      });
      return;
    }

    const data = await response.json();
    const raw = extractGeminiText(data);
    const parsed = extractGeminiJson<Record<string, unknown>>(raw);
    sendJson(res, 200, parsed);
  } catch (error) {
    sendJson(res, 500, {
      error: 'COACH_FAILED',
      message: error instanceof Error ? error.message : 'AI 教練處理失敗，請稍後再試。',
    });
  }
}
