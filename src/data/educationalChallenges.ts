import {
  ChallengeCategory,
  ParentWordEntry,
  PhoneticGroupId,
  PieceType,
  UndoChallengeConfig,
} from '../types/chess';

export interface PhoneticGroupMeta {
  id: PhoneticGroupId;
  name: string;
  subtitle: string;
  syllables: string[];
  spanishWords: ParentWordEntry[];
  englishWords: ParentWordEntry[];
}

export const PHONETIC_GROUPS: Record<PhoneticGroupId, PhoneticGroupMeta> = {
  1: {
    id: 1,
    name: 'Grupo Fonético 1 · Inicial',
    subtitle: 'Vocales y sílabas directas con M, P, L, S, T (en inglés: palabras cortas CVC)',
    syllables: [
      'ma', 'me', 'mi', 'mo', 'mu',
      'pa', 'pe', 'pi', 'po', 'pu',
      'la', 'le', 'li', 'lo', 'lu',
      'sa', 'se', 'si', 'so', 'su',
      'ta', 'te', 'ti', 'to', 'tu',
    ],
    spanishWords: [
      { id: 'es-1-mama', word: 'mamá', clue: '👩', lang: 'es', phoneticGroup: 1, syllables: ['ma', 'má'] },
      { id: 'es-1-mapa', word: 'mapa', clue: '🗺️', lang: 'es', phoneticGroup: 1, syllables: ['ma', 'pa'] },
      { id: 'es-1-mesa', word: 'mesa', clue: '🪑', lang: 'es', phoneticGroup: 1, syllables: ['me', 'sa'] },
      { id: 'es-1-pato', word: 'pato', clue: '🦆', lang: 'es', phoneticGroup: 1, syllables: ['pa', 'to'] },
      { id: 'es-1-pelo', word: 'pelo', clue: '💇', lang: 'es', phoneticGroup: 1, syllables: ['pe', 'lo'] },
      { id: 'es-1-pelota', word: 'pelota', clue: '⚽', lang: 'es', phoneticGroup: 1, syllables: ['pe', 'lo', 'ta'] },
      { id: 'es-1-luna', word: 'luna', clue: '🌙', lang: 'es', phoneticGroup: 1, syllables: ['lu', 'na'] },
      { id: 'es-1-sol', word: 'sol', clue: '☀️', lang: 'es', phoneticGroup: 1, syllables: ['sol'] },
      { id: 'es-1-sopa', word: 'sopa', clue: '🍲', lang: 'es', phoneticGroup: 1, syllables: ['so', 'pa'] },
      { id: 'es-1-sapo', word: 'sapo', clue: '🐸', lang: 'es', phoneticGroup: 1, syllables: ['sa', 'po'] },
      { id: 'es-1-taza', word: 'taza', clue: '☕', lang: 'es', phoneticGroup: 1, syllables: ['ta', 'za'] },
      { id: 'es-1-tomate', word: 'tomate', clue: '🍅', lang: 'es', phoneticGroup: 1, syllables: ['to', 'ma', 'te'] },
      { id: 'es-1-moto', word: 'moto', clue: '🏍️', lang: 'es', phoneticGroup: 1, syllables: ['mo', 'to'] },
      { id: 'es-1-oso', word: 'oso', clue: '🐻', lang: 'es', phoneticGroup: 1, syllables: ['o', 'so'] },
    ],
    englishWords: [
      { id: 'en-1-cat', word: 'cat', clue: '🐱 gato', lang: 'en', phoneticGroup: 1 },
      { id: 'en-1-hat', word: 'hat', clue: '🎩 sombrero', lang: 'en', phoneticGroup: 1 },
      { id: 'en-1-sun', word: 'sun', clue: '☀️ sol', lang: 'en', phoneticGroup: 1 },
      { id: 'en-1-cup', word: 'cup', clue: '☕ taza', lang: 'en', phoneticGroup: 1 },
      { id: 'en-1-dog', word: 'dog', clue: '🐶 perro', lang: 'en', phoneticGroup: 1 },
      { id: 'en-1-bed', word: 'bed', clue: '🛏️ cama', lang: 'en', phoneticGroup: 1 },
      { id: 'en-1-red', word: 'red', clue: '🔴 rojo', lang: 'en', phoneticGroup: 1 },
      { id: 'en-1-pig', word: 'pig', clue: '🐷 cerdito', lang: 'en', phoneticGroup: 1 },
      { id: 'en-1-map', word: 'map', clue: '🗺️ mapa', lang: 'en', phoneticGroup: 1 },
      { id: 'en-1-bus', word: 'bus', clue: '🚌 autobús', lang: 'en', phoneticGroup: 1 },
    ],
  },
  2: {
    id: 2,
    name: 'Grupo Fonético 2 · Intermedio',
    subtitle: 'Consonantes D, N, C/Q, F, B, V y R suave (en inglés: dígrafos y vocales dobles)',
    syllables: [
      'da', 'de', 'di', 'do', 'du',
      'na', 'ne', 'ni', 'no', 'nu',
      'ca', 'co', 'cu', 'que', 'qui',
      'fa', 'fe', 'fi', 'fo', 'fu',
      'ba', 'be', 'bo', 'va', 've', 'vi',
      'ra', 're', 'ro',
    ],
    spanishWords: [
      { id: 'es-2-dado', word: 'dado', clue: '🎲', lang: 'es', phoneticGroup: 2, syllables: ['da', 'do'] },
      { id: 'es-2-dedo', word: 'dedo', clue: '👆', lang: 'es', phoneticGroup: 2, syllables: ['de', 'do'] },
      { id: 'es-2-nido', word: 'nido', clue: '🪺', lang: 'es', phoneticGroup: 2, syllables: ['ni', 'do'] },
      { id: 'es-2-nube', word: 'nube', clue: '☁️', lang: 'es', phoneticGroup: 2, syllables: ['nu', 'be'] },
      { id: 'es-2-casa', word: 'casa', clue: '🏠', lang: 'es', phoneticGroup: 2, syllables: ['ca', 'sa'] },
      { id: 'es-2-queso', word: 'queso', clue: '🧀', lang: 'es', phoneticGroup: 2, syllables: ['que', 'so'] },
      { id: 'es-2-foco', word: 'foco', clue: '💡', lang: 'es', phoneticGroup: 2, syllables: ['fo', 'co'] },
      { id: 'es-2-foca', word: 'foca', clue: '🦭', lang: 'es', phoneticGroup: 2, syllables: ['fo', 'ca'] },
      { id: 'es-2-bote', word: 'bote', clue: '⛵', lang: 'es', phoneticGroup: 2, syllables: ['bo', 'te'] },
      { id: 'es-2-vaso', word: 'vaso', clue: '🥛', lang: 'es', phoneticGroup: 2, syllables: ['va', 'so'] },
      { id: 'es-2-vela', word: 'vela', clue: '🕯️', lang: 'es', phoneticGroup: 2, syllables: ['ve', 'la'] },
      { id: 'es-2-rana', word: 'rana', clue: '🐸', lang: 'es', phoneticGroup: 2, syllables: ['ra', 'na'] },
      { id: 'es-2-rosa', word: 'rosa', clue: '🌹', lang: 'es', phoneticGroup: 2, syllables: ['ro', 'sa'] },
      { id: 'es-2-lobo', word: 'lobo', clue: '🐺', lang: 'es', phoneticGroup: 2, syllables: ['lo', 'bo'] },
    ],
    englishWords: [
      { id: 'en-2-fish', word: 'fish', clue: '🐟 pez', lang: 'en', phoneticGroup: 2 },
      { id: 'en-2-frog', word: 'frog', clue: '🐸 rana', lang: 'en', phoneticGroup: 2 },
      { id: 'en-2-book', word: 'book', clue: '📖 libro', lang: 'en', phoneticGroup: 2 },
      { id: 'en-2-moon', word: 'moon', clue: '🌙 luna', lang: 'en', phoneticGroup: 2 },
      { id: 'en-2-star', word: 'star', clue: '⭐ estrella', lang: 'en', phoneticGroup: 2 },
      { id: 'en-2-tree', word: 'tree', clue: '🌳 árbol', lang: 'en', phoneticGroup: 2 },
      { id: 'en-2-duck', word: 'duck', clue: '🦆 pato', lang: 'en', phoneticGroup: 2 },
      { id: 'en-2-ship', word: 'ship', clue: '🚢 barco', lang: 'en', phoneticGroup: 2 },
      { id: 'en-2-cake', word: 'cake', clue: '🎂 pastel', lang: 'en', phoneticGroup: 2 },
      { id: 'en-2-blue', word: 'blue', clue: '🔵 azul', lang: 'en', phoneticGroup: 2 },
    ],
  },
  3: {
    id: 3,
    name: 'Grupo Fonético 3 · Trabadas y Dígrafos',
    subtitle: 'Sílabas BL, BR, PL, PR, TR, DR, CH, LL, Ñ, GU, RR (en inglés: mezclas complejas)',
    syllables: [
      'bla', 'ble', 'bra', 'bre', 'bri',
      'pla', 'ple', 'plo', 'pra', 'pre',
      'tra', 'tre', 'tri', 'tro', 'dra', 'dro',
      'cha', 'che', 'chi', 'cho',
      'lla', 'lle', 'llo', 'ña', 'ño',
      'gue', 'gui', 'rra', 'rro',
    ],
    spanishWords: [
      { id: 'es-3-blusa', word: 'blusa', clue: '👚', lang: 'es', phoneticGroup: 3, syllables: ['blu', 'sa'] },
      { id: 'es-3-brazo', word: 'brazo', clue: '💪', lang: 'es', phoneticGroup: 3, syllables: ['bra', 'zo'] },
      { id: 'es-3-plato', word: 'plato', clue: '🍽️', lang: 'es', phoneticGroup: 3, syllables: ['pla', 'to'] },
      { id: 'es-3-playa', word: 'playa', clue: '🏖️', lang: 'es', phoneticGroup: 3, syllables: ['pla', 'ya'] },
      { id: 'es-3-premio', word: 'premio', clue: '🏆', lang: 'es', phoneticGroup: 3, syllables: ['pre', 'mio'] },
      { id: 'es-3-tren', word: 'tren', clue: '🚂', lang: 'es', phoneticGroup: 3, syllables: ['tren'] },
      { id: 'es-3-estrella', word: 'estrella', clue: '⭐', lang: 'es', phoneticGroup: 3, syllables: ['es', 'tre', 'lla'] },
      { id: 'es-3-dragon', word: 'dragón', clue: '🐉', lang: 'es', phoneticGroup: 3, syllables: ['dra', 'gón'] },
      { id: 'es-3-llave', word: 'llave', clue: '🔑', lang: 'es', phoneticGroup: 3, syllables: ['lla', 've'] },
      { id: 'es-3-lluvia', word: 'lluvia', clue: '🌧️', lang: 'es', phoneticGroup: 3, syllables: ['llu', 'via'] },
      { id: 'es-3-pina', word: 'piña', clue: '🍍', lang: 'es', phoneticGroup: 3, syllables: ['pi', 'ña'] },
      { id: 'es-3-guitarra', word: 'guitarra', clue: '🎸', lang: 'es', phoneticGroup: 3, syllables: ['gui', 'ta', 'rra'] },
      { id: 'es-3-perro', word: 'perro', clue: '🐶', lang: 'es', phoneticGroup: 3, syllables: ['pe', 'rro'] },
      { id: 'es-3-chocolate', word: 'chocolate', clue: '🍫', lang: 'es', phoneticGroup: 3, syllables: ['cho', 'co', 'la', 'te'] },
    ],
    englishWords: [
      { id: 'en-3-train', word: 'train', clue: '🚂 tren', lang: 'en', phoneticGroup: 3 },
      { id: 'en-3-green', word: 'green', clue: '🟢 verde', lang: 'en', phoneticGroup: 3 },
      { id: 'en-3-bread', word: 'bread', clue: '🍞 pan', lang: 'en', phoneticGroup: 3 },
      { id: 'en-3-cloud', word: 'cloud', clue: '☁️ nube', lang: 'en', phoneticGroup: 3 },
      { id: 'en-3-smile', word: 'smile', clue: '😊 sonrisa', lang: 'en', phoneticGroup: 3 },
      { id: 'en-3-chair', word: 'chair', clue: '🪑 silla', lang: 'en', phoneticGroup: 3 },
      { id: 'en-3-queen', word: 'queen', clue: '👑 reina', lang: 'en', phoneticGroup: 3 },
      { id: 'en-3-snow', word: 'snow', clue: '❄️ nieve', lang: 'en', phoneticGroup: 3 },
      { id: 'en-3-apple', word: 'apple', clue: '🍎 manzana', lang: 'en', phoneticGroup: 3 },
      { id: 'en-3-house', word: 'house', clue: '🏠 casa', lang: 'en', phoneticGroup: 3 },
    ],
  },
};

export const CHALLENGE_CATEGORY_LABELS: Record<ChallengeCategory, { label: string; short: string }> = {
  syllables: { label: 'Sílabas elegidas por papás', short: 'Sílabas' },
  numbers_1_50: { label: 'Números del 1 al 50', short: 'Números 1–50' },
  english_numbers: { label: 'Números en inglés (1–50)', short: 'Números EN' },
  math_ops: { label: 'Operaciones matemáticas simples', short: 'Matemáticas' },
  spanish_words: { label: 'Reconocer palabras en español', short: 'Palabras ES' },
  english_words: { label: 'Reconocer palabras en inglés', short: 'Palabras EN' },
};

export const DEFAULT_UNDO_CHALLENGE_CONFIG: UndoChallengeConfig = {
  enabled: false,
  phoneticGroup: 1,
  enabledCategories: [
    'syllables',
    'numbers_1_50',
    'english_numbers',
    'math_ops',
    'spanish_words',
    'english_words',
  ],
  selectedSyllables: ['ma', 'me', 'mi', 'mo', 'mu', 'pa', 'pe', 'pi', 'po', 'pu', 'sa', 'la'],
  customWords: [],
};

export type DifficultyTier = 1 | 2 | 3 | 4;

export interface ChallengeQuestion {
  id: string;
  category: ChallengeCategory;
  tier: DifficultyTier;
  tierLabel: string;
  prompt: string;
  helperText?: string;
  visualBadge?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  speechText?: string;
  speechLang?: 'es-ES' | 'en-US';
}

export function getTierForPiece(pieceType: PieceType): {
  tier: DifficultyTier;
  label: string;
  pieceName: string;
} {
  if (pieceType === 'p') {
    return { tier: 1, label: 'Nivel 1 · Casi trivial (Peón)', pieceName: 'Peón' };
  }
  if (pieceType === 'n') {
    return { tier: 2, label: 'Nivel 2 · Básico (Caballo)', pieceName: 'Caballo' };
  }
  if (pieceType === 'b') {
    return { tier: 2, label: 'Nivel 2 · Básico (Alfil)', pieceName: 'Alfil' };
  }
  if (pieceType === 'r') {
    return { tier: 3, label: 'Nivel 3 · Intermedio (Torre)', pieceName: 'Torre' };
  }
  return { tier: 4, label: 'Nivel 4 · Reto Mayor (Dama)', pieceName: 'Dama' };
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildOptions(correct: string, distractors: string[], count: number): {
  options: string[];
  correctIndex: number;
} {
  const unique = new Set<string>([correct]);
  for (const d of shuffle(distractors)) {
    if (unique.size >= count) break;
    if (d && d.toLowerCase() !== correct.toLowerCase()) {
      unique.add(d);
    }
  }
  const options = shuffle(Array.from(unique));
  return {
    options,
    correctIndex: options.indexOf(correct),
  };
}

const SPANISH_NUMS_0_19 = [
  'cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve',
  'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve',
];
const SPANISH_TENS = ['', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta'];

function numberToSpanish(n: number): string {
  if (n < 20) return SPANISH_NUMS_0_19[n];
  if (n === 20) return 'veinte';
  if (n < 30) return `veinti${SPANISH_NUMS_0_19[n - 20]}`;
  const ten = Math.floor(n / 10);
  const unit = n % 10;
  return unit === 0 ? SPANISH_TENS[ten] : `${SPANISH_TENS[ten]} y ${SPANISH_NUMS_0_19[unit]}`;
}

const EN_ONES = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
  'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen',
];
const EN_TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty'];

function numberToEnglish(n: number): string {
  if (n < 20) return EN_ONES[n];
  const ten = Math.floor(n / 10);
  const unit = n % 10;
  return unit === 0 ? EN_TENS[ten] : `${EN_TENS[ten]}-${EN_ONES[unit]}`;
}

function mutateWordClose(word: string): string[] {
  const lower = word.toLowerCase();
  const variants: string[] = [];
  const vowelSwap: Record<string, string> = { a: 'e', e: 'a', i: 'e', o: 'a', u: 'o', á: 'é', ó: 'á' };
  const consSwap: Record<string, string> = {
    m: 'n', p: 'b', b: 'v', s: 'z', t: 'd', l: 'r', c: 's', f: 'v', g: 'j',
  };

  for (let i = 0; i < lower.length; i++) {
    const ch = lower[i];
    if (vowelSwap[ch]) {
      variants.push(lower.slice(0, i) + vowelSwap[ch] + lower.slice(i + 1));
    }
    if (consSwap[ch]) {
      variants.push(lower.slice(0, i) + consSwap[ch] + lower.slice(i + 1));
    }
  }
  if (lower.length >= 4) {
    variants.push(lower.slice(0, 1) + lower.slice(2));
    variants.push(lower.slice(0, 2) + lower[1] + lower.slice(2));
  }
  return variants.filter((v) => v !== lower);
}

function splitWordToSyllablesFallback(word: string): string[] {
  const clean = word.trim().toLowerCase();
  const chunks = clean.match(/[^aeiouáéíóúü]*[aeiouáéíóúü]+(?:(?![aeiouáéíóúü]{1,2}[aeiouáéíóúü])[^aeiouáéíóúü])?/gi);
  if (chunks && chunks.length >= 2) return chunks;
  return [clean];
}

function generateSyllablesQuestion(
  tier: DifficultyTier,
  tierLabel: string,
  config: UndoChallengeConfig
): ChallengeQuestion {
  const group = PHONETIC_GROUPS[config.phoneticGroup];
  const activeSyllables =
    config.selectedSyllables.length > 0
      ? config.selectedSyllables.map((s) => s.trim().toLowerCase()).filter(Boolean)
      : group.syllables;

  const targetSyl = pickRandom(activeSyllables);
  const pool = Array.from(new Set([...activeSyllables, ...group.syllables]));

  // Find Spanish words in phonetic group (including parent custom words) matching or falling back cleanly
  const allEsWords = [
    ...config.customWords.filter((w) => w.lang === 'es' && w.phoneticGroup <= config.phoneticGroup),
    ...group.spanishWords,
  ];

  if (tier === 1) {
    const farDistractors = pool.filter(
      (s) => s !== targetSyl && s[0] !== targetSyl[0] && s[s.length - 1] !== targetSyl[targetSyl.length - 1]
    );
    const { options, correctIndex } = buildOptions(
      targetSyl.toUpperCase(),
      (farDistractors.length >= 2 ? farDistractors : pool).map((s) => s.toUpperCase()),
      3
    );
    return {
      id: `syl-1-${Date.now()}`,
      category: 'syllables',
      tier,
      tierLabel,
      prompt: `Toca la sílaba "${targetSyl.toUpperCase()}"`,
      helperText: 'Pregunta inicial dentro de las sílabas elegidas por tus papás.',
      visualBadge: targetSyl.toUpperCase(),
      options,
      correctIndex,
      explanation: `¡Muy bien! Esa sílaba se lee "${targetSyl.toUpperCase()}".`,
      speechText: targetSyl,
      speechLang: 'es-ES',
    };
  }

  if (tier === 2) {
    const matchingWord = allEsWords.find((w) =>
      (w.syllables || splitWordToSyllablesFallback(w.word)).some((s) => s.toLowerCase() === targetSyl)
    );
    if (matchingWord) {
      const syls = matchingWord.syllables || splitWordToSyllablesFallback(matchingWord.word);
      const first = syls[0].toUpperCase();
      const closeDistractors = pool
        .filter((s) => s.toUpperCase() !== first)
        .sort((a, b) => (a[0] === first[0].toLowerCase() ? -1 : b[0] === first[0].toLowerCase() ? 1 : 0))
        .map((s) => s.toUpperCase());
      const { options, correctIndex } = buildOptions(first, closeDistractors, 4);
      return {
        id: `syl-2-${Date.now()}`,
        category: 'syllables',
        tier,
        tierLabel,
        prompt: `¿Con qué sílaba empieza la palabra "${matchingWord.word.toUpperCase()}"?`,
        helperText: `Pista: ${matchingWord.clue}`,
        visualBadge: matchingWord.clue,
        options,
        correctIndex,
        explanation: `¡Correcto! "${matchingWord.word.toUpperCase()}" empieza con ${first}.`,
        speechText: matchingWord.word,
        speechLang: 'es-ES',
      };
    }
    const close = pool.filter(
      (s) => s !== targetSyl && (s[0] === targetSyl[0] || s[s.length - 1] === targetSyl[targetSyl.length - 1])
    );
    const { options, correctIndex } = buildOptions(
      targetSyl.toUpperCase(),
      [...close, ...pool].map((s) => s.toUpperCase()),
      4
    );
    return {
      id: `syl-2-${Date.now()}`,
      category: 'syllables',
      tier,
      tierLabel,
      prompt: `Encuentra la sílaba "${targetSyl.toUpperCase()}" entre sílabas parecidas:`,
      visualBadge: '🔤',
      options,
      correctIndex,
      explanation: `¡Excelente lectura! Encontraste "${targetSyl.toUpperCase()}".`,
      speechText: targetSyl,
      speechLang: 'es-ES',
    };
  }

  if (tier === 3) {
    const candidate =
      allEsWords.find((w) => {
        const s = w.syllables || splitWordToSyllablesFallback(w.word);
        return s.length >= 2 && s.some((x) => activeSyllables.includes(x.toLowerCase()));
      }) || pickRandom(allEsWords);
    const syls = candidate.syllables || splitWordToSyllablesFallback(candidate.word);
    const missingIdx = syls.findIndex((x) => activeSyllables.includes(x.toLowerCase()));
    const idx = missingIdx >= 0 ? missingIdx : 0;
    const missing = syls[idx].toUpperCase();
    const masked = syls.map((s, i) => (i === idx ? '___' : s.toUpperCase())).join(' · ');

    const { options, correctIndex } = buildOptions(
      missing,
      pool.filter((s) => s.toUpperCase() !== missing).map((s) => s.toUpperCase()),
      4
    );
    return {
      id: `syl-3-${Date.now()}`,
      category: 'syllables',
      tier,
      tierLabel,
      prompt: `¿Qué sílaba falta para formar "${candidate.word.toUpperCase()}"?`,
      helperText: `${candidate.clue}  ${masked}`,
      visualBadge: masked,
      options,
      correctIndex,
      explanation: `¡Genial! Al poner ${missing} se forma "${candidate.word.toUpperCase()}".`,
      speechText: candidate.word,
      speechLang: 'es-ES',
    };
  }

  // Tier 4 (Dama): Full multi-syllable assembly / close separation within phonetic group
  const multiWord =
    pickRandom(
      allEsWords.filter((w) => (w.syllables || splitWordToSyllablesFallback(w.word)).length >= 2)
    ) || pickRandom(allEsWords);
  const syls = (multiWord.syllables || splitWordToSyllablesFallback(multiWord.word)).map((s) =>
    s.toUpperCase()
  );
  const correctSplit = syls.join(' - ');
  const alt1 = [...syls].reverse().join(' - ');
  const alt2 = syls.map((s, i) => (i === 0 ? (s[0] === 'M' ? 'N' + s.slice(1) : 'B' + s.slice(1)) : s)).join(' - ');
  const alt3 = syls
    .map((s, i) => (i === syls.length - 1 ? s.slice(0, -1) + (s.endsWith('A') ? 'O' : 'A') : s))
    .join(' - ');
  const { options, correctIndex } = buildOptions(correctSplit, [alt1, alt2, alt3], 4);

  return {
    id: `syl-4-${Date.now()}`,
    category: 'syllables',
    tier,
    tierLabel,
    prompt: `Reto de Dama: ¿Cómo se separa en sílabas la palabra "${multiWord.word.toUpperCase()}"?`,
    helperText: `Pista: ${multiWord.clue}`,
    visualBadge: multiWord.clue,
    options,
    correctIndex,
    explanation: `¡Campeón! "${multiWord.word.toUpperCase()}" se divide en ${correctSplit}.`,
    speechText: multiWord.word,
    speechLang: 'es-ES',
  };
}

function generateNumbers1To50Question(
  tier: DifficultyTier,
  tierLabel: string
): ChallengeQuestion {
  if (tier === 1) {
    const n = Math.floor(Math.random() * 10) + 1; // 1..10
    const next = n + 1;
    const { options, correctIndex } = buildOptions(
      String(next),
      [String(next + 3), String(Math.max(1, next - 2)), String(next + 6)],
      3
    );
    return {
      id: `num-1-${Date.now()}`,
      category: 'numbers_1_50',
      tier,
      tierLabel,
      prompt: `¿Qué número sigue después del ${n}?`,
      visualBadge: `${n} → ?`,
      options,
      correctIndex,
      explanation: `¡Exacto! Después del ${n} sigue el ${next}.`,
      speechText: `¿Qué número sigue después del ${n}?`,
      speechLang: 'es-ES',
    };
  }

  if (tier === 2) {
    const n = Math.floor(Math.random() * 20) + 5; // 5..24
    const prev = n - 1;
    const { options, correctIndex } = buildOptions(
      String(prev),
      [String(n + 1), String(prev - 2), String(n + 3), String(Math.max(1, prev - 5))],
      4
    );
    return {
      id: `num-2-${Date.now()}`,
      category: 'numbers_1_50',
      tier,
      tierLabel,
      prompt: `¿Qué número va justo ANTES del ${n}?`,
      visualBadge: `? ← ${n}`,
      options,
      correctIndex,
      explanation: `¡Muy bien! Justo antes del ${n} está el ${prev}.`,
      speechText: `¿Qué número va justo antes del ${n}?`,
      speechLang: 'es-ES',
    };
  }

  if (tier === 3) {
    const n = Math.floor(Math.random() * 30) + 21; // 21..50
    const word = numberToSpanish(n);
    const swapped = Number(String(n).split('').reverse().join(''));
    const { options, correctIndex } = buildOptions(
      String(n),
      [String(swapped), String(Math.min(50, n + 10)), String(Math.max(1, n - 10)), String(n === 50 ? 49 : n + 1)],
      4
    );
    return {
      id: `num-3-${Date.now()}`,
      category: 'numbers_1_50',
      tier,
      tierLabel,
      prompt: `¿Cuál número corresponde a "${word}"?`,
      visualBadge: '🔢 1–50',
      options,
      correctIndex,
      explanation: `¡Correcto! "${word}" se escribe ${n}.`,
      speechText: word,
      speechLang: 'es-ES',
    };
  }

  // Tier 4 (Dama): Reverse sequence or tricky 1..50 recognition
  const start = Math.floor(Math.random() * 20) + 30; // 30..49
  const step = pickRandom([2, 3]);
  const a = start;
  const b = start - step;
  const c = start - step * 2;
  const ans = start - step * 3;
  const { options, correctIndex } = buildOptions(
    String(ans),
    [String(ans + 1), String(ans - 1), String(ans + step), String(Math.max(1, ans - step))],
    4
  );
  return {
    id: `num-4-${Date.now()}`,
    category: 'numbers_1_50',
    tier,
    tierLabel,
    prompt: `Reto de Dama: Completa la serie hacia atrás: ${a}, ${b}, ${c}, ___`,
    helperText: `Fíjate cuánto baja en cada salto (del 1 al 50).`,
    visualBadge: `${a} · ${b} · ${c} · ?`,
    options,
    correctIndex,
    explanation: `¡Brillante! Bajando de ${step} en ${step} sigue el ${ans}.`,
  };
}

function generateEnglishNumbersQuestion(
  tier: DifficultyTier,
  tierLabel: string
): ChallengeQuestion {
  const min = tier === 1 ? 1 : tier === 2 ? 11 : tier === 3 ? 21 : 31;
  const max = tier === 1 ? 10 : tier === 2 ? 20 : tier === 3 ? 40 : 50;
  const n = Math.floor(Math.random() * (max - min + 1)) + min;
  const en = numberToEnglish(n);

  if (tier <= 2) {
    const distractorNums: string[] = [];
    for (let k = min; k <= max; k++) {
      if (k !== n) distractorNums.push(String(k));
    }
    const { options, correctIndex } = buildOptions(String(n), distractorNums, tier === 1 ? 3 : 4);
    return {
      id: `enn-12-${Date.now()}`,
      category: 'english_numbers',
      tier,
      tierLabel,
      prompt: `¿Qué número en inglés es "${en.toUpperCase()}"?`,
      visualBadge: '🇬🇧 1–50',
      options,
      correctIndex,
      explanation: `¡Genial! "${en}" significa ${n}.`,
      speechText: en,
      speechLang: 'en-US',
    };
  }

  // Tier 3-4: Choose the exact English spelling for a 21..50 number
  const d1 = numberToEnglish(n === 50 ? 49 : n + 1);
  const d2 = numberToEnglish(n > 10 ? n - 10 : n + 10);
  const d3 = numberToEnglish(Math.max(1, n - 1));
  const { options, correctIndex } = buildOptions(en, [d1, d2, d3], 4);

  return {
    id: `enn-34-${Date.now()}`,
    category: 'english_numbers',
    tier,
    tierLabel,
    prompt: `¿Cómo se escribe el número ${n} en inglés?`,
    visualBadge: String(n),
    options,
    correctIndex,
    explanation: `¡Muy bien! ${n} en inglés se escribe "${en}".`,
    speechText: en,
    speechLang: 'en-US',
  };
}

function generateMathOpsQuestion(
  tier: DifficultyTier,
  tierLabel: string
): ChallengeQuestion {
  let prompt = '';
  let answer = 0;
  let helper = '';
  let explanation = '';

  if (tier === 1) {
    const a = Math.floor(Math.random() * 4) + 1;
    const b = Math.floor(Math.random() * 3) + 1;
    answer = a + b;
    prompt = `¿Cuánto es ${a} + ${b}?`;
    helper = `${'⭐'.repeat(a)} + ${'⭐'.repeat(b)}`;
    explanation = `¡Excelente! ${a} + ${b} = ${answer}.`;
  } else if (tier === 2) {
    const isSub = Math.random() > 0.5;
    if (isSub) {
      const a = Math.floor(Math.random() * 6) + 6; // 6..11
      const b = Math.floor(Math.random() * 4) + 1; // 1..4
      answer = a - b;
      prompt = `¿Cuánto es ${a} - ${b}?`;
      explanation = `¡Correcto! ${a} menos ${b} es ${answer}.`;
    } else {
      const a = Math.floor(Math.random() * 7) + 3;
      const b = Math.floor(Math.random() * 6) + 2;
      answer = a + b;
      prompt = `¿Cuánto es ${a} + ${b}?`;
      explanation = `¡Muy bien! ${a} + ${b} = ${answer}.`;
    }
  } else if (tier === 3) {
    const isSub = Math.random() > 0.5;
    if (isSub) {
      const a = Math.floor(Math.random() * 14) + 15; // 15..28
      const b = Math.floor(Math.random() * 8) + 4;   // 4..11
      answer = a - b;
      prompt = `¿Cuánto es ${a} - ${b}?`;
      explanation = `¡Genial! ${a} - ${b} = ${answer}.`;
    } else {
      const a = Math.floor(Math.random() * 15) + 10; // 10..24
      const b = Math.floor(Math.random() * 10) + 5;  // 5..14
      answer = a + b;
      prompt = `¿Cuánto es ${a} + ${b}?`;
      explanation = `¡Exacto! ${a} + ${b} = ${answer}.`;
    }
  } else {
    // Tier 4 (Dama): Missing number or two-digit operation within 50
    const mode = Math.random();
    if (mode < 0.5) {
      const a = Math.floor(Math.random() * 15) + 12;
      const b = Math.floor(Math.random() * 15) + 10;
      answer = a + b;
      prompt = `Reto de Dama: ¿Cuánto es ${a} + ${b}?`;
      explanation = `¡Súper cálculo! ${a} + ${b} = ${answer}.`;
    } else {
      const total = Math.floor(Math.random() * 15) + 15; // 15..29
      const part = Math.floor(Math.random() * 9) + 5;    // 5..13
      answer = total - part;
      prompt = `Reto de Dama: ¿Qué número falta? ${part} + ___ = ${total}`;
      explanation = `¡Brillante! ${part} + ${answer} = ${total}.`;
    }
  }

  const distractors = [
    String(answer + 1),
    String(Math.max(0, answer - 1)),
    String(answer + 2),
    String(Math.max(0, answer - 2)),
    String(answer + 5),
  ];
  const { options, correctIndex } = buildOptions(String(answer), distractors, tier === 1 ? 3 : 4);

  return {
    id: `math-${tier}-${Date.now()}`,
    category: 'math_ops',
    tier,
    tierLabel,
    prompt,
    helperText: helper || undefined,
    visualBadge: '🧮',
    options,
    correctIndex,
    explanation,
  };
}

function generateWordRecognitionQuestion(
  lang: 'es' | 'en',
  tier: DifficultyTier,
  tierLabel: string,
  config: UndoChallengeConfig
): ChallengeQuestion {
  const group = PHONETIC_GROUPS[config.phoneticGroup];
  const customForLang = config.customWords.filter(
    (w) => w.lang === lang && w.phoneticGroup <= config.phoneticGroup
  );
  const builtIn = lang === 'es' ? group.spanishWords : group.englishWords;
  const combined = customForLang.length > 0 && Math.random() < 0.6
    ? customForLang
    : [...customForLang, ...builtIn];

  // Filter length slightly by tier while staying strictly inside phonetic group
  const sortedByLength = [...combined].sort((a, b) => a.word.length - b.word.length);
  const candidatePool =
    tier === 1
      ? sortedByLength.slice(0, Math.max(3, Math.ceil(sortedByLength.length * 0.55)))
      : tier === 4
      ? sortedByLength.slice(Math.floor(sortedByLength.length * 0.45))
      : sortedByLength;

  const target = pickRandom(candidatePool.length > 0 ? candidatePool : combined);
  const correctWord = target.word.toUpperCase();

  let distractors: string[] = [];
  if (tier <= 2) {
    // Distinct words from the pool (trivial at tier 1, slightly more at tier 2)
    distractors = combined
      .filter((w) => w.word.toLowerCase() !== target.word.toLowerCase())
      .map((w) => w.word.toUpperCase());
  } else {
    // Tier 3 & 4: close phonetic / spelling variants + same-group words!
    const mutated = mutateWordClose(target.word).map((w) => w.toUpperCase());
    const sameInitial = combined
      .filter(
        (w) =>
          w.word.toLowerCase() !== target.word.toLowerCase() &&
          w.word[0]?.toLowerCase() === target.word[0]?.toLowerCase()
      )
      .map((w) => w.word.toUpperCase());
    distractors = [...mutated, ...sameInitial, ...combined.map((w) => w.word.toUpperCase())];
  }

  const { options, correctIndex } = buildOptions(correctWord, distractors, tier === 1 ? 3 : 4);
  const langLabel = lang === 'es' ? 'español' : 'inglés';

  return {
    id: `word-${lang}-${tier}-${Date.now()}`,
    category: lang === 'es' ? 'spanish_words' : 'english_words',
    tier,
    tierLabel,
    prompt:
      tier === 4
        ? `Reto de Dama: Lee con atención y elige la palabra correcta en ${langLabel} para:`
        : `¿Cuál de estas palabras escritas en ${langLabel} corresponde a:`,
    helperText: target.clue,
    visualBadge: target.clue,
    options,
    correctIndex,
    explanation: `¡Muy bien! Se escribe "${correctWord}" (${target.clue}).`,
    speechText: target.word,
    speechLang: lang === 'es' ? 'es-ES' : 'en-US',
  };
}

export function generatePieceRescueQuestion(
  pieceType: PieceType,
  config: UndoChallengeConfig
): ChallengeQuestion {
  const { tier, label } = getTierForPiece(pieceType);
  const categories =
    config.enabledCategories.length > 0
      ? config.enabledCategories
      : DEFAULT_UNDO_CHALLENGE_CONFIG.enabledCategories;
  const category = pickRandom(categories);

  switch (category) {
    case 'syllables':
      return generateSyllablesQuestion(tier, label, config);
    case 'numbers_1_50':
      return generateNumbers1To50Question(tier, label);
    case 'english_numbers':
      return generateEnglishNumbersQuestion(tier, label);
    case 'math_ops':
      return generateMathOpsQuestion(tier, label);
    case 'spanish_words':
      return generateWordRecognitionQuestion('es', tier, label, config);
    case 'english_words':
      return generateWordRecognitionQuestion('en', tier, label, config);
  }
}
