import { merge3 } from "../src/merge.js";
import assert from "node:assert/strict";
const base = { W: { S: { month: 3, tuan: 0 }, R: [{ id: 1, suc: 50, rl: {} }, { id: 2, suc: 60 }] }, P: { a: { S: { bac: 10 } }, b: { S: { bac: 20 } } } };
const A = { W: { S: { month: 3, tuan: 1 }, R: [{ id: 1, suc: 54, rl: { 901: 5 } }, { id: 2, suc: 64 }, { id: 3, suc: 1 }] }, P: { a: { S: { bac: 30 } }, b: { S: { bac: 20, sung: -1 } } } };
const B = { W: { S: { month: 3, tuan: 1 }, R: [{ id: 1, suc: 44, rl: { 902: 7 } }, { id: 2, suc: 64 }, { id: 4, suc: 9 }] }, P: { a: { S: { bac: 10 } }, b: { S: { bac: 5 } } } };
const F = merge3(base, A, B);
assert.equal(F.W.S.tuan, 1);          // same change on both = once
assert.equal(F.W.R[0].suc, 48);       // 50 +4 (host) -6 (guest)
assert.deepEqual(F.W.R[0].rl, { 901: 5, 902: 7 });
assert.equal(F.W.R.length, 3);        // guest-only new NPC dropped
assert.equal(F.P.a.S.bac, 30);
assert.equal(F.P.b.S.bac, 5); assert.equal(F.P.b.S.sung, -1);
assert.equal(merge3({emp:{mood:1}},{emp:{mood:3}},{emp:{mood:0}}).emp.mood,3); // enum: host wins, never 3+(0-1)
/* coop-room-faces: face registries merge as sets (union, host-canon) */
{ const b0 = { W: { S: { fidUsed: ["consort:c01", "maid:m02"] } } };
  const a0 = { W: { S: { fidUsed: ["consort:c01", "mama:k03"] } } };            // host freed m02, drew k03
  const g0 = { W: { S: { fidUsed: ["consort:c01", "maid:m02", "mama:k01", "mama:k03"] } } }; // guest drew k01 (+ the same k03)
  assert.deepEqual(merge3(b0, a0, g0).W.S.fidUsed, ["consort:c01", "mama:k03", "mama:k01"]); // both sides, de-dup, host removal stands
  assert.deepEqual(merge3(b0, { W: { S: { fidUsed: ["consort:c01", "maid:m02"], month: 2 } } }, { W: { S: { fidUsed: ["consort:c01"] } } }).W.S.fidUsed, ["consort:c01", "maid:m02"]); // a guest removal never applies
  assert.deepEqual(merge3({ S: { kidUsed: [1, 2] } }, { S: { kidUsed: [1, 2, 3] } }, { S: { kidUsed: [1, 2, 4] } }).S.kidUsed, [1, 2, 3, 4]);
  assert.deepEqual(merge3({ S: { nmOrd: ["a"] } }, { S: { nmOrd: ["a", "b"] } }, { S: { nmOrd: ["a", "c"] } }).S.nmOrd, ["a", "b"]); // other lists: host whole, unchanged
}
/* B-COOP-N14-4 (MAIN 224, F-RV20): the host replaced a court official this week (jmort: same object, .gen + 1, af = {}) → the guest's own row on
   the dead man (af[902]) and her number on him never land on the successor; a person NOT replaced still takes her row (control) */
{ const b0 = { W: { S: { court: { tq: { name: "Old", af: {}, kh: 5 }, ty: { name: "Doc", af: {}, kh: 5 } } } } };
  const a0 = { W: { S: { court: { tq: { name: "New", af: {}, gen: 1, kh: 0 }, ty: { name: "Doc", af: {}, kh: 6 } } } } };
  const g0 = { W: { S: { court: { tq: { name: "Old", af: { 902: -8 }, kh: 7 }, ty: { name: "Doc", af: { 902: -3 }, kh: 7 } } } } };
  const M = merge3(b0, a0, g0).W.S.court;
  assert.deepEqual(M.tq, a0.W.S.court.tq);              // replaced: the host's new man whole (no af[902], no +2 on kh)
  assert.deepEqual(M.ty.af, { 902: -3 }); assert.equal(M.ty.kh, 8); // not replaced: her row + her delta land (control)
  const b1 = { W: { S: { court: { tq: { name: "New", af: {}, gen: 1 } } } } };   // a later week: gen equal on all three → normal merge
  assert.deepEqual(merge3(b1, { W: { S: { court: { tq: { name: "New", af: {}, gen: 1, kh: 1 } } } } }, { W: { S: { court: { tq: { name: "New", af: { 902: 2 }, gen: 1 } } } } }).W.S.court.tq.af, { 902: 2 });
}
/* B-COOP-N14-4 (pace side-state): stamps and carries of the jealousy / dislike / oán pace are states — both seats moved: the host's value, never a sum */
{ const b0 = { R: [{ id: 1, gLw: 10, gUc: 0.2, pLw: 3, pUc: 0.1, gcc: 0.3, pcc: 0.4, agw: { 901: 10 }, agc: { 901: 0.2 }, occ: { 901: 0.1 }, suc: 50 }] };
  const a0 = { R: [{ id: 1, gLw: 14, gUc: 0.5, pLw: 5, pUc: 0.6, gcc: 0.5, pcc: 0.6, agw: { 901: 14 }, agc: { 901: 0.5 }, occ: { 901: 0.4 }, suc: 54 }] };
  const g0 = { R: [{ id: 1, gLw: 13, gUc: 0.7, pLw: 4, pUc: 0.9, gcc: 0.9, pcc: 0.8, agw: { 901: 13, 902: 12 }, agc: { 901: 0.9 }, occ: { 901: 0.8 }, suc: 44 }] };
  const r = merge3(b0, a0, g0).R[0];
  for (const k of ["gLw", "gUc", "pLw", "pUc", "gcc", "pcc"]) assert.equal(r[k], a0.R[0][k], k);
  assert.deepEqual(r.agw, { 901: 14, 902: 12 }); assert.deepEqual(r.agc, { 901: 0.5 }); assert.deepEqual(r.occ, { 901: 0.4 });
  assert.equal(r.suc, 48); // an amount still adds (control)
  assert.equal(merge3(b0, b0, g0).R[0].gLw, 13); // only the guest moved: hers lands
}
/* RV-19 ticket: the guest already sees the successor (gen relayed live, = host) and acts on HIM this week → her act lands on the successor */
{ const b0 = { W: { S: { court: { tq: { name: "Old", af: { 902: -8 }, kh: 5, gen: 1 } } } } };
  const a0 = { W: { S: { court: { tq: { name: "New", af: {}, kh: 0, gen: 2 } } } } };
  const g0 = { W: { S: { court: { tq: { name: "New", af: { 902: 4 }, kh: 0, gen: 2 } } } } };
  const t = merge3(b0, a0, g0).W.S.court.tq; assert.equal(t.name, "New"); assert.equal(t.gen, 2); assert.deepEqual(t.af, { 902: 4 });
}
/* robot-coop-fix-2: both seats spend her bạc in one week → never below 0 (was 5 + (4 − 20) = −11); stats stay 0–100; effect objects untouched */
{
  const b = { P: { b: { S: { name: "Y", rank: 2, sung: 50, bac: 20, th: 90 } } }, W: { R: [{ id: 3, name: "N", alive: true, suc: 10, bac: 4 }] }, Q: [{ fx: { bac: -5 } }] };
  const a = { P: { b: { S: { name: "Y", rank: 2, sung: 95, bac: 5, th: 95 } } }, W: { R: [{ id: 3, name: "N", alive: true, suc: 2, bac: 1 }] }, Q: [{ fx: { bac: -5 } }] };
  const g = { P: { b: { S: { name: "Y", rank: 2, sung: 70, bac: 4, th: 99 } } }, W: { R: [{ id: 3, name: "N", alive: true, suc: 1, bac: 0 }] }, Q: [{ fx: { bac: -9 } }] };
  const m = merge3(b, a, g);
  assert.equal(m.P.b.S.bac, 0);          // 5 + (4 − 20) = −11 → 0
  assert.equal(m.P.b.S.sung, 100);       // 95 + (70 − 50) = 115 → 100
  assert.equal(m.P.b.S.th, 100);         // 95 + 9 = 104 → 100
  assert.equal(m.W.R[0].suc, 0);         // 2 + (1 − 10) = −7 → 0
  assert.equal(m.W.R[0].bac, 0);         // 1 + (0 − 4) = −3 → 0
  assert.equal(m.Q[0].fx.bac, -9);       // not a person: −5 + (−9 + 5) = −9, kept
  const ok = merge3(b, a, { P: { b: { S: { name: "Y", rank: 2, sung: 50, bac: 30, th: 90 } } } , W: b.W, Q: b.Q });
  assert.equal(ok.P.b.S.bac, 15);        // in range: plain additive merge unchanged (5 + 10)
}
console.log("merge ok");
