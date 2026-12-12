import React, { useEffect, useMemo, useState } from 'react';
import { Chess, Square } from 'chess.js';
import { CheckCircle2, ChevronRight, Lightbulb, RotateCcw } from 'lucide-react';
import { LESSONS } from '../data/curriculum';
import { fenToPieceMap, getSandboxLegalTargets } from '../engine/chessAI';
import {
  BoardThemeId,
  Lesson,
  LessonStage,
  PieceColor,
  PieceSetId,
  PieceStyleMode,
  PieceType,
  ViewMode,
} from '../types/chess';
import { soundManager } from '../utils/sound';
import { ChessBoard2D } from './ChessBoard2D';
import { ChessBoard3D } from './ChessBoard3D';
import { ChessPieceSVG } from './ChessPieceSVG';
import { CloudPieceInfo, PieceIdentityCloud } from './PieceIdentityCloud';

interface AcademyViewProps {
  pieceSet: PieceSetId;
  pieceStyle?: PieceStyleMode;
  boardTheme: BoardThemeId;
  showCoordinates: boolean;
  completedLessonIds: string[];
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  onCompleteLesson: (lesson: Lesson) => void;
}

const STAGE_TITLES: Record<LessonStage, { title: string; summary: string }> = {
  1: {
    title: 'Etapa 1 · Movimientos',
    summary: 'Descubre cómo camina y salta cada pieza atrapando estrellas.',
  },
  2: {
    title: 'Etapa 2 · Mecánicas',
    summary: 'Aprende el jaque, el enroque, la coronación y tu primer jaque mate.',
  },
  3: {
    title: 'Etapa 3 · Aperturas',
    summary: 'Domina los principios de oro, la Apertura Italiana, Española y Gambito de Dama.',
  },
  4: {
    title: 'Etapa 4 · Notación',
    summary: 'Lee coordenadas y jugadas reales para llegar listo a clases formales.',
  },
};

export const AcademyView: React.FC<AcademyViewProps> = ({
  pieceSet,
  pieceStyle = 'illustrated',
  boardTheme,
  showCoordinates,
  completedLessonIds,
  viewMode,
  onChangeViewMode,
  onCompleteLesson,
}) => {
  const [activeStage, setActiveStage] = useState<LessonStage>(1);
  const stageLessons = useMemo(
    () => LESSONS.filter((l) => l.stage === activeStage),
    [activeStage]
  );

  const [activeLessonId, setActiveLessonId] = useState<string>(LESSONS[0].id);
  const activeLesson = useMemo(
    () => LESSONS.find((l) => l.id === activeLessonId) || stageLessons[0] || LESSONS[0],
    [activeLessonId, stageLessons]
  );

  const [stepIdx, setStepIdx] = useState(0);
  const currentStep = activeLesson.steps[stepIdx] || activeLesson.steps[0];

  // Board state for active step
  const [boardMap, setBoardMap] = useState<Record<string, { type: PieceType; color: PieceColor }>>({});
  const [chessInstance, setChessInstance] = useState<Chess | null>(null);
  const [remainingStars, setRemainingStars] = useState<string[]>([]);
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [cloudPiece, setCloudPiece] = useState<CloudPieceInfo | null>(null);
  const [lastMove, setLastMove] = useState<{ from: string; to: string; piece?: PieceType } | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'info' | 'success' | 'retry'; text: string } | null>(null);
  const [showTip, setShowTip] = useState(false);
  const [stepSolved, setStepSolved] = useState(false);

  const loadStep = (step: typeof currentStep) => {
    setSelectedSquare(null);
    setCloudPiece(null);
    setLastMove(null);
    setShowTip(false);
    setStepSolved(false);
    setFeedback(null);

    if (step.freeMoveMode === 'sandbox-piece' && step.customBoard) {
      setBoardMap({ ...step.customBoard });
      setChessInstance(null);
      setRemainingStars([...(step.targetSquares || [])]);
    } else if (step.fen) {
      const c = new Chess(step.fen);
      setChessInstance(c);
      setBoardMap(fenToPieceMap(step.fen));
      setRemainingStars([]);
    }
  };

  useEffect(() => {
    loadStep(currentStep);
  }, [activeLesson.id, stepIdx]);

  const selectStage = (stage: LessonStage) => {
    setActiveStage(stage);
    const first = LESSONS.find((l) => l.stage === stage);
    if (first) {
      setActiveLessonId(first.id);
      setStepIdx(0);
    }
  };

  const selectLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setStepIdx(0);
  };

  const legalTargets = useMemo(() => {
    if (!selectedSquare || stepSolved) return [];
    if (currentStep.freeMoveMode === 'sandbox-piece') {
      return getSandboxLegalTargets(boardMap, selectedSquare);
    }
    if (chessInstance) {
      const moves = chessInstance.moves({ square: selectedSquare as Square, verbose: true });
      return moves.map((m) => m.to);
    }
    return [];
  }, [selectedSquare, boardMap, chessInstance, currentStep.freeMoveMode, stepSolved]);

  const handleSquareClick = (sq: string) => {
    if (stepSolved) return;

    // 1. If a piece is already selected and sq is a legal target -> execute move!
    if (selectedSquare && legalTargets.includes(sq)) {
      if (currentStep.freeMoveMode === 'sandbox-piece') {
        const movingPiece = boardMap[selectedSquare];
        if (!movingPiece) return;

        const nextMap = { ...boardMap };
        delete nextMap[selectedSquare];
        nextMap[sq] = movingPiece;

        const hitStar = remainingStars.includes(sq);
        const nextStars = remainingStars.filter((s) => s !== sq);

        setBoardMap(nextMap);
        setLastMove({ from: selectedSquare, to: sq, piece: movingPiece.type });
        setCloudPiece({ type: movingPiece.type, color: movingPiece.color, square: sq });
        setSelectedSquare(null);
        setRemainingStars(nextStars);

        if (hitStar) {
          soundManager.playStar();
        } else {
          soundManager.playMove();
        }

        if (nextStars.length === 0) {
          setStepSolved(true);
          setFeedback({ type: 'success', text: currentStep.successMessage });
          soundManager.playCelebration();
          if (stepIdx === activeLesson.steps.length - 1) {
            onCompleteLesson(activeLesson);
          }
        } else if (hitStar) {
          setFeedback({
            type: 'info',
            text: `¡Estrella atrapada! Te queda${nextStars.length > 1 ? 'n' : ''} ${nextStars.length} por recoger.`,
          });
        }
        return;
      }

      // Standard chess-rules lesson
      if (chessInstance) {
        const isExpected = currentStep.expectedMoves?.some(
          (m) => m.from === selectedSquare && m.to === sq
        );

        if (!isExpected) {
          soundManager.playGentleTryAgain();
          setSelectedSquare(null);
          setFeedback({
            type: 'retry',
            text: '¡Buen movimiento legal! Pero en este reto buscamos una jugada específica. Revisa la pista si quieres ayuda.',
          });
          return;
        }

        const moveRes = chessInstance.move({
          from: selectedSquare as Square,
          to: sq as Square,
          promotion: 'q',
        });

        if (moveRes) {
          setBoardMap(fenToPieceMap(chessInstance.fen()));
          setLastMove({ from: selectedSquare, to: sq, piece: moveRes.piece });
          setCloudPiece({ type: moveRes.piece, color: moveRes.color, square: sq });
          setSelectedSquare(null);

          if (currentStep.opponentReply) {
            soundManager.playMove();
            const reply = currentStep.opponentReply;
            setFeedback({ type: 'info', text: 'Observa la respuesta del rival...' });
            setTimeout(() => {
              const repRes = chessInstance.move({
                from: reply.from as Square,
                to: reply.to as Square,
                promotion: 'q',
              });
              if (repRes) {
                setBoardMap(fenToPieceMap(chessInstance.fen()));
                setLastMove({ from: reply.from, to: reply.to, piece: repRes.piece });
                soundManager.playMove();
              }
              setStepSolved(true);
              setFeedback({
                type: 'success',
                text: `${reply.comment} ${currentStep.successMessage}`,
              });
              soundManager.playCelebration();
              if (stepIdx === activeLesson.steps.length - 1) {
                onCompleteLesson(activeLesson);
              }
            }, 680);
          } else {
            setStepSolved(true);
            setFeedback({ type: 'success', text: currentStep.successMessage });
            soundManager.playCelebration();
            if (stepIdx === activeLesson.steps.length - 1) {
              onCompleteLesson(activeLesson);
            }
          }
        }
        return;
      }
    }

    // 2. Otherwise select piece on sq if it belongs to White (student side)
    const clickedPiece = boardMap[sq];
    if (clickedPiece && clickedPiece.color === 'w') {
      const nextSq = sq === selectedSquare ? null : sq;
      setSelectedSquare(nextSq);
      setCloudPiece(nextSq ? { type: clickedPiece.type, color: clickedPiece.color, square: sq } : null);
    } else if (clickedPiece) {
      setSelectedSquare(null);
      setCloudPiece({ type: clickedPiece.type, color: clickedPiece.color, square: sq });
    } else {
      setSelectedSquare(null);
      setCloudPiece(null);
    }
  };

  const handleNextStepOrLesson = () => {
    if (stepIdx < activeLesson.steps.length - 1) {
      setStepIdx((i) => i + 1);
      return;
    }
    const idx = LESSONS.findIndex((l) => l.id === activeLesson.id);
    if (idx >= 0 && idx < LESSONS.length - 1) {
      const next = LESSONS[idx + 1];
      setActiveStage(next.stage);
      setActiveLessonId(next.id);
      setStepIdx(0);
    }
  };

  const totalCompleted = completedLessonIds.length;

  return (
    <div className="space-y-6">
      {/* Top Progress & Stage Filter Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Academia Paso a Paso
          </h2>
          <p className="mt-1 text-sm sm:text-base text-slate-600">
            {totalCompleted} de {LESSONS.length} lecciones completadas · Avanza a tu ritmo y disfruta descubriendo cada secreto.
          </p>
        </div>

        {/* Interactive Stage Segmented Bar */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl shadow-xs">
          {([1, 2, 3, 4] as LessonStage[]).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => selectStage(st)}
              className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeStage === st
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {STAGE_TITLES[st].title}
            </button>
          ))}
        </div>
      </div>

      {/* Main Two-Zone Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive 2D/3D Board Stage */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="text-sm font-medium text-slate-600">
              {activeLesson.stageName} · Lección {stepIdx + 1} de {activeLesson.steps.length}
            </div>

            <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg">
              <button
                type="button"
                onClick={() => onChangeViewMode('2d')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === '2d'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Vista 2D
              </button>
              <button
                type="button"
                onClick={() => onChangeViewMode('3d')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === '3d'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Vista 3D (Caminan)
              </button>
            </div>
          </div>

          <PieceIdentityCloud
            piece={cloudPiece}
            pieceSet={pieceSet}
            onDismiss={() => setCloudPiece(null)}
          />

          {viewMode === '2d' ? (
            <ChessBoard2D
              boardMap={boardMap}
              pieceSet={pieceSet}
              pieceStyle={pieceStyle}
              boardTheme={boardTheme}
              selectedSquare={selectedSquare}
              legalTargets={legalTargets}
              lastMove={lastMove}
              targetStars={remainingStars}
              orientation="w"
              showCoordinates={showCoordinates || activeStage === 4}
              onSquareClick={handleSquareClick}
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
              targetStars={remainingStars}
              orientation="w"
              showCoordinates={showCoordinates || activeStage === 4}
              onSquareClick={handleSquareClick}
            />
          )}
        </div>

        {/* Right: Guided Lesson Card & Lesson Selector */}
        <div className="lg:col-span-5 space-y-5">
          {/* Active Instruction Card */}
          <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 p-1.5 shrink-0">
                <ChessPieceSVG type={activeLesson.pieceIcon} color="w" pieceSet={pieceSet} pieceStyle={pieceStyle} />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">
                  Virtud: {activeLesson.virtueTag} · {activeLesson.minutes} min
                </div>
                <h3 className="text-xl font-bold text-slate-900">{activeLesson.title}</h3>
              </div>
            </div>

            <p className="text-base text-slate-800 leading-relaxed font-medium">
              {currentStep.instruction}
            </p>

            {showTip && (
              <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-3.5 text-sm text-indigo-950">
                <span className="font-semibold">Consejo de maestro: </span>
                {currentStep.tip}
              </div>
            )}

            {feedback && (
              <div
                className={`rounded-xl border p-3.5 text-sm font-medium ${
                  feedback.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : feedback.type === 'retry'
                    ? 'bg-amber-50 border-amber-200 text-amber-900'
                    : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                {feedback.text}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowTip((t) => !t)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Lightbulb className="w-4 h-4 text-amber-500" />
                {showTip ? 'Ocultar pista' : 'Ver pista'}
              </button>

              <button
                type="button"
                onClick={() => loadStep(currentStep)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reiniciar paso
              </button>

              {stepSolved && (
                <button
                  type="button"
                  onClick={handleNextStepOrLesson}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer ml-auto"
                >
                  {stepIdx < activeLesson.steps.length - 1 ? 'Siguiente paso' : 'Siguiente lección'}
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Lessons in Selected Stage */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
            <div>
              <h4 className="text-sm font-bold text-slate-900">
                {STAGE_TITLES[activeStage].title}
              </h4>
              <p className="text-xs text-slate-500">{STAGE_TITLES[activeStage].summary}</p>
            </div>

            <div className="divide-y divide-slate-100">
              {stageLessons.map((lesson) => {
                const isSelected = lesson.id === activeLesson.id;
                const isDone = completedLessonIds.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => selectLesson(lesson.id)}
                    className={`w-full flex items-center gap-3 py-3 px-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                      isSelected ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200 p-1 shrink-0">
                      <ChessPieceSVG type={lesson.pieceIcon} color="w" pieceSet={pieceSet} pieceStyle={pieceStyle} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-slate-900 truncate">
                        {lesson.title}
                      </div>
                      <div className="text-xs text-slate-500 truncate">{lesson.subtitle}</div>
                    </div>
                    {isDone ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
