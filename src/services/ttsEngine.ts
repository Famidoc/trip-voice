import type { AccentType, AppSettings, TtsAccent } from '../types';
import { hasAiCredentials, requestTtsAudio } from './aiClient';
import { acquireWakeLock, releaseWakeLock } from './audioRecorder';

const DB_NAME = 'tripvoice-tts-v2';
const LEGACY_DB_NAME = 'tripvoice-tts-v1';
const STORE_NAME = 'clips';
const MAX_CLIPS = 250;
let legacyDbPurged = false;

interface CachedClip {
  key: string;
  audioBase64: string;
  mimeType: string;
  lastUsed: number;
}

function openTtsDb(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') {
      resolve(null);
      return;
    }
    if (!legacyDbPurged) {
      legacyDbPurged = true;
      try {
        indexedDB.deleteDatabase(LEGACY_DB_NAME);
      } catch {
        // ignore cleanup errors
      }
    }
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function getCachedClip(key: string): Promise<CachedClip | null> {
  const db = await openTtsDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => {
        const clip = req.result as CachedClip | undefined;
        if (clip) {
          clip.lastUsed = Date.now();
          store.put(clip);
          resolve(clip);
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function putCachedClip(key: string, audioBase64: string, mimeType: string): Promise<void> {
  const db = await openTtsDb();
  if (!db) return;
  try {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put({ key, audioBase64, mimeType, lastUsed: Date.now() } satisfies CachedClip);

    const allReq = store.getAll();
    allReq.onsuccess = () => {
      const items = (allReq.result as CachedClip[]) ?? [];
      if (items.length > MAX_CLIPS) {
        items.sort((a, b) => a.lastUsed - b.lastUsed);
        const toDelete = items.slice(0, items.length - MAX_CLIPS);
        for (const old of toDelete) {
          store.delete(old.key);
        }
      }
    };
  } catch {
    // ignore quota errors
  }
}

let currentAudio: HTMLAudioElement | null = null;
let currentPlayToken = 0;

export function stopSpeaking(): void {
  currentPlayToken += 1;
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      // ignore
    }
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

function playBase64Audio(
  base64: string,
  mimeType: string,
  token: number,
  playbackRate = 1.0,
): Promise<void> {
  return new Promise((resolve) => {
    if (token !== currentPlayToken) {
      resolve();
      return;
    }
    const audio = new Audio(`data:${mimeType};base64,${base64}`);
    audio.playbackRate = playbackRate;
    const pitchAudio = audio as HTMLAudioElement & {
      preservesPitch?: boolean;
      webkitPreservesPitch?: boolean;
    };
    pitchAudio.preservesPitch = true;
    pitchAudio.webkitPreservesPitch = true;
    currentAudio = audio;
    const done = () => {
      if (currentAudio === audio) currentAudio = null;
      resolve();
    };
    audio.onended = done;
    audio.onerror = done;
    void audio.play().catch(done);
  });
}

export function resolveTtsAccent(
  lang: string | undefined,
  defaultEnglishAccent: AccentType = 'US',
): TtsAccent {
  if (!lang) return defaultEnglishAccent;
  const normalized = lang.trim().toLowerCase();
  if (!normalized) return defaultEnglishAccent;
  if (/(french|français|francais|法語|法文|\bfr\b)/.test(normalized)) return 'FR';
  if (/(german|deutsch|德語|德文|\bde\b)/.test(normalized)) return 'DE';
  if (/(italian|italiano|義大利語|義大利文|意大利語|\bit\b)/.test(normalized)) return 'IT';
  if (/(spanish|español|espanol|西班牙語|西班牙文|\bes\b)/.test(normalized)) return 'ES';
  if (/(japanese|日本語|日語|日文|\bja\b)/.test(normalized)) return 'JA';
  if (/(korean|한국어|韓語|韓文|\bko\b)/.test(normalized)) return 'KO';
  if (/(chinese|mandarin|繁體中文|中文|國語|\bzh\b)/.test(normalized)) return 'ZH';
  if (/(english.*\buk\b|british|en-gb|英式|英國)/.test(normalized)) return 'UK';
  if (/(english.*\bau\b|australian|en-au|澳式|澳洲)/.test(normalized)) return 'AU';
  if (/(english.*\bus\b|american|en-us|美式|美國)/.test(normalized)) return 'US';
  return defaultEnglishAccent;
}

function mapSpeechLang(accent: TtsAccent): string {
  switch (accent) {
    case 'UK':
      return 'en-GB';
    case 'AU':
      return 'en-AU';
    case 'ZH':
      return 'zh-TW';
    case 'FR':
      return 'fr-FR';
    case 'DE':
      return 'de-DE';
    case 'IT':
      return 'it-IT';
    case 'ES':
      return 'es-ES';
    case 'JA':
      return 'ja-JP';
    case 'KO':
      return 'ko-KR';
    default:
      return 'en-US';
  }
}

function speakWithBrowser(
  text: string,
  accent: TtsAccent,
  speed: 'slow' | 'normal',
  token: number,
): Promise<void> {
  return new Promise((resolve) => {
    if (token !== currentPlayToken || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const targetLang = mapSpeechLang(accent);
      utter.lang = targetLang;
      utter.rate = speed === 'slow' ? 0.72 : 0.98;
      const voices = window.speechSynthesis.getVoices();
      const exact = voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase());
      const prefix = voices.find((v) => v.lang.toLowerCase().startsWith(targetLang.slice(0, 2).toLowerCase()));
      if (exact || prefix) utter.voice = exact ?? prefix ?? null;
      utter.onend = () => resolve();
      utter.onerror = () => resolve();
      window.speechSynthesis.speak(utter);
    } catch {
      resolve();
    }
  });
}

export interface SpeakOptions {
  accent?: TtsAccent;
  speed?: 'slow' | 'normal';
  settings?: Pick<AppSettings, 'customGeminiKey' | 'geminiModel' | 'preferOfflineTts'>;
  forceOffline?: boolean;
}

/**
 * Three-tier TTS engine:
 * 1) IndexedDB local cache (zero bandwidth, works offline)
 * 2) Vercel /api/tts (natural Gemini voices)
 * 3) window.speechSynthesis fallback
 */
export async function speakText(text: string, options: SpeakOptions = {}): Promise<void> {
  const clean = text.trim();
  if (!clean) return;
  const accent = options.accent ?? 'US';
  const speed = options.speed ?? 'normal';

  stopSpeaking();
  const token = currentPlayToken;
  const cacheKey = `${accent}|${clean}`;
  const playbackRate = speed === 'slow' ? 0.78 : 1.0;

  // Tier 1: IndexedDB cache
  const cached = await getCachedClip(cacheKey);
  if (cached && token === currentPlayToken) {
    await playBase64Audio(cached.audioBase64, cached.mimeType, token, playbackRate);
    return;
  }

  // Tier 2: Cloud Gemini TTS
  const canTryCloud =
    !options.forceOffline &&
    !options.settings?.preferOfflineTts &&
    typeof navigator !== 'undefined' &&
    navigator.onLine !== false &&
    options.settings &&
    hasAiCredentials(options.settings);

  if (canTryCloud && options.settings) {
    try {
      const clip = await requestTtsAudio({ text: clean, accent, speed: 'normal' }, options.settings);
      if (clip.audioBase64) {
        void putCachedClip(cacheKey, clip.audioBase64, clip.mimeType);
        if (token === currentPlayToken) {
          await playBase64Audio(clip.audioBase64, clip.mimeType, token, playbackRate);
        }
        return;
      }
    } catch {
      // gracefully fall through to native TTS
    }
  }

  // Tier 3: Native browser speechSynthesis
  await speakWithBrowser(clean, accent, speed, token);
}

export interface CommuteItem {
  id: string;
  en: string;
  zh: string;
}

export class CommuteLoopController {
  private running = false;
  private abortTimer: number | null = null;

  get isRunning(): boolean {
    return this.running;
  }

  async start(
    items: CommuteItem[],
    accent: AccentType,
    settings: Pick<AppSettings, 'customGeminiKey' | 'geminiModel' | 'preferOfflineTts'>,
    onProgress: (index: number, stage: 'slow' | 'zh' | 'normal' | 'shadow') => void,
    onDone: () => void,
  ): Promise<void> {
    if (items.length === 0) {
      onDone();
      return;
    }
    this.stop();
    this.running = true;
    await acquireWakeLock();

    for (let i = 0; i < items.length; i += 1) {
      if (!this.running) break;
      const item = items[i];

      onProgress(i, 'slow');
      await speakText(item.en, { accent, speed: 'slow', settings });
      if (!this.running) break;

      await this.pause(450);
      if (!this.running) break;

      onProgress(i, 'zh');
      await speakText(item.zh, { accent: 'ZH', speed: 'normal', settings });
      if (!this.running) break;

      await this.pause(350);
      if (!this.running) break;

      onProgress(i, 'normal');
      await speakText(item.en, { accent, speed: 'normal', settings });
      if (!this.running) break;

      onProgress(i, 'shadow');
      await this.pause(2800);
    }

    const finishedNormally = this.running;
    this.stop();
    if (finishedNormally) onDone();
  }

  stop(): void {
    this.running = false;
    if (this.abortTimer !== null) {
      window.clearTimeout(this.abortTimer);
      this.abortTimer = null;
    }
    stopSpeaking();
    void releaseWakeLock();
  }

  private pause(ms: number): Promise<void> {
    return new Promise((resolve) => {
      this.abortTimer = window.setTimeout(() => {
        this.abortTimer = null;
        resolve();
      }, ms);
    });
  }
}
