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
      serverConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.APP_PASSCODE),
    });
    return;
  }

  sendJson(res, 200, {
    ok: true,
    source: auth.source,
    serverConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.APP_PASSCODE),
  });
}
