/**
 * POST /api/ask
 *
 * Thin Next.js server-side proxy to the Savine AI agent ("Dr. AI").
 *
 * Why a proxy instead of calling Savine directly from the browser?
 *   - The SAVINE_API_KEY is account-wide. Never ship it to the client.
 *   - Lets us cap usage server-side, add basic rate limiting later, and swap
 *     the agent id without shipping JS.
 *
 * Request body:  { input: string }
 * Success:       { answer: string, taskId: string, durationMs?: number }
 * Error:         { error: string } with a 4xx / 5xx status
 *
 * Required environment variables (set in Vercel → Project → Settings → Env):
 *   SAVINE_API_KEY   — account API key from https://savine.in/settings
 *   SAVINE_AGENT_ID  — the deployed agent id (default: Dr. AI Homeopathy)
 *   SAVINE_API_URL   — optional, defaults to https://savine.in
 */

import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const SAVINE_API_URL   = process.env.SAVINE_API_URL  || 'https://savine.in';
const SAVINE_API_KEY   = process.env.SAVINE_API_KEY;
const SAVINE_AGENT_ID  = process.env.SAVINE_AGENT_ID || '8f0d6806-b708-45dd-a2c1-3551aaff8c75';

const MAX_INPUT_LENGTH = 1000;
const POLL_TIMEOUT_MS  = 60_000; // 60 s end-to-end budget
const POLL_INTERVAL_MS = 1_500;

export async function POST(req: NextRequest) {
  if (!SAVINE_API_KEY) {
    return NextResponse.json(
      { error: 'Server is missing SAVINE_API_KEY. Ask the admin to configure it in Vercel.' },
      { status: 500 }
    );
  }

  let body: { input?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const input = typeof body.input === 'string' ? body.input.trim() : '';
  if (!input) {
    return NextResponse.json({ error: 'Please type a question first.' }, { status: 400 });
  }
  if (input.length > MAX_INPUT_LENGTH) {
    return NextResponse.json({ error: `Please keep your question under ${MAX_INPUT_LENGTH} characters.` }, { status: 400 });
  }

  // 1. Submit the task.
  let taskId: string;
  try {
    const res = await fetch(`${SAVINE_API_URL}/api/v1/tasks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': SAVINE_API_KEY,
        'X-Savine-Client': 'clinic-casual/0.1 vercel',
      },
      body: JSON.stringify({ agentId: SAVINE_AGENT_ID, input }),
      // 15 s upper bound on the submit call itself
      signal: AbortSignal.timeout(15_000),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      const msg = data?.error?.message || data?.error || `Savine returned HTTP ${res.status}.`;
      return NextResponse.json({ error: msg }, { status: 502 });
    }
    taskId = data.data?.id || data.data?.taskId;
    if (!taskId) throw new Error('Savine did not return a taskId.');
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ error: `Could not reach Savine: ${msg}` }, { status: 502 });
  }

  // 2. Poll until the task finishes or we hit our time budget.
  const deadline = Date.now() + POLL_TIMEOUT_MS;
  while (Date.now() < deadline) {
    await new Promise((r) => setTimeout(r, POLL_INTERVAL_MS));
    try {
      const res = await fetch(`${SAVINE_API_URL}/api/v1/tasks/${taskId}`, {
        headers: { 'X-API-Key': SAVINE_API_KEY },
        signal: AbortSignal.timeout(10_000),
      });
      const data = await res.json();
      if (!res.ok || !data.success) continue;

      const t = data.data;
      if (t.status === 'COMPLETED') {
        const answer =
          (typeof t.result === 'string' && t.result)
          || t.result?.answer
          || t.result?.output
          || 'The assistant returned an empty response. Please try again.';
        return NextResponse.json({ answer, taskId, durationMs: t.executionTimeMs });
      }
      if (t.status === 'FAILED' || t.status === 'CANCELLED') {
        return NextResponse.json(
          { error: t.error || `Task ${t.status.toLowerCase()}. Please try again.`, taskId },
          { status: 502 }
        );
      }
    } catch {
      // Transient — keep polling until the deadline.
    }
  }

  return NextResponse.json(
    { error: 'Dr. AI is taking longer than usual. Please try again in a moment.', taskId },
    { status: 504 }
  );
}
