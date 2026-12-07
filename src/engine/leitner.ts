import { Fact, factKey, factsForTable } from './facts';

export const MAX_BOX = 4;
export const MASTERED_BOX = 3;

export interface FactProgress {
  box: number;
  seen: number;
}
export type Progress = Record<string, FactProgress>;
export type Rng = () => number;

/** Right answer: move up a box. Wrong: drop two boxes (gentle, not back to zero). */
export function update(progress: Progress, key: string, correct: boolean): Progress {
  const cur = progress[key] ?? { box: 0, seen: 0 };
  const box = correct ? Math.min(MAX_BOX, cur.box + 1) : Math.max(0, cur.box - 2);
  return { ...progress, [key]: { box, seen: cur.seen + 1 } };
}

const WEIGHTS = [8, 4, 2, 1, 0.3];
export function weight(box: number): number {
  return WEIGHTS[Math.min(MAX_BOX, Math.max(0, box))];
}

/** Weak facts come up often, solid ones rarely. Never the same fact twice in a row. */
export function pickNextBy<T>(
  candidates: T[],
  progress: Progress,
  lastKey: string | null,
  keyOf: (item: T) => string,
  rng: Rng = Math.random,
): T {
  let pool = candidates.filter((f) => keyOf(f) !== lastKey);
  if (pool.length === 0) pool = candidates;
  const weights = pool.map((f) => weight(progress[keyOf(f)]?.box ?? 0));
  const total = weights.reduce((s, w) => s + w, 0);
  let r = rng() * total;
  for (let i = 0; i < pool.length; i++) {
    r -= weights[i];
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}

export function pickNext(
  candidates: Fact[],
  progress: Progress,
  lastKey: string | null,
  rng: Rng = Math.random,
): Fact {
  return pickNextBy(candidates, progress, lastKey, (f) => factKey(f.a, f.b), rng);
}

export function isMastered(progress: Progress, key: string): boolean {
  return (progress[key]?.box ?? 0) >= MASTERED_BOX;
}

export function tableMastery(n: number, progress: Progress): { mastered: number; total: number } {
  const facts = factsForTable(n);
  const mastered = facts.filter((f) => isMastered(progress, factKey(f.a, f.b))).length;
  return { mastered, total: facts.length };
}

export function shuffle<T>(items: T[], rng: Rng = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Four answer options: the right one plus three "plausible slip" distractors. */
export function makeChoices(fact: Fact, rng: Rng = Math.random): number[] {
  const answer = fact.a * fact.b;
  const pool = [
    answer + fact.a,
    answer - fact.a,
    answer + fact.b,
    answer - fact.b,
    answer + 1,
    answer - 1,
    answer + 2,
    answer - 2,
    answer + 10,
    answer - 10,
  ];
  const distractors = shuffle(
    [...new Set(pool)].filter((n) => n > 0 && n !== answer),
    rng,
  ).slice(0, 3);
  return shuffle([answer, ...distractors], rng);
}
