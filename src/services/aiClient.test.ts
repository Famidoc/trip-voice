import { describe, it, expect } from 'vitest';
import { buildAuthHeaders, hasAiCredentials } from './aiClient';

describe('aiClient auth headers', () => {
  it('attaches X-Gemini-Key with priority over X-Passcode', () => {
    const headers = buildAuthHeaders({ passcode: 'abc', customGeminiKey: 'AIza123' });
    expect(headers['X-Gemini-Key']).toBe('AIza123');
    expect(headers['X-Passcode']).toBeUndefined();
  });

  it('attaches X-Passcode when no custom key is provided', () => {
    const headers = buildAuthHeaders({ passcode: 'trip2027', customGeminiKey: '' });
    expect(headers['X-Passcode']).toBe('trip2027');
    expect(headers['X-Gemini-Key']).toBeUndefined();
  });

  it('detects whether AI credentials exist', () => {
    expect(hasAiCredentials({ passcode: '', customGeminiKey: '' })).toBe(false);
    expect(hasAiCredentials({ passcode: 'trip2027', customGeminiKey: '' })).toBe(true);
    expect(hasAiCredentials({ passcode: '', customGeminiKey: 'AIza' })).toBe(true);
  });
});
