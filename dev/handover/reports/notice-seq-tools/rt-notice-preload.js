/* node -r rt-notice-preload.js dev/test/robot-rt.js ... ; env RT_NOTICE=<rows.jsonl>: attaches the READ-ONLY notice-log.js recorder to every page */
const F = process.env.RT_NOTICE; if (F) { const NL = require('./notice-log.js'); const pw = require('playwright'); const C = pw.chromium;
  const seen = new WeakSet(); const att = async p => { if (seen.has(p)) return; seen.add(p); await NL(p, F) };
  const hookCtx = async c => { if (c.__nl) return c; c.__nl = 1; for (const p of c.pages()) await att(p); const np = c.newPage.bind(c); c.newPage = async (...a) => { const p = await np(...a); await att(p); return p }; return c };
  const L = C.launch.bind(C); C.launch = async (...a) => { const b = await L(...a); const nc = b.newContext.bind(b); b.newContext = async (...x) => hookCtx(await nc(...x)); const bp = b.newPage.bind(b); b.newPage = async (...x) => { const p = await bp(...x); await att(p); return p }; return b };
  const LP = C.launchPersistentContext.bind(C); C.launchPersistentContext = async (...a) => hookCtx(await LP(...a)) }
