/**
 * Client for the AI coach.
 *
 * The browser never talks to OpenRouter directly: it calls our own /api/advice endpoint
 * (api/advice.ts), which holds the OpenRouter key on the server.
 */

export type AdviceLevel = 'beginner' | 'intermediate' | 'advanced';

export async function getChessSuggestion(
  fen: string,
  history: string,
  level: AdviceLevel = 'beginner'
): Promise<string> {
  const res = await fetch('/api/advice', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fen, history, level }),
  });

  let data: { advice?: string; error?: string } = {};
  try {
    data = await res.json();
  } catch {
    // non-JSON response (e.g. the endpoint does not exist)
  }

  if (!res.ok || !data.advice) {
    throw new Error(data.error || `El servicio de IA no respondió (${res.status}).`);
  }
  return data.advice;
}
