import { describe, it, expect } from 'vitest';
import {
  resolveApiAuth,
  extractGeminiJson,
  sanitizeModelId,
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
});
