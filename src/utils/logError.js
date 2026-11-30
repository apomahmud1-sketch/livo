// Livo — one pattern for swallowed errors (L4, 2026-11-30).
//
// Fire-and-forget promise rejections used to be `.catch(() => {})`,
// which hides real failures (a failed wallet write, a dropped
// signalling row, a lost presence leave). logCaught logs the error
// with its context so a failure is visible in the device log
// instead of vanishing. Use it for every best-effort catch where
// the failure is worth knowing about. Pure cleanup (sign-out,
// channel removal, local cache) keeps the silent catch — those
// failures are genuinely ignorable.
export function logCaught(context, error) {
  // eslint-disable-next-line no-console
  console.log(`[Livo] ${context} failed:`, error && error.message ? error.message : error);
}
