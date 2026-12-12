import React, { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Maximize, Minimize, Volume2, VolumeX } from 'lucide-react';
import { AcademyView } from './components/AcademyView';
import { NotationTrainerView } from './components/NotationTrainerView';
import { PieceSetsView } from './components/PieceSetsView';
import { PlayView } from './components/PlayView';
import { VIRTUE_BADGES } from './data/curriculum';
import { DEFAULT_UNDO_CHALLENGE_CONFIG } from './data/educationalChallenges';
import {
  AppSection,
  BoardThemeId,
  Lesson,
  PieceSetId,
  PieceStyleMode,
  UndoChallengeConfig,
  UserProgress,
  ViewMode,
  VirtueBadgeId,
} from './types/chess';
import { soundManager } from './utils/sound';

const STORAGE_KEY = 'pequenos_maestros_chess_v1';

const fullscreenSupported = () =>
  typeof document !== 'undefined' && !!document.documentElement.requestFullscreen && document.fullscreenEnabled;


const DEFAULT_PROGRESS: UserProgress = {
  completedLessonIds: [],
  gamesPlayed: 0,
  handshakesGiven: 0,
  notationScore: 0,
  notationUnlockedPromptShown: false,
  unlockedBadges: [],
  selectedPieceSet: 'animals',
  selectedPieceStyle: 'illustrated',
  selectedBoardTheme: 'oak',
  showCoordinates: true,
  showAlgebraicHints: false,
  soundEnabled: true,
  undoChallengeConfig: DEFAULT_UNDO_CHALLENGE_CONFIG,
  showCoach: false,
  showCaptured: true,
};

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      undoChallengeConfig: {
        ...DEFAULT_UNDO_CHALLENGE_CONFIG,
        ...(parsed?.undoChallengeConfig || {}),
      },
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [section, setSection] = useState<AppSection>('play');
  const [viewMode, setViewMode] = useState<ViewMode>('3d');
  const [navMenuVisible, setNavMenuVisible] = useState<boolean>(true);
  const [progress, setProgress] = useState<UserProgress>(loadProgress);
  const [badgeToast, setBadgeToast] = useState<string | null>(null);
  // Pantalla completa (default): hides every menu so the board fills the screen
  // and, where the browser allows it, also enters real browser fullscreen.
  const [focusMode, setFocusMode] = useState<boolean>(true);
  const isFocus = focusMode && section === 'play';
  const autoFullscreenTried = useRef(false);

  const enterFullscreen = () => {
    setFocusMode(true);
    if (fullscreenSupported() && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  };

  const exitFullscreen = () => {
    setFocusMode(false);
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  };

  // Leaving browser fullscreen (Esc / browser UI) also brings the menus back
  useEffect(() => {
    const onChange = () => {
      if (!document.fullscreenElement) setFocusMode(false);
    };
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  // Browsers only allow fullscreen after a user gesture: enter it on the first tap/key
  useEffect(() => {
    if (!focusMode || autoFullscreenTried.current || !fullscreenSupported()) return;
    const onFirstGesture = (e: Event) => {
      if (e instanceof KeyboardEvent && e.key === 'Escape') return;
      autoFullscreenTried.current = true;
      remove();
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    };
    const remove = () => {
      window.removeEventListener('pointerdown', onFirstGesture, true);
      window.removeEventListener('keydown', onFirstGesture, true);
    };
    window.addEventListener('pointerdown', onFirstGesture, true);
    window.addEventListener('keydown', onFirstGesture, true);
    return remove;
  }, [focusMode]);

  // Without browser fullscreen (e.g. iPhone), Esc still leaves board-only mode
  useEffect(() => {
    if (!isFocus) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.fullscreenElement) setFocusMode(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isFocus]);

  useEffect(() => {
    soundManager.enabled = progress.soundEnabled;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  const unlockBadge = (badgeId: VirtueBadgeId) => {
    setProgress((prev) => {
      if (prev.unlockedBadges.includes(badgeId)) return prev;
      const meta = VIRTUE_BADGES.find((b) => b.id === badgeId);
      if (meta) {
        setBadgeToast(`Nueva medalla de virtud: ${meta.title} (${meta.virtue})`);
        setTimeout(() => setBadgeToast(null), 4500);
      }
      return {
        ...prev,
        unlockedBadges: [...prev.unlockedBadges, badgeId],
      };
    });
  };

  const handleCompleteLesson = (lesson: Lesson) => {
    setProgress((prev) => {
      const completed = prev.completedLessonIds.includes(lesson.id)
        ? prev.completedLessonIds
        : [...prev.completedLessonIds, lesson.id];

      const next = { ...prev, completedLessonIds: completed };
      // Auto-enable algebraic hints when entering or finishing Stage 4
      if (lesson.stage === 4) {
        next.showAlgebraicHints = true;
      }
      return next;
    });

    if (lesson.stage === 1) unlockBadge('piece-explorer');
    if (lesson.id === 'castling-lesson' || lesson.id === 'escape-check') unlockBadge('castle-builder');
    if (lesson.stage === 3) unlockBadge('opening-student');
    if (lesson.stage === 4) unlockBadge('notation-reader');
  };

  const handleRecordMove = () => {
    unlockBadge('first-move');
  };

  const handleRecordHandshake = () => {
    setProgress((prev) => ({ ...prev, handshakesGiven: prev.handshakesGiven + 1 }));
    unlockBadge('good-sport');
  };

  const handleGameFinished = () => {
    setProgress((prev) => {
      const nextGames = prev.gamesPlayed + 1;
      if (nextGames >= 2) {
        setTimeout(() => unlockBadge('brave-learner'), 150);
      }
      return { ...prev, gamesPlayed: nextGames };
    });
  };

  const handleNotationPoint = () => {
    setProgress((prev) => {
      const nextScore = prev.notationScore + 1;
      if (nextScore >= 5) {
        setTimeout(() => unlockBadge('notation-reader'), 150);
      }
      return { ...prev, notationScore: nextScore };
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F4EE] text-slate-900">
      {/* 3-Zone Top Bar Contract (hideable views menu) */}
      {navMenuVisible && !isFocus && (
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Title */}
          <button
            type="button"
            onClick={() => setSection('play')}
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pequeños Maestros
          </button>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold">
            {(
              [
                { id: 'play', label: 'Jugar' },
                { id: 'academy', label: 'Academia' },
                { id: 'notation', label: 'Notación' },
                { id: 'sets', label: 'Figuras' },
              ] as Array<{ id: AppSection; label: string }>
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  section === item.id
                    ? 'border-emerald-700 text-emerald-800'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setSection(section === 'academy' ? 'play' : 'academy')}
              className="rounded-xl bg-emerald-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {section === 'academy' ? 'Ir a Jugar' : 'Aprender Paso a Paso'}
            </button>
          </div>
        </div>

        {/* Mobile Nav Strip */}
        <div className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center justify-around gap-2 bg-white">
          {(
            [
              { id: 'play', label: 'Jugar' },
              { id: 'academy', label: 'Academia' },
              { id: 'notation', label: 'Notación' },
              { id: 'sets', label: 'Figuras' },
            ] as Array<{ id: AppSection; label: string }>
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSection(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                section === item.id
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        </header>
      )}

      {/* Subtle Virtue Badge Toast */}
      {badgeToast && (
        <div className="fixed bottom-5 right-5 z-40 rounded-xl bg-slate-900 text-white px-4 py-3 text-sm font-semibold shadow-lg border border-slate-700 max-w-sm">
          {badgeToast}
        </div>
      )}

      {/* Main Content Container */}
      <main
        className={
          isFocus
            ? 'flex-1 w-full p-2'
            : 'flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6'
        }
      >
        {isFocus && (
          <button
            type="button"
            onClick={exitFullscreen}
            title="Salir de pantalla completa (Esc)"
            className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-1.5 rounded-xl bg-slate-900/90 px-3 py-2 text-xs font-semibold text-white shadow-lg hover:bg-slate-800 cursor-pointer"
          >
            <Minimize className="w-4 h-4" />
            Salir de pantalla completa
          </button>
        )}
        {!isFocus && (
        <div className="flex justify-end gap-2 mb-3">
          {section === 'play' && (
            <button
              type="button"
              onClick={enterFullscreen}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-xs transition-colors cursor-pointer"
            >
              <Maximize className="w-3.5 h-3.5 text-emerald-700" />
              Pantalla completa
            </button>
          )}
          <button
            type="button"
            onClick={() => setNavMenuVisible((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-xs transition-colors cursor-pointer"
          >
            {navMenuVisible ? (
              <>
                <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                Ocultar menú de vistas
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5 text-emerald-700" />
                Mostrar menú de vistas
              </>
            )}
          </button>
        </div>
        )}
        {section === 'play' && (
          <PlayView
            pieceSet={progress.selectedPieceSet}
            pieceStyle={progress.selectedPieceStyle}
            boardTheme={progress.selectedBoardTheme}
            showCoordinates={progress.showCoordinates}
            showAlgebraicHints={progress.showAlgebraicHints}
            viewMode={viewMode}
            gamesPlayed={progress.gamesPlayed}
            onChangeViewMode={setViewMode}
            onChangePieceSet={(setId: PieceSetId) =>
              setProgress((p) => ({ ...p, selectedPieceSet: setId }))
            }
            onChangePieceStyle={(style: PieceStyleMode) =>
              setProgress((p) => ({ ...p, selectedPieceStyle: style }))
            }
            onToggleAlgebraicHints={(val) =>
              setProgress((p) => ({ ...p, showAlgebraicHints: val }))
            }
            undoChallengeConfig={progress.undoChallengeConfig || DEFAULT_UNDO_CHALLENGE_CONFIG}
            onChangeUndoChallengeConfig={(next: UndoChallengeConfig) =>
              setProgress((p) => ({ ...p, undoChallengeConfig: next }))
            }
            onRecordMove={handleRecordMove}
            onRecordHandshake={handleRecordHandshake}
            onGameFinished={handleGameFinished}
            onGoToNotation={() => setSection('notation')}
            focusMode={isFocus}
            showCoach={progress.showCoach}
            onToggleCoach={(val) => setProgress((p) => ({ ...p, showCoach: val }))}
            showCaptured={progress.showCaptured}
            onToggleCaptured={(val) => setProgress((p) => ({ ...p, showCaptured: val }))}
          />
        )}

        {section === 'academy' && (
          <AcademyView
            pieceSet={progress.selectedPieceSet}
            pieceStyle={progress.selectedPieceStyle}
            boardTheme={progress.selectedBoardTheme}
            showCoordinates={progress.showCoordinates}
            completedLessonIds={progress.completedLessonIds}
            viewMode={viewMode}
            onChangeViewMode={setViewMode}
            onCompleteLesson={handleCompleteLesson}
          />
        )}

        {section === 'notation' && (
          <NotationTrainerView
            pieceSet={progress.selectedPieceSet}
            pieceStyle={progress.selectedPieceStyle}
            boardTheme={progress.selectedBoardTheme}
            viewMode={viewMode}
            onChangeViewMode={setViewMode}
            notationScore={progress.notationScore}
            onScorePoint={handleNotationPoint}
          />
        )}

        {section === 'sets' && (
          <PieceSetsView
            progress={progress}
            onSelectPieceSet={(id: PieceSetId) =>
              setProgress((p) => ({ ...p, selectedPieceSet: id }))
            }
            onSelectPieceStyle={(style: PieceStyleMode) =>
              setProgress((p) => ({ ...p, selectedPieceStyle: style }))
            }
            onSelectBoardTheme={(id: BoardThemeId) =>
              setProgress((p) => ({ ...p, selectedBoardTheme: id }))
            }
            onToggleCoordinates={(val) =>
              setProgress((p) => ({ ...p, showCoordinates: val }))
            }
            onToggleAlgebraicHints={(val) =>
              setProgress((p) => ({ ...p, showAlgebraicHints: val }))
            }
          />
        )}
      </main>

      {/* Quiet Editorial Footer with Progress Summary & Sound Control */}
      {!isFocus && (
      <footer className="border-t border-slate-200 bg-white py-4 px-4 sm:px-6 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-slate-800">Pequeños Maestros</span>
            <span aria-hidden="true">·</span>
            <span>Lecciones: {progress.completedLessonIds.length}</span>
            <span aria-hidden="true">·</span>
            <span>Partidas disfrutadas: {progress.gamesPlayed}</span>
            <span aria-hidden="true">·</span>
            <span>Medallas de virtud: {progress.unlockedBadges.length}/{VIRTUE_BADGES.length}</span>
          </div>

          <button
            type="button"
            onClick={() =>
              setProgress((p) => ({ ...p, soundEnabled: !p.soundEnabled }))
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {progress.soundEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-emerald-700" />
                Sonido activo
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                Sonido silenciado
              </>
            )}
          </button>
        </div>
      </footer>
      )}
    </div>
  );
}
