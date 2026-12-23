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

interface TranslateAudioBody {
  model?: string;
  audioBase64?: string;
  text?: string;
  mimeType?: string;
  direction?: 'foreign-to-zh' | 'zh-to-foreign';
  targetLang?: string;
  mode?: 'dialog' | 'subtitle';
  contextHint?: string;
}

interface TranslateAudioResult {
  detectedLang: string;
  sourceText: string;
  translatedText: string;
  pronunciationHint: string;
  suggestedReplies: Array<{
    en: string;
    zh: string;
    tone: string;
    linkingNote: string;
  }>;
}

function normalizeAudioMimeType(raw?: string): string {
  const base = (raw || 'audio/webm').split(';')[0].trim().toLowerCase();
  if (!base) return 'audio/webm';
  if (base === 'video/webm') return 'audio/webm';
  if (base === 'video/mp4' || base === 'audio/x-m4a' || base === 'audio/m4a') return 'audio/mp4';
  if (base === 'audio/x-wav') return 'audio/wav';
  return base;
}

function buildGeminiErrorMessage(status: number, errText: string): string {
  if (status === 429) {
    return 'AI 呼叫頻率過高，請稍候幾秒再試。';
  }
  let geminiMsg = '';
  try {
    const parsed = JSON.parse(errText) as { error?: { message?: string } };
    if (typeof parsed?.error?.message === 'string') {
      geminiMsg = parsed.error.message.trim();
    }
  } catch {
    // ignore non-json error body
  }
  if (status === 400 && geminiMsg.toLowerCase().includes('api key')) {
    return 'Gemini API Key 無效，請於「設定」重新檢查。';
  }
  if (status === 404) {
    return '所選 Gemini 模型不存在或尚未開放，請至「設定」改用預設模型。';
  }
  const snippet = geminiMsg ? `：${geminiMsg.slice(0, 100)}` : '';
  return `AI 翻譯服務回應異常 (${status})${snippet}`;
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (!requirePost(req, res)) return;

  const auth = resolveApiAuth(req.headers);
  if (!auth.ok) {
    sendJson(res, auth.status, { error: auth.code, message: auth.message });
    return;
  }

  const body = (req.body ?? {}) as TranslateAudioBody;
  const direction = body.direction === 'zh-to-foreign' ? 'zh-to-foreign' : 'foreign-to-zh';
  const mode = body.mode === 'subtitle' ? 'subtitle' : 'dialog';
  const targetLang = (body.targetLang || 'English').trim();
  const hasAudio = Boolean(body.audioBase64);
  const hasText = Boolean(body.text && body.text.trim());

  if (!hasAudio && !hasText) {
    sendJson(res, 400, { error: 'BAD_REQUEST', message: '缺少音訊或文字內容。' });
    return;
  }

  if (hasAudio && !validateBase64Size(body.audioBase64!, MAX_AUDIO_BASE64_BYTES)) {
    sendJson(res, 413, { error: 'PAYLOAD_TOO_LARGE', message: '錄音檔案過大，請縮短單段長度。' });
    return;
  }

  const mimeType = normalizeAudioMimeType(body.mimeType);
  const contextLine = body.contextHint ? `\nContext hint: ${body.contextHint}` : '';

  const systemInstruction =
    direction === 'foreign-to-zh'
      ? mode === 'subtitle'
        ? `You are a fast real-time travel interpreter. Listen to the spoken audio (could be English of any accent, French, German, Italian, Spanish, Japanese, Korean, etc.) and translate accurately into natural Traditional Chinese (Taiwan usage).${contextLine}
If the audio is pure silence or unintelligible background noise, return empty strings for sourceText and translatedText.
Return strict JSON:
{
  "detectedLang": "e.g. English (UK), French, Japanese, or Silent",
  "sourceText": "verbatim transcript",
  "translatedText": "natural Traditional Chinese translation",
  "pronunciationHint": "",
  "suggestedReplies": []
}`
        : `You are a warm, practical travel interpreter assisting a Taiwanese traveler abroad.
Listen to the audio (auto-detect the spoken language: English US/UK/AU/EU accents, French, German, Italian, Spanish, Japanese, Korean, etc.), transcribe it verbatim, and translate into natural Traditional Chinese (Taiwan usage).
Also provide 2-3 short, natural, polite English replies the traveler can immediately speak or show back.${contextLine}
If the audio is pure silence or unintelligible noise, return empty strings for sourceText/translatedText and empty suggestedReplies.
Return strict JSON:
{
  "detectedLang": "e.g. English (US), French, Italian",
  "sourceText": "verbatim transcript",
  "translatedText": "natural Traditional Chinese translation",
  "pronunciationHint": "short note on accent, slang, or key keyword if helpful (Traditional Chinese)",
  "suggestedReplies": [
    {
      "en": "Natural polite reply in English (or target language if clearly non-English)",
      "zh": "繁體中文意思",
      "tone": "禮貌 / 簡短 / 確認",
      "linkingNote": "easy spoken pronunciation tip in Traditional Chinese"
    }
  ]
}`
      : `You are a travel interpreter helping a Taiwanese traveler speak to locals.
Listen or read the traveler's Traditional Chinese input and translate it into natural, polite, spoken ${targetLang} suitable for real-life travel.${contextLine}
Return strict JSON:
{
  "detectedLang": "繁體中文",
  "sourceText": "verbatim Traditional Chinese transcript",
  "translatedText": "natural spoken ${targetLang} translation",
  "pronunciationHint": "short natural phrasing or linking tip (Traditional Chinese)",
  "suggestedReplies": [
    {
      "en": "Alternative slightly more polite or concise phrasing in ${targetLang}",
      "zh": "差異說明（繁體中文）",
      "tone": "更禮貌 / 更簡短",
      "linkingNote": "pronunciation tip"
    }
  ]
}`;

  const parts: Array<Record<string, unknown>> = [];
  if (hasAudio) {
    parts.push({
      inlineData: {
        mimeType,
        data: body.audioBase64!,
      },
    });
    parts.push({
      text: 'Transcribe and translate this audio strictly following the JSON schema.',
    });
  } else {
    parts.push({
      text: `Process this input strictly following the JSON schema:\n"${body.text!.trim()}"`,
    });
  }

  try {
    const model = sanitizeModelId(body.model, DEFAULT_GEMINI_MODEL);
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const response = await fetch(`${endpoint}?key=${encodeURIComponent(auth.apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [{ role: 'user', parts }],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      sendJson(res, response.status === 429 ? 429 : 502, {
        error: 'GEMINI_ERROR',
        message: buildGeminiErrorMessage(response.status, errText),
        detail: errText.slice(0, 240),
      });
      return;
    }

    const data = await response.json();
    const raw = extractGeminiText(data);
    const parsed = extractGeminiJson<Partial<TranslateAudioResult>>(raw);

    sendJson(res, 200, {
      detectedLang: parsed.detectedLang ?? (direction === 'zh-to-foreign' ? '繁體中文' : 'English'),
      sourceText: (parsed.sourceText ?? '').trim(),
      translatedText: (parsed.translatedText ?? '').trim(),
      pronunciationHint: (parsed.pronunciationHint ?? '').trim(),
      suggestedReplies:
        mode === 'subtitle' || !Array.isArray(parsed.suggestedReplies)
          ? []
          : parsed.suggestedReplies.slice(0, 3).map((r) => ({
              en: String(r?.en ?? '').trim(),
              zh: String(r?.zh ?? '').trim(),
              tone: String(r?.tone ?? '常用').trim(),
              linkingNote: String(r?.linkingNote ?? '').trim(),
            })).filter((r) => r.en.length > 0),
    });
  } catch (error) {
    sendJson(res, 500, {
      error: 'TRANSLATE_FAILED',
      message: error instanceof Error ? error.message : '語音翻譯失敗，請稍後再試。',
    });
  }
}
