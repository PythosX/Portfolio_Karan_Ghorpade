import { google } from '@ai-sdk/google';
import { convertToCoreMessages, streamText, type Message } from 'ai';
import { z } from 'zod';
import { SYSTEM_PROMPT } from './prompt';
import { getContact } from './tools/getContact';
import { getCrazy } from './tools/getCrazy';
import { getInternship } from './tools/getIntership';
import { getPresentation } from './tools/getPresentation';
import { getProjects } from './tools/getProjects';
import { getResume } from './tools/getResume';
import { getSkills } from './tools/getSkills';
import { getSports } from './tools/getSport';

export const maxDuration = 30;

// Cost bounds per request. Per-IP rate limiting belongs in the Vercel firewall.
const MAX_HISTORY = 12;
const MAX_USER_MESSAGE_CHARS = 1000;
const MAX_OUTPUT_TOKENS = 800;
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

const messagesSchema = z
  .array(
    z
      .object({
        role: z.enum(['user', 'assistant']),
        content: z.string(),
      })
      .passthrough()
      .refine(
        (m) => m.role !== 'user' || m.content.length <= MAX_USER_MESSAGE_CHARS
      )
  )
  .min(1)
  .max(200);

// Browsers always send Origin on a POST, so the real chat UI passes this check
// on every domain of the site; bare scripts usually don't send it.
function isSameOrigin(req: Request) {
  const origin = req.headers.get('origin');
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host');
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  if (!isSameOrigin(req)) {
    return new Response('Forbidden', { status: 403 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return new Response('Invalid request', { status: 400 });
  }

  const parsed = messagesSchema.safeParse(
    (body as { messages?: unknown } | null)?.messages
  );
  if (!parsed.success) {
    return new Response('Invalid request', { status: 400 });
  }

  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    return new Response('The chat is not set up yet: the API key is missing.', {
      status: 500,
    });
  }

  // Keep recent turns only, starting on a user message.
  const recent = parsed.data.slice(-MAX_HISTORY);
  const messages = recent.slice(recent.findIndex((m) => m.role === 'user'));

  try {
    const result = streamText({
      model: google(MODEL),
      system: SYSTEM_PROMPT.content,
      messages: convertToCoreMessages(
        (messages as unknown as Message[]).map((m) => ({
          ...m,
          // A stopped reply can leave a half-finished tool call behind.
          parts: m.parts?.filter(
            (p) =>
              p.type !== 'tool-invocation' || p.toolInvocation.state === 'result'
          ),
          toolInvocations: m.toolInvocations?.filter(
            (t) => t.state === 'result'
          ),
        }))
      ),
      toolCallStreaming: true,
      tools: {
        getProjects,
        getPresentation,
        getResume,
        getContact,
        getSkills,
        getSports,
        getCrazy,
        getInternship,
      },
      // One step: the tool card is the answer. A second round trip fails on
      // Gemini 3 models because this SDK version drops thought signatures.
      maxSteps: 1,
      maxTokens: MAX_OUTPUT_TOKENS,
    });

    return result.toDataStreamResponse({
      // Keep provider details in the server logs.
      getErrorMessage: (error) => {
        console.error('[CHAT-API] stream error:', error);
        const text = String((error as Error)?.message ?? error);
        if (/api key/i.test(text)) return 'The chat API key is invalid.';
        if (/quota|rate/i.test(text))
          return 'The AI is busy right now. Try again in a minute.';
        return 'Something went wrong, try again in a moment.';
      },
    });
  } catch (err) {
    console.error('[CHAT-API] error:', err);
    return new Response('Something went wrong, try again in a moment.', {
      status: 500,
    });
  }
}
