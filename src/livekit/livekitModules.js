// ─────────────────────────────────────────────────────────────────
// Livo — LiveKit modules, loaded by STATIC import.
// ─────────────────────────────────────────────────────────────────
// WHY THIS FILE EXISTS (2026-12-04): LiveVideo.js used to load the
// three LiveKit packages with lazy `require('package-name')` calls
// inside loadLiveKit(). On 2026-12-03 23:19 SGT a production phone
// crashed with the FATAL error `Requiring unknown module
// "undefined"` from inside loadLiveKit — Metro's `require()` was
// handed an undefined module id, which means the bundle's
// dependency map did not contain the package at that slot. The
// try/catch around the requires did not stop it becoming fatal.
// A lazy `require('name')` is only resolved at bundle-build time
// into a dependency-map slot; if that slot is wrong the phone
// crashes. A STATIC import is resolved the same way, but a package
// that cannot be resolved FAILS THE BUILD (and the OTA publish)
// instead of crashing a user's phone — and the import order here
// is fixed: polyfills first, then @livekit/react-native (whose own
// polyfills run at import), then livekit-client, then the webrtc
// fork. This module is only ever required from loadLiveKit()
// (inside its try/catch), so a load failure still degrades to the
// honest "LiveKit is not available" state instead of a crash.
//
// Do NOT import this file at the top level of any screen — it is
// deliberately loaded lazily through loadLiveKit() only.
import './polyfills';
import * as LiveKitRN from '@livekit/react-native';
import * as LiveKitClient from 'livekit-client';
import * as LiveKitWebRTC from '@livekit/react-native-webrtc';

export { LiveKitRN, LiveKitClient, LiveKitWebRTC };
