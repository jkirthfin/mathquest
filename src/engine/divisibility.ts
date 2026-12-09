import type { Rng } from './leitner';

export const RULE_DIVISORS = [2, 5, 10, 3, 9, 4, 6] as const;

export interface Rule {
  d: number;
  emoji: string;
  title: string;
  text: string;
  example: string;
}

export const RULES: Record<number, Rule> = {
  2: { d: 2, emoji: '👯', title: 'Ends in an even digit', text: 'Look at the last digit. If it is 0, 2, 4, 6 or 8, the number divides by 2.', example: '478 ends in 8 → yes. 475 ends in 5 → no.' },
  5: { d: 5, emoji: '🖐️', title: 'Ends in 0 or 5', text: 'Look at the last digit. Only 0 or 5 works.', example: '635 ends in 5 → yes. 634 ends in 4 → no.' },
  10: { d: 10, emoji: '0️⃣', title: 'Ends in 0', text: 'The last digit must be 0.', example: '470 → yes. 475 → no.' },
  3: { d: 3, emoji: '➕', title: 'Add the digits', text: 'Add up all the digits. If that total is in the 3 times table, the number divides by 3.', example: '456 → 4+5+6 = 15, and 15 is in the 3s → yes.' },
  9: { d: 9, emoji: '9️⃣', title: 'Digits add up to 9', text: 'Add up all the digits. If the total is in the 9 times table (9, 18, 27...), the number divides by 9.', example: '738 → 7+3+8 = 18 → yes.' },
  4: { d: 4, emoji: '✌️', title: 'Last two digits', text: 'Look only at the last two digits. If they divide by 4, the whole number does.', example: '3,716 → 16 ÷ 4 = 4 → yes. 3,718 → 18 is not in the 4s → no.' },
  6: { d: 6, emoji: '🎲', title: 'Even AND divides by 3', text: 'It must pass both the 2 rule and the 3 rule.', example: '534 → ends in 4 (even) and 5+3+4 = 12 (in the 3s) → yes.' },
};

const digitsOf = (n: number): number[] => String(n).split('').map(Number);
export const digitSum = (n: number): number => digitsOf(n).reduce((s, x) => s + x, 0);

export function isDivisible(n: number, d: number): boolean {
  return n % d === 0;
}

/** Walks through the rule for this number, in words a child can follow. */
export function explain(n: number, d: number): string {
  const yes = isDivisible(n, d);
  const last = n % 10;
  const sum = digitSum(n);
  const verdict = yes ? `So ${n} divides by ${d}.` : `So ${n} does not divide by ${d}.`;
  switch (d) {
    case 2:
      return `The last digit is ${last}, which is ${last % 2 === 0 ? 'even' : 'odd'}. ${verdict}`;
    case 5:
      return `The last digit is ${last}. ${last === 0 || last === 5 ? 'That is 0 or 5.' : 'It is not 0 or 5.'} ${verdict}`;
    case 10:
      return `The last digit is ${last}. ${last === 0 ? 'It is 0.' : 'It is not 0.'} ${verdict}`;
    case 3:
    case 9:
      return `${digitsOf(n).join(' + ')} = ${sum}. ${sum % d === 0 ? `${sum} is in the ${d} times table.` : `${sum} is not in the ${d} times table.`} ${verdict}`;
    case 4: {
      const two = n % 100;
      return `The last two digits are ${two}. ${two % 4 === 0 ? `${two} is in the 4 times table.` : `${two} is not in the 4 times table.`} ${verdict}`;
    }
    case 6:
      return `${last % 2 === 0 ? `Ends in ${last}: even.` : `Ends in ${last}: odd, so it fails the 2 rule.`} ${digitsOf(n).join(' + ')} = ${sum}: ${sum % 3 === 0 ? 'in' : 'not in'} the 3s. ${verdict}`;
    default:
      return verdict;
  }
}

export interface DivisibilityQuestion {
  n: number;
  d: number;
  answer: boolean;
}

const MIN_N = 12;
const MAX_N = 999;

/** About half the numbers divide, half are near misses (a multiple plus 1..d-1). */
export function makeDivisibilityQuestion(d: number, rng: Rng = Math.random): DivisibilityQuestion {
  const kMin = Math.ceil(MIN_N / d);
  const kMax = Math.floor(MAX_N / d);
  const pick = (lo: number, hi: number) => lo + Math.floor(rng() * (hi - lo + 1));
  if (rng() < 0.5) {
    return { n: d * pick(kMin, kMax), d, answer: true };
  }
  const k = pick(kMin, kMax - 1);
  return { n: d * k + pick(1, d - 1), d, answer: false };
}
