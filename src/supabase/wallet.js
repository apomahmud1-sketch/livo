// ─────────────────────────────────────────────────────────────────
// Livo — wallet persistence (Supabase profiles + transactions).
//
// This is the ONLY place that reads/writes money in Supabase:
//   profiles.coins / profiles.diamonds / profiles.vip_level /
//   profiles.vip_until hold the balances; every earn/spend also
//   writes one row in transactions (kind, amount_coins,
//   amount_diamonds, reference).
//
// Contract (shared with the rest of the app):
//   - the signed-in user comes from the LOCAL session via
//     getSessionUser() (src/supabase/auth.js) — never from the
//     network getUser() call, which can fail on a phone right after
//     login while a valid session exists locally. user.id equals
//     profiles.id. No session → every function reports
//     'not-signed-in' and nothing is faked.
//   - balances are read-then-written through one in-module queue,
//     so two quick taps can never compute from the same stale row.
//   - AsyncStorage holds only an offline cache of the last known
//     balances (key LIVO_WALLET_CACHE_KEY); the profiles row is
//     the source of truth and overwrites the cache on every load.
// ─────────────────────────────────────────────────────────────────
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from './client';
import { generateShortUserId, getSessionUser } from './auth';
import { withTimeout } from './timeout';

const LIVO_WALLET_CACHE_KEY = 'livo-wallet-cache-v1';

// Serialises all balance writes for this client (see header).
let writeQueue = Promise.resolve();
function enqueue(fn) {
  const run = writeQueue.then(fn, fn);
  // Keep the queue alive even if one write fails.
  writeQueue = run.catch(() => {});
  return run;
}

export async function getSignedInUser() {
  // Identity from the local session (see getSessionUser in auth.js):
  // the network getUser() call failed on the user's phone right
  // after login and made the Wallet look signed-out.
  return getSessionUser();
}

// ── Offline cache (display only) ─────────────────────────────────
export async function readWalletCache() {
  try {
    const raw = await AsyncStorage.getItem(LIVO_WALLET_CACHE_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw);
    if (!saved || typeof saved.userId !== 'string') return null;
    return {
      userId: saved.userId,
      coins: typeof saved.coins === 'number' ? saved.coins : 0,
      diamonds: typeof saved.diamonds === 'number' ? saved.diamonds : 0,
      vipLevel: typeof saved.vipLevel === 'string' ? saved.vipLevel : null,
      vipUntil: typeof saved.vipUntil === 'string' ? saved.vipUntil : null,
    };
  } catch (e) {
    return null;
  }
}

export async function writeWalletCache(userId, wallet) {
  if (!userId || !wallet) return;
  try {
    await AsyncStorage.setItem(
      LIVO_WALLET_CACHE_KEY,
      JSON.stringify({
        userId,
        coins: wallet.coins || 0,
        diamonds: wallet.diamonds || 0,
        vipLevel: wallet.vipLevel || null,
        vipUntil: wallet.vipUntil || null,
      }),
    );
  } catch (e) { /* cache is best-effort only */ }
}

export async function clearWalletCache() {
  try {
    await AsyncStorage.removeItem(LIVO_WALLET_CACHE_KEY);
  } catch (e) { /* ignore */ }
}

// ── Load ─────────────────────────────────────────────────────────
// Returns { coins, diamonds, vipLevel, vipUntil } for the signed-in
// user, or { error: 'not-signed-in' | 'profile-not-found' |
// 'load-failed' }. A missing profiles row is created with zero
// balances (a signed-in user with no row yet is a new user, not an
// error). An expired vip_until reports vipLevel null.
export async function loadWallet() {
  const user = await getSignedInUser();
  if (!user) return { error: 'not-signed-in' };
  if (!supabase) return { error: 'load-failed' };
  try {
    const res = await withTimeout(
      supabase
        .from('profiles')
        .select('coins,diamonds,vip_level,vip_until,country')
        .eq('id', user.id)
        .maybeSingle(),
    );
    const data = res && res.data;
    const error = res ? res.error : new Error('load-timed-out');
    if (error) return { error: 'load-failed' };
    if (!data) {
      // Recovery path when the profile row is missing: create it
      // with a real 8-digit Livo ID — never the raw auth UUID as a
      // display ID. Retry once on the near-impossible ID collision.
      let insErr = null;
      for (let attempt = 0; attempt < 2; attempt++) {
        const freshId = await generateShortUserId();
        const r = await supabase.from('profiles').insert({
          id: user.id,
          user_id: freshId,
          coins: 0,
          diamonds: 0,
        });
        insErr = r.error || null;
        if (!insErr || insErr.code !== '23505') break;
      }
      if (insErr) return { error: 'profile-not-found' };
      const fresh = { coins: 0, diamonds: 0, vipLevel: null, vipUntil: null };
      await writeWalletCache(user.id, fresh);
      return fresh;
    }
    const vipActive =
      data.vip_until && data.vip_level
        ? new Date(data.vip_until).getTime() > Date.now()
        : false;
    const wallet = {
      coins: typeof data.coins === 'number' ? data.coins : 0,
      diamonds: typeof data.diamonds === 'number' ? data.diamonds : 0,
      vipLevel: vipActive ? data.vip_level : null,
      vipUntil: vipActive ? data.vip_until : null,
      country: typeof data.country === 'string' && data.country ? data.country : null,
    };
    await writeWalletCache(user.id, wallet);
    return wallet;
  } catch (e) {
    return { error: 'load-failed' };
  }
}

// ── Adjust balances ─────────────────────────────────────────────
// Applies coinsDelta / diamondsDelta to the signed-in user's
// profiles row and writes one transactions row. FIRST tries the
// atomic adjust_wallet() Postgres function (balance check +
// profiles update + transactions insert in one step); ONLY when
// the rpc itself errors (e.g. the function does not exist yet)
// does it fall back to the read-then-write path below. A rpc
// timeout returns 'update-failed' WITHOUT falling back — the
// server may still have applied it, and a second write would
// double-credit. Returns the new { coins, diamonds } on success,
// or { error, ... }:
//   'not-signed-in' | 'insufficient-balance' | 'update-failed'.
// A failed transaction-row insert does NOT fail the adjustment
// (the user already paid / earned) — it is reported as
// txError: true so the caller can warn, not roll back.
export function adjustWallet({ coinsDelta = 0, diamondsDelta = 0, kind, reference }) {
  return enqueue(async () => {
    const user = await getSignedInUser();
    if (!user) return { error: 'not-signed-in' };
    if (!supabase) return { error: 'update-failed' };
    // (1) Atomic path: adjust_wallet(p_coins, p_diamonds, p_kind,
    // p_reference) returns table(coins int, diamonds int).
    const rpcRes = await withTimeout(
      supabase.rpc('adjust_wallet', {
        p_coins: coinsDelta,
        p_diamonds: diamondsDelta,
        p_kind: kind || 'adjust',
        p_reference: reference || null,
      }),
    );
    if (rpcRes === null) return { error: 'update-failed' };
    if (!rpcRes.error && Array.isArray(rpcRes.data) && rpcRes.data.length > 0) {
      const row = rpcRes.data[0];
      const result = {
        coins: typeof row.coins === 'number' ? row.coins : 0,
        diamonds: typeof row.diamonds === 'number' ? row.diamonds : 0,
      };
      await writeWalletCache(user.id, result);
      return result;
    }
    if (rpcRes.error && /insufficient/i.test(String(rpcRes.error.message || ''))) {
      return { error: 'insufficient-balance' };
    }
    // (2) Fallback: the rpc errored (function missing / not
    // deployed yet) — read-then-write as before.
    const readRes = await withTimeout(
      supabase
        .from('profiles')
        .select('coins,diamonds')
        .eq('id', user.id)
        .single(),
    );
    const row = readRes && readRes.data;
    const error = readRes ? readRes.error : new Error('read-timed-out');
    if (error || !row) return { error: 'update-failed' };
    const coins = (row.coins || 0) + coinsDelta;
    const diamonds = (row.diamonds || 0) + diamondsDelta;
    if (coins < 0 || diamonds < 0) return { error: 'insufficient-balance' };
    const { error: upErr } = await supabase
      .from('profiles')
      .update({ coins, diamonds })
      .eq('id', user.id);
    if (upErr) return { error: 'update-failed' };
    const { error: txErr } = await supabase.from('transactions').insert({
      profile_id: user.id,
      kind: kind || 'adjust',
      amount_coins: coinsDelta,
      amount_diamonds: diamondsDelta,
      reference: reference || null,
    });
    const result = { coins, diamonds };
    if (txErr) result.txError = true;
    await writeWalletCache(user.id, result);
    return result;
  });
}

// ── VIP ──────────────────────────────────────────────────────────
// Sets vip_level + vip_until on the signed-in user's profiles row
// (extends from the current vip_until when it is still in the
// future, otherwise from now) and writes a transactions row.
// Returns { vipLevel, vipUntil } or { error }.
export function setVip({ vipLevel, days, kind = 'vip_purchase', reference }) {
  return enqueue(async () => {
    const user = await getSignedInUser();
    if (!user) return { error: 'not-signed-in' };
    if (!supabase) return { error: 'update-failed' };
    const { data: row } = await supabase
      .from('profiles')
      .select('vip_until')
      .eq('id', user.id)
      .maybeSingle();
    const currentUntil = row && row.vip_until ? new Date(row.vip_until).getTime() : 0;
    const base = currentUntil > Date.now() ? currentUntil : Date.now();
    const until = new Date(base + (days || 30) * 24 * 60 * 60 * 1000).toISOString();
    const { error: upErr } = await supabase
      .from('profiles')
      .update({ vip_level: vipLevel, vip_until: until })
      .eq('id', user.id);
    if (upErr) return { error: 'update-failed' };
    await supabase.from('transactions').insert({
      profile_id: user.id,
      kind,
      amount_coins: 0,
      amount_diamonds: 0,
      reference: reference || vipLevel,
    });
    return { vipLevel, vipUntil: until };
  });
}

// ── Server-side settle (full security, 2026-11-29) ─────────────────
// ALL call/gift money moves through the settle_call_or_gift Postgres
// function (SECURITY DEFINER): it reads the real price/rate from the
// DB, checks the caller's balance, deducts the caller and credits
// the host 70% — the app never writes another user's balance, so
// RLS holes #1/#2 are closed for good. Rejected settles are logged
// to security_events server-side (with the IP/device passed here).
// Returns { ok, cost, host_share } or { ok: false, error }.
// Never throws. Serialised through the same queue as adjustWallet.
const SETTLE_APP_VERSION = '28i';
let cachedSettleDeviceId = null;
let cachedSettleIp = null;
async function settleContext() {
  try {
    if (!cachedSettleDeviceId) {
      cachedSettleDeviceId = await AsyncStorage.getItem('livo-device-id-v1');
      if (!cachedSettleDeviceId) {
        cachedSettleDeviceId =
          'dev-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
        await AsyncStorage.setItem('livo-device-id-v1', cachedSettleDeviceId);
      }
    }
  } catch (e) {
    cachedSettleDeviceId = null;
  }
  try {
    if (!cachedSettleIp) {
      const res = await withTimeout(fetch('https://api.ipify.org?format=json'), 3000);
      const j = res ? await res.json().catch(() => null) : null;
      if (j && j.ip) cachedSettleIp = String(j.ip);
    }
  } catch (e) {
    /* IP is best-effort only — the settle works without it */
  }
  return { device: cachedSettleDeviceId, ip: cachedSettleIp, appVersion: SETTLE_APP_VERSION };
}

export function settleCallOrGift({ kind, callId, giftId, hostCode }) {
  return enqueue(async () => {
    const user = await getSignedInUser();
    if (!user) return { ok: false, error: 'not-signed-in' };
    if (!supabase) return { ok: false, error: 'update-failed' };
    const ctx = await settleContext();
    const rpcRes = await withTimeout(
      supabase.rpc('settle_call_or_gift', {
        p_kind: kind,
        p_call_id: callId || null,
        p_gift_id: giftId || null,
        p_host_code: hostCode ? String(hostCode) : null,
        p_ip: ctx.ip,
        p_device: ctx.device,
        p_app_version: ctx.appVersion,
      }),
    );
    if (rpcRes === null || !rpcRes || rpcRes.error) return { ok: false, error: 'update-failed' };
    const data = rpcRes.data;
    if (!data || typeof data !== 'object') return { ok: false, error: 'update-failed' };
    return data;
  });
}

// Report a suspicious event the app itself spotted (e.g. a write
// rejected by RLS, a failed sign-in burst). Best-effort, never throws.
export async function reportSecurityEvent(eventType, detail) {
  try {
    const user = await getSignedInUser();
    if (!user || !supabase) return false;
    const ctx = await settleContext();
    const { error } = await supabase.from('security_events').insert({
      actor_id: user.id,
      event_type: eventType,
      detail: detail || {},
      ip: ctx.ip,
      device: ctx.device,
      app_version: ctx.appVersion,
    });
    return !error;
  } catch (e) {
    return false;
  }
}

// ── History ──────────────────────────────────────────────────────
// Recent transactions rows for the signed-in user (newest first),
// mapped to the shape the Bill · History view renders. Empty array
// when not signed in or on any failure.
// ── Live session earnings (2026-11-28 live-room rebuild) ────────
// Gift + call earnings credited to this host since `sinceIso`
// (the moment this live started). Powers the host's Live Income
// and Gift History panels — real transactions rows only.
export async function fetchSessionEarnings(userId, sinceIso) {
  if (!userId || !supabase) return [];
  try {
    let q = supabase
      .from('transactions')
      .select('id,kind,amount_coins,amount_diamonds,reference,created_at')
      .eq('profile_id', userId)
      .in('kind', ['gift_received', 'call_earnings'])
      .order('created_at', { ascending: false })
      .limit(50);
    if (sinceIso) q = q.gte('created_at', sinceIso);
    const { data, error } = await q;
    if (error || !Array.isArray(data)) return [];
    return data.map((r) => ({
      id: r.id,
      kind: r.kind,
      amountCoins: r.amount_coins || 0,
      amountDiamonds: r.amount_diamonds || 0,
      reference: r.reference,
      createdAt: r.created_at,
    }));
  } catch (e) {
    return [];
  }
}

// ── Daily gift rank (2026-11-28) ───────────────────────────────
// Today's top gift senders for one host, ranked by diamonds the
// host received from each sender. Reads the host's gift_received
// rows since `sinceIso` (Singapore midnight) and groups by
// counterparty_id (the sender — stored by creditHostEarnings
// since 28d; older rows have no sender and are skipped, never
// invented). Returns [{ rank, senderId, name, userId, avatar,
// diamonds }] — empty array when nobody sent a gift yet today.
export async function fetchDailyGiftRank(hostProfileId, sinceIso) {
  if (!hostProfileId || !sinceIso || !supabase) return [];
  try {
    const { data, error } = await supabase
      .from('transactions')
      .select('counterparty_id,amount_diamonds')
      .eq('profile_id', hostProfileId)
      .eq('kind', 'gift_received')
      .gte('created_at', sinceIso)
      .not('counterparty_id', 'is', null);
    if (error || !data || data.length === 0) return [];
    const totals = new Map();
    for (const r of data) {
      const id = String(r.counterparty_id);
      totals.set(id, (totals.get(id) || 0) + (r.amount_diamonds || 0));
    }
    const sorted = [...totals.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
    if (sorted.length === 0) return [];
    const ids = sorted.map(([id]) => id);
    const { data: profs } = await supabase
      .from('profiles')
      .select('id,username,user_id,avatar_url')
      .in('id', ids);
    const byId = new Map(((profs || []).filter((p) => p && p.id)).map((p) => [String(p.id), p]));
    return sorted.map(([id, diamonds], i) => {
      const p = byId.get(id) || {};
      return {
        rank: i + 1,
        senderId: id,
        name: p.username || 'Livo user',
        userId: p.user_id || null,
        avatar: p.avatar_url || null,
        diamonds,
      };
    });
  } catch (e) {
    return [];
  }
}

export async function fetchRecentTransactions(limit = 20) {
  const user = await getSignedInUser();
  if (!user || !supabase) return [];
  try {
    const { data, error } = await supabase
      .from('transactions')
      .select('id,kind,amount_coins,amount_diamonds,reference,created_at')
      .eq('profile_id', user.id)
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error || !Array.isArray(data)) return [];
    return data.map((r) => ({
      id: r.id,
      kind: r.kind,
      amountCoins: r.amount_coins || 0,
      amountDiamonds: r.amount_diamonds || 0,
      reference: r.reference,
      createdAt: r.created_at,
    }));
  } catch (e) {
    return [];
  }
}
