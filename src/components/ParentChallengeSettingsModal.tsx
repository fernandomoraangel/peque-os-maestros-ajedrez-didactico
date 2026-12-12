import React, { useState } from 'react';
import { BookOpen, Plus, Sparkles, Trash2, X } from 'lucide-react';
import {
  CHALLENGE_CATEGORY_LABELS,
  generatePieceRescueQuestion,
  PHONETIC_GROUPS,
} from '../data/educationalChallenges';
import {
  ChallengeCategory,
  ParentWordEntry,
  PhoneticGroupId,
  PieceType,
  UndoChallengeConfig,
} from '../types/chess';

interface ParentChallengeSettingsModalProps {
  config: UndoChallengeConfig;
  onChange: (next: UndoChallengeConfig) => void;
  onClose: () => void;
}

export const ParentChallengeSettingsModal: React.FC<ParentChallengeSettingsModalProps> = ({
  config,
  onChange,
  onClose,
}) => {
  const [syllableInput, setSyllableInput] = useState('');
  const [wordInput, setWordInput] = useState('');
  const [clueInput, setClueInput] = useState('');
  const [wordLang, setWordLang] = useState<'es' | 'en'>('es');
  const [wordGroup, setWordGroup] = useState<PhoneticGroupId>(config.phoneticGroup);
  const [previewPiece, setPreviewPiece] = useState<PieceType>('p');
  const [previewQuestion, setPreviewQuestion] = useState<ReturnType<typeof generatePieceRescueQuestion> | null>(null);

  const currentGroup = PHONETIC_GROUPS[config.phoneticGroup];

  const toggleCategory = (cat: ChallengeCategory) => {
    const exists = config.enabledCategories.includes(cat);
    if (exists && config.enabledCategories.length === 1) return; // keep at least 1 active
    const nextCats = exists
      ? config.enabledCategories.filter((c) => c !== cat)
      : [...config.enabledCategories, cat];
    onChange({ ...config, enabledCategories: nextCats });
  };

  const toggleSyllable = (syl: string) => {
    const lower = syl.toLowerCase();
    const exists = config.selectedSyllables.some((s) => s.toLowerCase() === lower);
    if (exists && config.selectedSyllables.length === 1) return;
    const nextSyls = exists
      ? config.selectedSyllables.filter((s) => s.toLowerCase() !== lower)
      : [...config.selectedSyllables, lower];
    onChange({ ...config, selectedSyllables: nextSyls });
  };

  const handleSelectGroup = (gid: PhoneticGroupId) => {
    const groupMeta = PHONETIC_GROUPS[gid];
    setWordGroup(gid);
    onChange({
      ...config,
      phoneticGroup: gid,
      // Keep parent custom syllables + auto-include first 12 syllables of new group if none match
      selectedSyllables:
        config.selectedSyllables.some((s) => groupMeta.syllables.includes(s.toLowerCase()))
          ? config.selectedSyllables
          : Array.from(new Set([...config.selectedSyllables, ...groupMeta.syllables.slice(0, 12)])),
    });
  };

  const handleAddSyllables = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = syllableInput
      .split(/[,;\s]+/)
      .map((s) => s.trim().toLowerCase())
      .filter((s) => s.length >= 1 && s.length <= 6);
    if (parts.length === 0) return;
    const merged = Array.from(new Set([...config.selectedSyllables, ...parts]));
    onChange({ ...config, selectedSyllables: merged });
    setSyllableInput('');
  };

  const handleAddWord = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanWord = wordInput.trim().toLowerCase();
    if (!cleanWord) return;
    const entry: ParentWordEntry = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      word: cleanWord,
      clue: clueInput.trim() || (wordLang === 'es' ? '📝 Palabra de papás' : '🇬🇧 Vocabulario'),
      lang: wordLang,
      phoneticGroup: wordGroup,
    };
    onChange({ ...config, customWords: [entry, ...config.customWords] });
    setWordInput('');
    setClueInput('');
  };

  const removeCustomWord = (id: string) => {
    onChange({
      ...config,
      customWords: config.customWords.filter((w) => w.id !== id),
    });
  };

  const customOnlySyllables = config.selectedSyllables.filter(
    (s) => !currentGroup.syllables.includes(s.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-3 sm:p-5">
      <div className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
        {/* Top Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50">
          <div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              Modo Deshacer con Reto Educativo (Mamá y Papá)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Personaliza el nivel fonético, las sílabas y el vocabulario. Las preguntas escalan desde trivial (Peón) hasta reto mayor (Dama).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar configuración"
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Enable Switch */}
          <label className="flex items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 cursor-pointer">
            <div>
              <div className="text-sm font-bold text-emerald-950">
                Activar rescate de fichas perdidas mediante reto
              </div>
              <div className="text-xs text-emerald-800 mt-0.5">
                Cuando el niño pierda una ficha, el botón Deshacer solo se activará al responder una pregunta acorde a su valor.
              </div>
            </div>
            <input
              type="checkbox"
              checked={config.enabled}
              onChange={(e) => onChange({ ...config, enabled: e.target.checked })}
              className="w-5 h-5 accent-emerald-700 cursor-pointer shrink-0"
            />
          </label>

          {/* 1. Phonetic Groups */}
          <section className="space-y-2.5">
            <h4 className="text-sm font-bold text-slate-900">
              1. Nivel por Grupo Fonético (Nivela todas las preguntas)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {([1, 2, 3] as PhoneticGroupId[]).map((gid) => {
                const g = PHONETIC_GROUPS[gid];
                const active = config.phoneticGroup === gid;
                return (
                  <button
                    key={gid}
                    type="button"
                    onClick={() => handleSelectGroup(gid)}
                    className={`rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-emerald-700 bg-emerald-50/60 ring-2 ring-emerald-700/20'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-900">{g.name}</div>
                    <p className="mt-1 text-[11px] text-slate-600 leading-snug">{g.subtitle}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Categories */}
          <section className="space-y-2.5">
            <h4 className="text-sm font-bold text-slate-900">2. Tipos de preguntas activas</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {(Object.keys(CHALLENGE_CATEGORY_LABELS) as ChallengeCategory[]).map((cat) => {
                const checked = config.enabledCategories.includes(cat);
                return (
                  <label
                    key={cat}
                    className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-xs font-semibold cursor-pointer ${
                      checked
                        ? 'border-indigo-300 bg-indigo-50/50 text-indigo-950'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCategory(cat)}
                      className="w-4 h-4 accent-indigo-600"
                    />
                    <span>{CHALLENGE_CATEGORY_LABELS[cat].label}</span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* 3. Parent Syllable Picker */}
          <section className="space-y-3 rounded-2xl border border-slate-200 p-4 bg-slate-50/50">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-slate-900">
                  3. Sílabas que elegimos los papás ({config.selectedSyllables.length} activas)
                </h4>
                <p className="text-xs text-slate-500">
                  Toca para activar o quitar sílabas del {currentGroup.name}, o escribe las tuyas.
                </p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...config,
                      selectedSyllables: Array.from(
                        new Set([...customOnlySyllables, ...currentGroup.syllables])
                      ),
                    })
                  }
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Todas del grupo
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...config,
                      selectedSyllables: currentGroup.syllables.slice(0, 8),
                    })
                  }
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Solo 8 básicas
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {currentGroup.syllables.map((syl) => {
                const active = config.selectedSyllables.some(
                  (s) => s.toLowerCase() === syl.toLowerCase()
                );
                return (
                  <button
                    key={syl}
                    type="button"
                    onClick={() => toggleSyllable(syl)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase transition-colors cursor-pointer ${
                      active
                        ? 'bg-emerald-700 text-white'
                        : 'bg-white border border-slate-200 text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {syl}
                  </button>
                );
              })}
              {customOnlySyllables.map((syl) => (
                <button
                  key={`custom-${syl}`}
                  type="button"
                  onClick={() => toggleSyllable(syl)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold uppercase bg-amber-600 text-white cursor-pointer"
                  title="Sílaba agregada manualmente (clic para quitar)"
                >
                  {syl} ×
                </button>
              ))}
            </div>

            <form onSubmit={handleAddSyllables} className="flex flex-wrap gap-2 pt-1">
              <input
                type="text"
                value={syllableInput}
                onChange={(e) => setSyllableInput(e.target.value)}
                placeholder="Agregar sílabas separadas por coma (ej: ma, pe, bra, lla)"
                className="flex-1 min-w-[220px] rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Agregar sílabas
              </button>
            </form>
          </section>

          {/* 4. Parent Vocabulary Builder + Built-in Preview */}
          <section className="space-y-3 rounded-2xl border border-slate-200 p-4">
            <div>
              <h4 className="text-sm font-bold text-slate-900">
                4. Vocabulario construido por los papás (Español e Inglés)
              </h4>
              <p className="text-xs text-slate-500">
                El juego ya incluye vocabulario por grupo fonético, y aquí puedes sumar tus propias palabras favoritas.
              </p>
            </div>

            <form onSubmit={handleAddWord} className="grid grid-cols-1 sm:grid-cols-12 gap-2">
              <input
                type="text"
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                placeholder="Palabra (ej. pelota o apple)"
                className="sm:col-span-4 rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
              />
              <input
                type="text"
                value={clueInput}
                onChange={(e) => setClueInput(e.target.value)}
                placeholder="Pista / emoji (ej. ⚽ o 🍎 manzana)"
                className="sm:col-span-4 rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
              />
              <select
                aria-label="Idioma de la palabra"
                value={wordLang}
                onChange={(e) => setWordLang(e.target.value as 'es' | 'en')}
                className="sm:col-span-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium"
              >
                <option value="es">Español</option>
                <option value="en">Inglés</option>
              </select>
              <button
                type="submit"
                className="sm:col-span-2 inline-flex items-center justify-center gap-1 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Guardar
              </button>
            </form>

            {config.customWords.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold text-slate-600">
                  Palabras creadas por ustedes ({config.customWords.length}):
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {config.customWords.map((w) => (
                    <span
                      key={w.id}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-950"
                    >
                      <span className="uppercase">{w.word}</span>
                      <span className="text-slate-500 font-normal">({w.clue})</span>
                      <span className="text-[10px] text-indigo-600 uppercase">{w.lang}</span>
                      <button
                        type="button"
                        onClick={() => removeCustomWord(w.id)}
                        aria-label={`Eliminar ${w.word}`}
                        className="text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1.5 text-xs">
              <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
                Vocabulario base incluido en {currentGroup.name}:
              </div>
              <div className="text-slate-600">
                <span className="font-semibold">ES:</span>{' '}
                {currentGroup.spanishWords.map((w) => `${w.word} ${w.clue}`).join(' · ')}
              </div>
              <div className="text-slate-600">
                <span className="font-semibold">EN:</span>{' '}
                {currentGroup.englishWords.map((w) => `${w.word} (${w.clue})`).join(' · ')}
              </div>
            </div>
          </section>

          {/* 5. Quick Difficulty Preview */}
          <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-950">
                <Sparkles className="w-4 h-4 text-amber-600" />
                Probar cómo cambia la dificultad según la ficha perdida
              </div>
              <div className="flex items-center gap-1.5">
                {(
                  [
                    { pt: 'p', label: 'Peón (Trivial)' },
                    { pt: 'n', label: 'Caballo (Básico)' },
                    { pt: 'r', label: 'Torre (Medio)' },
                    { pt: 'q', label: 'Dama (Compleja)' },
                  ] as Array<{ pt: PieceType; label: string }>
                ).map((item) => (
                  <button
                    key={item.pt}
                    type="button"
                    onClick={() => {
                      setPreviewPiece(item.pt);
                      setPreviewQuestion(generatePieceRescueQuestion(item.pt, config));
                    }}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                      previewPiece === item.pt && previewQuestion
                        ? 'bg-amber-700 text-white'
                        : 'bg-white border border-amber-200 text-amber-900 hover:bg-amber-100'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {previewQuestion && (
              <div className="rounded-xl bg-white border border-amber-200 p-3 text-xs space-y-1">
                <div className="font-bold text-slate-900">
                  [{previewQuestion.tierLabel}] {previewQuestion.prompt}
                </div>
                {previewQuestion.helperText && (
                  <div className="text-slate-600">Pista: {previewQuestion.helperText}</div>
                )}
                <div className="text-slate-500">
                  Opciones: {previewQuestion.options.join('  |  ')}
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Bottom Footer */}
        <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-emerald-700 px-5 py-2 text-sm font-bold text-white hover:bg-emerald-800 cursor-pointer"
          >
            Listo, guardar configuración
          </button>
        </div>
      </div>
    </div>
  );
};
