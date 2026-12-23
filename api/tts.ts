import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  DEFAULT_TTS_MODEL,
  FALLBACK_TTS_MODEL,
  requirePost,
  resolveApiAuth,
  sanitizeModelId,
  sendJson,
} from './_auth.js';
import { parseSampleRateFromMime, pcm24kToWavBase64 } from './_wav.js';

interface TtsBody {
  text?: string;
  accent?: 'US' | 'UK' | 'AU' | 'ZH' | 'FR' | 'DE' | 'IT' | 'ES' | 'JA' | 'KO' | 'AUTO';
  speed?: 'slow' | 'normal';
  ttsModel?: string;
}

const VOICE_MAP: Record<string, string> = {
  US: 'Kore',
  UK: 'Fenrir',
  AU: 'Zephyr',
  ZH: 'Leda',
  FR: 'Kore',
  DE: 'Fenrir',
  IT: 'Zephyr',
  ES: 'Kore',
  JA: 'Leda',
  KO: 'Leda',
  AUTO: 'Kore',
};

const STYLE_MAP: Record<string, string> = {
  US: 'natural warm native speaker',
  UK: 'natural polite British accent',
  AU: 'natural friendly Australian accent',
  ZH: 'natural Taiwanese Mandarin',
  FR: 'natural polite French speaker',
  DE: 'natural clear German speaker',
  IT: 'natural warm Italian speaker',
  ES: 'natural friendly Spanish speaker',
  JA: 'natural polite Japanese speaker',
  KO: 'natural polite Korean speaker',
  AUTO: 'natural warm native speaker',
};

export function buildTtsRequestBody(
  text: string,
  voiceName: string,
  style?: string,
  includeMetadata = true,
): Record<string, unknown> {
  const part: Record<string, unknown> = { text };
  if (includeMetadata && style) {
    part.speechMetadata = { style };
  }
  return {
    contents: [{ role: 'user', parts: [part] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName,
          },
        },
      },
    },
  };
}

async function requestGeminiTts(
  apiKey: string,
  model: string,
  text: string,
  voiceName: string,
  style?: string,
  includeMetadata = true,
): Promise<Response> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  return fetch(`${endpoint}?key=${encodeURIComponent(apiKey)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(buildTtsRequestBody(text, voiceName, style, includeMetadata)),
  });
}

async function requestModelWithMetadataFallback(
  apiKey: string,
  model: string,
  text: string,
  voiceName: string,
  style: string,
): Promise<Response> {
  const res = await requestGeminiTts(apiKey, model, text, voiceName, style, true);
  if (res.status === 400) {
    // Fallback to pure verbatim text if this model endpoint rejects speechMetadata
    return requestGeminiTts(apiKey, model, text, voiceName, undefined, false);
  }
  return res;
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (!requirePost(req, res)) return;

  const auth = resolveApiAuth(req.headers);
  if (!auth.ok) {
    sendJson(res, auth.status, { error: auth.code, message: auth.message });
    return;
  }

  const body = (req.body ?? {}) as TtsBody;
  const text = (body.text ?? '').trim();
  if (!text || text.length > 500) {
    sendJson(res, 400, { error: 'BAD_REQUEST', message: '請提供 1–500 字的朗讀文字。' });
    return;
  }

  const accent = body.accent ?? 'US';
  const voiceName = VOICE_MAP[accent] ?? 'Kore';
  const style = STYLE_MAP[accent] ?? STYLE_MAP.US;
  const primaryModel = sanitizeModelId(body.ttsModel, DEFAULT_TTS_MODEL);

  try {
    let response = await requestModelWithMetadataFallback(
      auth.apiKey,
      primaryModel,
      text,
      voiceName,
      style,
    );
    if ((response.status === 404 || response.status === 400) && primaryModel !== FALLBACK_TTS_MODEL) {
      response = await requestModelWithMetadataFallback(
        auth.apiKey,
        FALLBACK_TTS_MODEL,
        text,
        voiceName,
        style,
      );
    }

    if (!response.ok) {
      const errText = await response.text();
      sendJson(res, response.status === 429 ? 429 : 502, {
        error: 'TTS_ERROR',
        message: `語音合成失敗 (${response.status})`,
        detail: errText.slice(0, 200),
      });
      return;
    }

    const data = (await response.json()) as {
      candidates?: Array<{
        content?: {
          parts?: Array<{
            inlineData?: { data?: string; mimeType?: string };
          }>;
        };
      }>;
    };

    const inline = data.candidates?.[0]?.content?.parts?.[0]?.inlineData;
    if (!inline?.data) {
      sendJson(res, 502, { error: 'TTS_EMPTY', message: '未取得語音資料。' });
      return;
    }

    const rawMime = inline.mimeType || 'audio/L16;rate=24000';
    if (/l16|pcm/i.test(rawMime)) {
      const rate = parseSampleRateFromMime(rawMime, 24000);
      const wavBase64 = pcm24kToWavBase64(inline.data, rate, 1, 16);
      sendJson(res, 200, { audioBase64: wavBase64, mimeType: 'audio/wav' });
      return;
    }

    sendJson(res, 200, { audioBase64: inline.data, mimeType: rawMime });
  } catch (error) {
    sendJson(res, 500, {
      error: 'TTS_FAILED',
      message: error instanceof Error ? error.message : '語音合成發生錯誤。',
    });
  }
}
