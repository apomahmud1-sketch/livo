// LudoScreen — Ludo vs bots, inside Livo. [Games, 2026-12-06]
// ─────────────────────────────────────────────────────────────────
// • You (Red) vs bots: 2-player (vs Yellow) or 4-player (vs all).
// • FREE PLAY ONLY: no coins, no betting, no cash-out, nothing
//   is charged or credited — the game never touches the wallet.
//   (Standing user rule, 2026-11-21: no real-money games in Livo.)
// • Real rules (from the Ludo demo artifact): 6 to leave base,
//   exact finish, extra turn on 6 / capture / finish, three 6s
//   in a row forfeits the turn, 8 safe cells (starts + stars),
//   capture sends rivals home, first to bring all 4 home wins.
// • Engine lives in src/games/ludoEngine.js (pure, no React).
//   This file is only the board, dice, bot timing and UI.
// ─────────────────────────────────────────────────────────────────
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { THEME } from '../config';
import {
  ARROW_CELLS,
  BASE_SPOTS,
  PATH,
  PLAYER_DEFS,
  STAR_TRACK,
  applyMove,
  chooseBotMove,
  createGame,
  getMovable,
  isWinner,
  rollDice,
  tokenCell,
} from '../games/ludoEngine';

const { width: SCREEN_W } = Dimensions.get('window');
const BOARD = Math.min(SCREEN_W - 28, 400);
const CELL = BOARD / 15;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Dice pips: 3x3 grid indices (0-8) lit for each value.
const PIPS = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

const INITIAL = {
  mode: null,
  active: [0, 2],
  tokens: [null, null, null, null],
  turn: 0,
  phase: 'roll',
  sixStreak: 0,
  winner: null,
  message: '',
};

function isBaseSpot(playerIdx, row, col) {
  return BASE_SPOTS[playerIdx].some(([r, c]) => r === row && c === col);
}

// Static look of one board cell.
function cellInfo(row, col) {
  if (row <= 5 && col <= 5) return { bg: PLAYER_DEFS[0].color, kind: 'base', spot: isBaseSpot(0, row, col) };
  if (row <= 5 && col >= 9) return { bg: PLAYER_DEFS[1].color, kind: 'base', spot: isBaseSpot(1, row, col) };
  if (row >= 9 && col >= 9) return { bg: PLAYER_DEFS[2].color, kind: 'base', spot: isBaseSpot(2, row, col) };
  if (row >= 9 && col <= 5) return { bg: PLAYER_DEFS[3].color, kind: 'base', spot: isBaseSpot(3, row, col) };
  if (row >= 6 && row <= 8 && col >= 6 && col <= 8) return { bg: '#ffffff', kind: 'centre' };
  if (row === 7 && col >= 1 && col <= 5) return { bg: PLAYER_DEFS[0].light, kind: 'home' };
  if (col === 7 && row >= 1 && row <= 5) return { bg: PLAYER_DEFS[1].light, kind: 'home' };
  if (row === 7 && col >= 9 && col <= 13) return { bg: PLAYER_DEFS[2].light, kind: 'home' };
  if (col === 7 && row >= 9 && row <= 13) return { bg: PLAYER_DEFS[3].light, kind: 'home' };
  const ti = PATH.findIndex(([r, c]) => r === row && c === col);
  if (ti === -1) return { bg: '#ffffff', kind: 'blank' };
  const startPlayer = [1, 14, 27, 40].indexOf(ti);
  if (startPlayer >= 0) return { bg: PLAYER_DEFS[startPlayer].color, kind: 'start' };
  if (STAR_TRACK.indexOf(ti) !== -1) return { bg: '#ffffff', kind: 'star' };
  const arrow = ARROW_CELLS[`${row},${col}`];
  if (arrow !== undefined) return { bg: '#ffffff', kind: 'arrow', arrow };
  return { bg: '#ffffff', kind: 'path' };
}

function DiceFace({ value, dim }) {
  const lit = PIPS[value] || [];
  return (
    <View style={[styles.diceGrid, dim && { opacity: 0.35 }]}>
      {Array.from({ length: 9 }, (_, i) => (
        <View key={i} style={styles.pipCell}>
          {lit.indexOf(i) !== -1 ? <View style={styles.pip} /> : null}
        </View>
      ))}
    </View>
  );
}

export default function LudoScreen({ navigation }) {
  const [g, setG] = useState(INITIAL);
  const gRef = useRef(INITIAL);
  const mountedRef = useRef(true);
  const rollTimerRef = useRef(null);
  const [dice, setDice] = useState(null);
  const diceRef = useRef(null);
  const [face, setFace] = useState(6);
  const [rolling, setRolling] = useState(false);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (rollTimerRef.current) clearInterval(rollTimerRef.current);
    };
  }, []);

  const updateG = useCallback((patch) => {
    const next = { ...gRef.current, ...patch };
    gRef.current = next;
    setG(next);
  }, []);

  const resetG = useCallback((next) => {
    gRef.current = next;
    setG(next);
  }, []);

  const passTurn = useCallback(() => {
    const s = gRef.current;
    if (!s.mode || s.winner) return;
    const nextTurn = (s.turn + 1) % s.active.length;
    const nextPlayer = s.active[nextTurn];
    setDice(null);
    diceRef.current = null;
    updateG({
      turn: nextTurn,
      phase: 'roll',
      sixStreak: 0,
      message: nextPlayer === 0 ? 'Your turn — tap the dice!' : `${PLAYER_DEFS[nextPlayer].name}'s turn`,
    });
  }, [updateG]);

  const startGame = useCallback((mode) => {
    const fresh = createGame(mode);
    fresh.message = 'Your turn — tap the dice!';
    resetG(fresh);
    setDice(null);
    diceRef.current = null;
    setFace(6);
    setRolling(false);
  }, [resetG]);

  // ── Move (shared by human tap + bot) ─────────────────────────
  const doMove = useCallback(async (playerIdx, tokenIdx) => {
    const s = gRef.current;
    if (!s || !s.mode || s.winner || s.phase !== 'move') return;
    const d = diceRef.current;
    if (!d) return;
    const from = s.tokens[playerIdx] ? s.tokens[playerIdx][tokenIdx] : undefined;
    if (from === undefined || from === null) return;
    if (getMovable(s.tokens[playerIdx], d).indexOf(tokenIdx) === -1) return;
    const steps = from === -1 ? 1 : d;
    updateG({ phase: 'anim' });
    // Step-by-step hop, like the demo (190ms per cell).
    for (let step = 1; step <= steps; step++) {
      await sleep(190);
      if (!mountedRef.current) return;
      const cur = gRef.current;
      if (!cur.tokens[playerIdx]) return;
      const nt = cur.tokens.map((arr, i) =>
        i === playerIdx
          ? arr.map((t, j) => (j === tokenIdx ? (from === -1 ? 0 : from + step) : t))
          : arr,
      );
      updateG({ tokens: nt });
    }
    // Resolve capture / finish on the pre-move snapshot.
    const res = applyMove(s.tokens, playerIdx, tokenIdx, d);
    const finalTokens = gRef.current.tokens.map((arr) => (arr ? arr.slice() : null));
    res.captured.forEach(({ player, token }) => {
      if (finalTokens[player]) finalTokens[player][token] = -1;
    });
    const me = PLAYER_DEFS[playerIdx];
    let msg = '';
    if (res.captured.length > 0) {
      const names = res.captured.map(({ player }) => PLAYER_DEFS[player].name).join(', ');
      msg = playerIdx === 0 ? `You captured ${names}! Roll again.` : `${me.name} captured ${names}!`;
    } else if (res.finished) {
      msg = playerIdx === 0 ? 'Your token reached home! Roll again.' : `${me.name} brought a token home!`;
    } else if (res.enteredHome) {
      msg = playerIdx === 0 ? 'Your token entered the home stretch!' : `${me.name} entered the home stretch!`;
    }
    updateG({ tokens: finalTokens, message: msg });
    if (isWinner(finalTokens[playerIdx])) {
      await sleep(600);
      if (!mountedRef.current) return;
      updateG({
        phase: 'over',
        winner: playerIdx,
        message: playerIdx === 0 ? 'You win! 🎉' : `${me.name} wins!`,
      });
      return;
    }
    const extra = d === 6 || res.captured.length > 0 || res.finished;
    if (s.sixStreak >= 3) {
      updateG({ message: 'Three 6s in a row — turn lost!' });
      await sleep(1300);
      if (!mountedRef.current) return;
      passTurn();
    } else if (extra) {
      updateG({
        phase: 'roll',
        message: msg || (playerIdx === 0 ? 'You rolled a 6 — roll again!' : `${me.name} rolls again.`),
      });
    } else {
      passTurn();
    }
  }, [passTurn, updateG]);

  // ── After the dice settles ───────────────────────────────────
  const afterRoll = useCallback(async (final) => {
    const s = gRef.current;
    if (!s.mode || s.winner) return;
    const playerIdx = s.active[s.turn];
    const movable = getMovable(s.tokens[playerIdx], final);
    const newStreak = final === 6 ? s.sixStreak + 1 : 0;
    const who = playerIdx === 0 ? 'You' : PLAYER_DEFS[playerIdx].name;
    updateG({
      phase: 'move',
      sixStreak: newStreak,
      message: movable.length
        ? (playerIdx === 0 ? `You rolled ${final} — tap a token to move.` : `${who} rolled ${final}.`)
        : `${who} rolled ${final} — no move possible.`,
    });
    if (!movable.length) {
      await sleep(1200);
      if (!mountedRef.current) return;
      if (newStreak >= 3) {
        updateG({ message: 'Three 6s in a row — turn lost!' });
        await sleep(1200);
        if (!mountedRef.current) return;
      }
      passTurn();
    }
  }, [passTurn, updateG]);

  // ── Dice roll (human tap or bot) ─────────────────────────────
  const doRoll = useCallback(() => {
    const s = gRef.current;
    if (!s.mode || s.winner || s.phase !== 'roll') return;
    const final = rollDice();
    setRolling(true);
    updateG({ phase: 'anim' });
    let n = 0;
    if (rollTimerRef.current) clearInterval(rollTimerRef.current);
    rollTimerRef.current = setInterval(() => {
      if (!mountedRef.current) {
        clearInterval(rollTimerRef.current);
        return;
      }
      n += 1;
      if (n >= 7) {
        clearInterval(rollTimerRef.current);
        rollTimerRef.current = null;
        setFace(final);
        setDice(final);
        diceRef.current = final;
        setRolling(false);
        afterRoll(final);
      } else {
        setFace(1 + Math.floor(Math.random() * 6));
      }
    }, 90);
  }, [afterRoll, updateG]);

  const doBotMove = useCallback(() => {
    const s = gRef.current;
    if (!s.mode || s.winner || s.phase !== 'move') return;
    const playerIdx = s.active[s.turn];
    if (playerIdx === 0) return;
    const d = diceRef.current;
    if (!d) return;
    const pick = chooseBotMove(s.tokens, playerIdx, d);
    if (pick < 0) return;
    doMove(playerIdx, pick);
  }, [doMove]);

  // Bots play themselves: roll, then pick a move.
  useEffect(() => {
    if (!g.mode || g.winner || g.phase === 'over') return;
    const playerIdx = g.active[g.turn];
    if (playerIdx === 0) return;
    if (g.phase === 'roll') {
      const t = setTimeout(() => doRoll(), 900);
      return () => clearTimeout(t);
    }
    if (g.phase === 'move') {
      const t = setTimeout(() => doBotMove(), 800);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [g.mode, g.phase, g.turn, g.winner, g.active, doRoll, doBotMove]);

  const tryHumanMove = (playerIdx, tokenIdx) => {
    const s = gRef.current;
    if (!s.mode || s.winner || s.phase !== 'move') return;
    if (s.active[s.turn] !== 0 || playerIdx !== 0) return;
    const d = diceRef.current;
    if (!d) return;
    if (getMovable(s.tokens[0], d).indexOf(tokenIdx) === -1) {
      updateG({ message: 'That token cannot move — tap a highlighted one.' });
      return;
    }
    doMove(0, tokenIdx);
  };

  // ── Static board (225 cells, computed once) ──────────────────
  const cells = useMemo(() => {
    const arr = [];
    for (let r = 0; r < 15; r++) {
      for (let c = 0; c < 15; c++) {
        arr.push({ row: r, col: c, ...cellInfo(r, c) });
      }
    }
    return arr;
  }, []);

  // ── Tokens (grouped by cell, shrunk when stacked) ────────────
  const tokenViews = useMemo(() => {
    if (!g.mode) return [];
    const groups = new Map();
    g.active.forEach((p) => {
      for (let j = 0; j < 4; j++) {
        const prog = g.tokens[p] ? g.tokens[p][j] : null;
        if (prog === null || prog === undefined) return;
        const [row, col] = tokenCell(p, prog, j);
        const key = prog === 56 ? `home-${p}` : `${row},${col}`;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push({ p, j, prog, row, col });
      }
    });
    const humanMovable =
      g.phase === 'move' && g.active[g.turn] === 0 && diceRef.current
        ? getMovable(g.tokens[0], diceRef.current)
        : [];
    const out = [];
    groups.forEach((list, key) => {
      list.forEach((t, idx) => {
        const size = list.length > 1 ? CELL * 0.52 : CELL * 0.78;
        let left;
        let top;
        if (t.prog === 56) {
          const qx = 6 * CELL + (t.j % 2 === 0 ? 0.75 * CELL : 2.25 * CELL);
          const qy = 6 * CELL + (t.j < 2 ? 0.75 * CELL : 2.25 * CELL);
          left = qx - size / 2;
          top = qy - size / 2;
        } else {
          const ox = list.length > 1 ? (idx % 2 === 0 ? -0.24 : 0.24) * CELL : 0;
          const oy = list.length > 2 ? (idx < 2 ? -0.24 : 0.24) * CELL : 0;
          left = t.col * CELL + (CELL - size) / 2 + ox;
          top = t.row * CELL + (CELL - size) / 2 + oy;
        }
        const movable = t.p === 0 && humanMovable.indexOf(t.j) !== -1;
        out.push(
          <TouchableOpacity
            key={`${t.p}-${t.j}`}
            style={[
              styles.token,
              {
                left,
                top,
                width: movable ? size * 1.1 : size,
                height: movable ? size * 1.1 : size,
                borderRadius: size * 0.55,
                backgroundColor: PLAYER_DEFS[t.p].color,
                borderColor: movable ? '#f59e0b' : '#ffffff',
                borderWidth: movable ? 3 : 2,
              },
            ]}
            onPress={() => tryHumanMove(t.p, t.j)}
            activeOpacity={0.8}
          >
            <View style={[styles.tokenDot, { width: size * 0.3, height: size * 0.3, borderRadius: size * 0.15 }]} />
          </TouchableOpacity>,
        );
      });
    });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g.tokens, g.phase, g.turn, g.mode, g.active]);

  const canRoll =
    !!g.mode && !g.winner && g.phase === 'roll' && g.active[g.turn] === 0 && !rolling;
  const turnPlayer = g.mode ? g.active[g.turn] : 0;
  const turnLabel = !g.mode
    ? ''
    : g.winner !== null
      ? ''
      : turnPlayer === 0
        ? 'Your turn'
        : `${PLAYER_DEFS[turnPlayer].name}'s turn`;

  // ── Mode select (before the first game) ──────────────────────
  if (!g.mode) {
    return (
      <View style={styles.page}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.8}>
            <Text style={styles.backTxt}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Ludo</Text>
          <View style={styles.headerSpacer} />
        </View>
        <ScrollView contentContainerStyle={styles.modeWrap}>
          <Text style={styles.modeDice}>🎲</Text>
          <Text style={styles.modeTitle}>Play Ludo</Text>
          <Text style={styles.modeSub}>Free play — no coins, no betting, just for fun.</Text>
          <TouchableOpacity style={styles.modeBtn} onPress={() => startGame('2p')} activeOpacity={0.85}>
            <Text style={styles.modeBtnTxt}>2 Players</Text>
            <Text style={styles.modeBtnSub}>You (Red) vs Yellow bot</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.modeBtn} onPress={() => startGame('4p')} activeOpacity={0.85}>
            <Text style={styles.modeBtnTxt}>4 Players</Text>
            <Text style={styles.modeBtnSub}>You (Red) vs 3 bots</Text>
          </TouchableOpacity>
          <View style={styles.rulesBox}>
            <Text style={styles.rulesTitle}>How to play</Text>
            <Text style={styles.rulesLine}>🎲 Roll a 6 to bring a token out of base.</Text>
            <Text style={styles.rulesLine}>🎯 Land on a rival to capture it — ★ cells are safe.</Text>
            <Text style={styles.rulesLine}>🏠 First to bring all 4 tokens home wins.</Text>
            <Text style={styles.rulesLine}>6️⃣ A 6, a capture or a finish gives another turn — but three 6s in a row loses the turn.</Text>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.8}>
          <Text style={styles.backTxt}>‹ Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Ludo</Text>
        <TouchableOpacity onPress={() => startGame(g.mode)} style={styles.newBtn} activeOpacity={0.8}>
          <Text style={styles.newBtnTxt}>New Game</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Player cards */}
        <View style={styles.playersRow}>
          {g.active.map((p) => {
            const finished = g.tokens[p] ? g.tokens[p].filter((t) => t === 56).length : 0;
            const isTurn = g.active[g.turn] === p && g.winner === null;
            return (
              <View
                key={p}
                style={[styles.playerCard, isTurn && { borderColor: PLAYER_DEFS[p].color, borderWidth: 2 }]}
              >
                <View style={[styles.playerDot, { backgroundColor: PLAYER_DEFS[p].color }]} />
                <Text style={styles.playerName} numberOfLines={1}>
                  {PLAYER_DEFS[p].name}
                  {p !== 0 ? ' • Bot' : ''}
                </Text>
                <Text style={styles.playerHome}>🏠 {finished}/4</Text>
              </View>
            );
          })}
        </View>

        {/* Board */}
        <View style={[styles.board, { width: BOARD, height: BOARD }]}>
          {cells.map((cell) => (
            <View
              key={`${cell.row},${cell.col}`}
              style={[
                styles.cell,
                {
                  left: cell.col * CELL,
                  top: cell.row * CELL,
                  width: CELL,
                  height: CELL,
                  backgroundColor: cell.bg,
                },
              ]}
            >
              {cell.spot ? <View style={styles.spot} /> : null}
              {cell.kind === 'star' ? <Text style={styles.starTxt}>★</Text> : null}
              {cell.kind === 'arrow' ? (
                <Text style={[styles.arrowTxt, { transform: [{ rotate: `${cell.arrow}deg` }] }]}>➤</Text>
              ) : null}
            </View>
          ))}
          {/* Centre: four triangles meeting at the middle. Each
              triangle is a zero-size view at the centre point with
              one coloured border (apex at the centre). */}
          <View style={[styles.centre, { left: 6 * CELL, top: 6 * CELL, width: 3 * CELL, height: 3 * CELL }]}>
            <View style={[styles.tri, { left: 1.5 * CELL, top: 1.5 * CELL, borderTopWidth: 1.5 * CELL, borderTopColor: PLAYER_DEFS[1].color, borderLeftWidth: 1.5 * CELL, borderRightWidth: 1.5 * CELL }]} />
            <View style={[styles.tri, { left: 1.5 * CELL, top: 1.5 * CELL, borderRightWidth: 1.5 * CELL, borderRightColor: PLAYER_DEFS[2].color, borderTopWidth: 1.5 * CELL, borderBottomWidth: 1.5 * CELL }]} />
            <View style={[styles.tri, { left: 1.5 * CELL, top: 1.5 * CELL, borderBottomWidth: 1.5 * CELL, borderBottomColor: PLAYER_DEFS[3].color, borderLeftWidth: 1.5 * CELL, borderRightWidth: 1.5 * CELL }]} />
            <View style={[styles.tri, { left: 1.5 * CELL, top: 1.5 * CELL, borderLeftWidth: 1.5 * CELL, borderLeftColor: PLAYER_DEFS[0].color, borderTopWidth: 1.5 * CELL, borderBottomWidth: 1.5 * CELL }]} />
          </View>
          {tokenViews}
        </View>

        {/* Dice + roll */}
        <View style={styles.diceRow}>
          <View style={styles.diceBox}>
            <DiceFace value={rolling ? face : (dice ?? face)} dim={dice === null && !rolling} />
          </View>
          <View style={styles.diceSide}>
            <Text style={styles.turnText}>{turnLabel}</Text>
            <TouchableOpacity
              style={[styles.rollBtn, !canRoll && styles.rollBtnDisabled]}
              onPress={() => doRoll()}
              disabled={!canRoll}
              activeOpacity={0.85}
            >
              <Text style={styles.rollBtnTxt}>{rolling ? 'Rolling…' : 'Roll Dice'}</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.message}>{g.message}</Text>
        <Text style={styles.footnote}>Free play — no coins involved. Tap a highlighted token to move it.</Text>
      </ScrollView>

      {/* Win overlay */}
      {g.phase === 'over' && g.winner !== null ? (
        <View style={styles.overlay}>
          <View style={styles.winCard}>
            <Text style={styles.winEmoji}>🏆</Text>
            <Text style={styles.winTitle}>{g.winner === 0 ? 'You Win!' : `${PLAYER_DEFS[g.winner].name} Wins!`}</Text>
            <Text style={styles.winSub}>
              {g.winner === 0 ? 'All 4 tokens home — great game!' : 'Better luck next time!'}
            </Text>
            <TouchableOpacity style={styles.winBtn} onPress={() => startGame(g.mode)} activeOpacity={0.85}>
              <Text style={styles.winBtnTxt}>Play Again</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.winBtnGhost} onPress={() => resetG(INITIAL)} activeOpacity={0.85}>
              <Text style={styles.winBtnGhostTxt}>Change Mode</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { backgroundColor: THEME.page, flex: 1, paddingTop: 40 },
  scroll: { alignItems: 'center', paddingBottom: 32, paddingHorizontal: 14 },
  header: { alignItems: 'center', flexDirection: 'row', paddingHorizontal: 14, paddingBottom: 8 },
  backBtn: { paddingHorizontal: 6, paddingVertical: 6 },
  backTxt: { color: THEME.text, fontSize: 17, fontWeight: '800' },
  title: { color: THEME.text, flex: 1, fontSize: 20, fontWeight: '900', textAlign: 'center' },
  headerSpacer: { width: 64 },
  newBtn: { backgroundColor: '#ffffff', borderColor: THEME.line, borderRadius: 999, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 7 },
  newBtnTxt: { color: THEME.violetDark, fontSize: 13, fontWeight: '800' },
  // Mode select.
  modeWrap: { alignItems: 'center', paddingBottom: 32, paddingHorizontal: 24, paddingTop: 24 },
  modeDice: { fontSize: 64 },
  modeTitle: { color: THEME.text, fontSize: 28, fontWeight: '900', marginTop: 8 },
  modeSub: { color: THEME.dim, fontSize: 14, marginTop: 6, textAlign: 'center' },
  modeBtn: { backgroundColor: THEME.violet, borderRadius: 16, marginTop: 16, paddingHorizontal: 24, paddingVertical: 14, width: '100%' },
  modeBtnTxt: { color: '#fff', fontSize: 17, fontWeight: '900', textAlign: 'center' },
  modeBtnSub: { color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: '600', marginTop: 2, textAlign: 'center' },
  rulesBox: { backgroundColor: '#ffffff', borderColor: THEME.line, borderRadius: 16, borderWidth: 1, marginTop: 22, paddingHorizontal: 16, paddingVertical: 14, width: '100%' },
  rulesTitle: { color: THEME.text, fontSize: 15, fontWeight: '900', marginBottom: 8 },
  rulesLine: { color: THEME.dim, fontSize: 13.5, lineHeight: 21 },
  // Player cards.
  playersRow: { flexDirection: 'row', gap: 8, marginBottom: 12, width: '100%' },
  playerCard: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: THEME.line,
    borderRadius: 12,
    borderWidth: 1,
    flex: 1,
    paddingHorizontal: 6,
    paddingVertical: 8,
  },
  playerDot: { borderRadius: 7, height: 14, marginBottom: 5, width: 14 },
  playerName: { color: THEME.text, fontSize: 12.5, fontWeight: '800' },
  playerHome: { color: THEME.dim, fontSize: 11.5, fontWeight: '700', marginTop: 2 },
  // Board.
  board: {
    backgroundColor: '#ffffff',
    borderColor: '#cbd5e1',
    borderRadius: 12,
    borderWidth: 1,
    elevation: 3,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  cell: { alignItems: 'center', borderColor: 'rgba(15,23,42,0.08)', borderWidth: 0.5, justifyContent: 'center', position: 'absolute' },
  spot: { backgroundColor: '#ffffff', borderColor: 'rgba(15,23,42,0.12)', borderRadius: 999, borderWidth: 1, height: '62%', width: '62%' },
  starTxt: { color: '#64748b', fontSize: 13, fontWeight: '900' },
  arrowTxt: { color: '#64748b', fontSize: 11 },
  centre: { position: 'absolute' },
  tri: { height: 0, position: 'absolute', width: 0 },
  token: { alignItems: 'center', elevation: 4, justifyContent: 'center', position: 'absolute', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.25, shadowRadius: 2 },
  tokenDot: { backgroundColor: 'rgba(255,255,255,0.55)' },
  // Dice.
  diceRow: { alignItems: 'center', flexDirection: 'row', gap: 16, marginTop: 16, width: '100%' },
  diceBox: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#cbd5e1',
    borderRadius: 16,
    borderWidth: 1,
    elevation: 2,
    height: 76,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    width: 76,
  },
  diceGrid: { flexDirection: 'row', flexWrap: 'wrap', height: 54, width: 54 },
  pipCell: { alignItems: 'center', height: 18, justifyContent: 'center', width: 18 },
  pip: { backgroundColor: THEME.text, borderRadius: 6, height: 12, width: 12 },
  diceSide: { flex: 1 },
  turnText: { color: THEME.text, fontSize: 16, fontWeight: '800' },
  rollBtn: { backgroundColor: THEME.violet, borderRadius: 999, marginTop: 8, paddingHorizontal: 20, paddingVertical: 12, alignSelf: 'flex-start' },
  rollBtnDisabled: { backgroundColor: '#a7f3d0' },
  rollBtnTxt: { color: '#fff', fontSize: 15, fontWeight: '900' },
  message: { color: THEME.dim, fontSize: 13.5, fontWeight: '600', marginTop: 12, textAlign: 'center' },
  footnote: { color: THEME.dim, fontSize: 12, marginTop: 16, textAlign: 'center' },
  // Win overlay.
  overlay: { alignItems: 'center', backgroundColor: 'rgba(15,23,42,0.55)', bottom: 0, justifyContent: 'center', left: 0, position: 'absolute', right: 0, top: 0 },
  winCard: { alignItems: 'center', backgroundColor: '#ffffff', borderRadius: 20, marginHorizontal: 32, paddingHorizontal: 24, paddingVertical: 28, width: '80%' },
  winEmoji: { fontSize: 48 },
  winTitle: { color: THEME.text, fontSize: 24, fontWeight: '900', marginTop: 8, textAlign: 'center' },
  winSub: { color: THEME.dim, fontSize: 14, marginTop: 6, textAlign: 'center' },
  winBtn: { backgroundColor: THEME.violet, borderRadius: 999, marginTop: 20, paddingHorizontal: 28, paddingVertical: 12, width: '100%' },
  winBtnTxt: { color: '#fff', fontSize: 15, fontWeight: '900', textAlign: 'center' },
  winBtnGhost: { borderColor: THEME.line, borderRadius: 999, borderWidth: 1, marginTop: 10, paddingHorizontal: 28, paddingVertical: 12, width: '100%' },
  winBtnGhostTxt: { color: THEME.text, fontSize: 15, fontWeight: '800', textAlign: 'center' },
});
