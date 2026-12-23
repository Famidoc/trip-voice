import type { VercelRequest, VercelResponse } from '@vercel/node';

export const MAX_AUDIO_BASE64_BYTES = 8 * 1024 * 1024;
export const MAX_IMAGE_BASE64_BYTES = 6 * 1024 * 1024;

export const DEFAULT_GEMINI_MODEL = 'gemini-flash-latest';
export const DEFAULT_TTS_MODEL = 'gemini-3.1-flash-tts';
export const FALLBACK_TTS_MODEL = 'gemini-3.8-flash-tts';

export type AuthSuccess = {
  ok: true;
  apiKey: string;
  source: 'user-key';
};

export type AuthFailure = {
  ok: false;
  status: number;
  code: 'MISSING_KEY';
  message: string;
};

export type AuthResult = AuthSuccess | AuthFailure;

function readHeader(
  headers: Record<string, string | string[] | undefined>,
  name: string,
): string {
  const lower = name.toLowerCase();
  const value = headers[lower] ?? headers[name];
  if (Array.isArray(value)) return (value[0] ?? '').trim();
  return (value ?? '').trim();
}

export function sanitizeModelId(
  input: unknown,
  fallback = DEFAULT_GEMINI_MODEL,
): string {
  if (typeof input !== 'string') return fallback;
  const trimmed = input.trim();
  if (/^[a-z0-9][a-z0-9._-]{1,63}$/i.test(trimmed)) {
    return trimmed;
  }
  return fallback;
}

export function resolveApiAuth(
  headers: Record<string, string | string[] | undefined>,
): AuthResult {
  const userKey = readHeader(headers, 'x-gemini-key');
  if (!userKey) {
    return {
      ok: false,
      status: 401,
      code: 'MISSING_KEY',
      message: '請先於「設定 → Gemini API Key」填入你的 Google AI Studio API Key（免費即可申請）。',
    };
  }
  return { ok: true, apiKey: userKey, source: 'user-key' };
}

export function sendJson(res: VercelResponse, status: number, payload: unknown): void {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.status(status).json(payload);
}

export function requirePost(req: VercelRequest, res: VercelResponse): boolean {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    res.status(204).end();
    return false;
  }
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'METHOD_NOT_ALLOWED', message: '僅支援 POST 請求。' });
    return false;
  }
  return true;
}

export function extractGeminiText(data: unknown): string {
  const candidates = (data as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> })?.candidates;
  const parts = candidates?.[0]?.content?.parts ?? [];
  return parts.map((p) => p.text ?? '').join('').trim();
}

export function extractGeminiJson<T>(rawText: string): T {
  const trimmed = rawText.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  const jsonStr = fenced ? fenced[1] : trimmed;
  try {
    return JSON.parse(jsonStr) as T;
  } catch {
    const start = jsonStr.indexOf('{');
    const end = jsonStr.lastIndexOf('}');
    if (start !== -1 && end > start) {
      return JSON.parse(jsonStr.slice(start, end + 1)) as T;
    }
    throw new Error('AI 回傳格式無法解析為 JSON。');
  }
}

export function validateBase64Size(base64: string, maxBytes: number): boolean {
  return typeof base64 === 'string' && base64.length > 0 && base64.length <= maxBytes;
}

export function normalizeAudioMimeType(raw?: string): string {
  const base = (raw || 'audio/webm').split(';')[0].trim().toLowerCase();
  if (!base) return 'audio/webm';
  if (base === 'video/webm') return 'audio/webm';
  if (base === 'video/mp4' || base === 'audio/x-m4a' || base === 'audio/m4a') return 'audio/mp4';
  if (base === 'audio/x-wav') return 'audio/wav';
  return base;
}

export function buildGeminiErrorMessage(
  status: number,
  errText: string,
  serviceLabel = 'AI 翻譯服務',
): string {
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
  return `${serviceLabel}回應異常 (${status})${snippet}`;
}
