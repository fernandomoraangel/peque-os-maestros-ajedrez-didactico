import React from 'react';
import { Star } from 'lucide-react';
import { BOARD_THEMES } from '../data/curriculum';
import { BoardThemeId, PieceColor, PieceSetId, PieceStyleMode, PieceType } from '../types/chess';
import { ChessPieceSVG } from './ChessPieceSVG';

export interface ChessBoard2DProps {
  boardMap: Record<string, { type: PieceType; color: PieceColor }>;
  pieceSet: PieceSetId;
  pieceStyle?: PieceStyleMode;
  boardTheme: BoardThemeId;
  selectedSquare: string | null;
  legalTargets: string[];
  lastMove: { from: string; to: string } | null;
  hintMove?: { from: string; to: string } | null;
  targetStars?: string[];
  checkSquare?: string | null;
  orientation: PieceColor;
  showCoordinates: boolean;
  onSquareClick: (square: string) => void;
  /** Tailwind width classes (defaults to a 560px cap). */
  sizeClassName?: string;
}

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

export const ChessBoard2D: React.FC<ChessBoard2DProps> = ({
  boardMap,
  pieceSet,
  pieceStyle = 'illustrated',
  boardTheme,
  selectedSquare,
  legalTargets,
  lastMove,
  hintMove,
  targetStars = [],
  checkSquare,
  orientation,
  showCoordinates,
  onSquareClick,
  sizeClassName = 'w-full max-w-[560px]',
}) => {
  const theme = BOARD_THEMES[boardTheme];
  const files = orientation === 'w' ? FILES : [...FILES].reverse();
  const ranks = orientation === 'w' ? RANKS : [...RANKS].reverse();

  return (
    <div
      className={`${sizeClassName} mx-auto aspect-square rounded-2xl p-2.5 sm:p-3.5 shadow-sm border border-slate-200`}
      style={{ backgroundColor: theme.frame }}
    >
      <div className="w-full h-full grid grid-cols-8 grid-rows-8 rounded-lg overflow-hidden border border-black/15">
        {ranks.map((rank, rIdx) =>
          files.map((file, fIdx) => {
            const square = `${file}${rank}`;
            const fileCode = file.charCodeAt(0) - 97;
            const rankNum = parseInt(rank, 10) - 1;
            const isLight = (fileCode + rankNum) % 2 === 1;

            const piece = boardMap[square];
            const isSelected = selectedSquare === square;
            const isLegal = legalTargets.includes(square);
            const isLastMove = lastMove?.from === square || lastMove?.to === square;
            const isHint = hintMove?.from === square || hintMove?.to === square;
            const isCheck = checkSquare === square;
            const hasStar = targetStars.includes(square);

            let bg = isLight ? theme.light : theme.dark;
            if (isSelected) {
              bg = '#A7F3D0';
            } else if (isLastMove) {
              bg = isLight ? '#FDE68A' : '#D9B85B';
            }
            if (isCheck) {
              bg = '#FCA5A5';
            }

            const showRankLabel = showCoordinates && fIdx === 0;
            const showFileLabel = showCoordinates && rIdx === 7;
            const coordColor = isLight ? 'rgba(30,41,59,0.65)' : 'rgba(255,255,255,0.85)';

            return (
              <button
                key={square}
                type="button"
                onClick={() => onSquareClick(square)}
                aria-label={`Casilla ${square}${piece ? ` con pieza` : ''}`}
                className="relative w-full h-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:z-10 transition-colors duration-150 cursor-pointer select-none"
                style={{ backgroundColor: bg }}
              >
                {/* Hint ring */}
                {isHint && (
                  <span
                    className="absolute inset-1 rounded-lg border-2 border-indigo-600 pointer-events-none"
                    aria-hidden="true"
                  />
                )}

                {/* Coordinates */}
                {showRankLabel && (
                  <span
                    className="absolute top-0.5 left-1 text-[10px] sm:text-xs font-mono-num font-semibold pointer-events-none leading-none"
                    style={{ color: coordColor }}
                  >
                    {rank}
                  </span>
                )}
                {showFileLabel && (
                  <span
                    className="absolute bottom-0.5 right-1 text-[10px] sm:text-xs font-mono-num font-semibold pointer-events-none leading-none"
                    style={{ color: coordColor }}
                  >
                    {file}
                  </span>
                )}

                {/* Star target for Stage 1 lessons */}
                {hasStar && !piece && (
                  <span className="flex items-center justify-center pointer-events-none">
                    <Star className="w-6 h-6 sm:w-8 sm:h-8 text-amber-500 fill-amber-400 drop-shadow-sm" />
                  </span>
                )}

                {/* Chess Piece */}
                {piece && (
                  <div
                    className={`w-[84%] h-[84%] transition-transform duration-150 ${
                      isSelected ? '-translate-y-1 scale-105' : 'hover:scale-105'
                    }`}
                  >
                    <ChessPieceSVG
                      type={piece.type}
                      color={piece.color}
                      pieceSet={pieceSet}
                      pieceStyle={pieceStyle}
                    />
                  </div>
                )}

                {/* Legal Move Indicators */}
                {isLegal && !piece && (
                  <span
                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full pointer-events-none ${
                      hasStar ? 'bg-amber-500/70 ring-4 ring-amber-300/60' : 'bg-emerald-700/45'
                    }`}
                    aria-hidden="true"
                  />
                )}
                {isLegal && piece && (
                  <span
                    className="absolute inset-1 rounded-full border-[3px] border-emerald-600/80 pointer-events-none"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};
