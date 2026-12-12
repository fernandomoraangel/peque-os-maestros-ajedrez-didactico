import React, { useEffect, useState } from 'react';
import { RefreshCw, Sparkles, Volume2, X } from 'lucide-react';
import {
  CHALLENGE_CATEGORY_LABELS,
  ChallengeQuestion,
  generatePieceRescueQuestion,
  getTierForPiece,
  PHONETIC_GROUPS,
} from '../data/educationalChallenges';
import { PieceColor, PieceSetId, PieceStyleMode, PieceType, UndoChallengeConfig } from '../types/chess';
import { soundManager } from '../utils/sound';
import { ChessPieceSVG } from './ChessPieceSVG';

interface UndoChallengeModalProps {
  lostPieceType: PieceType;
  lostPieceColor: PieceColor;
  pieceSet: PieceSetId;
  pieceStyle: PieceStyleMode;
  config: UndoChallengeConfig;
  onCancel: () => void;
  onSuccessUndo: () => void;
}

export const UndoChallengeModal: React.FC<UndoChallengeModalProps> = ({
  lostPieceType,
  lostPieceColor,
  pieceSet,
  pieceStyle,
  config,
  onCancel,
  onSuccessUndo,
}) => {
  const [question, setQuestion] = useState<ChallengeQuestion>(() =>
    generatePieceRescueQuestion(lostPieceType, config)
  );
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState<number[]>([]);
  const [solved, setSolved] = useState(false);

  const tierMeta = getTierForPiece(lostPieceType);
  const phoneticMeta = PHONETIC_GROUPS[config.phoneticGroup];

  useEffect(() => {
    setQuestion(generatePieceRescueQuestion(lostPieceType, config));
    setSelectedIdx(null);
    setWrongAttempts([]);
    setSolved(false);
  }, [lostPieceType, config]);

  const speakPrompt = () => {
    if (!question.speechText || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(question.speechText);
      utter.lang = question.speechLang || 'es-ES';
      utter.rate = 0.85;
      window.speechSynthesis.speak(utter);
    } catch {
      // ignore if speech synthesis is blocked
    }
  };

  const handleChooseOption = (idx: number) => {
    if (solved) return;
    setSelectedIdx(idx);

    if (idx === question.correctIndex) {
      setSolved(true);
      soundManager.playCelebration();
    } else {
      soundManager.playGentleTryAgain();
      setWrongAttempts((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
    }
  };

  const handleNewQuestion = () => {
    setQuestion(generatePieceRescueQuestion(lostPieceType, config));
    setSelectedIdx(null);
    setWrongAttempts([]);
    setSolved(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
      <div className="w-full max-w-lg rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-2xl space-y-4">
        {/* Header with Lost Piece & Level */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 p-1.5 shrink-0 flex items-center justify-center">
              <ChessPieceSVG
                type={lostPieceType}
                color={lostPieceColor}
                pieceSet={pieceSet}
                pieceStyle={pieceStyle}
              />
            </div>
            <div>
              <div className="text-xs font-bold text-amber-700">
                Rescata tu {tierMeta.pieceName} · {tierMeta.label}
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                ¡Responde para activar Deshacer!
              </h3>
              <div className="text-[11px] font-medium text-slate-500 mt-0.5">
                {CHALLENGE_CATEGORY_LABELS[question.category].short} · {phoneticMeta.name}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Cerrar reto"
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Question Card */}
        <div className="rounded-2xl bg-sky-50/70 border border-sky-200 p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-sky-900">
              {question.prompt}
            </span>
            {question.speechText && (
              <button
                type="button"
                onClick={speakPrompt}
                className="inline-flex items-center gap-1 rounded-lg bg-white border border-sky-200 px-2.5 py-1 text-xs font-semibold text-sky-800 hover:bg-sky-100 shrink-0 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Escuchar
              </button>
            )}
          </div>

          {question.visualBadge && (
            <div className="py-2 text-center">
              <span className="inline-block rounded-2xl bg-white border border-sky-200 px-5 py-2.5 font-display text-2xl sm:text-3xl font-bold text-slate-900 shadow-2xs">
                {question.visualBadge}
              </span>
            </div>
          )}

          {question.helperText && question.helperText !== question.visualBadge && (
            <p className="text-center text-xs font-medium text-slate-600">{question.helperText}</p>
          )}
        </div>

        {/* Options Grid */}
        <div className={`grid gap-2.5 ${question.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
          {question.options.map((opt, idx) => {
            const isWrong = wrongAttempts.includes(idx);
            const isCorrect = solved && idx === question.correctIndex;
            return (
              <button
                key={`${question.id}-${idx}`}
                type="button"
                disabled={solved || isWrong}
                onClick={() => handleChooseOption(idx)}
                className={`rounded-2xl border px-3 py-3.5 font-display text-base sm:text-lg font-bold transition-all cursor-pointer ${
                  isCorrect
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/30'
                    : isWrong
                    ? 'border-rose-200 bg-rose-50 text-rose-400 line-through opacity-70 cursor-not-allowed'
                    : 'border-slate-200 bg-white text-slate-900 hover:border-sky-400 hover:bg-sky-50/40 shadow-2xs'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {/* Feedback & Actions */}
        {wrongAttempts.length > 0 && !solved && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs font-medium text-amber-950 flex items-center justify-between gap-2">
            <span>
              ¡Casi, pequeño maestro! Observa con calma y prueba otra opción.
            </span>
            <button
              type="button"
              onClick={handleNewQuestion}
              className="inline-flex items-center gap-1 font-semibold text-amber-800 hover:underline shrink-0 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Otra pregunta
            </button>
          </div>
        )}

        {solved ? (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
              <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
              {question.explanation}
            </div>
            <button
              type="button"
              onClick={onSuccessUndo}
              className="w-full rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 transition-colors cursor-pointer"
            >
              ¡Deshacer jugada y rescatar mi {tierMeta.pieceName}!
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
            <span>Contesta bien para desbloquear el botón Deshacer.</span>
            <button
              type="button"
              onClick={onCancel}
              className="font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Seguir sin deshacer
            </button>
          </div>
        )}

        {selectedIdx !== null && !solved && wrongAttempts.length === 0 && <span className="sr-only" />}
      </div>
    </div>
  );
};
