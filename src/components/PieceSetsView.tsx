import React from 'react';
import { Check } from 'lucide-react';
import { BOARD_THEMES, PIECE_SETS, VIRTUE_BADGES } from '../data/curriculum';
import { BoardThemeId, PieceSetId, PieceStyleMode, PieceType, UserProgress } from '../types/chess';
import { ChessPieceSVG } from './ChessPieceSVG';

interface PieceSetsViewProps {
  progress: UserProgress;
  onSelectPieceSet: (id: PieceSetId) => void;
  onSelectPieceStyle: (style: PieceStyleMode) => void;
  onSelectBoardTheme: (id: BoardThemeId) => void;
  onToggleCoordinates: (val: boolean) => void;
  onToggleAlgebraicHints: (val: boolean) => void;
}

const PIECE_ORDER: PieceType[] = ['k', 'q', 'r', 'b', 'n', 'p'];

export const PieceSetsView: React.FC<PieceSetsViewProps> = ({
  progress,
  onSelectPieceSet,
  onSelectPieceStyle,
  onSelectBoardTheme,
  onToggleCoordinates,
  onToggleAlgebraicHints,
}) => {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Colección de Figuras y Tableros
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Cada colección cuenta con su versión Ilustrada y su versión Realista con volumen, luces y materiales detallados en 2D y 3D.
          </p>
        </div>

        {/* Global Piece Style Switcher */}
        <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl shadow-xs self-start">
          <button
            type="button"
            onClick={() => onSelectPieceStyle('illustrated')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              progress.selectedPieceStyle === 'illustrated'
                ? 'bg-emerald-700 text-white'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            Versión Ilustrada
          </button>
          <button
            type="button"
            onClick={() => onSelectPieceStyle('realistic')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              progress.selectedPieceStyle === 'realistic'
                ? 'bg-emerald-700 text-white'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            Versión Realista
          </button>
        </div>
      </div>

      {/* Piece Sets Grid */}
      <section className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">
          Elige tus piezas favoritas (2D y 3D · Vista {progress.selectedPieceStyle === 'realistic' ? 'Realista' : 'Ilustrada'})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PIECE_SETS.map((set) => {
            const active = progress.selectedPieceSet === set.id;
            return (
              <div
                key={set.id}
                onClick={() => onSelectPieceSet(set.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectPieceSet(set.id);
                  }
                }}
                className={`rounded-2xl border p-5 transition-all cursor-pointer bg-white ${
                  active
                    ? 'border-emerald-700 ring-2 ring-emerald-700/20 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      {set.category} · 6 figuras en 2D y 3D
                    </div>
                    <h4 className="mt-1 text-xl font-bold text-slate-900">{set.name}</h4>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-emerald-700 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5" />}
                    {active ? 'Seleccionado' : 'Usar este set'}
                  </span>
                </div>

                <p className="mt-2 text-sm text-slate-600">{set.description}</p>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-500">Estilo en este set:</span>
                  <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectPieceSet(set.id);
                        onSelectPieceStyle('illustrated');
                      }}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        progress.selectedPieceStyle === 'illustrated'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Ilustrada
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectPieceSet(set.id);
                        onSelectPieceStyle('realistic');
                      }}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        progress.selectedPieceStyle === 'realistic'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Realista
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-6 gap-2 pt-4 border-t border-slate-100">
                  {PIECE_ORDER.map((pt) => (
                    <div key={pt} className="flex flex-col items-center text-center">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center">
                        <ChessPieceSVG
                          type={pt}
                          color="w"
                          pieceSet={set.id}
                          pieceStyle={progress.selectedPieceStyle}
                        />
                      </div>
                      <span className="mt-1 text-[11px] font-medium text-slate-600 leading-tight line-clamp-2">
                        {set.pieceNames[pt]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Board Themes & Learning Options */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
          <h3 className="text-lg font-semibold text-slate-900">Color del Tablero</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {(Object.keys(BOARD_THEMES) as BoardThemeId[]).map((tid) => {
              const t = BOARD_THEMES[tid];
              const active = progress.selectedBoardTheme === tid;
              return (
                <button
                  key={tid}
                  type="button"
                  onClick={() => onSelectBoardTheme(tid)}
                  className={`flex flex-col items-start p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'border-emerald-700 ring-2 ring-emerald-700/20 bg-emerald-50/30'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="w-full h-10 rounded-lg overflow-hidden grid grid-cols-4 border border-black/10">
                    <div style={{ backgroundColor: t.light }} />
                    <div style={{ backgroundColor: t.dark }} />
                    <div style={{ backgroundColor: t.light }} />
                    <div style={{ backgroundColor: t.dark }} />
                  </div>
                  <span className="mt-2.5 text-sm font-semibold text-slate-900">{t.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
          <h3 className="text-lg font-semibold text-slate-900">Ayudas Visuales Progresivas</h3>
          <div className="space-y-3">
            <label className="flex items-center justify-between gap-4 p-3 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50">
              <div>
                <div className="text-sm font-semibold text-slate-900">Mostrar coordenadas (a–h, 1–8)</div>
                <div className="text-xs text-slate-500">Ayuda a familiarizarse con el mapa del tablero desde el inicio.</div>
              </div>
              <input
                type="checkbox"
                checked={progress.showCoordinates}
                onChange={(e) => onToggleCoordinates(e.target.checked)}
                className="w-5 h-5 accent-emerald-700 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between gap-4 p-3 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50">
              <div>
                <div className="text-sm font-semibold text-slate-900">Mostrar notación algebraica en partidas</div>
                <div className="text-xs text-slate-500">Actívalo cuando ya conozca las piezas para ver jugadas como Cf3 o Ac4.</div>
              </div>
              <input
                type="checkbox"
                checked={progress.showAlgebraicHints}
                onChange={(e) => onToggleAlgebraicHints(e.target.checked)}
                className="w-5 h-5 accent-emerald-700 cursor-pointer"
              />
            </label>
          </div>
        </div>
      </section>

      {/* Virtue Badges Showcase */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Medallas de Virtud y Alegría</h3>
          <p className="text-sm text-slate-600">
            En el ajedrez celebramos la paciencia, la curiosidad, el respeto y las ganas de aprender, sin importar el marcador.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {VIRTUE_BADGES.map((badge) => {
            const unlocked = progress.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-xl border p-4 transition-colors ${
                  unlocked
                    ? 'border-amber-300 bg-amber-50/50'
                    : 'border-slate-200 bg-slate-50/60 opacity-75'
                }`}
              >
                <div className="text-xs font-medium text-amber-700">
                  {badge.virtue} · {unlocked ? 'Lograda' : 'Por descubrir'}
                </div>
                <div className="mt-1 text-base font-bold text-slate-900">{badge.title}</div>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">{badge.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
