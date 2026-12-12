import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Chess, Square } from 'chess.js';
import {
  Bot,
  GraduationCap,
  Handshake,
  Heart,
  Lightbulb,
  Package,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Undo2,
  Users,
} from 'lucide-react';
import { MOTIVATIONAL_MESSAGES, PIECE_SETS } from '../data/curriculum';
import { getTierForPiece, PHONETIC_GROUPS } from '../data/educationalChallenges';
import {
  chooseBotMove,
  describeMoveFriendly,
  fenToPieceMap,
  FriendlyHint,
  getFriendlyHint,
  toSpanishSan,
} from '../engine/chessAI';
import {
  BoardThemeId,
  BotLevel,
  MoveRecord,
  PieceColor,
  PieceSetId,
  PieceStyleMode,
  PieceType,
  PlayOpponent,
  UndoChallengeConfig,
  ViewMode,
} from '../types/chess';
import { soundManager } from '../utils/sound';
import { ChessBoard2D } from './ChessBoard2D';
import { ChessBoard3D } from './ChessBoard3D';
import { ChessPieceSVG } from './ChessPieceSVG';
import { ParentChallengeSettingsModal } from './ParentChallengeSettingsModal';
import { CloudPieceInfo, PieceIdentityCloud } from './PieceIdentityCloud';
import { UndoChallengeModal } from './UndoChallengeModal';
import { AIAdvice } from './AIAdvice';

interface PlayViewProps {
  pieceSet: PieceSetId;
  pieceStyle: PieceStyleMode;
  boardTheme: BoardThemeId;
  showCoordinates: boolean;
  showAlgebraicHints: boolean;
  viewMode: ViewMode;
  gamesPlayed: number;
  undoChallengeConfig: UndoChallengeConfig;
  onChangeViewMode: (mode: ViewMode) => void;
  onChangePieceSet: (setId: PieceSetId) => void;
  onChangePieceStyle: (style: PieceStyleMode) => void;
  onToggleAlgebraicHints: (val: boolean) => void;
  onChangeUndoChallengeConfig: (next: UndoChallengeConfig) => void;
  onRecordMove: () => void;
  onRecordHandshake: () => void;
  onGameFinished: () => void;
  onGoToNotation: () => void;
  /** "Solo tablero": hide every panel so the board fills the screen. */
  focusMode: boolean;
  showCoach: boolean;
  onToggleCoach: (val: boolean) => void;
  showCaptured: boolean;
  onToggleCaptured: (val: boolean) => void;
}

const BOT_PROFILES: Record<BotLevel, { name: string; subtitle: string }> = {
  1: { name: 'Lúa Exploradora', subtitle: 'Nivel 1 · Suave y amigable' },
  2: { name: 'Mateo Estratega', subtitle: 'Nivel 2 · Equilibrado' },
  3: { name: 'Profesor Búho', subtitle: 'Nivel 3 · Reto de club' },
};

export const PlayView: React.FC<PlayViewProps> = ({
  pieceSet,
  pieceStyle,
  boardTheme,
  showCoordinates,
  showAlgebraicHints,
  viewMode,
  gamesPlayed,
  undoChallengeConfig,
  onChangeViewMode,
  onChangePieceSet,
  onChangePieceStyle,
  onToggleAlgebraicHints,
  onChangeUndoChallengeConfig,
  onRecordMove,
  onRecordHandshake,
  onGameFinished,
  onGoToNotation,
  focusMode,
  showCoach,
  onToggleCoach,
  showCaptured,
  onToggleCaptured,
}) => {
  const chessRef = useRef<Chess>(new Chess());
  const botTimerRef = useRef<number | null>(null);

  const [fen, setFen] = useState<string>(() => chessRef.current.fen());
  const [opponent, setOpponent] = useState<PlayOpponent>('bot');
  const [botLevel, setBotLevel] = useState<BotLevel>(1);
  const [playerColor, setPlayerColor] = useState<PieceColor>('w');
  const [autoFlipParent, setAutoFlipParent] = useState<boolean>(false);

  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [cloudPiece, setCloudPiece] = useState<CloudPieceInfo | null>(null);
  const [lastMove, setLastMove] = useState<{ from: string; to: string; piece?: PieceType } | null>(null);
  const [moveHistory, setMoveHistory] = useState<MoveRecord[]>([]);
  const [coachMessage, setCoachMessage] = useState<string>(
    '¡Hola! Saluda con una sonrisa y elige una pieza para comenzar la aventura.'
  );
  const [activeHint, setActiveHint] = useState<FriendlyHint | null>(null);
  const [botThinking, setBotThinking] = useState(false);

  // Pending pawn promotion
  const [pendingPromotion, setPendingPromotion] = useState<{ from: string; to: string } | null>(null);

  // Educational Undo-Challenge & Parent Settings modals
  const [showUndoChallenge, setShowUndoChallenge] = useState(false);
  const [showParentSettings, setShowParentSettings] = useState(false);

  // Game Over Modal state
  const [gameOverInfo, setGameOverInfo] = useState<{
    outcome: 'win' | 'loss' | 'draw';
    title: string;
    message: string;
  } | null>(null);
  const gameRecordedRef = useRef(false);

  const chess = chessRef.current;
  const turn = chess.turn();
  const boardMap = useMemo(() => fenToPieceMap(fen), [fen]);

  const orientation: PieceColor = useMemo(() => {
    if (opponent === 'bot') return playerColor;
    return autoFlipParent ? turn : 'w';
  }, [opponent, playerColor, autoFlipParent, turn]);

  const legalTargets = useMemo<string[]>(() => {
    if (!selectedSquare || gameOverInfo || botThinking) return [];
    const moves = chess.moves({ square: selectedSquare as Square, verbose: true });
    return moves.map((m) => m.to);
  }, [selectedSquare, fen, gameOverInfo, botThinking]);

  const checkSquare = useMemo(() => {
    if (!chess.inCheck()) return null;
    for (const [sq, p] of Object.entries(boardMap)) {
      if (p.type === 'k' && p.color === turn) return sq;
    }
    return null;
  }, [boardMap, turn, fen]);

  // Captured pieces summary
  const capturedPieces = useMemo(() => {
    const byWhite: PieceType[] = [];
    const byBlack: PieceType[] = [];
    for (const m of moveHistory) {
      if (m.captured) {
        if (m.color === 'w') byWhite.push(m.captured);
        else byBlack.push(m.captured);
      }
    }
    return { byWhite, byBlack };
  }, [moveHistory]);

  // Detect if the most recent opponent move captured a piece (eligible for Rescue Undo challenge)
  const rescuableLoss = useMemo<{ type: PieceType; color: PieceColor } | null>(() => {
    if (moveHistory.length === 0 || gameOverInfo || botThinking) return null;
    const last = moveHistory[moveHistory.length - 1];
    if (!last.captured) return null;
    if (opponent === 'bot' && last.color === playerColor) return null;
    const capturedColor: PieceColor = last.color === 'w' ? 'b' : 'w';
    return { type: last.captured, color: capturedColor };
  }, [moveHistory, gameOverInfo, botThinking, opponent, playerColor]);

  const evaluateGameEnd = (c: Chess) => {
    if (!c.isGameOver()) return;
    if (!gameRecordedRef.current) {
      gameRecordedRef.current = true;
      onGameFinished();
    }

    if (c.isCheckmate()) {
      const winnerColor: PieceColor = c.turn() === 'w' ? 'b' : 'w';
      const isChildWin = opponent === 'parent' || winnerColor === playerColor;

      if (opponent === 'parent') {
        const winnerName = winnerColor === 'w' ? 'Blancas' : 'Negras';
        const pool = MOTIVATIONAL_MESSAGES.win;
        setGameOverInfo({
          outcome: 'win',
          title: `¡Jaque Mate de las ${winnerName}!`,
          message: `¡Qué gran partida compartida! ${pool[Math.floor(Math.random() * pool.length)]}`,
        });
      } else if (isChildWin) {
        const pool = MOTIVATIONAL_MESSAGES.win;
        setGameOverInfo({
          outcome: 'win',
          title: '¡Lograste Jaque Mate!',
          message: pool[Math.floor(Math.random() * pool.length)],
        });
      } else {
        const pool = MOTIVATIONAL_MESSAGES.loss;
        setGameOverInfo({
          outcome: 'loss',
          title: '¡Gran partida, pequeño maestro!',
          message: pool[Math.floor(Math.random() * pool.length)],
        });
      }
      soundManager.playCelebration();
      return;
    }

    const pool = MOTIVATIONAL_MESSAGES.draw;
    setGameOverInfo({
      outcome: 'draw',
      title: c.isStalemate() ? '¡Tablas por Ahogado!' : '¡Empate Amistoso!',
      message: pool[Math.floor(Math.random() * pool.length)],
    });
    soundManager.playStar();
  };

  const executeMove = (from: string, to: string, promotion: PieceType = 'q') => {
    const c = chessRef.current;
    const moveRes = c.move({
      from: from as Square,
      to: to as Square,
      promotion,
    });
    if (!moveRes) return false;

    const record: MoveRecord = {
      san: moveRes.san,
      spanishSan: toSpanishSan(moveRes.san),
      from: moveRes.from,
      to: moveRes.to,
      piece: moveRes.piece,
      color: moveRes.color,
      captured: moveRes.captured,
      friendlyText: describeMoveFriendly(moveRes),
      moveNumber: Math.ceil((moveHistory.length + 1) / 2),
    };

    setFen(c.fen());
    setLastMove({ from: moveRes.from, to: moveRes.to, piece: moveRes.piece });
    setSelectedSquare(null);
    setActiveHint(null);
    setMoveHistory((prev) => [...prev, record]);
    onRecordMove();

    if (c.inCheck()) {
      soundManager.playCheck();
      setCoachMessage(`¡Jaque! ${record.friendlyText} El Rey debe protegerse.`);
    } else if (moveRes.captured) {
      soundManager.playCapture();
      setCoachMessage(record.friendlyText);
    } else {
      soundManager.playMove();
      setCoachMessage(record.friendlyText);
    }

    evaluateGameEnd(c);
    return true;
  };

  // Bot turn scheduler
  useEffect(() => {
    if (botTimerRef.current) {
      clearTimeout(botTimerRef.current);
      botTimerRef.current = null;
    }

    const c = chessRef.current;
    if (opponent !== 'bot' || c.isGameOver() || c.turn() === playerColor) {
      setBotThinking(false);
      return;
    }

    setBotThinking(true);
    botTimerRef.current = window.setTimeout(() => {
      const botMove = chooseBotMove(c.fen(), botLevel);
      if (botMove) {
        executeMove(botMove.from, botMove.to, (botMove.promotion as PieceType) || 'q');
      }
      setBotThinking(false);
    }, 750);

    return () => {
      if (botTimerRef.current) clearTimeout(botTimerRef.current);
    };
  }, [fen, opponent, botLevel, playerColor]);

  const handleSquareClick = (sq: string) => {
    if (gameOverInfo || botThinking || pendingPromotion) return;
    if (opponent === 'bot' && chess.turn() !== playerColor) return;

    // 1. If already selected and sq is legal target
    if (selectedSquare && legalTargets.includes(sq)) {
      const movingPiece = boardMap[selectedSquare];
      const isPawnPromo =
        movingPiece?.type === 'p' &&
        ((movingPiece.color === 'w' && sq[1] === '8') ||
          (movingPiece.color === 'b' && sq[1] === '1'));

      if (isPawnPromo) {
        setPendingPromotion({ from: selectedSquare, to: sq });
        return;
      }

      if (movingPiece) {
        setCloudPiece({ type: movingPiece.type, color: movingPiece.color, square: sq });
      }
      executeMove(selectedSquare, sq);
      return;
    }

    // 2. Select piece of current turn
    const clicked = boardMap[sq];
    if (clicked && clicked.color === chess.turn()) {
      const nextSq = sq === selectedSquare ? null : sq;
      setSelectedSquare(nextSq);
      setCloudPiece(nextSq ? { type: clicked.type, color: clicked.color, square: sq } : null);
    } else if (clicked) {
      setSelectedSquare(null);
      setCloudPiece({ type: clicked.type, color: clicked.color, square: sq });
    } else {
      setSelectedSquare(null);
      setCloudPiece(null);
    }
  };

  const resetGame = (newColor?: PieceColor) => {
    if (botTimerRef.current) clearTimeout(botTimerRef.current);
    chessRef.current = new Chess();
    gameRecordedRef.current = false;
    if (newColor) setPlayerColor(newColor);
    setFen(chessRef.current.fen());
    setSelectedSquare(null);
    setCloudPiece(null);
    setLastMove(null);
    setMoveHistory([]);
    setActiveHint(null);
    setGameOverInfo(null);
    setShowUndoChallenge(false);
    setBotThinking(false);
    setCoachMessage('¡Nueva partida lista! Respira profundo, diviértete y disfruta cada jugada.');
  };

  const executeUndo = () => {
    if (botThinking || moveHistory.length === 0 || gameOverInfo) return;
    const c = chessRef.current;
    const stepsToUndo = opponent === 'bot' && c.turn() === playerColor && moveHistory.length >= 2 ? 2 : 1;
    for (let i = 0; i < stepsToUndo; i++) {
      c.undo();
    }
    setFen(c.fen());
    setMoveHistory((prev) => prev.slice(0, Math.max(0, prev.length - stepsToUndo)));
    setSelectedSquare(null);
    setCloudPiece(null);
    setLastMove(null);
    setActiveHint(null);
    setCoachMessage('¡Rescate completado! Volvimos atrás para cuidar mejor esa ficha.');
  };

  const handleUndo = () => {
    if (botThinking || moveHistory.length === 0 || gameOverInfo) return;
    if (undoChallengeConfig.enabled) {
      if (!rescuableLoss) return;
      setShowUndoChallenge(true);
      return;
    }
    executeUndo();
  };

  const handleHint = () => {
    if (botThinking || gameOverInfo) return;
    const hint = getFriendlyHint(chessRef.current.fen());
    if (hint) {
      setActiveHint(hint);
      setSelectedSquare(hint.from);
      const hp = boardMap[hint.from];
      if (hp) {
        setCloudPiece({ type: hp.type, color: hp.color, square: hint.from });
      }
      setCoachMessage(
        showAlgebraicHints
          ? `Pista (${hint.spanishSan}): ${hint.reason}`
          : `Pista amiga: ${hint.reason}`
      );
      // The hint text lives in the coach corner: open it so the explanation is visible
      if (!showCoach) onToggleCoach(true);
      soundManager.playStar();
    }
  };

  const handleHandshake = () => {
    soundManager.playStar();
    onRecordHandshake();
    const pool = MOTIVATIONAL_MESSAGES.handshake;
    setCoachMessage(pool[Math.floor(Math.random() * pool.length)]);
  };

  // Group move history into move pairs for clean notation table
  const movePairs = useMemo(() => {
    const pairs: Array<{ num: number; w?: MoveRecord; b?: MoveRecord }> = [];
    for (let i = 0; i < moveHistory.length; i += 2) {
      pairs.push({
        num: i / 2 + 1,
        w: moveHistory[i],
        b: moveHistory[i + 1],
      });
    }
    return pairs;
  }, [moveHistory]);

  const capturedPanel = (
    <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
      <div className="text-xs font-bold text-slate-700">Piezas que descansan fuera del tablero</div>
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 min-h-[48px]">
          <div className="text-[11px] text-slate-500 mb-1">Equipo Blanco</div>
          <div className="flex flex-wrap gap-1">
            {capturedPieces.byWhite.length === 0 ? (
              <span className="text-slate-400">Ninguna aún</span>
            ) : (
              capturedPieces.byWhite.map((pt, i) => (
                <div key={i} className="w-6 h-6">
                  <ChessPieceSVG type={pt} color="b" pieceSet={pieceSet} pieceStyle={pieceStyle} />
                </div>
              ))
            )}
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 min-h-[48px]">
          <div className="text-[11px] text-slate-500 mb-1">Equipo Negro</div>
          <div className="flex flex-wrap gap-1">
            {capturedPieces.byBlack.length === 0 ? (
              <span className="text-slate-400">Ninguna aún</span>
            ) : (
              capturedPieces.byBlack.map((pt, i) => (
                <div key={i} className="w-6 h-6">
                  <ChessPieceSVG type={pt} color="w" pieceSet={pieceSet} pieceStyle={pieceStyle} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={focusMode ? '' : 'space-y-5'}>
      {/* Workspace Setup Bar */}
      {!focusMode && (
      <div className="rounded-2xl bg-white border border-slate-200 p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        {/* Opponent Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setOpponent('bot');
                resetGame();
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                opponent === 'bot' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Bot className="w-4 h-4 text-emerald-700" />
              Contra la Máquina
            </button>
            <button
              type="button"
              onClick={() => {
                setOpponent('parent');
                resetGame();
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                opponent === 'parent' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Users className="w-4 h-4 text-amber-600" />
              Con Mamá / Papá
            </button>
          </div>

          {opponent === 'bot' && (
            <div className="flex items-center gap-2">
              <select
                aria-label="Nivel del bot"
                value={botLevel}
                onChange={(e) => setBotLevel(Number(e.target.value) as BotLevel)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-800 cursor-pointer"
              >
                <option value={1}>Lúa (Suave)</option>
                <option value={2}>Mateo (Medio)</option>
                <option value={3}>Profesor Búho (Club)</option>
              </select>

              <button
                type="button"
                onClick={() => resetGame(playerColor === 'w' ? 'b' : 'w')}
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Jugar con {playerColor === 'w' ? 'Blancas' : 'Negras'}
              </button>
            </div>
          )}

          {opponent === 'parent' && (
            <label className="inline-flex items-center gap-2 px-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={autoFlipParent}
                onChange={(e) => setAutoFlipParent(e.target.checked)}
                className="w-4 h-4 accent-emerald-700"
              />
              Girar tablero en cada turno
            </label>
          )}
        </div>

        {/* Piece Set Quick Picker, Style Switch & 2D/3D Switch */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Set de figuras"
            value={pieceSet}
            onChange={(e) => onChangePieceSet(e.target.value as PieceSetId)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-800 cursor-pointer"
          >
            {PIECE_SETS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.category})
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            <button
              type="button"
              onClick={() => onChangePieceStyle('illustrated')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                pieceStyle === 'illustrated' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ilustrada
            </button>
            <button
              type="button"
              onClick={() => onChangePieceStyle('realistic')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                pieceStyle === 'realistic' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Realista
            </button>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            <button
              type="button"
              onClick={() => onChangeViewMode('2d')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === '2d' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Modo 2D
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode('3d')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === '3d' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Modo 3D (Caminan)
            </button>
          </div>
        </div>
      </div>
      )}

      {/* Main Arena Grid */}
      <div
        className={
          focusMode ? 'w-full' : 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
        }
      >
        {/* Left/Center Board Column */}
        <div className={focusMode ? 'w-full' : 'lg:col-span-7 space-y-3'}>
          {/* Turn Banner */}
          {!focusMode && (
          <div className="flex items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-2.5">
              <span
                className={`w-4 h-4 rounded-full border border-slate-300 ${
                  turn === 'w' ? 'bg-white' : 'bg-slate-800'
                }`}
              />
              <span className="text-sm sm:text-base font-bold text-slate-900">
                {botThinking
                  ? `${BOT_PROFILES[botLevel].name} está pensando su jugada...`
                  : `Turno de las ${turn === 'w' ? 'Blancas' : 'Negras'}`}
              </span>
              {chess.inCheck() && !chess.isCheckmate() && (
                <span className="text-xs font-bold text-red-700">· ¡Jaque!</span>
              )}
            </div>

            <button
              type="button"
              onClick={handleHandshake}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 border border-amber-200 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Handshake className="w-4 h-4 text-amber-600" />
              ¡Buena partida!
            </button>
          </div>
          )}

          {!focusMode && (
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
              selectedSquare={selectedSquare}
              legalTargets={legalTargets}
              lastMove={lastMove}
              hintMove={activeHint ? { from: activeHint.from, to: activeHint.to } : null}
              checkSquare={checkSquare}
              orientation={orientation}
              showCoordinates={showCoordinates}
              onSquareClick={handleSquareClick}
              sizeClassName={
                focusMode ? 'w-full max-w-[calc(100dvh-1rem)]' : undefined
              }
            />
          ) : (
            <ChessBoard3D
              boardMap={boardMap}
              pieceSet={pieceSet}
              pieceStyle={pieceStyle}
              boardTheme={boardTheme}
              selectedSquare={selectedSquare}
              legalTargets={legalTargets}
              lastMove={lastMove}
              hintMove={activeHint ? { from: activeHint.from, to: activeHint.to } : null}
              checkSquare={checkSquare}
              orientation={orientation}
              showCoordinates={showCoordinates}
              onSquareClick={handleSquareClick}
              heightClassName={focusMode ? 'h-[calc(100dvh-1rem)]' : undefined}
            />
          )}

          {/* Floating captured-pieces window while in "solo tablero" */}
          {focusMode && (
            <div className="fixed bottom-4 left-4 z-40 flex flex-col items-start gap-2 max-w-[calc(100vw-12rem)]">
              {showCaptured && <div className="w-72 max-w-full shadow-lg rounded-2xl">{capturedPanel}</div>}
              <button
                type="button"
                onClick={() => onToggleCaptured(!showCaptured)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900/90 px-3 py-2 text-xs font-semibold text-white shadow-lg hover:bg-slate-800 cursor-pointer"
              >
                <Package className="w-4 h-4" />
                {showCaptured ? 'Ocultar capturadas' : 'Piezas capturadas'}
              </button>
            </div>
          )}

          {/* Action Toolbar Below Board */}
          {!focusMode && (
          <>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleHint}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <Lightbulb className="w-4 h-4 text-amber-500" />
                Pista Amiga
              </button>
              <button
                type="button"
                onClick={handleUndo}
                disabled={
                  moveHistory.length === 0 ||
                  botThinking ||
                  (undoChallengeConfig.enabled && !rescuableLoss)
                }
                title={
                  undoChallengeConfig.enabled && !rescuableLoss
                    ? 'Se activa al perder una ficha para responder el reto'
                    : undefined
                }
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                  undoChallengeConfig.enabled && rescuableLoss
                    ? 'border-amber-400 bg-amber-50 text-amber-950 hover:bg-amber-100 ring-2 ring-amber-300/60'
                    : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                <Undo2 className="w-4 h-4 text-slate-600" />
                {undoChallengeConfig.enabled
                  ? rescuableLoss
                    ? `Rescatar ${getTierForPiece(rescuableLoss.type).pieceName} (Reto)`
                    : 'Deshacer (al perder ficha)'
                  : 'Deshacer'}
              </button>
            </div>

            <button
              type="button"
              onClick={() => resetGame()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-slate-600" />
              Nueva Partida
            </button>
          </div>

          {/* Rescue Mode Control Strip */}
          <div className="rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <label className="inline-flex items-center gap-2 font-semibold text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={undoChallengeConfig.enabled}
                onChange={(e) =>
                  onChangeUndoChallengeConfig({
                    ...undoChallengeConfig,
                    enabled: e.target.checked,
                  })
                }
                className="w-4 h-4 accent-emerald-700 cursor-pointer"
              />
              <GraduationCap className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>Modo Rescate con Reto al perder ficha</span>
              {undoChallengeConfig.enabled && (
                <span className="text-[11px] font-medium text-emerald-800">
                  · {PHONETIC_GROUPS[undoChallengeConfig.phoneticGroup].name}
                </span>
              )}
            </label>

            <button
              type="button"
              onClick={() => setShowParentSettings(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-600" />
              Elegir sílabas y vocabulario (Papás)
            </button>
          </div>
          </>
          )}
        </div>

        {/* Right Companion & Notation Column */}
        {!focusMode && (
        <div className="lg:col-span-5 space-y-4">
          {/* Panel visibility toggles */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleCoach(!showCoach)}
              aria-pressed={showCoach}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                showCoach
                  ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Heart className="w-3.5 h-3.5 text-rose-500" />
              {showCoach ? 'Ocultar entrenador' : 'Rincón del Entrenador'}
            </button>
            <button
              type="button"
              onClick={() => onToggleCaptured(!showCaptured)}
              aria-pressed={showCaptured}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                showCaptured
                  ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Package className="w-3.5 h-3.5 text-slate-600" />
              {showCaptured ? 'Ocultar capturadas' : 'Piezas capturadas'}
            </button>
          </div>

          {/* Coach & Motivation Box */}
          {showCoach && (
          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5 text-emerald-800 font-semibold">
                <Heart className="w-4 h-4 text-rose-500" />
                Rincón del Entrenador
              </span>
              {opponent === 'bot' && <span>{BOT_PROFILES[botLevel].subtitle}</span>}
            </div>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
              {coachMessage}
            </p>

          </div>
          )}

          {/* AI Advice (server-side OpenRouter proxy) */}
          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <AIAdvice
              position={fen}
              moveHistory={moveHistory.map((m) => m.san).join(' ')}
              level={botLevel === 1 ? 'beginner' : botLevel === 2 ? 'intermediate' : 'advanced'}
            />
          </div>

          {/* Progressive Algebraic Notation Invitation after playing a bit */}
          {!showAlgebraicHints && (moveHistory.length >= 6 || gamesPlayed >= 1) && (
            <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-indigo-950">
                <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
                ¡Siguiente paso: Notación Algebraica!
              </div>
              <p className="text-xs text-indigo-900 leading-relaxed">
                Ya estás moviendo las piezas con soltura. ¿Quieres ver cada jugada escrita en el idioma secreto del ajedrez (como <span className="font-mono-num font-bold">Cf3</span> y <span className="font-mono-num font-bold">Ac4</span>)?
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onToggleAlgebraicHints(true)}
                  className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 cursor-pointer"
                >
                  Activar notación aquí
                </button>
                <button
                  type="button"
                  onClick={onGoToNotation}
                  className="rounded-lg bg-white border border-indigo-200 px-3 py-1.5 text-xs font-semibold text-indigo-800 hover:bg-indigo-100/50 cursor-pointer"
                >
                  Ir al taller de notación
                </button>
              </div>
            </div>
          )}

          {/* Captured Pieces */}
          {showCaptured && capturedPanel}

          {/* Live Move Log (Friendly Prose + Progressive Algebraic Notation) */}
          <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">Diario de la Partida</h3>
              <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showAlgebraicHints}
                  onChange={(e) => onToggleAlgebraicHints(e.target.checked)}
                  className="w-3.5 h-3.5 accent-indigo-600"
                />
                Notación formal
              </label>
            </div>

            {moveHistory.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">
                Aquí aparecerán tus jugadas paso a paso. ¡Toca cualquier pieza blanca para empezar!
              </p>
            ) : (
              <div className="max-h-56 overflow-y-auto divide-y divide-slate-100 pr-1">
                {movePairs.map((pair) => (
                  <div key={pair.num} className="py-2 text-xs flex items-start gap-2.5">
                    <span className="font-mono-num text-slate-400 w-6 shrink-0 pt-0.5">
                      {pair.num}.
                    </span>
                    <div className="flex-1 grid grid-cols-2 gap-2">
                      {pair.w && (
                        <div className="rounded-lg bg-slate-50 px-2.5 py-1.5">
                          {showAlgebraicHints ? (
                            <span className="font-mono-num font-bold text-indigo-700 mr-1.5">
                              {pair.w.spanishSan}
                            </span>
                          ) : null}
                          <span className="text-slate-700">
                            {showAlgebraicHints ? `${pair.w.from}→${pair.w.to}` : pair.w.friendlyText}
                          </span>
                        </div>
                      )}
                      {pair.b && (
                        <div className="rounded-lg bg-slate-100/80 px-2.5 py-1.5">
                          {showAlgebraicHints ? (
                            <span className="font-mono-num font-bold text-slate-900 mr-1.5">
                              {pair.b.spanishSan}
                            </span>
                          ) : null}
                          <span className="text-slate-700">
                            {showAlgebraicHints ? `${pair.b.from}→${pair.b.to}` : pair.b.friendlyText}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        )}
      </div>

      {/* Pawn Promotion Picker Modal */}
      {pendingPromotion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white border border-slate-200 p-6 shadow-xl space-y-4 text-center">
            <h3 className="text-xl font-bold text-slate-900">¡Tu Peón llegó al final!</h3>
            <p className="text-sm text-slate-600">
              Elige en qué pieza poderosa quieres transformarlo:
            </p>
            <div className="grid grid-cols-4 gap-2">
              {(['q', 'r', 'b', 'n'] as PieceType[]).map((pt) => (
                <button
                  key={pt}
                  type="button"
                  onClick={() => {
                    const p = pendingPromotion;
                    setPendingPromotion(null);
                    executeMove(p.from, p.to, pt);
                  }}
                  className="flex flex-col items-center p-2.5 rounded-xl border border-slate-200 hover:border-emerald-600 hover:bg-emerald-50 transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12">
                    <ChessPieceSVG type={pt} color={turn} pieceSet={pieceSet} pieceStyle={pieceStyle} />
                  </div>
                  <span className="mt-1 text-xs font-semibold text-slate-800">
                    {pt === 'q' ? 'Dama' : pt === 'r' ? 'Torre' : pt === 'b' ? 'Alfil' : 'Caballo'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Motivational End-of-Game Modal */}
      {gameOverInfo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xl space-y-4">
            <div className="text-xs font-semibold text-amber-700">
              Juego Limpio · Alegría de Aprender
            </div>
            <h3 className="text-2xl font-bold text-slate-900">{gameOverInfo.title}</h3>
            <p className="text-base text-slate-700 leading-relaxed">{gameOverInfo.message}</p>

            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-950">
              Recuerda: en el ajedrez lo más valioso es pensar con calma, respetar a quien juega contigo y disfrutar el camino.
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setGameOverInfo(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Revisar tablero
              </button>
              <button
                type="button"
                onClick={() => resetGame()}
                className="rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 cursor-pointer"
              >
                Jugar otra partida
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Piece Rescue Challenge Modal */}
      {showUndoChallenge && rescuableLoss && (
        <UndoChallengeModal
          lostPieceType={rescuableLoss.type}
          lostPieceColor={rescuableLoss.color}
          pieceSet={pieceSet}
          pieceStyle={pieceStyle}
          config={undoChallengeConfig}
          onCancel={() => setShowUndoChallenge(false)}
          onSuccessUndo={() => {
            setShowUndoChallenge(false);
            executeUndo();
          }}
        />
      )}

      {/* Parent Educational Configuration Modal */}
      {showParentSettings && (
        <ParentChallengeSettingsModal
          config={undoChallengeConfig}
          onChange={onChangeUndoChallengeConfig}
          onClose={() => setShowParentSettings(false)}
        />
      )}
    </div>
  );
};
