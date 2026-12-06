// Ludo engine — pure rules, no React, no timers, no DOM.
// ─────────────────────────────────────────────────────────────────
// Rules ported from the Ludo demo artifact (Dec 2026):
//  • 52-cell shared track on a 15x15 board, clockwise.
//  • Token progress: -1 in base, 0-50 on the shared track,
//    51-55 in the player's own home column, 56 finished.
//  • Roll a 6 to leave base; exact roll needed to finish.
//  • Extra turn on a 6, on a capture, or on finishing a token.
//  • Three consecutive 6s forfeits the turn.
//  • 8 safe cells (4 start cells + 4 star cells): no capture there.
//  • Capture sends EVERY opponent token on the landing cell home.
//  • Win: all 4 tokens home (progress 56).
//  • No blockade rule; tokens may stack on one cell.
//  • Play-only: no coins, no betting, no server — the engine
//    knows nothing about money at all.
// ─────────────────────────────────────────────────────────────────

// The 52-cell shared track, clockwise, starting at [6,0].
// Start offsets (demo-verified): Red 1, Green 14, Yellow 27,
// Blue 40 — PATH[1] is Red's start, PATH[14] Green's, etc.
export const PATH = [
  [6, 0], [6, 1], [6, 2], [6, 3], [6, 4], [6, 5], // 0-5
  [5, 6], [4, 6], [3, 6], [2, 6], [1, 6], [0, 6], // 6-11
  [0, 7], // 12
  [0, 8], [1, 8], [2, 8], [3, 8], [4, 8], [5, 8], // 13-18
  [6, 9], [6, 10], [6, 11], [6, 12], [6, 13], [6, 14], // 19-24
  [7, 14], // 25
  [8, 14], [8, 13], [8, 12], [8, 11], [8, 10], [8, 9], // 26-31
  [9, 8], [10, 8], [11, 8], [12, 8], [13, 8], [14, 8], // 32-37
  [14, 7], // 38
  [14, 6], [13, 6], [12, 6], [11, 6], [10, 6], [9, 6], // 39-44
  [8, 5], [8, 4], [8, 3], [8, 2], [8, 1], [8, 0], // 45-50
  [7, 0], // 51
];

// Safe track indices: the 4 start cells (1, 14, 27, 40) + the
// 4 star cells (9, 22, 35, 48).
export const SAFE_TRACK = new Set([1, 9, 14, 22, 27, 35, 40, 48]);
export const STAR_TRACK = [9, 22, 35, 48];

// Arrow cells (arm middles) and the direction play flows there.
export const ARROW_CELLS = {
  '7,0': 0, // points right
  '0,7': 90, // points down
  '7,14': 180, // points left
  '14,7': 270, // points up
};

// Home columns (progress 51-55), one per player.
export const HOME_COLS = [
  [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5]], // Red
  [[1, 7], [2, 7], [3, 7], [4, 7], [5, 7]], // Green
  [[7, 13], [7, 12], [7, 11], [7, 10], [7, 9]], // Yellow
  [[13, 7], [12, 7], [11, 7], [10, 7], [9, 7]], // Blue
];

// Base spots (progress -1), one per token.
export const BASE_SPOTS = [
  [[1, 1], [1, 4], [4, 1], [4, 4]], // Red
  [[1, 10], [1, 13], [4, 10], [4, 13]], // Green
  [[10, 10], [10, 13], [13, 10], [13, 13]], // Yellow
  [[10, 1], [10, 4], [13, 1], [13, 4]], // Blue
];

export const PLAYER_DEFS = [
  { name: 'You', short: 'You', color: '#e11d48', light: '#ffe4e6', dark: '#9f1239', start: 1 },
  { name: 'Green', short: 'Green', color: '#16a34a', light: '#dcfce7', dark: '#14532d', start: 14 },
  { name: 'Yellow', short: 'Yellow', color: '#eab308', light: '#fef9c3', dark: '#713f12', start: 27 },
  { name: 'Blue', short: 'Blue', color: '#2563eb', light: '#dbeafe', dark: '#1e3a8a', start: 40 },
];

// Board cell (row, col) for a token at a given progress.
// Finished tokens (56) sit in the centre; the UI offsets them
// per token so all four stay visible.
export function tokenCell(playerIdx, progress, tokenIdx) {
  if (progress === -1) return BASE_SPOTS[playerIdx][tokenIdx];
  if (progress >= 0 && progress <= 50) return PATH[(PLAYER_DEFS[playerIdx].start + progress) % 52];
  if (progress >= 51 && progress <= 55) return HOME_COLS[playerIdx][progress - 51];
  return [7, 7];
}

// Shared-track index of a token (0-51), or -1 when the token is
// in base, in its home column, or finished (uncapturable).
export function trackIndex(playerIdx, progress) {
  if (progress < 0 || progress > 50) return -1;
  return (PLAYER_DEFS[playerIdx].start + progress) % 52;
}

export function rollDice() {
  return 1 + Math.floor(Math.random() * 6);
}

// Token indices that may move with this dice value. A token in
// base needs a 6; any token needs an exact finish (to <= 56).
export function getMovable(tokens, dice) {
  const out = [];
  tokens.forEach((t, i) => {
    if (t === -1 && dice === 6) out.push(i);
    else if (t >= 0 && t + dice <= 56) out.push(i);
  });
  return out;
}

// Pure move resolution on the PRE-move token arrays.
// allTokens: array of 4 token arrays (only active players matter).
// Returns the mover's new tokens plus what happened.
export function applyMove(allTokens, playerIdx, tokenIdx, dice) {
  const tokens = allTokens[playerIdx].slice();
  const from = tokens[tokenIdx];
  const to = from === -1 ? 0 : from + dice;
  tokens[tokenIdx] = to;
  const finished = to === 56;
  const enteredHome = to >= 51 && to <= 55;
  let landedSafe = false;
  const captured = [];
  if (to >= 0 && to <= 50) {
    const ti = trackIndex(playerIdx, to);
    landedSafe = SAFE_TRACK.has(ti);
    if (!landedSafe) {
      allTokens.forEach((oppTokens, oi) => {
        if (oi === playerIdx || !oppTokens) return;
        oppTokens.forEach((op, oj) => {
          if (op >= 0 && op <= 50 && trackIndex(oi, op) === ti) {
            captured.push({ player: oi, token: oj });
          }
        });
      });
    }
  }
  return { tokens, captured, finished, enteredHome, landedSafe };
}

export function isWinner(tokens) {
  return tokens && tokens.every((t) => t === 56);
}

// ── Bot AI (demo weights, verbatim) ─────────────────────────────
// leave base +60, progress +0.15/step, finish +40, enter home
// stretch +18, land safe +22, capture +45, flee a hunter 1-6
// behind +14, land in danger -10, jitter 0-4.
function opponentsBehind(allTokens, playerIdx, ti) {
  let danger = false;
  allTokens.forEach((oppTokens, oi) => {
    if (oi === playerIdx || !oppTokens) return;
    oppTokens.forEach((op) => {
      if (op >= 0 && op <= 50) {
        const d = (ti - trackIndex(oi, op) + 52) % 52;
        if (d >= 1 && d <= 6) danger = true;
      }
    });
  });
  return danger;
}

export function scoreMove(allTokens, playerIdx, tokenIdx, dice) {
  const from = allTokens[playerIdx][tokenIdx];
  const to = from === -1 ? 0 : from + dice;
  let s = 0;
  if (from === -1) s += 60;
  s += dice * 0.15;
  if (to === 56) s += 40;
  if (to >= 51 && to <= 55) s += 18;
  if (to >= 0 && to <= 50) {
    const ti = trackIndex(playerIdx, to);
    if (SAFE_TRACK.has(ti)) {
      s += 22;
    } else {
      let caps = 0;
      allTokens.forEach((oppTokens, oi) => {
        if (oi === playerIdx || !oppTokens) return;
        oppTokens.forEach((op) => {
          if (op >= 0 && op <= 50 && trackIndex(oi, op) === ti) caps += 1;
        });
      });
      if (caps > 0) s += 45 * caps;
      if (opponentsBehind(allTokens, playerIdx, ti)) s -= 10;
    }
  }
  if (from >= 0 && from <= 50 && opponentsBehind(allTokens, playerIdx, trackIndex(playerIdx, from))) {
    s += 14;
  }
  s += Math.random() * 4;
  return s;
}

export function chooseBotMove(allTokens, playerIdx, dice) {
  const movable = getMovable(allTokens[playerIdx], dice);
  if (!movable.length) return -1;
  let best = movable[0];
  let bestScore = -Infinity;
  movable.forEach((ti) => {
    const sc = scoreMove(allTokens, playerIdx, ti, dice);
    if (sc > bestScore) {
      bestScore = sc;
      best = ti;
    }
  });
  return best;
}

// Fresh game state. mode '2p' = You vs Yellow; '4p' = all four.
export function createGame(mode) {
  const active = mode === '2p' ? [0, 2] : [0, 1, 2, 3];
  const tokens = [null, null, null, null];
  active.forEach((p) => {
    tokens[p] = [-1, -1, -1, -1];
  });
  return {
    mode,
    active,
    tokens,
    turn: 0, // index into active
    phase: 'roll', // 'roll' | 'move' | 'anim' | 'over'
    sixStreak: 0,
    winner: null,
    message: '',
  };
}
