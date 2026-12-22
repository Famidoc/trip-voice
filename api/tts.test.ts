import { describe, it, expect } from 'vitest';
import { buildTtsRequestBody } from './tts';

describe('api/tts buildTtsRequestBody', () => {
  it('keeps parts[0].text strictly verbatim without leaking style instructions', () => {
    const sentence = 'Excuse me, could you help me for a second?';
    const body = buildTtsRequestBody(sentence, 'Kore', 'natural warm native speaker', true);
    const contents = body.contents as Array<{ parts: Array<{ text: string; speechMetadata?: { style: string } }> }>;
    const part = contents[0].parts[0];

    expect(part.text).toBe(sentence);
    expect(part.text).not.toMatch(/speak naturally/i);
    expect(part.text).not.toMatch(/朗讀/);
    expect(part.speechMetadata).toEqual({ style: 'natural warm native speaker' });
  });

  it('omits speechMetadata cleanly when fallback pure-text mode is requested', () => {
    const sentence = '不好意思，可以請您幫我一下嗎？';
    const body = buildTtsRequestBody(sentence, 'Leda', 'natural Taiwanese Mandarin', false);
    const contents = body.contents as Array<{ parts: Array<{ text: string; speechMetadata?: unknown }> }>;
    const part = contents[0].parts[0];

    expect(part.text).toBe(sentence);
    expect(part.speechMetadata).toBeUndefined();
  });
});
