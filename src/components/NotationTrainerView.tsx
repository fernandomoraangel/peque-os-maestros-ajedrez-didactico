import React, { useMemo, useState } from 'react';
import { Chess, Square } from 'chess.js';
import { Compass, RefreshCw } from 'lucide-react';
import { fenToPieceMap } from '../engine/chessAI';
import { BoardThemeId, PieceSetId, PieceStyleMode, ViewMode } from '../types/chess';
import { soundManager } from '../utils/sound';
import { ChessBoard2D } from './ChessBoard2D';
import { ChessBoard3D } from './ChessBoard3D';
import { CloudPieceInfo, PieceIdentityCloud } from './PieceIdentityCloud';

interface NotationTrainerViewProps {
  pieceSet: PieceSetId;
  pieceStyle?: PieceStyleMode;
  boardTheme: BoardThemeId;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  notationScore: number;
  onScorePoint: () => void;
}

interface MoveChallenge {
  id: string;
  fen: string;
  spanishNotation: string;
  internationalNotation: string;
  from: string;
  to: string;
  explanation: string;
}

const MOVE_CHALLENGES: MoveChallenge[] = [
  {
    id: 'm1',
    fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    spanishNotation: 'e4',
    internationalNotation: 'e4',
    from: 'e2',
    to: 'e4',
    explanation: 'Cuando no hay letra mayúscula al principio, ¡mueve un Peón! Lleva el peón a e4.',
  },
  {
    id: 'm2',
    fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
    spanishNotation: 'Cf3',
    internationalNotation: 'Nf3',
    from: 'g1',
    to: 'f3',
    explanation: 'C significa Caballo (en inglés N de Knight). Llévalo hasta f3.',
  },
  {
    id: 'm3',
    fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
    spanishNotation: 'Ac4',
    internationalNotation: 'Bc4',
    from: 'f1',
    to: 'c4',
    explanation: 'A significa Alfil (en inglés B de Bishop). Llévalo a c4.',
  },
  {
    id: 'm4',
    fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
    spanishNotation: 'O-O',
    internationalNotation: 'O-O',
    from: 'e1',
    to: 'g1',
    explanation: 'O-O significa Enroque Corto: mueve el Rey dos casillas hacia g1.',
  },
  {
    id: 'm5',
    fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 3 4',
    spanishNotation: 'd3',
    internationalNotation: 'd3',
    from: 'd2',
    to: 'd3',
    explanation: 'Sin letra mayúscula = Peón. Mueve el peón de d2 a d3 para defender e4.',
  },
];

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['1', '2', '3', '4', '5', '6', '7', '8'];

function randomSquare(): string {
  return `${FILES[Math.floor(Math.random() * 8)]}${RANKS[Math.floor(Math.random() * 8)]}`;
}

export const NotationTrainerView: React.FC<NotationTrainerViewProps> = ({
  pieceSet,
  pieceStyle = 'illustrated',
  boardTheme,
  viewMode,
  onChangeViewMode,
  notationScore,
  onScorePoint,
}) => {
  const [mode, setMode] = useState<'squares' | 'moves'>('squares');
  const [showCoordsOnBoard, setShowCoordsOnBoard] = useState(true);

  // Mode 1: Find the square
  const [targetSquare, setTargetSquare] = useState<string>(() => 'e4');
  const [squareFeedback, setSquareFeedback] = useState<string>(
    'Busca primero la letra abajo (columna) y sube hasta el número (fila).'
  );

  // Mode 2: Read algebraic move
  const [challengeIdx, setChallengeIdx] = useState(0);
  const challenge = MOVE_CHALLENGES[challengeIdx];
  const [selectedSq, setSelectedSq] = useState<string | null>(null);
  const [cloudPiece, setCloudPiece] = useState<CloudPieceInfo | null>(null);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);
  const [moveFeedback, setMoveFeedback] = useState<string>(challenge.explanation);
  const [challengeSolved, setChallengeSolved] = useState(false);

  const boardMap = useMemo(() => {
    if (mode === 'squares') {
      return {};
    }
    const c = new Chess(challenge.fen);
    if (challengeSolved) {
      c.move({ from: challenge.from as Square, to: challenge.to as Square, promotion: 'q' });
    }
    return fenToPieceMap(c.fen());
  }, [mode, challenge, challengeSolved]);

  const legalTargets = useMemo<string[]>(() => {
    if (mode !== 'moves' || !selectedSq || challengeSolved) return [];
    const c = new Chess(challenge.fen);
    return c.moves({ square: selectedSq as Square, verbose: true }).map((m) => m.to);
  }, [mode, selectedSq, challenge, challengeSolved]);

  const handleSquareClick = (sq: string) => {
    if (mode === 'squares') {
      if (sq === targetSquare) {
        soundManager.playStar();
        onScorePoint();
        const next = randomSquare();
        setSquareFeedback(`¡Exacto! Tocaste ${sq}. Ahora encuentra la casilla ${next}.`);
        setTargetSquare(next);
      } else {
        soundManager.playGentleTryAgain();
        setSquareFeedback(
          `Esa casilla es ${sq} (columna ${sq[0]}, fila ${sq[1]}). ¡Intenta buscar ${targetSquare}!`
        );
      }
      return;
    }

    // Mode 2: Read the algebraic move
    if (challengeSolved) return;

    if (selectedSq && legalTargets.includes(sq)) {
      const movingPiece = boardMap[selectedSq];
      if (movingPiece) {
        setCloudPiece({ type: movingPiece.type, color: movingPiece.color, square: sq });
      }
      if (selectedSq === challenge.from && sq === challenge.to) {
        soundManager.playCelebration();
        onScorePoint();
        setLastMove({ from: selectedSq, to: sq });
        setSelectedSq(null);
        setChallengeSolved(true);
        setMoveFeedback(`¡Correcto! Así se lee y juega "${challenge.spanishNotation}".`);
      } else {
        soundManager.playGentleTryAgain();
        setSelectedSq(null);
        setMoveFeedback(
          `Moviste a ${sq}, pero la jugada escrita es "${challenge.spanishNotation}". ${challenge.explanation}`
        );
      }
      return;
    }

    const piece = boardMap[sq];
    if (piece && piece.color === 'w') {
      const nextSq = sq === selectedSq ? null : sq;
      setSelectedSq(nextSq);
      setCloudPiece(nextSq ? { type: piece.type, color: piece.color, square: sq } : null);
    } else if (piece) {
      setSelectedSq(null);
      setCloudPiece({ type: piece.type, color: piece.color, square: sq });
    } else {
      setSelectedSq(null);
      setCloudPiece(null);
    }
  };

  const nextMoveChallenge = () => {
    const nextIdx = (challengeIdx + 1) % MOVE_CHALLENGES.length;
    setChallengeIdx(nextIdx);
    setSelectedSq(null);
    setCloudPiece(null);
    setLastMove(null);
    setChallengeSolved(false);
    setMoveFeedback(MOVE_CHALLENGES[nextIdx].explanation);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Taller de Notación Algebraica
          </h2>
          <p className="mt-1 text-sm sm:text-base text-slate-600">
            Aprende el idioma universal del ajedrez para anotar partidas y leer libros en tus clases formales.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl">
          <button
            type="button"
            onClick={() => {
              setMode('squares');
              setCloudPiece(null);
            }}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'squares' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            1. Encontrar Casillas
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('moves');
              setCloudPiece(null);
            }}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'moves' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            2. Leer Jugadas
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={showCoordsOnBoard}
                onChange={(e) => setShowCoordsOnBoard(e.target.checked)}
                className="w-4 h-4 accent-indigo-600"
              />
              Mostrar letras y números guía (desactívalo para reto avanzado)
            </label>

            <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg">
              <button
                type="button"
                onClick={() => onChangeViewMode('2d')}
                className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                  viewMode === '2d' ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                2D
              </button>
              <button
                type="button"
                onClick={() => onChangeViewMode('3d')}
                className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                  viewMode === '3d' ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                3D
              </button>
            </div>
          </div>

          {mode === 'moves' && (
            <PieceIdentityCloud
              piece={cloudPiece}
              pieceSet={pieceSet}
              onDismiss={() => setCloudPiece(null)}
            />
          )}

          {viewMode === '2d' ? (
            <ChessBoard2D
              boardMap={boardMap}
              pieceSet={pieceSet}
              pieceStyle={pieceStyle}
              boardTheme={boardTheme}
              selectedSquare={selectedSq}
              legalTargets={legalTargets}
              lastMove={lastMove}
              orientation="w"
              showCoordinates={showCoordsOnBoard}
              onSquareClick={handleSquareClick}
            />
          ) : (
            <ChessBoard3D
              boardMap={boardMap}
              pieceSet={pieceSet}
              pieceStyle={pieceStyle}
              boardTheme={boardTheme}
              selectedSquare={selectedSq}
              legalTargets={legalTargets}
              lastMove={lastMove}
              orientation="w"
              showCoordinates={showCoordsOnBoard}
              onSquareClick={handleSquareClick}
            />
          )}
        </div>

        <div className="lg:col-span-5 space-y-5">
          {/* Active Challenge Card */}
          <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-indigo-600" />
                {mode === 'squares' ? 'Entrenamiento de coordenadas' : 'Lectura de jugadas'}
              </span>
              <span className="font-mono-num text-slate-700 font-semibold">
                Aciertos: {notationScore}
              </span>
            </div>

            {mode === 'squares' ? (
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-slate-600">Toca en el tablero la casilla:</div>
                  <div className="mt-2 inline-flex items-center justify-center rounded-2xl bg-indigo-50 border border-indigo-200 px-6 py-3 font-mono-num text-4xl font-bold text-indigo-700">
                    {targetSquare}
                  </div>
                </div>
                <p className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                  {squareFeedback}
                </p>
                <button
                  type="button"
                  onClick={() => setTargetSquare(randomSquare())}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Cambiar casilla
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-slate-600">Lee y realiza en el tablero la jugada:</div>
                  <div className="mt-2 flex items-baseline gap-4">
                    <div className="inline-flex items-center justify-center rounded-2xl bg-indigo-50 border border-indigo-200 px-6 py-3 font-mono-num text-3xl font-bold text-indigo-700">
                      {challenge.spanishNotation}
                    </div>
                    <div className="text-xs text-slate-500">
                      En libros en inglés: <span className="font-mono-num font-semibold text-slate-700">{challenge.internationalNotation}</span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                  {moveFeedback}
                </p>

                {challengeSolved && (
                  <button
                    type="button"
                    onClick={nextMoveChallenge}
                    className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors cursor-pointer"
                  >
                    Siguiente jugada
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Reference Guide for Formal Classes */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
            <h3 className="text-base font-bold text-slate-900">
              Diccionario para tus clases formales
            </h3>
            <p className="text-xs text-slate-600">
              Cada pieza se escribe con su inicial en mayúscula. El peón es el único que no lleva letra.
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { es: 'R', en: 'K', name: 'Rey' },
                { es: 'D', en: 'Q', name: 'Dama' },
                { es: 'T', en: 'R', name: 'Torre' },
                { es: 'A', en: 'B', name: 'Alfil' },
                { es: 'C', en: 'N', name: 'Caballo' },
                { es: 'x / +', en: 'O-O', name: 'Captura / Jaque / Enroque' },
              ].map((row) => (
                <div
                  key={row.name}
                  className="flex items-center justify-between rounded-lg bg-slate-50 border border-slate-200 px-3 py-2"
                >
                  <span className="font-semibold text-slate-900">{row.name}</span>
                  <span className="font-mono-num font-bold text-indigo-700">
                    {row.es} <span className="text-slate-400 font-normal">({row.en})</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
