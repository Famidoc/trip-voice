import { describe, it, expect } from 'vitest';
import { pcm24kToWavBase64, parseSampleRateFromMime } from './_wav';

describe('api/_wav', () => {
  it('prepends valid RIFF/WAVE header to PCM data', () => {
    const rawPcm = Buffer.alloc(480, 1);
    const wavB64 = pcm24kToWavBase64(rawPcm.toString('base64'), 24000, 1, 16);
    const wav = Buffer.from(wavB64, 'base64');

    expect(wav.subarray(0, 4).toString('ascii')).toBe('RIFF');
    expect(wav.subarray(8, 12).toString('ascii')).toBe('WAVE');
    expect(wav.subarray(12, 16).toString('ascii')).toBe('fmt ');
    expect(wav.readUInt32LE(24)).toBe(24000);
    expect(wav.subarray(36, 40).toString('ascii')).toBe('data');
    expect(wav.readUInt32LE(40)).toBe(480);
    expect(wav.length).toBe(44 + 480);
  });

  it('extracts sample rate from MIME type', () => {
    expect(parseSampleRateFromMime('audio/L16;codec=pcm;rate=24000')).toBe(24000);
    expect(parseSampleRateFromMime('audio/L16;rate=16000')).toBe(16000);
    expect(parseSampleRateFromMime('audio/L16')).toBe(24000);
  });
});
