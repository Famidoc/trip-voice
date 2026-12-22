import type { VercelRequest, VercelResponse } from '@vercel/node';
import { resolveApiAuth, sendJson } from './_auth.js';

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'GET, POST, OPTIONS');
    res.status(204).end();
    return;
  }

  const auth = resolveApiAuth(req.headers);
  if (!auth.ok) {
    sendJson(res, auth.status, {
      ok: false,
      code: auth.code,
      message: auth.message,
    });
    return;
  }

  try {
    const check = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?pageSize=20&key=${encodeURIComponent(auth.apiKey)}`,
    );
    if (!check.ok) {
      sendJson(res, 401, {
        ok: false,
        code: 'INVALID_KEY',
        message: 'API Key 無效或尚未啟用，請到 Google AI Studio 確認金鑰內容。',
      });
      return;
    }
    const data = (await check.json()) as { models?: Array<{ name?: string }> };
    const modelCount = Array.isArray(data.models) ? data.models.length : 0;
    sendJson(res, 200, {
      ok: true,
      source: auth.source,
      modelCount,
    });
  } catch {
    sendJson(res, 502, {
      ok: false,
      message: '目前無法連線至 Google Gemini API 進行驗證，請稍後再試。',
    });
  }
}
