import { describe, it, expect } from 'vitest';
import { resolveTtsAccent } from './ttsEngine';

describe('resolveTtsAccent', () => {
  it('maps non-English language names to matching TTS accents', () => {
    expect(resolveTtsAccent('French', 'US')).toBe('FR');
    expect(resolveTtsAccent('法語', 'US')).toBe('FR');
    expect(resolveTtsAccent('German', 'US')).toBe('DE');
    expect(resolveTtsAccent('Italian', 'US')).toBe('IT');
    expect(resolveTtsAccent('Spanish', 'US')).toBe('ES');
    expect(resolveTtsAccent('Japanese', 'US')).toBe('JA');
    expect(resolveTtsAccent('日語', 'US')).toBe('JA');
    expect(resolveTtsAccent('Korean', 'US')).toBe('KO');
    expect(resolveTtsAccent('繁體中文', 'US')).toBe('ZH');
  });

  it('detects English regional accents and falls back to user default', () => {
    expect(resolveTtsAccent('English (UK)', 'US')).toBe('UK');
    expect(resolveTtsAccent('English (AU)', 'US')).toBe('AU');
    expect(resolveTtsAccent('English (US)', 'UK')).toBe('US');
    expect(resolveTtsAccent('English', 'UK')).toBe('UK');
    expect(resolveTtsAccent(undefined, 'AU')).toBe('AU');
  });
});
