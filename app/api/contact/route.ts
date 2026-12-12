import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';

// Same rules as the form, plus upper limits so nobody can post huge payloads.
const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  subject: z.string().trim().min(5).max(200),
  message: z.string().trim().min(10).max(5000),
});

// Simple per-IP limit: 5 messages per 10 minutes. It lives in memory, so it resets when the
// server restarts and isn't shared between serverless instances. It still stops casual spam.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recentByIp = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (recentByIp.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    recentByIp.set(ip, recent);
    return true;
  }
  recent.push(now);
  recentByIp.set(ip, recent);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { message: 'Too many messages from this connection. Try again in a few minutes.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: 'Some fields are missing or too long. Check the form and try again.' },
      { status: 400 }
    );
  }
  const { name, email, subject, message } = parsed.data;

  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    // On the live site a missing key must not look like success, or messages are lost.
    if (process.env.NODE_ENV === 'production') {
      console.error('RESEND_API_KEY is not set; contact form cannot send.');
      return NextResponse.json(
        { message: 'The message could not be sent right now. Email me directly instead.' },
        { status: 503 }
      );
    }
    console.log('--- DEVELOPMENT MODE: EMAIL LOG ---');
    console.log(`From: ${name} <${email}>`);
    console.log(`Subject: ${subject}`);
    console.log(`Message: ${message}`);
    console.log('------------------------------------');

    return NextResponse.json({
      message: 'Message printed to server logs (Development fallback active).',
      success: true,
    });
  }

  try {
    const resend = new Resend(resendApiKey);
    const destinationEmail = process.env.CONTACT_EMAIL || 'mallepallibalajibalu5555@gmail.com';

    const { error } = await resend.emails.send({
      from: 'Portfolio Contact Form <onboarding@resend.dev>',
      to: destinationEmail,
      // Strip line breaks so the subject can't inject extra headers.
      subject: `[Portfolio Contact] ${subject.replace(/[\r\n]+/g, ' ')}`,
      reply_to: email,
      html: `
        <h2>New message from ${escapeHtml(name)} (${escapeHtml(email)})</h2>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json(
        { message: 'The message could not be sent right now. Email me directly instead.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ message: 'Message sent', success: true });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { message: 'The message could not be sent right now. Email me directly instead.' },
      { status: 500 }
    );
  }
}
