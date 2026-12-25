import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  createSilentWavBytes,
  detectInAppBrowser,
  pickBestVoice,
  resolveTtsAccent,
  speakText,
  subscribeTtsNotice,
  type TtsNotice,
} from './ttsEngine';

function makeVoice(lang: string, localService: boolean, name = lang): SpeechSynthesisVoice {
  return {
    lang,
    localService,
    name,
    default: false,
    voiceURI: name,
  } as SpeechSynthesisVoice;
}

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

describe('detectInAppBrowser', () => {
  it('detects common social in-app browsers', () => {
    expect(detectInAppBrowser('Mozilla/5.0 (iPhone) Mobile/15E148 [FBAN/FBIOS;FBAV/450.0]')).toBe(
      'Facebook',
    );
    expect(detectInAppBrowser('Mozilla/5.0 (Linux; Android 14) AppleWebKit Line/14.2.0')).toBe(
      'LINE',
    );
    expect(detectInAppBrowser('Mozilla/5.0 (iPhone) Instagram 312.0.0')).toBe('Instagram');
    expect(detectInAppBrowser('Mozilla/5.0 (iPhone) MicroMessenger/8.0.45')).toBe('WeChat');
  });

  it('returns null for standard Safari and Chrome user agents', () => {
    expect(
      detectInAppBrowser(
        'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1',
      ),
    ).toBeNull();
    expect(
      detectInAppBrowser(
        'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36',
      ),
    ).toBeNull();
  });
});

describe('pickBestVoice', () => {
  it('normalizes Android underscore locales and prefers localService voices', () => {
    const voices = [
      makeVoice('en-US', false, 'Google US Remote'),
      makeVoice('en_US', true, 'Samsung US Local'),
      makeVoice('en_GB', true, 'Samsung UK Local'),
      makeVoice('en-AU', false, 'Google AU Remote'),
    ];
    expect(pickBestVoice(voices, 'en-US')?.name).toBe('Samsung US Local');
    expect(pickBestVoice(voices, 'en-GB')?.name).toBe('Samsung UK Local');
    expect(pickBestVoice(voices, 'en-AU')?.name).toBe('Google AU Remote');
  });

  it('falls back to prefix match preferring localService', () => {
    const voices = [
      makeVoice('en-CA', false, 'Remote CA'),
      makeVoice('en_NZ', true, 'Local NZ'),
    ];
    expect(pickBestVoice(voices, 'en-US')?.name).toBe('Local NZ');
    expect(pickBestVoice(voices, 'ja-JP')).toBeNull();
  });
});

describe('createSilentWavBytes', () => {
  it('creates a valid 46-byte RIFF/WAVE header', () => {
    const bytes = createSilentWavBytes();
    expect(bytes.byteLength).toBe(46);
    const ascii = (start: number, len: number) =>
      String.fromCharCode(...bytes.slice(start, start + len));
    expect(ascii(0, 4)).toBe('RIFF');
    expect(ascii(8, 4)).toBe('WAVE');
    expect(ascii(12, 4)).toBe('fmt ');
    expect(ascii(36, 4)).toBe('data');
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    expect(view.getUint32(4, true)).toBe(38);
    expect(view.getUint32(24, true)).toBe(8000);
    expect(view.getUint16(34, true)).toBe(16);
    expect(view.getUint32(40, true)).toBe(2);
  });
});

describe('speakText synchronous gesture & error notice behavior', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  function setupMockSpeech(
    behavior: 'end' | 'error-not-allowed' | 'error-canceled',
    opts: { speaking?: boolean; pending?: boolean } = {},
  ) {
    const cancel = vi.fn();
    const speak = vi.fn((utter: SpeechSynthesisUtterance) => {
      if (behavior === 'end') {
        utter.onend?.(new Event('end') as SpeechSynthesisEvent);
      } else if (behavior === 'error-not-allowed') {
        utter.onerror?.({ error: 'not-allowed' } as SpeechSynthesisErrorEvent);
      } else if (behavior === 'error-canceled') {
        utter.onerror?.({ error: 'canceled' } as SpeechSynthesisErrorEvent);
      }
    });

    class MockUtterance {
      text: string;
      lang = '';
      rate = 1;
      voice: SpeechSynthesisVoice | null = null;
      onstart: ((ev: SpeechSynthesisEvent) => void) | null = null;
      onend: ((ev: SpeechSynthesisEvent) => void) | null = null;
      onerror: ((ev: SpeechSynthesisErrorEvent) => void) | null = null;
      constructor(text: string) {
        this.text = text;
      }
    }

    const speechSynthesis = {
      speaking: opts.speaking ?? false,
      pending: opts.pending ?? false,
      paused: false,
      cancel,
      resume: vi.fn(),
      speak,
      getVoices: vi.fn(() => [makeVoice('en-US', true, 'Local EN')]),
      addEventListener: vi.fn(),
    };

    vi.stubGlobal('window', { speechSynthesis });
    vi.stubGlobal('SpeechSynthesisUtterance', MockUtterance);
    vi.stubGlobal('navigator', { userAgent: 'Mozilla/5.0 Chrome/131.0.0.0 Safari/537.36' });

    return { cancel, speak };
  }

  it('calls speechSynthesis.speak synchronously without cancel when idle and no API key', async () => {
    const { cancel, speak } = setupMockSpeech('end', { speaking: false, pending: false });
    const promise = speakText('Hello world', { accent: 'US', speed: 'normal' });
    // Must have been invoked synchronously before any await/microtask
    expect(speak).toHaveBeenCalledTimes(1);
    expect(cancel).not.toHaveBeenCalled();
    await promise;
  });

  it('emits a TtsNotice on non-canceled errors', async () => {
    setupMockSpeech('error-not-allowed');
    const notices: Array<TtsNotice | null> = [];
    const unsub = subscribeTtsNotice((n) => notices.push(n));
    try {
      await speakText('Hello world', { accent: 'US', speed: 'normal' });
      expect(notices).toHaveLength(1);
      expect(notices[0]?.kind).toBe('autoplay-blocked');
    } finally {
      unsub();
    }
  });

  it('does not emit a TtsNotice on canceled errors', async () => {
    setupMockSpeech('error-canceled');
    const notices: Array<TtsNotice | null> = [];
    const unsub = subscribeTtsNotice((n) => notices.push(n));
    try {
      await speakText('Hello world', { accent: 'US', speed: 'normal' });
      expect(notices).toHaveLength(0);
    } finally {
      unsub();
    }
  });
});
