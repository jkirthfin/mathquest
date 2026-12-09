import { describe, expect, it } from 'vitest';
import { busStopHint, busStopSteps, describeStep, makeBusStopProblem, makeQuotientChoices } from './busstop';
import { digitSum, explain, isDivisible, makeDivisibilityQuestion, RULE_DIVISORS, RULES } from './divisibility';

describe('busStopSteps', () => {
  it('carries remainders: 54 ÷ 3', () => {
    const s = busStopSteps(54, 3);
    expect(s.map((x) => [x.value, x.q, x.r])).toEqual([
      [5, 1, 2],
      [24, 8, 0],
    ]);
  });
  it('handles a zero in the answer: 105 ÷ 5 = 21', () => {
    const s = busStopSteps(105, 5);
    expect(s.map((x) => x.q)).toEqual([0, 2, 1]);
    expect(s[s.length - 1].r).toBe(0);
  });
  it('quotient digits always reassemble the answer', () => {
    for (let d = 2; d <= 9; d++) {
      for (let q = 10; q <= Math.floor(999 / d) && q <= 99; q++) {
        const steps = busStopSteps(d * q, d);
        expect(Number(steps.map((x) => x.q).join(''))).toBe(q);
        expect(steps[steps.length - 1].r).toBe(0);
      }
    }
  });
  it('describes steps in plain words', () => {
    const s = busStopSteps(54, 3);
    expect(describeStep(s[0], 3, false)).toBe('3 goes into 5 1 time, with 2 left over. Carry the 2 to the next digit.');
    expect(describeStep(s[1], 3, true)).toBe('3 goes into 24 8 times, with nothing left over.');
    expect(describeStep(busStopSteps(105, 5)[0], 5, false)).toContain('too big');
    expect(busStopHint(54, 3)).toContain('24 8 times');
  });
});

describe('makeBusStopProblem', () => {
  it('is always exact with a 2-digit answer, up to 3 digits', () => {
    for (let d = 2; d <= 9; d++) {
      for (let i = 0; i < 200; i++) {
        const p = makeBusStopProblem(d);
        expect(p.dividend % d).toBe(0);
        expect(p.dividend / d).toBe(p.quotient);
        expect(p.quotient).toBeGreaterThanOrEqual(10);
        expect(p.quotient).toBeLessThanOrEqual(99);
        expect(p.dividend).toBeLessThanOrEqual(999);
      }
    }
  });
});

describe('makeQuotientChoices', () => {
  it('gives 4 unique positive options including the answer', () => {
    for (let q = 10; q <= 99; q++) {
      const c = makeQuotientChoices(q);
      expect(c).toHaveLength(4);
      expect(new Set(c).size).toBe(4);
      expect(c).toContain(q);
      expect(c.every((n) => n > 0)).toBe(true);
    }
  });
});

describe('divisibility rules', () => {
  // The tricks must agree with real division for every number we can ask about.
  it('each rule agrees with n % d for 12..999', () => {
    const trick: Record<number, (n: number) => boolean> = {
      2: (n) => [0, 2, 4, 6, 8].includes(n % 10),
      5: (n) => [0, 5].includes(n % 10),
      10: (n) => n % 10 === 0,
      3: (n) => digitSum(n) % 3 === 0,
      9: (n) => digitSum(n) % 9 === 0,
      4: (n) => (n % 100) % 4 === 0,
      6: (n) => n % 2 === 0 && digitSum(n) % 3 === 0,
    };
    for (const d of RULE_DIVISORS) {
      for (let n = 12; n <= 999; n++) expect(trick[d](n)).toBe(isDivisible(n, d));
    }
  });
  it('has a rule card for every divisor', () => {
    for (const d of RULE_DIVISORS) expect(RULES[d].d).toBe(d);
  });
  it('questions are in range, labelled correctly, and mix yes and no', () => {
    for (const d of RULE_DIVISORS) {
      let yes = 0;
      for (let i = 0; i < 300; i++) {
        const q = makeDivisibilityQuestion(d);
        expect(q.n).toBeGreaterThanOrEqual(12);
        expect(q.n).toBeLessThanOrEqual(999);
        expect(isDivisible(q.n, d)).toBe(q.answer);
        if (q.answer) yes++;
      }
      expect(yes).toBeGreaterThan(90);
      expect(yes).toBeLessThan(210);
    }
  });
  it('explains in words', () => {
    expect(explain(456, 3)).toBe('4 + 5 + 6 = 15. 15 is in the 3 times table. So 456 divides by 3.');
    expect(explain(3718, 4)).toContain('18 is not in the 4 times table');
    expect(explain(475, 2)).toContain('odd');
  });
});
