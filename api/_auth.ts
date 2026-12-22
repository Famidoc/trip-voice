import crypto from 'node:crypto';
import type { VercelRequest, VercelResponse } from '@vercel/node';

export const MAX_AUDIO_BASE64_BYTES = 8 * 1024 * 1024;
export const MAX_IMAGE_BASE64_BYTES = 6 * 1024 * 1024;

export type AuthSuccess = {
  ok: true;
  apiKey: string;
  source: 'user-key' | 'passcode';
};

export type AuthFailure = {
  ok: false;
  status: number;
  code: 'MISSING_AUTH' | 'INVALID_PASSCODE' | 'SERVER_NOT_CONFIGURED';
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

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function resolveApiAuth(
  headers: Record<string, string | string[] | undefined>,
  env: Record<string, string | undefined> = process.env,
): AuthResult {
  const userKey = readHeader(headers, 'x-gemini-key');
  if (userKey) {
    return { ok: true, apiKey: userKey, source: 'user-key' };
  }

  const passcode = readHeader(headers, 'x-passcode');
  const serverKey = (env.GEMINI_API_KEY ?? '').trim();
  const serverPasscode = (env.APP_PASSCODE ?? '').trim();

  if (!passcode) {
    return {
      ok: false,
      status: 401,
      code: 'MISSING_AUTH',
      message: '請先於「設定 → AI 連線」輸入親友通行碼或自備 Gemini API Key。',
    };
  }

  if (!serverKey || !serverPasscode) {
    return {
      ok: false,
      status: 503,
      code: 'SERVER_NOT_CONFIGURED',
      message: '伺服器尚未設定 GEMINI_API_KEY 或 APP_PASSCODE，請改填個人 Gemini API Key。',
    };
  }

  if (!safeEqual(passcode, serverPasscode)) {
    return {
      ok: false,
      status: 403,
      code: 'INVALID_PASSCODE',
      message: '通行碼不正確，請確認後再試一次。',
    };
  }

  return { ok: true, apiKey: serverKey, source: 'passcode' };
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
