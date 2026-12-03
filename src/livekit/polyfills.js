// ─────────────────────────────────────────────────────────────────
// Livo — Web-global polyfills Hermes does not define.
// ─────────────────────────────────────────────────────────────────
// livekit-client references DOMException at module load, but Hermes
// does not define it. This module defines a minimal DOMException
// (copied from @livekit/react-native's own polyfill) as soon as it
// is imported — so it is in place BEFORE any LiveKit module loads.
//
// It is imported FIRST (statically) by both LiveVideo.js and
// livekitModules.js, so the polyfill is always defined before a
// LiveKit factory runs. (2026-12-03: requiring livekit-client
// before any DOMException existed crashed Go Live with
// "ReferenceError: Property 'DOMException' doesn't exist".)

export function ensureDomException() {
  if (typeof global.DOMException === 'undefined') {
    class PolyfillDOMException extends Error {
      constructor(message = '', name) {
        super(message);
        this.message = message;
        this.name = name || 'Error';
        this.code = 0;
        Object.setPrototypeOf(this, PolyfillDOMException.prototype);
      }
    }
    global.DOMException = PolyfillDOMException;
  }
}

// Run on import, so a plain `import './polyfills'` is enough.
ensureDomException();
