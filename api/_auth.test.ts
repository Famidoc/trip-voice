import { describe, it, expect } from 'vitest';
import {
  resolveApiAuth,
  extractGeminiJson,
  sanitizeModelId,
  normalizeAudioMimeType,
  buildGeminiErrorMessage,
  DEFAULT_GEMINI_MODEL,
} from './_auth';

describe('api/_auth (BYO Gemini Key)', () => {
  it('accepts user-supplied X-Gemini-Key', () => {
    const res = resolveApiAuth({ 'x-gemini-key': 'AIzaUserKey-123' });
    expect(res).toEqual({ ok: true, apiKey: 'AIzaUserKey-123', source: 'user-key' });
  });

  it('rejects missing X-Gemini-Key with 401', () => {
    const res = resolveApiAuth({});
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.status).toBe(401);
      expect(res.code).toBe('MISSING_KEY');
    }
  });

  it('sanitizes valid model IDs and falls back on invalid input', () => {
    expect(sanitizeModelId('gemini-3.8-flash')).toBe('gemini-3.8-flash');
    expect(sanitizeModelId('gemini-flash-latest')).toBe('gemini-flash-latest');
    expect(sanitizeModelId('../bad/model')).toBe(DEFAULT_GEMINI_MODEL);
    expect(sanitizeModelId('')).toBe(DEFAULT_GEMINI_MODEL);
    expect(sanitizeModelId(undefined)).toBe(DEFAULT_GEMINI_MODEL);
  });

  it('parses fenced JSON safely', () => {
    const parsed = extractGeminiJson<{ ok: boolean }>('```json\n{"ok":true}\n```');
    expect(parsed.ok).toBe(true);
  });

  it('normalizes browser audio MIME types cleanly', () => {
    expect(normalizeAudioMimeType('audio/webm;codecs=opus')).toBe('audio/webm');
    expect(normalizeAudioMimeType('VIDEO/WEBM; codecs=opus')).toBe('audio/webm');
    expect(normalizeAudioMimeType('audio/x-m4a')).toBe('audio/mp4');
    expect(normalizeAudioMimeType('audio/m4a')).toBe('audio/mp4');
    expect(normalizeAudioMimeType('video/mp4')).toBe('audio/mp4');
    expect(normalizeAudioMimeType('audio/x-wav')).toBe('audio/wav');
    expect(normalizeAudioMimeType('')).toBe('audio/webm');
  });

  it('formats helpful Gemini error messages', () => {
    expect(buildGeminiErrorMessage(429, '')).toContain('頻率過高');
    expect(
      buildGeminiErrorMessage(400, JSON.stringify({ error: { message: 'API key not valid.' } })),
    ).toContain('API Key 無效');
    expect(buildGeminiErrorMessage(404, '')).toContain('模型不存在');
    expect(
      buildGeminiErrorMessage(500, JSON.stringify({ error: { message: 'Internal failure' } }), 'AI 教練服務'),
    ).toBe('AI 教練服務回應異常 (500)：Internal failure');
  });
});
