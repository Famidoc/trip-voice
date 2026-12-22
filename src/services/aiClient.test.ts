import { describe, it, expect } from 'vitest';
import { buildAuthHeaders, hasAiCredentials } from './aiClient';

describe('aiClient BYO-Key headers', () => {
  it('attaches X-Gemini-Key when provided', () => {
    const headers = buildAuthHeaders({ customGeminiKey: 'AIza123' });
    expect(headers['X-Gemini-Key']).toBe('AIza123');
  });

  it('omits X-Gemini-Key when empty', () => {
    const headers = buildAuthHeaders({ customGeminiKey: '   ' });
    expect(headers['X-Gemini-Key']).toBeUndefined();
  });

  it('detects whether user Gemini key exists', () => {
    expect(hasAiCredentials({ customGeminiKey: '' })).toBe(false);
    expect(hasAiCredentials({ customGeminiKey: 'AIzaTest' })).toBe(true);
  });
});
