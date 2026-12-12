import { Chess, Move, Square } from 'chess.js';
import { BotLevel, PieceColor, PieceType } from '../types/chess';

const PIECE_NAMES_ES: Record<PieceType, string> = {
  p: 'Peón',
  n: 'Caballo',
  b: 'Alfil',
  r: 'Torre',
  q: 'Dama',
  k: 'Rey',
};

const SPANISH_PIECE_LETTER: Record<PieceType, string> = {
  p: '',
  n: 'C',
  b: 'A',
  r: 'T',
  q: 'D',
  k: 'R',
};

export function toSpanishSan(san: string): string {
  if (san.startsWith('O-O')) return san;
  const map: Record<string, string> = {
    N: 'C',
    B: 'A',
    R: 'T',
    Q: 'D',
    K: 'R',
  };
  let out = san;
  if (map[out[0]]) {
    out = map[out[0]] + out.slice(1);
  }
  // Promotion e.g. e8=Q -> e8=D
  out = out.replace(/=([NBRQ])/, (_, p) => `=${map[p] || p}`);
  return out;
}

export function describeMoveFriendly(move: {
  piece: PieceType;
  from: string;
  to: string;
  san: string;
  captured?: PieceType;
}): string {
  if (move.san === 'O-O' || move.san === 'O-O+') {
    return '¡Enroque corto! El Rey se resguarda y la Torre sale a ayudar.';
  }
  if (move.san === 'O-O-O' || move.san === 'O-O-O+') {
    return '¡Enroque largo! El Rey viaja seguro hacia el flanco de Dama.';
  }
  const pieceName = PIECE_NAMES_ES[move.piece];
  if (move.captured) {
    const capName = PIECE_NAMES_ES[move.captured];
    return `${pieceName} camina de ${move.from} a ${move.to} y captura un ${capName}.`;
  }
  if (move.piece === 'n') {
    return `El Caballo da un salto en L de ${move.from} a ${move.to}.`;
  }
  return `${pieceName} avanza de ${move.from} a ${move.to}.`;
}

export function getSpanishPieceLetter(type: PieceType): string {
  return SPANISH_PIECE_LETTER[type];
}

export function getPieceNameEs(type: PieceType): string {
  return PIECE_NAMES_ES[type];
}

// Piece-square tables and values for educational AI bot
const PIECE_VALUES: Record<PieceType, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
};

const PAWN_PST = [
  0,  0,  0,  0,  0,  0,  0,  0,
  50, 50, 50, 50, 50, 50, 50, 50,
  10, 10, 20, 30, 30, 20, 10, 10,
  5,  5, 10, 25, 25, 10,  5,  5,
  0,  0,  0, 22, 22,  0,  0,  0,
  5, -5,-10,  0,  0,-10, -5,  5,
  5, 10, 10,-20,-20, 10, 10,  5,
  0,  0,  0,  0,  0,  0,  0,  0,
];

const KNIGHT_PST = [
  -50,-40,-30,-30,-30,-30,-40,-50,
  -40,-20,  0,  0,  0,  0,-20,-40,
  -30,  0, 10, 15, 15, 10,  0,-30,
  -30,  5, 15, 20, 20, 15,  5,-30,
  -30,  0, 15, 20, 20, 15,  0,-30,
  -30,  5, 10, 15, 15, 10,  5,-30,
  -40,-20,  0,  5,  5,  0,-20,-40,
  -50,-40,-30,-30,-30,-30,-40,-50,
];

const CENTER_PST = [
  -20,-10,-10,-10,-10,-10,-10,-20,
  -10,  0,  0,  0,  0,  0,  0,-10,
  -10,  0,  5, 10, 10,  5,  0,-10,
  -10,  5,  5, 10, 10,  5,  5,-10,
  -10,  0, 10, 10, 10, 10,  0,-10,
  -10, 10, 10, 10, 10, 10, 10,-10,
  -10,  5,  0,  0,  0,  0,  5,-10,
  -20,-10,-10,-10,-10,-10,-10,-20,
];

function evaluateBoard(chess: Chess): number {
  if (chess.isCheckmate()) {
    return chess.turn() === 'w' ? -99999 : 99999;
  }
  if (chess.isDraw() || chess.isStalemate()) return 0;

  let score = 0;
  const board = chess.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const sq = board[r][c];
      if (!sq) continue;
      const idx = sq.color === 'w' ? r * 8 + c : (7 - r) * 8 + c;
      let val = PIECE_VALUES[sq.type];
      if (sq.type === 'p') val += PAWN_PST[idx];
      else if (sq.type === 'n') val += KNIGHT_PST[idx];
      else if (sq.type === 'b' || sq.type === 'q') val += CENTER_PST[idx];
      score += sq.color === 'w' ? val : -val;
    }
  }
  return score;
}

function minimax(
  chess: Chess,
  depth: number,
  alpha: number,
  beta: number,
  maximizing: boolean
): number {
  if (depth === 0 || chess.isGameOver()) {
    return evaluateBoard(chess);
  }
  const moves = chess.moves({ verbose: true });
  // Sort captures first for faster alpha-beta pruning
  moves.sort((a, b) => (b.captured ? 1 : 0) - (a.captured ? 1 : 0));

  if (maximizing) {
    let maxEval = -Infinity;
    for (const m of moves) {
      chess.move(m);
      const ev = minimax(chess, depth - 1, alpha, beta, false);
      chess.undo();
      if (ev > maxEval) maxEval = ev;
      if (ev > alpha) alpha = ev;
      if (beta <= alpha) break;
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const m of moves) {
      chess.move(m);
      const ev = minimax(chess, depth - 1, alpha, beta, true);
      chess.undo();
      if (ev < minEval) minEval = ev;
      if (ev < beta) beta = ev;
      if (beta <= alpha) break;
    }
    return minEval;
  }
}

export function chooseBotMove(fen: string, level: BotLevel): Move | null {
  const chess = new Chess(fen);
  const moves = chess.moves({ verbose: true });
  if (moves.length === 0) return null;

  // Level 1 (Lúa): Friendly beginner — mostly picks random developing moves or obvious captures (50% chance)
  if (level === 1) {
    const captures = moves.filter((m) => m.captured);
    if (captures.length > 0 && Math.random() < 0.45) {
      return captures[Math.floor(Math.random() * captures.length)];
    }
    const centerOrDevelop = moves.filter((m) =>
      ['e4', 'e5', 'd4', 'd5', 'c4', 'f4', 'c5', 'f5', 'f3', 'c3', 'f6', 'c6'].includes(m.to)
    );
    if (centerOrDevelop.length > 0 && Math.random() < 0.65) {
      return centerOrDevelop[Math.floor(Math.random() * centerOrDevelop.length)];
    }
    return moves[Math.floor(Math.random() * moves.length)];
  }

  const maximizing = chess.turn() === 'w';
  const depth = level === 2 ? 2 : 3;

  let bestMoves: Move[] = [];
  let bestScore = maximizing ? -Infinity : Infinity;

  // Shuffle slightly to keep games fresh
  const shuffled = [...moves].sort(() => Math.random() - 0.5);

  for (const m of shuffled) {
    chess.move(m);
    const score = minimax(chess, depth - 1, -Infinity, Infinity, !maximizing);
    chess.undo();

    if (maximizing) {
      if (score > bestScore) {
        bestScore = score;
        bestMoves = [m];
      } else if (score === bestScore) {
        bestMoves.push(m);
      }
    } else {
      if (score < bestScore) {
        bestScore = score;
        bestMoves = [m];
      } else if (score === bestScore) {
        bestMoves.push(m);
      }
    }
  }

  // Level 2 occasionally picks second best or adds tiny randomness
  if (level === 2 && moves.length > 3 && Math.random() < 0.2) {
    return shuffled[0];
  }

  return bestMoves[Math.floor(Math.random() * bestMoves.length)] || moves[0];
}

export interface FriendlyHint {
  from: string;
  to: string;
  san: string;
  spanishSan: string;
  reason: string;
}

export function getFriendlyHint(fen: string): FriendlyHint | null {
  const chess = new Chess(fen);
  const moves = chess.moves({ verbose: true });
  if (moves.length === 0) return null;

  const maximizing = chess.turn() === 'w';
  let bestMove = moves[0];
  let bestScore = maximizing ? -Infinity : Infinity;

  for (const m of moves) {
    chess.move(m);
    const score = minimax(chess, 2, -Infinity, Infinity, !maximizing);
    chess.undo();
    if (maximizing ? score > bestScore : score < bestScore) {
      bestScore = score;
      bestMove = m;
    }
  }

  let reason = `Mover tu ${PIECE_NAMES_ES[bestMove.piece]} a ${bestMove.to} mejora la posición de tu equipo.`;
  if (bestMove.san.includes('#')) {
    reason = `¡Atención! Moviendo tu ${PIECE_NAMES_ES[bestMove.piece]} a ${bestMove.to} logras Jaque Mate.`;
  } else if (bestMove.san.includes('+')) {
    reason = `Con ${PIECE_NAMES_ES[bestMove.piece]} a ${bestMove.to} das Jaque al Rey rival.`;
  } else if (bestMove.captured) {
    reason = `Puedes capturar un ${PIECE_NAMES_ES[bestMove.captured]} en ${bestMove.to} con tu ${PIECE_NAMES_ES[bestMove.piece]}.`;
  } else if (bestMove.san.startsWith('O-O')) {
    reason = '¡Es buen momento para enrocar! Así proteges a tu Rey y activas la Torre.';
  } else if (['d4', 'e4', 'd5', 'e5', 'c4', 'c5'].includes(bestMove.to)) {
    reason = `Llevar tu ${PIECE_NAMES_ES[bestMove.piece]} a ${bestMove.to} ayuda a controlar el centro del tablero.`;
  } else if ((bestMove.piece === 'n' || bestMove.piece === 'b') && (bestMove.from[1] === '1' || bestMove.from[1] === '8')) {
    reason = `Saca tu ${PIECE_NAMES_ES[bestMove.piece]} hacia ${bestMove.to} para que participe en el juego.`;
  }

  return {
    from: bestMove.from,
    to: bestMove.to,
    san: bestMove.san,
    spanishSan: toSpanishSan(bestMove.san),
    reason,
  };
}

/**
 * Sandbox legal move generator for Stage 1 lessons (where there may not be Kings on the board).
 */
export function getSandboxLegalTargets(
  boardMap: Record<string, { type: PieceType; color: PieceColor }>,
  fromSquare: string
): string[] {
  const piece = boardMap[fromSquare];
  if (!piece) return [];

  const file = fromSquare.charCodeAt(0) - 97; // 0..7
  const rank = parseInt(fromSquare[1], 10) - 1; // 0..7
  const targets: string[] = [];

  const toSq = (f: number, r: number) =>
    f >= 0 && f < 8 && r >= 0 && r < 8 ? `${String.fromCharCode(97 + f)}${r + 1}` : null;

  const addRay = (df: number, dr: number, maxSteps = 7) => {
    for (let step = 1; step <= maxSteps; step++) {
      const sq = toSq(file + df * step, rank + dr * step);
      if (!sq) break;
      const occupant = boardMap[sq];
      if (!occupant) {
        targets.push(sq);
      } else {
        if (occupant.color !== piece.color) {
          targets.push(sq);
        }
        break;
      }
    }
  };

  switch (piece.type) {
    case 'r':
      addRay(1, 0);
      addRay(-1, 0);
      addRay(0, 1);
      addRay(0, -1);
      break;
    case 'b':
      addRay(1, 1);
      addRay(1, -1);
      addRay(-1, 1);
      addRay(-1, -1);
      break;
    case 'q':
      addRay(1, 0);
      addRay(-1, 0);
      addRay(0, 1);
      addRay(0, -1);
      addRay(1, 1);
      addRay(1, -1);
      addRay(-1, 1);
      addRay(-1, -1);
      break;
    case 'k':
      addRay(1, 0, 1);
      addRay(-1, 0, 1);
      addRay(0, 1, 1);
      addRay(0, -1, 1);
      addRay(1, 1, 1);
      addRay(1, -1, 1);
      addRay(-1, 1, 1);
      addRay(-1, -1, 1);
      break;
    case 'n': {
      const jumps = [
        [1, 2], [2, 1], [2, -1], [1, -2],
        [-1, -2], [-2, -1], [-2, 1], [-1, 2],
      ];
      for (const [df, dr] of jumps) {
        const sq = toSq(file + df, rank + dr);
        if (!sq) continue;
        const occupant = boardMap[sq];
        if (!occupant || occupant.color !== piece.color) {
          targets.push(sq);
        }
      }
      break;
    }
    case 'p': {
      const dir = piece.color === 'w' ? 1 : -1;
      const oneStep = toSq(file, rank + dir);
      if (oneStep && !boardMap[oneStep]) {
        targets.push(oneStep);
        const startRank = piece.color === 'w' ? 1 : 6;
        const twoStep = toSq(file, rank + dir * 2);
        if (rank === startRank && twoStep && !boardMap[twoStep]) {
          targets.push(twoStep);
        }
      }
      for (const df of [-1, 1]) {
        const capSq = toSq(file + df, rank + dir);
        if (capSq && boardMap[capSq] && boardMap[capSq].color !== piece.color) {
          targets.push(capSq);
        }
      }
      break;
    }
  }

  return targets;
}

export function fenToPieceMap(fen: string): Record<string, { type: PieceType; color: PieceColor }> {
  const chess = new Chess(fen);
  const map: Record<string, { type: PieceType; color: PieceColor }> = {};
  const board = chess.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const sq = board[r][c];
      if (sq) {
        const square = `${String.fromCharCode(97 + c)}${8 - r}` as Square;
        map[square] = { type: sq.type, color: sq.color };
      }
    }
  }
  return map;
}
