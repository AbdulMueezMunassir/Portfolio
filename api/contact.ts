import type { IncomingMessage, ServerResponse } from 'http';

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const OWNER_EMAIL = 'abmueez593@gmail.com';

async function readJsonBody(req: IncomingMessage): Promise<ContactPayload> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};
  return JSON.parse(raw) as ContactPayload;
}

function sendJson(res: ServerResponse, status: number, data: Record<string, unknown>) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }

  let body: ContactPayload;
  try {
    body = await readJsonBody(req);
  } catch {
    return sendJson(res, 400, { ok: false, error: 'Invalid JSON payload' });
  }

  const name = (body.name || '').trim();
  const email = (body.email || '').trim();
  const subject = (body.subject || '').trim() || `Portfolio Inquiry from ${name}`;
  const message = (body.message || '').trim();

  if (!name || !email || !message) {
    return sendJson(res, 400, { ok: false, error: 'Name, email, and message are required.' });
  }

  // 1. Resend (recommended if RESEND_API_KEY is configured in Vercel)
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
          to: [OWNER_EMAIL],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        }),
      });
      if (resendRes.ok) {
        return sendJson(res, 200, { ok: true, provider: 'resend' });
      }
      const errText = await resendRes.text();
      console.error('Resend error:', errText);
    } catch (err) {
      console.error('Resend request failed:', err);
    }
  }

  // 2. Web3Forms (if WEB3FORMS_ACCESS_KEY is configured in Vercel)
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (web3FormsKey) {
    try {
      const w3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name,
          email,
          subject: `[Portfolio] ${subject}`,
          message,
          replyto: email,
        }),
      });
      const w3Json = (await w3Res.json()) as { success?: boolean; message?: string };
      if (w3Res.ok && w3Json.success) {
        return sendJson(res, 200, { ok: true, provider: 'web3forms' });
      }
      console.error('Web3Forms error:', w3Json);
    } catch (err) {
      console.error('Web3Forms request failed:', err);
    }
  }

  // 3. FormSubmit fallback (with 6s timeout so serverless never hangs)
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    const origin = (req.headers.origin as string) || 'https://portfolio-orcin-psi-4rww4qoanj.vercel.app';
    const fsRes = await fetch(`https://formsubmit.co/ajax/${OWNER_EMAIL}`, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: origin,
        Referer: origin,
      },
      body: JSON.stringify({
        name,
        email,
        _subject: `[Portfolio Inquiry] ${subject} - from ${name}`,
        message,
        _replyto: email,
        _template: 'table',
      }),
    });
    clearTimeout(timer);

    const fsJson = (await fsRes.json()) as { success?: boolean | string; message?: string };
    const isOk = fsRes.ok && (fsJson.success === true || fsJson.success === 'true');
    if (isOk) {
      return sendJson(res, 200, { ok: true, provider: 'formsubmit' });
    }

    return sendJson(res, 502, {
      ok: false,
      error: fsJson.message || 'Email service needs WEB3FORMS_ACCESS_KEY or FormSubmit activation.',
    });
  } catch (err) {
    console.error('FormSubmit fallback failed:', err);
    return sendJson(res, 502, {
      ok: false,
      error: 'Email service unavailable. Configure WEB3FORMS_ACCESS_KEY in Vercel.',
    });
  }
}
