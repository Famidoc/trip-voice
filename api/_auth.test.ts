import { describe, it, expect } from 'vitest';
import { resolveApiAuth, extractGeminiJson } from './_auth';

describe('api/_auth', () => {
  it('prefers user-supplied X-Gemini-Key over passcode', () => {
    const res = resolveApiAuth(
      { 'x-gemini-key': 'user-key-123', 'x-passcode': 'wrong' },
      { GEMINI_API_KEY: 'server-key', APP_PASSCODE: 'secret' },
    );
    expect(res).toEqual({ ok: true, apiKey: 'user-key-123', source: 'user-key' });
  });

  it('accepts matching passcode when server is configured', () => {
    const res = resolveApiAuth(
      { 'x-passcode': 'trip2027' },
      { GEMINI_API_KEY: 'server-key', APP_PASSCODE: 'trip2027' },
    );
    expect(res).toEqual({ ok: true, apiKey: 'server-key', source: 'passcode' });
  });

  it('rejects wrong passcode with 403', () => {
    const res = resolveApiAuth(
      { 'x-passcode': 'bad' },
      { GEMINI_API_KEY: 'server-key', APP_PASSCODE: 'trip2027' },
    );
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.status).toBe(403);
  });

  it('rejects missing auth with 401', () => {
    const res = resolveApiAuth({}, { GEMINI_API_KEY: 'server-key', APP_PASSCODE: 'trip2027' });
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.status).toBe(401);
  });

  it('parses fenced JSON safely', () => {
    const parsed = extractGeminiJson<{ ok: boolean }>('```json\n{"ok":true}\n```');
    expect(parsed.ok).toBe(true);
  });
});
