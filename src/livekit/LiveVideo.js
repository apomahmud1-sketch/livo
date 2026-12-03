// ─────────────────────────────────────────────────────────────────
// Livo — REAL live video over self-hosted LiveKit (replaces Agora)
// ─────────────────────────────────────────────────────────────────
// LiveKit server: wss://livekit.13-140-253-247.sslip.io (Contabo
// VPS, LiveKit 1.13.11, built-in TURN on 3478). Tokens come from
// the token server on the same VPS:
//   GET https://token.13-140-253-247.sslip.io/livekit-token
//       ?room=&identity=&role=publisher|subscriber
// The token server reads the LiveKit API key/secret from
// /root/livekit/.env on the VPS — no secret is ever in the app.
//
// API source: the installed package typings (livekit-client 2.20.0,
// @livekit/react-native 2.12.0, @livekit/react-native-webrtc
// 144.2.0). Method names below match those versions exactly — do
// not "upgrade" them from memory:
//
//   new Room() ; room.connect(url, token, opts?)
//   room.disconnect(stopTracks?)
//   room.localParticipant.setMicrophoneEnabled(enabled)
//   room.localParticipant.setCameraEnabled(enabled, videoCaptureOptions?)
//   room.localParticipant.publishTrack(track)
//   room.localParticipant.getTrackPublication(Track.Source.Camera)
//   room.remoteParticipants (Map<identity, RemoteParticipant>)
//   room.on(RoomEvent.Connected | .Disconnected |
//     .ParticipantConnected | .ParticipantDisconnected |
//     .TrackSubscribed | .TrackUnsubscribed |
//     .LocalTrackPublished | .LocalTrackUnpublished)
//   createLocalVideoTrack(videoCaptureOptions?) -> LocalVideoTrack
//   track.restartTrack({ facingMode })   // camera flip
//   track.mediaStream.toURL()           // RTCView streamURL
//   <VideoTrack trackRef={{ participant, publication, source }} />
//   AudioSession.configureAudio(config)  // before connect
//   AudioSession.startAudioSession() / stopAudioSession()
//   AudioSession.selectAudioOutput('speaker' | 'earpiece')
//   registerGlobals()  // MUST be called once before using LiveKit
//
// Differences from the old Agora module — READ THIS:
//   * LiveKit identifies participants by an IDENTITY STRING (the
//     user's auth UUID). The numeric uids the call screens use are
//     derived from that identity with the same deterministic
//     FNV-1a hash (agoraUidForUser) as before, so co-guest
//     matching and the Mother Panel room naming are unchanged.
//   * The exported function names keep the old Agora-era names
//     (setAgoraMuted, leaveAgoraChannel, …) so the call screens do
//     not change; every one of them is now backed by LiveKit.
//     getAgoraEngine() returns null (no Agora engine any more —
//     the voice changer already handles a null engine).
//   * Beauty filter: LiveKit has no equivalent — setAgoraBeauty
//     is a no-op that returns false, and the call screens show an
//     honest message instead of pretending it is on.
//   * Token renewal: livekit-client 2.20 has no updateToken —
//     tokens are valid for 1 hour (the token server's TTL), which
//     covers any realistic call. onTokenExpiring /
//     onTokenRenewalFailed are accepted but never fire.
//   * Rooms are cheap: each <LiveVideo> mount creates its own
//     Room (the old Agora module shared one engine — that was an
//     Agora constraint, not a design choice).
//   * The pre-live camera preview is a real local track
//     (createLocalVideoTrack) rendered with RTCView. When the host
//     taps Start Live the SAME track is published into the room —
//     no camera re-acquisition, no black flash.
// ─────────────────────────────────────────────────────────────────
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { requestCallPermissions } from '../permissions';
import { supabase } from '../supabase/client';
import { COLORS } from '../config';
// Web-global polyfills (DOMException) — imported first so they are
// defined before any LiveKit module loads. See livekit/polyfills.js.
import './polyfills';

// ── LiveKit server ─────────────────────────────────────────────
// WSS URL (public). The token server URL can be overridden with
// EXPO_PUBLIC_LIVEKIT_TOKEN_SERVER_URL in .env; the hardcoded
// fallback is the VPS token service (it never sleeps).
export const LIVEKIT_URL = 'wss://livekit.13-140-253-247.sslip.io';
export const LIVEKIT_TOKEN_SERVER_URL = (
  process.env.EXPO_PUBLIC_LIVEKIT_TOKEN_SERVER_URL ||
  'https://token.13-140-253-247.sslip.io'
)
  .trim()
  .replace(/\/+$/, '');
// Dev-only: a full LiveKit JWT pasted in .env (testing only —
// never commit a real token to GitHub).
export const LIVEKIT_TOKEN = (process.env.EXPO_PUBLIC_LIVEKIT_TOKEN || '').trim();
export const LIVEKIT_TOKEN_IS_MISSING = !LIVEKIT_TOKEN && !LIVEKIT_TOKEN_SERVER_URL;

// ── Live join diagnostics ──────────────────────────────────────
// Same table/columns as the Agora era (public.live_diagnostics,
// anon INSERT, fire-and-forget). Version 'lk-1' marks LiveKit rows.
const LIVE_DIAG_VERSION = 'lk-1';
let liveDiagDeviceId = null;
function logLiveDiag(stage, detail) {
  try {
    if (!supabase) return;
    if (!liveDiagDeviceId) {
      liveDiagDeviceId =
        'live-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    }
    supabase
      .from('live_diagnostics')
      .insert({ stage, detail: detail || null, device_id: liveDiagDeviceId, app_version: LIVE_DIAG_VERSION })
      .then(() => {})
      .catch(() => {});
  } catch (e) {
    /* diagnostics must never break live */
  }
}

// ── Lazy load of the native modules ────────────────────────────
// @livekit/react-native only works in a dev build / EAS build.
// Expo Go cannot load custom native modules, so we load them lazily
// and show a clear message instead of crashing.
//
// 2026-12-04 HARDENING: the three packages used to be loaded with
// lazy `require('package-name')` calls here. On 2026-12-03 23:19
// SGT a production phone crashed with the FATAL error `Requiring
// unknown module "undefined"` from inside this function — Metro's
// `require()` was handed an undefined module id, i.e. the bundle's
// dependency map did not contain the package at that slot — and
// the try/catch around the requires did not stop it becoming
// fatal. The packages are now loaded through
// ./livekitModules.js, which imports them STATICALLY: a package
// that cannot be resolved fails the BUILD (and the OTA publish)
// instead of crashing a user's phone. The wrapper is required by
// relative path (always in the bundle graph) and only from here,
// inside this try/catch. registerGlobals() gets its own try/catch
// too — its polyfill requires (promise.allsettled, array.at) are
// the most fragile step. And every caller of loadLiveKit() also
// guards the call, so a throw here can never become an unhandled
// rejection or a render crash — it degrades to the honest
// "LiveKit is not available" state.
let LiveKitClient = null;
let LiveKitRN = null;
let LiveKitWebRTC = null;
let lkLoadFailed = false;
let globalsRegistered = false;

function loadLiveKit() {
  if ((LiveKitClient && LiveKitRN && LiveKitWebRTC) || lkLoadFailed) {
    return LiveKitClient && LiveKitRN && LiveKitWebRTC ? { LiveKitClient, LiveKitRN, LiveKitWebRTC } : null;
  }
  try {
    // Static-import wrapper (relative require — always in the
    // bundle graph). Its import order is: polyfills, then
    // @livekit/react-native, then livekit-client, then the webrtc
    // fork — so DOMException exists before livekit-client loads.
    // eslint-disable-next-line global-require
    const mods = require('./livekitModules');
    LiveKitRN = mods.LiveKitRN;
    LiveKitClient = mods.LiveKitClient;
    LiveKitWebRTC = mods.LiveKitWebRTC;
    if (!LiveKitRN || !LiveKitClient || !LiveKitWebRTC) {
      throw new Error('LiveKit modules did not load');
    }
    if (!globalsRegistered) {
      try {
        LiveKitRN.registerGlobals();
        globalsRegistered = true;
      } catch (e) {
        // registerGlobals runs third-party polyfill requires; a
        // failure there must not crash Live — treat the engine as
        // unavailable and show the honest error state.
        lkLoadFailed = true;
        LiveKitClient = null;
        LiveKitRN = null;
        LiveKitWebRTC = null;
        return null;
      }
    }
    return { LiveKitClient, LiveKitRN, LiveKitWebRTC };
  } catch (e) {
    lkLoadFailed = true;
    LiveKitClient = null;
    LiveKitRN = null;
    LiveKitWebRTC = null;
    return null;
  }
}

// Fetch a fresh LiveKit JWT from the VPS token server for one room.
// Throws a plain Error with a readable message on any failure.
// The server answers { token, room, identity, role, url, expiresAt }.
// Timeout is 20s with ONE retry — the VPS never sleeps, so there
// is no Render-style cold start to wait out.
export async function fetchLiveKitToken(roomName, identity, role = 'publisher') {
  if (!LIVEKIT_TOKEN_SERVER_URL) {
    throw new Error(
      'Token server is not set up yet (EXPO_PUBLIC_LIVEKIT_TOKEN_SERVER_URL is empty). ' +
        'Deploy the token server on the VPS first.',
    );
  }
  if (!roomName) {
    throw new Error('LiveKit room name is missing.');
  }
  if (!identity) {
    throw new Error('LiveKit identity is missing.');
  }
  const url =
    `${LIVEKIT_TOKEN_SERVER_URL}/livekit-token?room=${encodeURIComponent(roomName)}` +
    `&identity=${encodeURIComponent(String(identity))}&role=${role === 'subscriber' ? 'subscriber' : 'publisher'}`;
  let lastError = null;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    let res;
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 20000);
      try {
        res = await fetch(url, { signal: controller.signal });
      } finally {
        clearTimeout(timer);
      }
    } catch (e) {
      lastError = new Error(
        'Could not reach the token server. Check your connection and that the token server on the VPS is running.',
      );
      logLiveDiag('token_fetch_failed', `${roomName} attempt=${attempt + 1} ${e && e.name ? e.name : 'fetch failed'}`);
      continue;
    }
    let body = null;
    try {
      body = await res.json();
    } catch (e) {
      // Non-JSON answer — handled by the status check below.
    }
    if (!res.ok) {
      throw new Error(
        (body && body.error) ||
          `Token server error ${res.status}. The server may not be configured yet (its LiveKit key/secret is missing).`,
      );
    }
    if (!body || !body.token) {
      throw new Error('Token server answered without a token. Try again.');
    }
    return { token: body.token, url: body.url || LIVEKIT_URL };
  }
  throw lastError || new Error('Could not reach the token server. Try again.');
}

// Resolve the token to join with: explicit prop token first, then
// a fresh token from the token server, then the dev-only env token.
// Throws when nothing is configured — the caller shows the message
// instead of joining token-less.
export async function resolveLiveKitToken({ token, roomName, identity, role = 'publisher' }) {
  if (token) return { token, url: LIVEKIT_URL };
  if (LIVEKIT_TOKEN_SERVER_URL) {
    return fetchLiveKitToken(roomName, identity, role);
  }
  if (LIVEKIT_TOKEN) return { token: LIVEKIT_TOKEN, url: LIVEKIT_URL };
  throw new Error(
    'LiveKit token is missing. The token server is not set up yet ' +
      '(EXPO_PUBLIC_LIVEKIT_TOKEN_SERVER_URL is empty) and no dev token ' +
      'is set. Deploy the token server on the VPS (see ~/workspace/livo-build/livekit-token/).',
  );
}

// ── Numeric uid for a user id (unchanged from the Agora era) ────
// Deterministic FNV-1a, positive 31-bit, never 0. A viewer
// approved as co-guest joins the room with this identity hash
// (their LiveKit identity is their auth UUID); the host computes
// the same value from the approved guest's user id and matches
// the joined remote uid to it — so the host knows the remote is
// a co-guest (small box, host stays full-screen) and not a 1v1
// caller (call layout). No signalling round-trip is needed.
export function agoraUidForUser(userId) {
  const s = String(userId || '');
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return ((h >>> 0) % 2147483646) + 1;
}

// ── Module state (one active room at a time) ───────────────────
let activeRoom = null; // the joined LiveKit Room (or null)
let activeRoomName = null;
let activeIdentity = null;
let audioSessionStarted = false;
let isMuted = false;
let cameraEnabled = true;
let speakerOn = false; // default earpiece; VoiceCallScreen turns the speaker on
let facingMode = 'user'; // 'user' (front) | 'environment' (back)
// Pre-live camera preview track (created by startLocalPreview,
// published into the room by the join — see below).
let previewTrack = null;
let previewStarting = false;
const previewListeners = new Set();

function notifyPreview() {
  previewListeners.forEach((cb) => {
    try {
      cb(previewTrack);
    } catch (e) {
      // A listener must never break the preview.
    }
  });
}

function subscribePreview(cb) {
  previewListeners.add(cb);
  // The track may already exist (created by the screen before
  // this component mounted) — hand it over immediately.
  try {
    cb(previewTrack);
  } catch (e) {
    // Ignore.
  }
  return () => previewListeners.delete(cb);
}

// Video capture: 640x360 @ 24fps — the same bandwidth profile as
// the old Agora encoder config, so the single VPS server is not
// asked for more than it handled before.
function videoCaptureOptions() {
  return { facingMode, resolution: { width: 640, height: 360 }, frameRate: 24 };
}

// Apply the stored speaker preference to the running audio
// session (no-op when the session has not started yet — the join
// applies it after startAudioSession).
async function applySpeakerPreference() {
  let libs = null;
  try {
    libs = loadLiveKit();
  } catch (e) {
    return;
  }
  if (!libs || !audioSessionStarted) return;
  try {
    await libs.LiveKitRN.AudioSession.selectAudioOutput(speakerOn ? 'speaker' : 'earpiece');
  } catch (e) {
    // Best-effort — the call still works on the default route.
  }
}

// ── Local preview (instant live) ───────────────────────────────
// Start the local camera preview WITHOUT joining a room. Go Live
// calls this BEFORE the token fetch (via the <LiveVideo>
// deferJoin effect), so the host sees themselves at once while
// the token fetch + join run in the background. Idempotent:
// calling it twice while the track exists is a no-op. Returns a
// Promise<boolean> — false when the native modules are missing
// or the camera could not start (the join still runs).
export async function startLocalPreview({ role = 'host', audioOnly = false } = {}) {
  if (audioOnly) return false;
  if (previewTrack) return true;
  if (previewStarting) return false;
  let libs = null;
  try {
    libs = loadLiveKit();
  } catch (e) {
    return false;
  }
  if (!libs) return false;
  previewStarting = true;
  try {
    const track = await libs.LiveKitClient.createLocalVideoTrack(videoCaptureOptions());
    previewTrack = track;
    notifyPreview();
    return true;
  } catch (e) {
    return false;
  } finally {
    previewStarting = false;
  }
}

/** Stop the local camera preview track. Safe to call when not started. */
export function stopLocalPreview() {
  if (!previewTrack) return;
  try {
    previewTrack.stop();
  } catch (e) {
    // Already stopped — ignore.
  }
  previewTrack = null;
  notifyPreview();
}

/** Leave the current room. Safe to call when not joined. */
export async function leaveLiveKitRoom() {
  const room = activeRoom;
  activeRoom = null;
  activeRoomName = null;
  activeIdentity = null;
  if (!room) return;
  try {
    await room.disconnect();
  } catch (e) {
    // Already left — ignore.
  }
  if (audioSessionStarted) {
    audioSessionStarted = false;
    let libs = null;
    try {
      libs = loadLiveKit();
    } catch (e) {
      libs = null;
    }
    if (libs) {
      try {
        await libs.LiveKitRN.AudioSession.stopAudioSession();
      } catch (e) {
        // Ignore.
      }
    }
  }
}

// Compat names — the call screens import these from the old
// Agora module path; they are now backed by LiveKit.
export const leaveAgoraChannel = leaveLiveKitRoom;
export const leaveAgoraRoom = leaveLiveKitRoom;

/** No Agora engine any more — the voice changer already handles null. */
export function getAgoraEngine() {
  return null;
}

/** The joined LiveKit Room (or null). */
export function getLiveKitRoom() {
  return activeRoom;
}

/** Mute / unmute the local microphone. */
export async function setLiveKitMuted(muted) {
  isMuted = !!muted;
  if (activeRoom) {
    try {
      await activeRoom.localParticipant.setMicrophoneEnabled(!isMuted);
    } catch (e) {
      // Best-effort.
    }
  }
}
export const setAgoraMuted = setLiveKitMuted;

/** Turn the local camera on / off. */
export async function setLiveKitCameraEnabled(enabled) {
  cameraEnabled = !!enabled;
  if (activeRoom) {
    try {
      await activeRoom.localParticipant.setCameraEnabled(cameraEnabled, videoCaptureOptions());
    } catch (e) {
      // Best-effort.
    }
  }
}
export const setAgoraCameraEnabled = setLiveKitCameraEnabled;

/** Switch between the front and back cameras. */
export async function switchLiveKitCamera() {
  facingMode = facingMode === 'user' ? 'environment' : 'user';
  let libs = null;
  try {
    libs = loadLiveKit();
  } catch (e) {
    libs = null;
  }
  const cameraSource = libs ? libs.LiveKitClient.Track.Source.Camera : 'camera';
  const track =
    activeRoom &&
    activeRoom.localParticipant &&
    activeRoom.localParticipant.getTrackPublication &&
    activeRoom.localParticipant.getTrackPublication(cameraSource);
  const localTrack = track && track.track;
  if (localTrack && localTrack.restartTrack) {
    try {
      await localTrack.restartTrack({ facingMode });
      return true;
    } catch (e) {
      return false;
    }
  }
  // No camera track yet (pre-live, or camera off) — the stored
  // mode applies when the camera next starts.
  return true;
}
export const switchAgoraCamera = switchLiveKitCamera;

// Route call audio to the loudspeaker or back to the earpiece.
// Voice calls default to the speaker; VoiceCallScreen restores
// the earpiece on unmount. Stored always, applied to the audio
// session when it is running.
export async function setLiveKitSpeakerphone(enabled) {
  speakerOn = !!enabled;
  await applySpeakerPreference();
}
export const setAgoraSpeakerphone = setLiveKitSpeakerphone;

/**
 * Turn the beauty filter on / off. LiveKit has no beauty filter,
 * so this is a no-op that returns false — the call screens show
 * an honest "not available" message instead of pretending it is on.
 */
export function setLiveKitBeauty(_enabled) {
  return false;
}
export const setAgoraBeauty = setLiveKitBeauty;

// ── <LiveVideo> component ──────────────────────────────────────
// Props (same as the Agora era, plus `identity`):
//   channel  — room name to join (required), e.g.
//              `livo-call-<hostId>` (1-to-1) or `livo-live-<hostId>`.
//   token    — LiveKit JWT. When omitted, LiveVideo fetches a
//              fresh token from the VPS token server and falls
//              back to the dev-only EXPO_PUBLIC_LIVEKIT_TOKEN.
//              With neither configured it shows a clear error
//              instead of joining token-less.
//   role     — 'host' (goes live, publishes camera+mic) or
//              'audience' (watches, publishes nothing). Default 'audience'.
//   audioOnly — true = voice call: joins with audio only and
//              renders a compact audio status view instead of any
//              video surface — no local preview, no remote video.
//   uid      — numeric uid (kept for API compatibility; LiveKit
//              identifies participants by `identity`, not by uid).
//   identity — the local user's auth UUID (LiveKit participant
//              identity). REQUIRED for role 'host' — without it the
//              join waits. For audience it falls back to
//              `viewer-<deviceId>` until the session loads.
//   style    — container style
//   coGuestUids — numeric uids of the host's APPROVED co-guests
//     (agoraUidForUser of their user ids). A joined remote whose
//     uid is in this list is a co-guest: the host stays
//     full-screen and the guest shows in a small box. Any other
//     joined remote is a 1v1 caller and drives the call layout.
//     Empty = no co-guests, behaviour exactly as before.
//   deferJoin — true = start the local camera preview on mount
//     but do NOT fetch a token or join yet. The parent flips it
//     to false when the host taps "Start Live" and the join
//     effect re-runs and joins (publishing the preview track).
//     While deferred the status is 'preview' and the waiting
//     pill is hidden (the parent draws its own Start Live button).
//   onRemoteJoin(uid) / onRemoteLeave(uid) — optional callbacks
//   onJoin() — the local user actually joined the room
//     (RoomEvent.Connected). Call screens use it as the
//     "connected" flag for billing: no join = no charge.
//   onJoinError(error) — joining failed (token fetch / connect).
//   onTokenExpiring() / onTokenRenewalFailed() — accepted for
//     API compatibility; LiveKit tokens last 1 hour and
//     livekit-client 2.20 has no in-call renewal, so these
//     never fire.
//   Callbacks are read through a ref so a parent re-render never
//   re-runs the join effect.
//
// Joins on mount, leaves on unmount. Shows the remote user's video
// full-screen, with the local preview as a small picture-in-picture
// for the host. While nobody else is in the room it shows a
// "waiting" state instead of a fake video.
function LiveVideoInner({
  channel,
  token,
  role = 'audience',
  audioOnly = false,
  uid = 0,
  identity,
  style,
  showLiveChip = true,
  coGuestUids = [],
  deferJoin = false,
  onRemoteJoin,
  onRemoteLeave,
  onJoin,
  onJoinError,
  onTokenExpiring,
  onTokenRenewalFailed,
}) {
  const [status, setStatus] = React.useState('idle'); // idle | joining | joined | error | preview (pre-live: camera on, join deferred)
  const [error, setError] = React.useState('');
  // All currently-joined remote uids (a 1v1 caller and/or approved
  // co-guests). Split below into callerUid (call layout) and
  // guestUids (small co-guest boxes on the host's live).
  const [remoteUids, setRemoteUids] = React.useState([]);
  // Remote video tracks, keyed by numeric uid: { [uid]: { participant, publication, source } }
  const [remoteVideoRefs, setRemoteVideoRefs] = React.useState({});
  // Local published video track (for the VideoTrack view), or null.
  const [localVideoRef, setLocalVideoRef] = React.useState(null);
  // Pre-live camera preview track (RTCView), or null.
  const [previewTrackState, setPreviewTrackState] = React.useState(null);
  // True only once RoomEvent.Connected has actually fired — the
  // join is confirmed, not just attempted.
  const [joinConfirmed, setJoinConfirmed] = React.useState(false);
  const joinConfirmedRef = React.useRef(false);
  const joinAttemptIdRef = React.useRef(0);
  // Re-run counter for "Try again" after a failed join.
  const [joinAttempt, setJoinAttempt] = React.useState(0);
  // Latest callbacks, read by the join effect (which must NOT
  // re-run when a parent re-renders with new inline callbacks).
  const callbacksRef = React.useRef({});
  callbacksRef.current = {
    onRemoteJoin,
    onRemoteLeave,
    onJoin,
    onJoinError,
    onTokenExpiring,
    onTokenRenewalFailed,
  };
  // The identity this mount joins with: the auth UUID for a host,
  // or a stable per-mount viewer identity for an audience member
  // whose session has not loaded yet. The viewer identity need
  // not be stable across mounts — the host never matches a viewer
  // by identity — but it must not change on every render, or the
  // join effect would re-run in a loop.
  const [viewerIdentity] = React.useState(
    () => `viewer-${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`,
  );
  const effectiveIdentity = identity || (role === 'host' ? null : viewerIdentity);

  // Retry after a failed join: clear the error and re-run the
  // join effect.
  const retryJoin = () => {
    setError('');
    setStatus('joining');
    setJoinConfirmed(false);
    joinConfirmedRef.current = false;
    setJoinAttempt((n) => n + 1);
  };

  // Unmount only: stop the camera preview and leave the room, so
  // the camera does not keep running after the call ends. (The
  // join effect's own cleanup disconnects the room on every
  // re-run but deliberately does NOT stop the preview track — the
  // deferJoin flip needs the track alive to publish it.)
  React.useEffect(() => {
    return () => {
      stopLocalPreview();
      leaveLiveKitRoom();
    };
  }, []);

  React.useEffect(() => {
    let libs = null;
    try {
      libs = loadLiveKit();
    } catch (e) {
      libs = null;
    }
    if (!libs) {
      setStatus('error');
      setError('LiveKit is not available in this build. Use a dev build / EAS build — it does not work in Expo Go.');
      return undefined;
    }
    const { LiveKitClient, LiveKitRN } = libs;
    const { Room, RoomEvent, Track } = LiveKitClient;

    // A host cannot join without an identity (the token server
    // needs it, and co-guest matching is keyed on it) — wait for
    // the session to load instead of joining anonymously.
    if (role === 'host' && !effectiveIdentity) {
      setStatus('joining');
      return undefined;
    }

    setStatus('joining');
    setJoinConfirmed(false);
    joinConfirmedRef.current = false;

    let cancelled = false;
    let room = null;
    const timers = [];

    // Subscribe to the preview track (the pre-live camera) so the
    // render below can show it with RTCView.
    const unsubscribePreview = subscribePreview((track) => {
      if (!cancelled) setPreviewTrackState(track);
    });

    // ── Remote tracking helpers ───────────────────────────────
    const uidForIdentity = (participantIdentity) => agoraUidForUser(participantIdentity);
    const noteRemoteJoined = (participant) => {
      if (!participant || !participant.identity) return;
      const remoteUid = uidForIdentity(participant.identity);
      setRemoteUids((prev) => (prev.includes(remoteUid) ? prev : [...prev, remoteUid]));
      const cb = callbacksRef.current;
      if (cb.onRemoteJoin) cb.onRemoteJoin(remoteUid);
    };
    const noteRemoteLeft = (participant) => {
      if (!participant || !participant.identity) return;
      const remoteUid = uidForIdentity(participant.identity);
      setRemoteUids((prev) => prev.filter((u) => u !== remoteUid));
      setRemoteVideoRefs((prev) => {
        if (!prev[remoteUid]) return prev;
        const next = { ...prev };
        delete next[remoteUid];
        return next;
      });
      const cb = callbacksRef.current;
      if (cb.onRemoteLeave) cb.onRemoteLeave(remoteUid);
    };
    const noteVideoSubscribed = (track, publication, participant) => {
      if (!track || track.kind !== 'video' || !participant || !participant.identity) return;
      const remoteUid = uidForIdentity(participant.identity);
      const ref = { participant, publication, source: Track.Source.Camera };
      setRemoteVideoRefs((prev) => ({ ...prev, [remoteUid]: ref }));
    };
    const noteVideoUnsubscribed = (track, publication, participant) => {
      if (!participant || !participant.identity) return;
      const remoteUid = uidForIdentity(participant.identity);
      setRemoteVideoRefs((prev) => {
        if (!prev[remoteUid]) return prev;
        const next = { ...prev };
        delete next[remoteUid];
        return next;
      });
    };
    // Participants who were already in the room when we joined
    // do not fire ParticipantConnected — pick them up explicitly.
    const scanExistingParticipants = (joinedRoom) => {
      try {
        joinedRoom.remoteParticipants.forEach((participant) => {
          noteRemoteJoined(participant);
          try {
            participant.getTrackPublications().forEach((publication) => {
              if (publication.source === Track.Source.Camera && publication.track) {
                noteVideoSubscribed(publication.track, publication, participant);
              }
            });
          } catch (e) {
            // Best-effort.
          }
        });
      } catch (e) {
        // Best-effort.
      }
    };

    (async () => {
      try {
        // Permissions (Hapa-style: ask at the moment of use, never
        // at launch): a publisher — Go Live or answering a call —
        // is asked for mic (+ camera for video) BEFORE joining.
        // Viewers (audience) are never asked. A denial never
        // blocks the join — the call still connects for receiving.
        if (role === 'host') {
          try {
            await requestCallPermissions({ audioOnly });
          } catch (e) {
            // Best-effort — join anyway.
          }
          // Instant live: start the local camera preview FIRST,
          // before the token fetch — the host sees themselves at
          // once while the token fetch + join run in the
          // background. A preview failure never blocks the join.
          if (!audioOnly && !cancelled) {
            try {
              await startLocalPreview({ role, audioOnly });
            } catch (e) {
              // Best-effort — the join below still runs.
            }
          }
        }
        if (cancelled) return;
        // [Pre-live] The host is on the pre-live screen: the
        // camera preview above is already running — stop here and
        // wait. The parent flips deferJoin to false when the host
        // taps "Start Live"; the effect re-runs (deferJoin is a
        // dep) and continues into the token fetch + join below.
        // The status 'preview' keeps the self view up with no
        // "Joining live…" pill.
        if (deferJoin) {
          if (!cancelled) setStatus('preview');
          return;
        }
        // Token: explicit prop first, else a fresh token from the
        // VPS token server, else the dev-only env token. When
        // nothing is configured, resolveLiveKitToken throws and
        // the error view below shows the message — never join
        // without a token.
        const { token: effectiveToken, url: livekitUrl } = await resolveLiveKitToken({
          token,
          roomName: channel,
          identity: effectiveIdentity,
          role: role === 'host' ? 'publisher' : 'subscriber',
        });
        if (cancelled) return;
        logLiveDiag('join_attempt', `${channel} role=${role} identity=${effectiveIdentity}`);

        // Audio session: configure + start BEFORE connecting, so
        // the speaker preference applies from the first second.
        try {
          await LiveKitRN.AudioSession.configureAudio({
            android: {
              preferredOutputList: ['earpiece', 'speaker', 'headset', 'bluetooth'],
              audioTypeOptions: LiveKitRN.AndroidAudioTypePresets.communication,
            },
            ios: { defaultOutput: speakerOn ? 'speaker' : 'earpiece' },
          });
          await LiveKitRN.AudioSession.startAudioSession();
          audioSessionStarted = true;
          await applySpeakerPreference();
        } catch (e) {
          // Best-effort — the room still connects.
        }

        room = new Room();
        activeRoom = room;
        activeRoomName = channel;
        activeIdentity = effectiveIdentity;

        room.on(RoomEvent.Connected, () => {
          if (cancelled) return;
          joinConfirmedRef.current = true;
          setStatus('joined');
          setJoinConfirmed(true);
          logLiveDiag('join_success', channel);
          scanExistingParticipants(room);
          const cb = callbacksRef.current;
          if (cb.onJoin) cb.onJoin();
        });
        room.on(RoomEvent.Disconnected, () => {
          if (cancelled) return;
          logLiveDiag('room_disconnected', channel);
          setStatus('idle');
          setJoinConfirmed(false);
          joinConfirmedRef.current = false;
          setRemoteUids([]);
          setRemoteVideoRefs({});
          setLocalVideoRef(null);
        });
        room.on(RoomEvent.ParticipantConnected, (participant) => {
          if (cancelled) return;
          logLiveDiag('remote_joined', `${channel} identity=${participant && participant.identity}`);
          noteRemoteJoined(participant);
        });
        room.on(RoomEvent.ParticipantDisconnected, (participant) => {
          if (cancelled) return;
          noteRemoteLeft(participant);
        });
        room.on(RoomEvent.TrackSubscribed, (track, publication, participant) => {
          if (cancelled) return;
          noteVideoSubscribed(track, publication, participant);
        });
        room.on(RoomEvent.TrackUnsubscribed, (track, publication, participant) => {
          if (cancelled) return;
          noteVideoUnsubscribed(track, publication, participant);
        });
        room.on(RoomEvent.LocalTrackPublished, (publication) => {
          if (cancelled) return;
          if (publication && publication.source === Track.Source.Camera) {
            setLocalVideoRef({ participant: room.localParticipant, publication, source: Track.Source.Camera });
          }
        });
        room.on(RoomEvent.LocalTrackUnpublished, (publication) => {
          if (cancelled) return;
          if (publication && publication.source === Track.Source.Camera) {
            setLocalVideoRef(null);
          }
        });

        await room.connect(livekitUrl, effectiveToken);
        if (cancelled) return;
        logLiveDiag('room_connected', `${channel} role=${role}`);

        // Publish local tracks (host only). The pre-live preview
        // track, if it exists, is published as-is — no camera
        // re-acquisition, no black flash. Otherwise a fresh
        // camera + mic track is created and published.
        if (role === 'host') {
          if (!audioOnly) {
            if (previewTrack) {
              const trackToPublish = previewTrack;
              previewTrack = null;
              notifyPreview();
              try {
                await room.localParticipant.publishTrack(trackToPublish);
              } catch (e) {
                // Fall back to a fresh camera track.
                try {
                  await room.localParticipant.setCameraEnabled(true, videoCaptureOptions());
                } catch (e2) {
                  // Camera unavailable — audio still works.
                }
              }
            } else {
              try {
                await room.localParticipant.setCameraEnabled(true, videoCaptureOptions());
              } catch (e) {
                // Camera unavailable — audio still works.
              }
            }
          }
          try {
            await room.localParticipant.setMicrophoneEnabled(!isMuted);
          } catch (e) {
            // Mic unavailable — video still works.
          }
        }

        // Watchdog (cleared on cleanup): at 20s admit the stall
        // with a retry instead of waiting forever. NO optimistic
        // setStatus('joined') here: 'joined' is only true when
        // the REAL RoomEvent.Connected arrives — the old
        // optimistic set made the screen claim "You are live"
        // while the join was still stalled.
        const attempt = ++joinAttemptIdRef.current;
        joinConfirmedRef.current = false;
        const stallTimer = setTimeout(() => {
          if (!cancelled && joinAttemptIdRef.current === attempt && !joinConfirmedRef.current) {
            logLiveDiag('join_timeout', `${channel} no RoomEvent.Connected in 20s`);
            setError('Live connection is taking too long. Check your connection and tap Try again.');
            setStatus('error');
          }
        }, 20000);
        timers.push(stallTimer);
      } catch (e) {
        if (!cancelled) {
          setError(e.message || 'Could not join the live room.');
          setStatus('error');
          if (callbacksRef.current.onJoinError) {
            callbacksRef.current.onJoinError(e);
          }
        }
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach((t) => clearTimeout(t));
      unsubscribePreview();
      // Disconnect the room on every re-run (role flip, retry,
      // deferJoin flip). The preview track is deliberately NOT
      // stopped here — the deferJoin flip needs it alive to
      // publish; the unmount-only effect stops it for real.
      if (room) {
        leaveLiveKitRoom();
      }
    };
    // Re-join only when the channel, role, audio mode or identity
    // changes, when the host taps "Try again" after a failed join,
    // or when deferJoin flips (the host tapped "Start Live").
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [channel, role, audioOnly, joinAttempt, deferJoin, effectiveIdentity]);

  // Multi-guest split (defined here so the audio-only early return
  // below can use remoteUid): a joined remote whose uid matches an
  // approved co-guest is a guest (small box); any other joined
  // remote is the 1v1 caller (call layout). With no coGuestUids
  // the split is a no-op and behaviour is exactly as before.
  // remoteUid = first joined remote, for the audio-only text.
  const coGuestSet = React.useMemo(
    () => new Set((coGuestUids || []).map((u) => Number(u))),
    [coGuestUids],
  );
  const guestUids = remoteUids.filter((u) => coGuestSet.has(Number(u)));
  const callerUid = remoteUids.find((u) => !coGuestSet.has(Number(u))) ?? null;
  const remoteUid = remoteUids.length > 0 ? remoteUids[0] : null;
  const callerVideoRef = callerUid != null ? remoteVideoRefs[callerUid] : null;

  if (status === 'error') {
    // Instant live: the camera preview is already running — keep
    // it on screen and show the error as an overlay with a retry
    // button, instead of a black error box. The host sees
    // themselves and can tap retry. Without a running preview
    // (audience, voice call, or the preview never started) fall
    // through to the plain error box below.
    let libs = null;
    try {
      libs = loadLiveKit();
    } catch (e) {
      libs = null;
    }
    const RTCView = libs && libs.LiveKitWebRTC ? libs.LiveKitWebRTC.RTCView : null;
    const previewStreamUrl =
      previewTrackState && previewTrackState.mediaStream ? previewTrackState.mediaStream.toURL() : null;
    if (previewTrackState && role === 'host' && !audioOnly && RTCView && previewStreamUrl) {
      return (
        <View style={[styles.videoBox, style]}>
          <RTCView style={styles.remoteVideo} streamURL={previewStreamUrl} objectFit="cover" mirror />
          <View style={styles.errorOverlay}>
            <View style={styles.errorPill}>
              <Text style={styles.errorPillText}>⚠️ {error}</Text>
              <TouchableOpacity style={styles.retryBtn} onPress={retryJoin} activeOpacity={0.85}>
                <Text style={styles.retryBtnText}>↻ Try again</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      );
    }
    return (
      <View style={[styles.box, style]}>
        <Text style={styles.emoji}>⚠️</Text>
        <Text style={styles.title}>Live video could not start</Text>
        <Text style={styles.text}>{error}</Text>
        <Text style={styles.note}>LiveKit needs a dev build / EAS build — it does not work in Expo Go.</Text>
      </View>
    );
  }

  // Audio-only mode: no video surfaces at all — just a compact
  // status view. The room is still joined (audio), and remote
  // join/leave events still fire, so the caller knows when the
  // host's audio is connected.
  if (audioOnly) {
    return (
      <View style={[styles.audioBox, style]}>
        <Text style={styles.audioEmoji}>🎙️</Text>
        <Text style={styles.audioText}>
          {status === 'joining'
            ? 'Joining voice call…'
            : remoteUid
              ? 'Voice connected'
              : 'Waiting for the host to join…'}
        </Text>
        <View style={styles.voiceChip}>
          <Text style={styles.liveChipText}>● VOICE</Text>
        </View>
      </View>
    );
  }

  let libs = null;
  try {
    libs = loadLiveKit();
  } catch (e) {
    libs = null;
  }
  const VideoTrack = libs && libs.LiveKitRN ? libs.LiveKitRN.VideoTrack : null;
  const RTCView = libs && libs.LiveKitWebRTC ? libs.LiveKitWebRTC.RTCView : null;
  if (!VideoTrack || !RTCView) {
    return (
      <View style={[styles.box, style]}>
        <Text style={styles.emoji}>📹</Text>
        <Text style={styles.title}>Starting live video…</Text>
      </View>
    );
  }

  const isHost = role === 'host';
  // Live broadcast: while the host has no 1v1 caller (a co-guest
  // does not count — they are a small box, not the main view),
  // show the host's OWN camera full-screen instead of a black
  // waiting placeholder. When a 1v1 caller joins, the layout flips
  // to caller main + the small "You" preview; when they leave it
  // flips back (and any co-guest boxes return).
  const showSelfFullscreen = isHost && !callerUid;
  const previewStreamUrl =
    previewTrackState && previewTrackState.mediaStream ? previewTrackState.mediaStream.toURL() : null;
  return (
    <View style={[styles.videoBox, style]}>
      {callerUid && callerVideoRef ? (
        <VideoTrack trackRef={callerVideoRef} style={styles.remoteVideo} objectFit="cover" />
      ) : showSelfFullscreen && localVideoRef ? (
        <VideoTrack key="self-joined" trackRef={localVideoRef} style={styles.remoteVideo} objectFit="cover" mirror />
      ) : showSelfFullscreen && previewStreamUrl ? (
        <RTCView key="self-preview" style={styles.remoteVideo} streamURL={previewStreamUrl} objectFit="cover" mirror />
      ) : (
        <View style={styles.waiting}>
          <Text style={styles.waitingEmoji}>📹</Text>
          <Text style={styles.waitingText}>
            {status === 'joining' ? 'Joining live…' : status === 'preview' ? 'Camera preview' : 'Waiting for the host to join…'}
          </Text>
        </View>
      )}
      {/* [Pre-live] No pill while the join is deferred — the
          pre-live screen is camera + Start Live button only. The
          pill returns ("Joining live…") once Start Live is tapped
          and the join is actually running. */}
      {showSelfFullscreen && !deferJoin ? (
        <View style={styles.waitingOverlay}>
          <View style={styles.waitingPill}>
            <Text style={styles.waitingPillText}>
              {status === 'joining' ? 'Joining live…' : 'You are live — waiting for viewers…'}
            </Text>
          </View>
        </View>
      ) : null}
      {isHost && callerUid && localVideoRef ? (
        <View style={styles.localPreview}>
          <VideoTrack trackRef={localVideoRef} style={styles.localVideo} objectFit="cover" mirror />
          <Text style={styles.localLabel}>You</Text>
        </View>
      ) : null}
      {/* Co-guest video boxes: approved guests publish in the same
          room; the host stays full-screen and each guest shows
          in a small box. Hidden during a 1v1 call — the caller
          layout takes over then. */}
      {showSelfFullscreen && guestUids.length > 0 ? (
        <View style={styles.guestRow}>
          {guestUids.map((guestUid) => {
            const guestRef = remoteVideoRefs[guestUid];
            if (!guestRef) return null;
            return (
              <View key={String(guestUid)} style={styles.guestBox}>
                <VideoTrack trackRef={guestRef} style={styles.guestVideo} objectFit="cover" />
                <Text style={styles.guestLabel}>Guest</Text>
              </View>
            );
          })}
        </View>
      ) : null}
      {showLiveChip ? (
        <View style={styles.liveChip}>
          <Text style={styles.liveChipText}>
            {status === 'joined' ? '● LIVE' : '● Connecting…'}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

// ── Error boundary ─────────────────────────────────────────────
// 2026-12-04: a LiveKit load failure once became a FATAL crash
// ("Requiring unknown module") because a throw during <LiveVideo>
// rendering had no boundary to catch it. This boundary turns ANY
// render error in the live view into the same honest error box
// the component already shows, with a retry — the app stays alive
// instead of closing.
class LiveVideoErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: (error && error.message) || 'Live video could not start.' };
  }

  componentDidCatch(error) {
    logLiveDiag('render_error', (error && error.message) || 'render error');
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={[styles.box, this.props.style]}>
          <Text style={styles.emoji}>⚠️</Text>
          <Text style={styles.title}>Live video could not start</Text>
          <Text style={styles.text}>{this.state.message}</Text>
          <TouchableOpacity
            style={styles.retryBtn}
            onPress={() => this.setState({ hasError: false, message: '' })}
            activeOpacity={0.85}
          >
            <Text style={styles.retryBtnText}>↻ Try again</Text>
          </TouchableOpacity>
        </View>
      );
    }
    return this.props.children;
  }
}

export default function LiveVideo(props) {
  return (
    <LiveVideoErrorBoundary style={props.style}>
      <LiveVideoInner {...props} />
    </LiveVideoErrorBoundary>
  );
}

const styles = StyleSheet.create({
  audioBox: { alignItems: 'center', backgroundColor: '#1f2937', borderRadius: 12, justifyContent: 'center', padding: 16 },
  audioEmoji: { fontSize: 32, marginBottom: 6 },
  audioText: { color: '#d1d5db', fontSize: 13, textAlign: 'center' },
  voiceChip: { backgroundColor: 'rgba(124,58,237,0.9)', borderRadius: 10, left: 10, paddingHorizontal: 8, paddingVertical: 3, position: 'absolute', top: 10 },
  box: { backgroundColor: '#1f2937', alignItems: 'center', justifyContent: 'center', padding: 20, borderRadius: 12 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  emoji: { fontSize: 40, marginBottom: 8 },
  liveChip: { backgroundColor: 'rgba(239,68,68,0.9)', borderRadius: 10, left: 10, paddingHorizontal: 8, paddingVertical: 3, position: 'absolute', top: 10 },
  liveChipText: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
  localLabel: { color: '#fff', fontSize: 11, fontWeight: 'bold', marginTop: 2, textAlign: 'center' },
  localPreview: { borderRadius: 10, overflow: 'hidden', position: 'absolute', right: 10, top: 10, width: 96 },
  localVideo: { height: 128, width: 96 },
  guestRow: { gap: 8, position: 'absolute', right: 10, top: 10 },
  guestBox: { borderRadius: 10, overflow: 'hidden', width: 96 },
  guestVideo: { height: 128, width: 96 },
  guestLabel: { color: '#fff', fontSize: 11, fontWeight: 'bold', marginTop: 2, textAlign: 'center' },
  note: { color: '#fbbf24', fontSize: 12, marginTop: 12, textAlign: 'center' },
  remoteVideo: { flex: 1 },
  text: { color: '#d1d5db', fontSize: 13, lineHeight: 20, textAlign: 'center' },
  title: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginBottom: 8, textAlign: 'center' },
  videoBox: { backgroundColor: '#000', borderRadius: 12, overflow: 'hidden' },
  waiting: { alignItems: 'center', flex: 1, justifyContent: 'center', padding: 20 },
  waitingEmoji: { fontSize: 40, marginBottom: 8 },
  waitingText: { color: '#d1d5db', fontSize: 14, textAlign: 'center' },
  waitingOverlay: { alignItems: 'center', left: 0, position: 'absolute', right: 0, top: 132 },
  waitingPill: { backgroundColor: 'rgba(0,0,0,0.55)', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 6 },
  waitingPillText: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
  errorOverlay: { alignItems: 'center', bottom: 0, justifyContent: 'center', left: 0, position: 'absolute', right: 0, top: 0 },
  errorPill: { backgroundColor: 'rgba(0,0,0,0.65)', borderRadius: 14, marginHorizontal: 28, padding: 14 },
  errorPillText: { color: '#fff', fontSize: 13, lineHeight: 18, textAlign: 'center' },
  retryBtn: { alignSelf: 'center', backgroundColor: COLORS.purple, borderRadius: 20, marginTop: 12, paddingHorizontal: 20, paddingVertical: 9 },
  retryBtnText: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
});
