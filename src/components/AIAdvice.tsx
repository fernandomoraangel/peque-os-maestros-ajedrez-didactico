import React, { useState } from 'react';
import { Sparkles, AlertCircle, Loader } from 'lucide-react';
import { getChessSuggestion } from '../utils/openrouter';

interface AIAdviceProps {
  position: string;
  moveHistory: string;
  level: 'beginner' | 'intermediate' | 'advanced';
}

export const AIAdvice: React.FC<AIAdviceProps> = ({ position, moveHistory, level }) => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAdvice, setShowAdvice] = useState(false);

  const handleGetAdvice = async () => {
    setLoading(true);
    setError(null);
    setAdvice(null);

    try {
      const result = await getChessSuggestion(position, moveHistory, level);
      setAdvice(result);
      setShowAdvice(true);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      setError(errorMsg);
      console.error('AI Advice Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <button
        onClick={handleGetAdvice}
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        {loading ? (
          <>
            <Loader className="w-4 h-4 animate-spin" />
            Pensando...
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            💡 Consejo de IA
          </>
        )}
      </button>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700 flex gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Error al obtener consejo:</p>
            <p className="mt-1">{error}</p>
            <p className="mt-2 text-xs text-red-600">
              💡 Asegúrate de haber configurado tu API key de OpenRouter en .env.local
            </p>
          </div>
        </div>
      )}

      {showAdvice && advice && !error && (
        <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-lg">
          <div className="flex gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0" />
            <h3 className="font-bold text-purple-900">Consejo de tu Entrenador IA</h3>
          </div>
          <div className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">
            {advice}
          </div>
          <button
            onClick={() => setShowAdvice(false)}
            className="mt-3 text-xs font-semibold text-purple-600 hover:text-purple-700 underline"
          >
            Cerrar consejo
          </button>
        </div>
      )}
    </div>
  );
};
