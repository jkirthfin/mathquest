import { shuffle, type Rng } from './leitner';

export const BUS_DIVISORS = [2, 3, 4, 5, 6, 7, 8, 9] as const;

export interface BusStep {
  index: number;
  digit: number;
  carryIn: number;
  /** carry from the last step glued in front of this digit: 5 then 4 gives 14 */
  value: number;
  q: number;
  r: number;
}

/** Short division, one digit at a time, carrying each remainder to the next digit. */
export function busStopSteps(dividend: number, divisor: number): BusStep[] {
  let carry = 0;
  return String(dividend)
    .split('')
    .map(Number)
    .map((digit, index) => {
      const value = carry * 10 + digit;
      const step = { index, digit, carryIn: carry, value, q: Math.floor(value / divisor), r: value % divisor };
      carry = step.r;
      return step;
    });
}

export function describeStep(step: BusStep, divisor: number, isLast: boolean): string {
  const { value, q, r } = step;
  if (q === 0) {
    return `${divisor} is too big to go into ${value}. Write 0 and carry the ${value} to the next digit.`;
  }
  const times = `${divisor} goes into ${value} ${q} time${q === 1 ? '' : 's'}`;
  if (r === 0) return `${times}, with nothing left over.`;
  return isLast ? `${times}, with ${r} left over.` : `${times}, with ${r} left over. Carry the ${r} to the next digit.`;
}

export function busStopHint(dividend: number, divisor: number): string {
  const steps = busStopSteps(dividend, divisor);
  return steps.map((s, i) => describeStep(s, divisor, i === steps.length - 1)).join(' ');
}

export interface BusStopProblem {
  dividend: number;
  divisor: number;
  quotient: number;
}

/** Exact divisions with a 2-digit answer, so the child does at least two carries. */
export function makeBusStopProblem(divisor: number, rng: Rng = Math.random): BusStopProblem {
  const hi = Math.min(99, Math.floor(999 / divisor));
  const quotient = 10 + Math.floor(rng() * (hi - 10 + 1));
  return { dividend: divisor * quotient, divisor, quotient };
}

export function makeQuotientChoices(q: number, rng: Rng = Math.random): number[] {
  const swapped = Number(String(q).split('').reverse().join(''));
  const pool = [q + 1, q - 1, q + 10, q - 10, swapped, q + 2, q + 11];
  const distractors = shuffle(
    [...new Set(pool)].filter((n) => n > 0 && n !== q),
    rng,
  ).slice(0, 3);
  return shuffle([q, ...distractors], rng);
}
