import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { PIECE_SETS } from '../data/curriculum';
import { PieceColor, PieceSetId, PieceType } from '../types/chess';
import { ChessPieceSVG } from './ChessPieceSVG';

export interface CloudPieceInfo {
  type: PieceType;
  color: PieceColor;
  square: string;
}

interface PieceIdentityCloudProps {
  piece: CloudPieceInfo | null;
  pieceSet: PieceSetId;
  onDismiss?: () => void;
}

const STANDARD_PIECE_DATA: Record<
  PieceType,
  { name: string; letters: string[]; notation: string; movementHint: string }
> = {
  p: {
    name: 'Peón',
    letters: ['P', 'E', 'Ó', 'N'],
    notation: 'Sin letra (ej. e4)',
    movementHint: 'Avanza hacia adelante y captura en diagonal',
  },
  r: {
    name: 'Torre',
    letters: ['T', 'O', 'R', 'R', 'E'],
    notation: 'Letra T (ej. Td1)',
    movementHint: 'Camina en línea recta por filas y columnas',
  },
  n: {
    name: 'Caballo',
    letters: ['C', 'A', 'B', 'A', 'L', 'L', 'O'],
    notation: 'Letra C (ej. Cf3)',
    movementHint: 'Salta en forma de "L" por encima de otras fichas',
  },
  b: {
    name: 'Alfil',
    letters: ['A', 'L', 'F', 'I', 'L'],
    notation: 'Letra A (ej. Ac4)',
    movementHint: 'Se desliza en diagonal sobre el mismo color',
  },
  q: {
    name: 'Dama',
    letters: ['D', 'A', 'M', 'A'],
    notation: 'Letra D (ej. Dh5)',
    movementHint: 'Combina los caminos rectos y diagonales',
  },
  k: {
    name: 'Rey',
    letters: ['R', 'E', 'Y'],
    notation: 'Letra R (ej. Re2)',
    movementHint: 'Da un pasito en cualquier dirección segura',
  },
};

export const PieceIdentityCloud: React.FC<PieceIdentityCloudProps> = ({
  piece,
  pieceSet,
  onDismiss,
}) => {
  const setMeta = PIECE_SETS.find((s) => s.id === pieceSet);
  const info = piece ? STANDARD_PIECE_DATA[piece.type] : null;
  const characterName = piece && setMeta ? setMeta.pieceNames[piece.type] : null;
  const isThemedSet = pieceSet !== 'staunton' && pieceSet !== 'modern';

  return (
    <AnimatePresence mode="wait">
      {piece && info && (
        <motion.div
          key={`${piece.type}-${piece.color}-${piece.square}`}
          initial={{ opacity: 0, y: 8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 360, damping: 26 }}
          className="relative mx-auto max-w-[560px] pb-3"
          aria-live="polite"
        >
          {/* Fluffy Thought/Speech Cloud Container */}
          <div className="relative rounded-[2rem] border-2 border-sky-200 bg-white px-4 py-3 sm:px-5 sm:py-3.5 shadow-md">
            {/* Decorative Fluffy Cloud Lobes along top edge */}
            <div
              className="pointer-events-none absolute -top-3 left-8 w-10 h-5 rounded-t-full bg-white border-t-2 border-l-2 border-r-2 border-sky-200"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-4 left-16 w-14 h-6 rounded-t-full bg-white border-t-2 border-l-2 border-r-2 border-sky-200"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-2.5 right-14 w-9 h-4 rounded-t-full bg-white border-t-2 border-l-2 border-r-2 border-sky-200"
              aria-hidden="true"
            />

            {onDismiss && (
              <button
                type="button"
                onClick={onDismiss}
                aria-label="Cerrar nube de ficha"
                className="absolute top-2.5 right-3 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            <div className="relative flex items-center gap-3.5 sm:gap-4">
              {/* Drawing of the Classic Standard Chess Piece */}
              <div className="shrink-0 flex flex-col items-center">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-sky-50 border border-sky-200 p-1.5 flex items-center justify-center shadow-inner">
                  <ChessPieceSVG
                    type={piece.type}
                    color={piece.color}
                    pieceSet="staunton"
                    pieceStyle="illustrated"
                  />
                </div>
                <span className="mt-1 text-[10px] font-semibold text-sky-800 tracking-wide uppercase">
                  Ficha clásica
                </span>
              </div>

              {/* Written Standard Name + Letter-by-letter Spelling Guide */}
              <div className="min-w-0 flex-1 pr-4">
                {isThemedSet && characterName && (
                  <div className="text-[11px] font-medium text-slate-500 truncate">
                    {characterName} es en ajedrez clásico:
                  </div>
                )}

                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <span className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-none">
                    {info.name}
                  </span>
                  <span className="text-xs font-mono-num font-semibold text-indigo-700">
                    {info.notation}
                  </span>
                </div>

                {/* Letter-by-letter writing tiles so the child learns to spell & write it */}
                <div className="mt-2 flex flex-wrap items-center gap-1" aria-label={`Se escribe: ${info.name}`}>
                  {info.letters.map((letter, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-amber-50 border border-amber-200 font-display text-xs sm:text-sm font-bold text-slate-900 shadow-2xs"
                    >
                      {letter}
                    </span>
                  ))}
                  <span className="ml-1.5 text-[11px] text-slate-500 hidden sm:inline">
                    · {info.movementHint}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Descending Thought Cloud Bubbles pointing toward the board */}
          <div className="flex flex-col items-center gap-1 mt-1 pointer-events-none" aria-hidden="true">
            <span className="w-3.5 h-3.5 rounded-full bg-white border-2 border-sky-200 shadow-xs" />
            <span className="w-2 h-2 rounded-full bg-white border-2 border-sky-200 translate-x-2" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
