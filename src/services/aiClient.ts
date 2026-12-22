import type {
  AccentType,
  AppSettings,
  ImageTranslationResult,
  Lesson,
  PronunciationFeedback,
  RoleplayResponse,
  RoleplayScenario,
  SuggestedReply,
} from '../types';

export class AiAuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AiAuthError';
  }
}

export class AiOfflineError extends Error {
  constructor(message = '目前處於離線狀態，已切換至離線模式。') {
    super(message);
    this.name = 'AiOfflineError';
  }
}

export class AiRequestError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = 'AiRequestError';
    this.status = status;
  }
}

export function buildAuthHeaders(settings: Pick<AppSettings, 'passcode' | 'customGeminiKey'>): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (settings.customGeminiKey.trim()) {
    headers['X-Gemini-Key'] = settings.customGeminiKey.trim();
  } else if (settings.passcode.trim()) {
    headers['X-Passcode'] = settings.passcode.trim();
  }
  return headers;
}

export function hasAiCredentials(settings: Pick<AppSettings, 'passcode' | 'customGeminiKey'>): boolean {
  return Boolean(settings.customGeminiKey.trim() || settings.passcode.trim());
}

async function postJson<T>(
  url: string,
  body: Record<string, unknown>,
  settings: Pick<AppSettings, 'passcode' | 'customGeminiKey'>,
): Promise<T> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new AiOfflineError();
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: buildAuthHeaders(settings),
      body: JSON.stringify(body),
    });
  } catch {
    throw new AiRequestError('無法連線至 AI 代理伺服器。若是本地開發環境，請部署至 Vercel 或確認網路。');
  }

  let data: Record<string, unknown> = {};
  try {
    data = (await response.json()) as Record<string, unknown>;
  } catch {
    // non-json error response
  }

  if (!response.ok) {
    const msg = typeof data.message === 'string' ? data.message : `請求失敗 (${response.status})`;
    if (response.status === 401 || response.status === 403 || response.status === 503) {
      throw new AiAuthError(msg);
    }
    throw new AiRequestError(msg, response.status);
  }

  return data as T;
}

export interface HealthResult {
  ok: boolean;
  source?: 'user-key' | 'passcode';
  serverConfigured?: boolean;
  message?: string;
}

export async function testAiConnection(
  settings: Pick<AppSettings, 'passcode' | 'customGeminiKey'>,
): Promise<HealthResult> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { ok: false, message: '目前沒有網路連線。' };
  }
  try {
    const res = await fetch('/api/health', {
      method: 'GET',
      headers: buildAuthHeaders(settings),
    });
    const data = (await res.json()) as HealthResult;
    if (!res.ok) {
      return { ok: false, message: data.message ?? `驗證失敗 (${res.status})`, serverConfigured: data.serverConfigured };
    }
    return data;
  } catch {
    return {
      ok: false,
      message: '找不到 /api/health 端點（本地 Vite 預覽需搭配 Vercel CLI，部署至 Vercel 後即可使用）。',
    };
  }
}

export interface TranslateAudioResponse {
  detectedLang: string;
  sourceText: string;
  translatedText: string;
  pronunciationHint: string;
  suggestedReplies: SuggestedReply[];
}

export function translateAudio(
  payload: {
    audioBase64?: string;
    text?: string;
    mimeType?: string;
    direction: 'foreign-to-zh' | 'zh-to-foreign';
    targetLang: string;
    mode: 'dialog' | 'subtitle';
    contextHint?: string;
  },
  settings: Pick<AppSettings, 'passcode' | 'customGeminiKey'>,
): Promise<TranslateAudioResponse> {
  return postJson<TranslateAudioResponse>('/api/translate-audio', payload, settings);
}

export function translateImage(
  payload: {
    imageBase64: string;
    mimeType: string;
    focus: 'menu' | 'sign' | 'medicine' | 'auto';
  },
  settings: Pick<AppSettings, 'passcode' | 'customGeminiKey'>,
): Promise<ImageTranslationResult> {
  return postJson<ImageTranslationResult>('/api/translate-image', payload, settings);
}

export function evaluatePronunciation(
  payload: {
    targetEn: string;
    targetZh: string;
    audioBase64: string;
    mimeType: string;
  },
  settings: Pick<AppSettings, 'passcode' | 'customGeminiKey'>,
): Promise<PronunciationFeedback> {
  return postJson<PronunciationFeedback>(
    '/api/coach',
    { mode: 'pronunciation', ...payload },
    settings,
  );
}

export function runRoleplayTurn(
  payload: {
    lessonTitle: string;
    scenario: RoleplayScenario;
    history: Array<{ role: 'user' | 'npc'; text: string }>;
    userAudioBase64?: string;
    userMimeType?: string;
    userText?: string;
    turnNumber: number;
  },
  settings: Pick<AppSettings, 'passcode' | 'customGeminiKey'>,
): Promise<RoleplayResponse> {
  return postJson<RoleplayResponse>('/api/coach', { mode: 'roleplay', ...payload }, settings);
}

export async function generateCustomLesson(
  payload: { destination: string; topic: string },
  settings: Pick<AppSettings, 'passcode' | 'customGeminiKey'>,
): Promise<Lesson> {
  const raw = await postJson<{
    title: string;
    subtitle: string;
    accent?: AccentType;
    phrases: Lesson['phrases'];
    dialogue: Lesson['dialogue'];
    roleplay: Lesson['roleplay'];
  }>('/api/coach', { mode: 'generate-lesson', ...payload }, settings);

  const now = Date.now();
  const id = `custom-${now}`;
  return {
    id,
    order: 900 + Math.floor(now % 1000),
    month: 0,
    week: 0,
    dayInWeek: 0,
    title: raw.title || payload.topic,
    subtitle: raw.subtitle || `${payload.destination} 專屬補充課`,
    category: 'custom',
    accent: raw.accent ?? 'US',
    phrases: (raw.phrases ?? []).map((p, idx) => ({
      ...p,
      id: `${id}-p${idx + 1}`,
      variants: Array.isArray(p.variants) ? p.variants : [],
    })),
    dialogue: Array.isArray(raw.dialogue) ? raw.dialogue : [],
    roleplay: raw.roleplay,
    isCustom: true,
    destination: payload.destination,
  };
}

export function requestTtsAudio(
  payload: {
    text: string;
    accent: AccentType | 'ZH' | 'AUTO';
    speed: 'slow' | 'normal';
  },
  settings: Pick<AppSettings, 'passcode' | 'customGeminiKey'>,
): Promise<{ audioBase64: string; mimeType: string }> {
  return postJson<{ audioBase64: string; mimeType: string }>('/api/tts', payload, settings);
}
