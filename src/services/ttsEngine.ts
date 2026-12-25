import type { AccentType, AppSettings, TtsAccent } from '../types';
import { hasAiCredentials, requestTtsAudio } from './aiClient';
import { acquireWakeLock, releaseWakeLock } from './audioRecorder';

const DB_NAME = 'tripvoice-tts-v2';
const LEGACY_DB_NAME = 'tripvoice-tts-v1';
const STORE_NAME = 'clips';
const MAX_CLIPS = 250;
const MAX_MEMORY_CLIPS = 80;
const SPEECH_WATCHDOG_MS = 1800;
const CANCEL_RETRY_DELAY_MS = 60;
let legacyDbPurged = false;

export interface TtsNotice {
  kind: 'in-app-browser' | 'autoplay-blocked' | 'no-voice' | 'playback-failed';
  message: string;
}

interface CachedClip {
  key: string;
  audioBase64: string;
  mimeType: string;
  lastUsed: number;
}

interface MemoryClip {
  audioBase64: string;
  mimeType: string;
}

type PitchAudioElement = HTMLAudioElement & {
  preservesPitch?: boolean;
  webkitPreservesPitch?: boolean;
};

type TtsNoticeListener = (notice: TtsNotice | null) => void;

const noticeListeners = new Set<TtsNoticeListener>();
const memoryCache = new Map<string, MemoryClip>();

let sharedAudio: HTMLAudioElement | null = null;
let currentObjectUrl: string | null = null;
let silentWavUrl: string | null = null;
let audioEndHandler: (() => void) | null = null;
let currentPlayToken = 0;

let cachedVoices: SpeechSynthesisVoice[] = [];
let voicesListenerAttached = false;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let activeSpeechDone: (() => void) | null = null;
let pendingSpeakTimer: ReturnType<typeof setTimeout> | null = null;
let watchdogTimer: ReturnType<typeof setTimeout> | null = null;

export function detectInAppBrowser(userAgent?: string): string | null {
  const ua =
    userAgent !== undefined
      ? userAgent
      : typeof navigator !== 'undefined'
        ? navigator.userAgent || ''
        : '';
  if (!ua) return null;
  if (/FBAN|FBAV|FB_IAB/i.test(ua)) return 'Facebook';
  if (/\bLine\//i.test(ua)) return 'LINE';
  if (/Instagram/i.test(ua)) return 'Instagram';
  if (/Barcelona/i.test(ua)) return 'Threads';
  if (/MicroMessenger/i.test(ua)) return 'WeChat';
  return null;
}

export function subscribeTtsNotice(listener: TtsNoticeListener): () => void {
  noticeListeners.add(listener);
  return () => {
    noticeListeners.delete(listener);
  };
}

function emitTtsNotice(notice: TtsNotice | null): void {
  for (const listener of noticeListeners) {
    try {
      listener(notice);
    } catch {
      // ignore listener errors
    }
  }
}

function buildSpeechErrorNotice(
  kind: 'no-voice' | 'autoplay-blocked' | 'playback-failed',
): TtsNotice {
  const inApp = detectInAppBrowser();
  if (inApp) {
    return {
      kind: 'in-app-browser',
      message: `偵測到您正在 ${inApp} 內建瀏覽器中使用，可能無法播放語音。請點右上角「⋯」改以 Safari 或 Chrome 開啟。`,
    };
  }
  if (kind === 'autoplay-blocked') {
    return {
      kind: 'autoplay-blocked',
      message: '瀏覽器暫時阻擋了語音播放，請再點一次朗讀按鈕；iPhone 請確認側邊靜音開關已關閉並調高媒體音量。',
    };
  }
  if (kind === 'no-voice') {
    return {
      kind: 'no-voice',
      message: '此裝置目前找不到可用的語音包。請改用 Safari／Chrome，或於手機設定下載對應語言的語音（Android：Google 語音服務）。',
    };
  }
  return {
    kind: 'playback-failed',
    message: '語音播放失敗，請確認媒體音量已開啟（iPhone 請檢查靜音開關），或稍後再試。',
  };
}

function normalizeVoiceLang(lang: string): string {
  return (lang || '').replace(/_/g, '-').trim().toLowerCase();
}

export function pickBestVoice(
  voices: SpeechSynthesisVoice[],
  targetLang: string,
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;
  const target = normalizeVoiceLang(targetLang);
  if (!target) return null;
  const prefix = target.split('-')[0];

  const exactMatches = voices.filter((v) => normalizeVoiceLang(v.lang) === target);
  if (exactMatches.length > 0) {
    return exactMatches.find((v) => v.localService) ?? exactMatches[0];
  }

  const prefixMatches = voices.filter((v) => {
    const vl = normalizeVoiceLang(v.lang);
    return vl === prefix || vl.startsWith(`${prefix}-`);
  });
  if (prefixMatches.length > 0) {
    return prefixMatches.find((v) => v.localService) ?? prefixMatches[0];
  }

  return null;
}

export function createSilentWavBytes(): Uint8Array {
  const sampleRate = 8000;
  const numChannels = 1;
  const bitsPerSample = 16;
  const dataSize = 2; // 1 silent 16-bit sample
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;

  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeAscii = (offset: number, value: string) => {
    for (let i = 0; i < value.length; i += 1) {
      view.setUint8(offset + i, value.charCodeAt(i));
    }
  };

  writeAscii(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeAscii(8, 'WAVE');
  writeAscii(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM subchunk size
  view.setUint16(20, 1, true); // AudioFormat = PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeAscii(36, 'data');
  view.setUint32(40, dataSize, true);
  view.setInt16(44, 0, true);

  return new Uint8Array(buffer);
}

function ensureVoicesLoaded(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const synth = window.speechSynthesis;
  const refresh = () => {
    try {
      const list = synth.getVoices();
      if (Array.isArray(list) && list.length > 0) {
        cachedVoices = list;
      }
    } catch {
      // ignore
    }
  };
  refresh();
  if (!voicesListenerAttached) {
    voicesListenerAttached = true;
    try {
      if (typeof synth.addEventListener === 'function') {
        synth.addEventListener('voiceschanged', refresh);
      } else if ('onvoiceschanged' in synth) {
        synth.onvoiceschanged = refresh;
      }
    } catch {
      // ignore
    }
  }
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  ensureVoicesLoaded();
}

function isIosDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  if (/iPad|iPhone|iPod/i.test(ua)) return true;
  return navigator.platform === 'MacIntel' && (navigator.maxTouchPoints ?? 0) > 1;
}

function setMemoryClip(key: string, audioBase64: string, mimeType: string): void {
  if (memoryCache.has(key)) {
    memoryCache.delete(key);
  }
  memoryCache.set(key, { audioBase64, mimeType });
  if (memoryCache.size > MAX_MEMORY_CLIPS) {
    const oldestKey = memoryCache.keys().next().value;
    if (oldestKey !== undefined) {
      memoryCache.delete(oldestKey);
    }
  }
}

function getSharedAudio(): HTMLAudioElement | null {
  if (typeof Audio === 'undefined') return null;
  if (!sharedAudio) {
    const audio = new Audio();
    audio.preload = 'auto';
    audio.setAttribute('playsinline', '');
    audio.setAttribute('webkit-playsinline', '');
    sharedAudio = audio;
  }
  return sharedAudio;
}

function getSilentWavUrl(): string | null {
  if (silentWavUrl) return silentWavUrl;
  if (typeof Blob === 'undefined' || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
    return null;
  }
  try {
    const bytes = createSilentWavBytes();
    const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'audio/wav' });
    silentWavUrl = URL.createObjectURL(blob);
    return silentWavUrl;
  } catch {
    return null;
  }
}

function revokeCurrentObjectUrl(): void {
  if (currentObjectUrl) {
    try {
      URL.revokeObjectURL(currentObjectUrl);
    } catch {
      // ignore
    }
    currentObjectUrl = null;
  }
}

function base64ToBlobUrl(base64: string, mimeType: string): string | null {
  if (
    typeof atob !== 'function' ||
    typeof Blob === 'undefined' ||
    typeof URL === 'undefined' ||
    typeof URL.createObjectURL !== 'function'
  ) {
    return null;
  }
  try {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: mimeType || 'audio/wav' });
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}

function unlockSharedAudio(): void {
  const audio = getSharedAudio();
  const silentUrl = getSilentWavUrl();
  if (!audio || !silentUrl) return;
  if (audio.dataset.unlocking === '1') return;

  try {
    audio.dataset.unlocking = '1';
    audio.muted = true;
    audio.src = silentUrl;
    const playPromise = audio.play();
    const cleanup = () => {
      if (audio === sharedAudio && audio.dataset.unlocking === '1') {
        try {
          audio.pause();
          audio.currentTime = 0;
        } catch {
          // ignore
        }
        audio.muted = false;
        audio.dataset.unlocking = '0';
      }
    };
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(cleanup, cleanup);
    }
  } catch {
    if (audio === sharedAudio && audio.dataset.unlocking === '1') {
      audio.muted = false;
      audio.dataset.unlocking = '0';
    }
  }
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

export function stopSpeaking(): boolean {
  currentPlayToken += 1;

  if (pendingSpeakTimer !== null) {
    clearTimeout(pendingSpeakTimer);
    pendingSpeakTimer = null;
  }
  if (watchdogTimer !== null) {
    clearTimeout(watchdogTimer);
    watchdogTimer = null;
  }
  if (activeSpeechDone) {
    const done = activeSpeechDone;
    activeSpeechDone = null;
    done();
  }
  activeUtterance = null;

  if (sharedAudio) {
    sharedAudio.onended = null;
    sharedAudio.onerror = null;
    if (audioEndHandler) {
      const finish = audioEndHandler;
      audioEndHandler = null;
      finish();
    }
    try {
      sharedAudio.dataset.unlocking = '0';
      sharedAudio.pause();
      sharedAudio.currentTime = 0;
      sharedAudio.muted = false;
    } catch {
      // ignore
    }
  }
  revokeCurrentObjectUrl();

  let cancelledSynth = false;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending) {
        synth.cancel();
        cancelledSynth = true;
      }
    } catch {
      // ignore
    }
  }
  return cancelledSynth;
}

interface PlayAudioResult {
  ok: boolean;
  errorName?: string;
}

function playBase64Audio(
  base64: string,
  mimeType: string,
  token: number,
  playbackRate = 1.0,
): Promise<PlayAudioResult> {
  if (token !== currentPlayToken) {
    return Promise.resolve({ ok: true });
  }
  const audio = getSharedAudio();
  if (!audio) {
    return Promise.resolve({ ok: false, errorName: 'NotSupportedError' });
  }

  return new Promise((resolve) => {
    let settled = false;
    const objectUrl = base64ToBlobUrl(base64, mimeType);
    const src = objectUrl ?? `data:${mimeType};base64,${base64}`;

    revokeCurrentObjectUrl();
    if (objectUrl) {
      currentObjectUrl = objectUrl;
    }

    const finish = (result: PlayAudioResult) => {
      if (settled) return;
      settled = true;
      if (audio.onended === onEnded) audio.onended = null;
      if (audio.onerror === onError) audio.onerror = null;
      if (audioEndHandler === onStop) audioEndHandler = null;
      resolve(result);
    };

    const onEnded = () => finish({ ok: true });
    const onError = () => finish({ ok: false, errorName: 'MediaError' });
    const onStop = () => finish({ ok: true });

    audio.dataset.unlocking = '0';
    audio.muted = false;
    audio.src = src;
    audio.playbackRate = playbackRate;
    const pitchAudio = audio as PitchAudioElement;
    pitchAudio.preservesPitch = true;
    pitchAudio.webkitPreservesPitch = true;

    audio.onended = onEnded;
    audio.onerror = onError;
    audioEndHandler = onStop;

    let playPromise: Promise<void> | undefined;
    try {
      playPromise = audio.play();
    } catch (err) {
      const errorName = err instanceof Error ? err.name : 'PlaybackError';
      finish({ ok: false, errorName });
      return;
    }

    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(
        () => {
          if (token === currentPlayToken) {
            emitTtsNotice(null);
          }
        },
        (err: unknown) => {
          const errorName =
            err && typeof err === 'object' && 'name' in err
              ? String((err as { name: unknown }).name)
              : 'PlaybackError';
          finish({ ok: false, errorName });
        },
      );
    }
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
  wasCancelled: boolean,
): Promise<void> {
  if (token !== currentPlayToken) {
    return Promise.resolve();
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    emitTtsNotice(buildSpeechErrorNotice('no-voice'));
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const synth = window.speechSynthesis;
    let started = false;
    let settled = false;

    const finish = () => {
      if (settled) return;
      settled = true;
      if (watchdogTimer !== null) {
        clearTimeout(watchdogTimer);
        watchdogTimer = null;
      }
      if (activeUtterance === utter) {
        activeUtterance = null;
      }
      if (activeSpeechDone === finish) {
        activeSpeechDone = null;
      }
      resolve();
    };

    ensureVoicesLoaded();

    let utter: SpeechSynthesisUtterance;
    try {
      utter = new SpeechSynthesisUtterance(text);
    } catch {
      emitTtsNotice(buildSpeechErrorNotice('no-voice'));
      resolve();
      return;
    }

    const targetLang = mapSpeechLang(accent);
    utter.lang = targetLang;
    utter.rate = speed === 'slow' ? 0.72 : 0.98;

    let voices: SpeechSynthesisVoice[] = [];
    try {
      voices = synth.getVoices();
    } catch {
      voices = [];
    }
    if (!voices || voices.length === 0) {
      voices = cachedVoices;
    }
    const chosenVoice = pickBestVoice(voices, targetLang);
    if (chosenVoice) {
      utter.voice = chosenVoice;
    }

    activeUtterance = utter;
    activeSpeechDone = finish;

    utter.onstart = () => {
      if (token !== currentPlayToken) return;
      started = true;
      if (watchdogTimer !== null) {
        clearTimeout(watchdogTimer);
        watchdogTimer = null;
      }
      emitTtsNotice(null);
    };

    utter.onend = () => {
      finish();
    };

    utter.onerror = (event) => {
      const errorCode =
        event && typeof event === 'object' && 'error' in event
          ? String((event as { error: unknown }).error ?? '')
          : '';
      if (
        token === currentPlayToken &&
        errorCode !== 'canceled' &&
        errorCode !== 'interrupted'
      ) {
        if (errorCode === 'not-allowed') {
          emitTtsNotice(buildSpeechErrorNotice('autoplay-blocked'));
        } else if (errorCode === 'language-unavailable' || errorCode === 'voice-unavailable') {
          emitTtsNotice(buildSpeechErrorNotice('no-voice'));
        } else {
          emitTtsNotice(buildSpeechErrorNotice('playback-failed'));
        }
      }
      finish();
    };

    const startSpeak = () => {
      if (settled || token !== currentPlayToken) {
        finish();
        return;
      }
      try {
        if (synth.paused) {
          synth.resume();
        }
        synth.speak(utter);
      } catch {
        emitTtsNotice(buildSpeechErrorNotice('playback-failed'));
        finish();
        return;
      }

      watchdogTimer = setTimeout(() => {
        watchdogTimer = null;
        if (!started && !settled && token === currentPlayToken) {
          let isBusy = false;
          try {
            isBusy = Boolean(synth.speaking || synth.pending);
          } catch {
            isBusy = false;
          }
          if (!isBusy) {
            emitTtsNotice(
              buildSpeechErrorNotice(voices.length === 0 ? 'no-voice' : 'playback-failed'),
            );
            finish();
          }
        }
      }, SPEECH_WATCHDOG_MS);
    };

    // Preserve user gesture synchronously unless Chromium just ran cancel()
    if (!wasCancelled || isIosDevice()) {
      startSpeak();
    } else {
      pendingSpeakTimer = setTimeout(() => {
        pendingSpeakTimer = null;
        startSpeak();
      }, CANCEL_RETRY_DELAY_MS);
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
 * 1) In-memory & IndexedDB local cache (zero bandwidth, works offline)
 * 2) Vercel /api/tts (natural Gemini voices)
 * 3) window.speechSynthesis fallback
 *
 * Keeps synchronous User Gesture context intact for iOS Safari / WebViews.
 */
export async function speakText(text: string, options: SpeakOptions = {}): Promise<void> {
  const clean = text.trim();
  if (!clean) return;
  const accent = options.accent ?? 'US';
  const speed = options.speed ?? 'normal';

  const hasKeyAndWantsCloud =
    !options.forceOffline &&
    !options.settings?.preferOfflineTts &&
    Boolean(options.settings && hasAiCredentials(options.settings));

  const wasSynthActive = stopSpeaking();
  const token = currentPlayToken;
  const cacheKey = `${accent}|${clean}`;
  const playbackRate = speed === 'slow' ? 0.78 : 1.0;

  // Without cloud TTS enabled, skip IndexedDB await to preserve synchronous user gesture.
  if (!hasKeyAndWantsCloud) {
    return speakWithBrowser(clean, accent, speed, token, wasSynthActive);
  }

  // Tier 1a: Synchronous in-memory cache (plays directly inside user gesture)
  const memClip = memoryCache.get(cacheKey);
  if (memClip) {
    const result = await playBase64Audio(memClip.audioBase64, memClip.mimeType, token, playbackRate);
    if (result.ok || token !== currentPlayToken) {
      return;
    }
    if (result.errorName === 'NotAllowedError') {
      emitTtsNotice(buildSpeechErrorNotice('autoplay-blocked'));
      return;
    }
    await speakWithBrowser(clean, accent, speed, token, false);
    return;
  }

  // Synchronously unlock the shared <audio> element before any async boundary
  unlockSharedAudio();

  // Tier 1b: IndexedDB cache
  const cached = await getCachedClip(cacheKey);
  if (token !== currentPlayToken) return;
  if (cached) {
    setMemoryClip(cacheKey, cached.audioBase64, cached.mimeType);
    const result = await playBase64Audio(cached.audioBase64, cached.mimeType, token, playbackRate);
    if (result.ok || token !== currentPlayToken) {
      return;
    }
    if (result.errorName === 'NotAllowedError') {
      emitTtsNotice(buildSpeechErrorNotice('autoplay-blocked'));
      return;
    }
    await speakWithBrowser(clean, accent, speed, token, false);
    return;
  }

  // Tier 2: Cloud Gemini TTS
  const canTryCloud =
    typeof navigator !== 'undefined' &&
    navigator.onLine !== false &&
    Boolean(options.settings);

  if (canTryCloud && options.settings) {
    try {
      const clip = await requestTtsAudio({ text: clean, accent, speed: 'normal' }, options.settings);
      if (clip.audioBase64) {
        setMemoryClip(cacheKey, clip.audioBase64, clip.mimeType);
        void putCachedClip(cacheKey, clip.audioBase64, clip.mimeType);
        if (token !== currentPlayToken) return;
        const result = await playBase64Audio(clip.audioBase64, clip.mimeType, token, playbackRate);
        if (result.ok || token !== currentPlayToken) {
          return;
        }
        if (result.errorName === 'NotAllowedError') {
          emitTtsNotice(buildSpeechErrorNotice('autoplay-blocked'));
          return;
        }
      }
    } catch {
      // gracefully fall through to native TTS
    }
  }

  // Tier 3: Native browser speechSynthesis
  await speakWithBrowser(clean, accent, speed, token, false);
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

    const wantsCloud = !settings.preferOfflineTts && hasAiCredentials(settings);
    if (wantsCloud) {
      unlockSharedAudio();
    }
    // Non-blocking so the first speakText preserves the user gesture on iOS Safari
    void acquireWakeLock();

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
