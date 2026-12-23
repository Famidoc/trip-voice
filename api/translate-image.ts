import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  buildGeminiErrorMessage,
  DEFAULT_GEMINI_MODEL,
  extractGeminiJson,
  extractGeminiText,
  MAX_IMAGE_BASE64_BYTES,
  requirePost,
  resolveApiAuth,
  sanitizeModelId,
  sendJson,
  validateBase64Size,
} from './_auth.js';

interface TranslateImageBody {
  model?: string;
  imageBase64?: string;
  mimeType?: string;
  focus?: 'menu' | 'sign' | 'medicine' | 'auto';
}

interface TranslateImageResult {
  summary: string;
  detectedLang: string;
  items: Array<{
    original: string;
    zh: string;
    note?: string;
    highlight?: 'recommended' | 'warning' | 'price';
  }>;
  usefulPhrases: Array<{
    en: string;
    zh: string;
    linkingNote: string;
  }>;
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (!requirePost(req, res)) return;

  const auth = resolveApiAuth(req.headers);
  if (!auth.ok) {
    sendJson(res, auth.status, { error: auth.code, message: auth.message });
    return;
  }

  const body = (req.body ?? {}) as TranslateImageBody;
  if (!body.imageBase64 || !validateBase64Size(body.imageBase64, MAX_IMAGE_BASE64_BYTES)) {
    sendJson(res, 400, { error: 'BAD_REQUEST', message: '請上傳 4MB 以內的圖片。' });
    return;
  }

  const focus = body.focus ?? 'auto';
  const focusHint =
    focus === 'menu'
      ? 'This is a restaurant/cafe menu. Highlight signature dishes, allergens, spice levels, and prices clearly.'
      : focus === 'sign'
        ? 'This is a road/station/attraction sign or notice. Highlight rules, hours, fees, warnings, and directions.'
        : focus === 'medicine'
          ? 'This is medicine or pharmacy packaging. Carefully highlight active ingredients, dosage, side effects, and warnings.'
          : 'Auto-detect what this travel image is (menu, sign, ticket, medicine, brochure) and extract key items cleanly.';

  const prompt = `You are a travel visual translator helping a Taiwanese traveler.
${focusHint}
Translate all key items into natural Traditional Chinese (Taiwan usage). Limit items to the 16 most important entries so the mobile view stays crisp and scannable.
Also give 2 short practical English sentences the traveler can say right here.
Return strict JSON:
{
  "summary": "簡短說明這張圖片內容（繁體中文）",
  "detectedLang": "e.g. Italian, English, French, Japanese",
  "items": [
    {
      "original": "original text or dish name",
      "zh": "繁體中文翻譯",
      "note": "optional brief note (e.g. 含堅果/海鮮、價格、注意事項)",
      "highlight": "recommended | warning | price"
    }
  ],
  "usefulPhrases": [
    {
      "en": "Practical English phrase to order or ask",
      "zh": "繁體中文意思",
      "linkingNote": "short spoken linking tip"
    }
  ]
}`;

  try {
    const model = sanitizeModelId(body.model, DEFAULT_GEMINI_MODEL);
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const response = await fetch(`${endpoint}?key=${encodeURIComponent(auth.apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [
              {
                inlineData: {
                  mimeType: body.mimeType || 'image/jpeg',
                  data: body.imageBase64,
                },
              },
              { text: prompt },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      sendJson(res, response.status === 429 ? 429 : 502, {
        error: 'GEMINI_ERROR',
        message: buildGeminiErrorMessage(response.status, errText, '圖片翻譯服務'),
        detail: errText.slice(0, 240),
      });
      return;
    }

    const data = await response.json();
    const raw = extractGeminiText(data);
    const parsed = extractGeminiJson<Partial<TranslateImageResult>>(raw);

    sendJson(res, 200, {
      summary: (parsed.summary ?? '圖片翻譯完成').trim(),
      detectedLang: (parsed.detectedLang ?? 'Auto').trim(),
      items: Array.isArray(parsed.items) ? parsed.items.slice(0, 20) : [],
      usefulPhrases: Array.isArray(parsed.usefulPhrases) ? parsed.usefulPhrases.slice(0, 3) : [],
    });
  } catch (error) {
    sendJson(res, 500, {
      error: 'IMAGE_TRANSLATE_FAILED',
      message: error instanceof Error ? error.message : '圖片翻譯失敗，請稍後再試。',
    });
  }
}
