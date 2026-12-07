import { MAX_MULTIPLIER } from './facts';
import { isMastered, shuffle, type Progress, type Rng } from './leitner';

/** 42 ÷ 7 = 6 has divisor 7 and quotient 6. */
export interface DivFact {
  divisor: number;
  quotient: number;
}

export const dividendOf = (f: DivFact): number => f.divisor * f.quotient;

/** Prefixed so division progress never mixes with multiplication progress. */
export const divKey = (f: DivFact): string => `d:${dividendOf(f)}/${f.divisor}`;

const range = (): number[] => Array.from({ length: MAX_MULTIPLIER }, (_, i) => i + 1);

/** The facts that belong to the ÷n world: n×1 .. n×12 turned backwards. */
export function divisionFactsForTable(n: number): DivFact[] {
  return range().map((q) => ({ divisor: n, quotient: q }));
}

/** The ÷n facts plus their partners (42 ÷ 7 = 6 sits beside 42 ÷ 6 = 7). */
export function divisionPool(n: number): DivFact[] {
  const all = [...divisionFactsForTable(n), ...range().map((d) => ({ divisor: d, quotient: n }))];
  const seen = new Set<string>();
  return all.filter((f) => {
    const k = divKey(f);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

export function divisionMastery(n: number, progress: Progress): { mastered: number; total: number } {
  const facts = divisionFactsForTable(n);
  return {
    mastered: facts.filter((f) => isMastered(progress, divKey(f))).length,
    total: facts.length,
  };
}

/** Plausible slips: off by one or two, or answering with the divisor itself. */
export function makeDivisionChoices(f: DivFact, rng: Rng = Math.random): number[] {
  const q = f.quotient;
  const pool = [q + 1, q - 1, q + 2, q - 2, f.divisor, q + 3, q + 10];
  const distractors = shuffle(
    [...new Set(pool)].filter((n) => n > 0 && n !== q),
    rng,
  ).slice(0, 3);
  return shuffle([q, ...distractors], rng);
}

/** The four sentences that share three numbers (two when both factors match). */
export function factFamily(a: number, b: number): string[] {
  const p = a * b;
  const lines = [`${a} × ${b} = ${p}`, `${b} × ${a} = ${p}`, `${p} ÷ ${a} = ${b}`, `${p} ÷ ${b} = ${a}`];
  return [...new Set(lines)];
}
