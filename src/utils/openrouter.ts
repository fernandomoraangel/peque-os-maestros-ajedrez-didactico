/**
 * OpenRouter API Utility
 * Provides easy access to OpenRouter's free and open-source AI models
 */

export interface OpenRouterMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface OpenRouterResponse {
  id: string;
  model: string;
  object: string;
  created: number;
  choices: Array<{
    message: OpenRouterMessage;
    finish_reason: string;
    index: number;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const MODEL = import.meta.env.VITE_OPENROUTER_MODEL || 'google/gemini-2.0-flash-lite-preview-02-05';
const API_BASE_URL = 'https://openrouter.ai/api/v1';

if (!API_KEY || API_KEY.includes('YOUR_')) {
  console.warn(
    '⚠️ OpenRouter API key not configured. Set VITE_OPENROUTER_API_KEY in .env.local'
  );
}

export async function queryOpenRouter(
  messages: OpenRouterMessage[],
  options?: {
    temperature?: number;
    maxTokens?: number;
    model?: string;
  }
): Promise<string> {
  if (!API_KEY || API_KEY.includes('YOUR_')) {
    throw new Error(
      'OpenRouter API key not configured. Please set VITE_OPENROUTER_API_KEY in .env.local'
    );
  }

  const response = await fetch(`${API_BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_KEY}`,
      'HTTP-Referer': import.meta.env.VITE_APP_URL || 'http://localhost:5173',
      'X-Title': 'Pequeños Maestros - Ajedrez Didáctico',
    },
    body: JSON.stringify({
      model: options?.model || MODEL,
      messages,
      temperature: options?.temperature ?? 0.7,
      max_tokens: options?.maxTokens ?? 1000,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`OpenRouter API error: ${error.error?.message || response.statusText}`);
  }

  const data = (await response.json()) as OpenRouterResponse;
  return data.choices[0]?.message?.content || '';
}

/**
 * Get chess move suggestions from OpenRouter
 */
export async function getChessSuggestion(
  position: string,
  history: string,
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'beginner'
): Promise<string> {
  const prompt = `You are a friendly chess coach teaching children.

Current board position (FEN): ${position}
Move history: ${history || 'No moves yet'}
Student level: ${difficulty}

Provide ONE best move suggestion in algebraic notation (e.g., "e4" or "Nf3").
Keep your explanation simple and encouraging for a ${difficulty} student.
Format: Move in the first line, then explanation.`;

  const response = await queryOpenRouter([
    {
      role: 'system',
      content:
        'You are a helpful chess tutor for children. Give encouraging and simple explanations.',
    },
    {
      role: 'user',
      content: prompt,
    },
  ]);

  return response;
}

/**
 * Get chess position analysis from OpenRouter
 */
export async function analyzeChessPosition(
  position: string,
  moveHistory: string
): Promise<string> {
  const prompt = `Analyze this chess position:

FEN: ${position}
Move history: ${moveHistory}

Provide a brief analysis suitable for teaching children:
1. What's the current situation?
2. What's one good strategic idea?
3. What piece should focus on developing next?

Keep it simple and encouraging!`;

  const response = await queryOpenRouter([
    {
      role: 'system',
      content: 'You are a helpful chess coach explaining positions to students.',
    },
    {
      role: 'user',
      content: prompt,
    },
  ]);

  return response;
}

/**
 * Get chess puzzle explanation from OpenRouter
 */
export async function explainChessPuzzle(
  puzzle: string,
  solution: string
): Promise<string> {
  const prompt = `Explain this chess puzzle to a child:

Puzzle: ${puzzle}
Solution: ${solution}

Create an engaging, simple explanation that:
1. Describes what the puzzle is about
2. Explains why the solution works
3. What lesson the child should learn

Make it fun and educational!`;

  const response = await queryOpenRouter([
    {
      role: 'system',
      content: 'You are an enthusiastic chess teacher for children.',
    },
    {
      role: 'user',
      content: prompt,
    },
  ]);

  return response;
}

export default {
  queryOpenRouter,
  getChessSuggestion,
  analyzeChessPosition,
  explainChessPuzzle,
};
