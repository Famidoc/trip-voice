import type { VercelRequest, VercelResponse } from '@vercel/node';
import { requirePost, resolveApiAuth, sendJson } from './_auth.js';
import { parseSampleRateFromMime, pcm24kToWavBase64 } from './_wav.js';

const GEMINI_TTS_ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent';

interface TtsBody {
  text?: string;
  accent?: 'US' | 'UK' | 'AU' | 'ZH' | 'AUTO';
  speed?: 'slow' | 'normal';
}

const VOICE_MAP: Record<string, string> = {
  US: 'Kore',
  UK: 'Fenrir',
  AU: 'Zephyr',
  ZH: 'Leda',
  AUTO: 'Kore',
};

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
  const speed = body.speed === 'slow' ? 'slow' : 'normal';
  const voiceName = VOICE_MAP[accent] ?? 'Kore';

  const styleCue =
    accent === 'ZH'
      ? speed === 'slow'
        ? '請以清晰、放慢速度的台灣繁體中文朗讀：'
        : '請以自然親切的台灣繁體中文朗讀：'
      : accent === 'UK'
        ? speed === 'slow'
          ? 'Speak clearly and slowly with a natural British accent:'
          : 'Speak naturally with a polite British accent:'
        : accent === 'AU'
          ? speed === 'slow'
            ? 'Speak clearly and slowly with a natural Australian accent:'
            : 'Speak naturally with a friendly Australian accent:'
          : speed === 'slow'
            ? 'Speak clearly and slowly like a helpful language coach:'
            : 'Speak naturally and warmly like a native speaker:';

  try {
    const response = await fetch(`${GEMINI_TTS_ENDPOINT}?key=${encodeURIComponent(auth.apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `${styleCue} ${text}` }] }],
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
      }),
    });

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
