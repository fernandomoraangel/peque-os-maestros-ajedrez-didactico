/**
 * POST /api/advice — server-side proxy to OpenRouter.
 *
 * The OpenRouter key stays on the server (OPENROUTER_API_KEY, never a VITE_ variable),
 * so it is not shipped in the public JavaScript bundle.
 * Runs as a Vercel Function in production and through a Vite dev middleware locally.
 */

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';
const DEFAULT_MODEL = 'google/gemma-4-31b-it:free';
// If the preferred free model is busy or removed, OpenRouter falls back to any free model.
const FALLBACK_MODEL = 'openrouter/free';

type Level = 'beginner' | 'intermediate' | 'advanced';

const LEVEL_ES: Record<Level, string> = {
  beginner: 'principiante',
  intermediate: 'intermedio',
  advanced: 'avanzado',
};

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

export async function POST(request: Request): Promise<Response> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey || apiKey.includes('YOUR_')) {
    return json(
      { error: 'La IA no está configurada: falta OPENROUTER_API_KEY en el servidor.' },
      503
    );
  }

  let body: { fen?: unknown; history?: unknown; level?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Petición inválida.' }, 400);
  }

  const fen = typeof body.fen === 'string' ? body.fen.slice(0, 120) : '';
  const history = typeof body.history === 'string' ? body.history.slice(0, 2000) : '';
  const level: Level =
    body.level === 'intermediate' || body.level === 'advanced' ? body.level : 'beginner';
  if (!fen) return json({ error: 'Falta la posición (FEN).' }, 400);

  const model = process.env.OPENROUTER_MODEL || DEFAULT_MODEL;

  const upstream = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
      'HTTP-Referer': process.env.APP_URL || 'https://pequenos-maestros-ajedrez.vercel.app',
      'X-Title': 'Pequenos Maestros - Ajedrez Didactico',
    },
    body: JSON.stringify({
      model,
      models: model === FALLBACK_MODEL ? [model] : [model, FALLBACK_MODEL],
      temperature: 0.6,
      max_tokens: 400,
      messages: [
        {
          role: 'system',
          content:
            'Eres un entrenador de ajedrez cariñoso para niños hispanohablantes. ' +
            'Respondes siempre en español, con frases cortas, sencillas y alentadoras. ' +
            'Usa notación algebraica en español (R, D, T, A, C; los peones sin letra).',
        },
        {
          role: 'user',
          content:
            `Posición actual (FEN): ${fen}\n` +
            `Jugadas hasta ahora: ${history || 'ninguna todavía'}\n` +
            `Nivel del alumno: ${LEVEL_ES[level]}\n\n` +
            'Sugiere UNA buena jugada para el bando al que le toca mover. ' +
            'Primera línea: solo la jugada. Después, 2 o 3 frases explicando por qué, ' +
            'como se lo dirías a un niño.',
        },
      ],
    }),
  });

  if (!upstream.ok) {
    let detail = upstream.statusText;
    try {
      const err = await upstream.json();
      detail = err?.error?.message || detail;
    } catch {
      // keep statusText
    }
    return json({ error: `OpenRouter respondió ${upstream.status}: ${detail}` }, 502);
  }

  const data = await upstream.json();
  const advice: string = data?.choices?.[0]?.message?.content?.trim() || '';
  if (!advice) return json({ error: 'El modelo no devolvió ninguna respuesta.' }, 502);

  return json({ advice, model: data?.model || model });
}
